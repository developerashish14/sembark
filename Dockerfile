# syntax=docker/dockerfile:1

############################
# Stage 1: Build frontend assets with Vite
############################
FROM node:20-alpine AS frontend-builder
WORKDIR /app

# Install JS dependencies
COPY package.json ./
RUN npm install

# Copy Vite config and resources, then build
COPY vite.config.js ./
COPY resources ./resources
RUN npm run build

############################
# Stage 2: Install PHP dependencies with Composer
############################
FROM composer:2 AS vendor-builder
WORKDIR /app

# Leverage caching for dependencies
COPY composer.json composer.lock ./
RUN composer install \
    --no-dev \
    --prefer-dist \
    --no-interaction \
    --optimize-autoloader

# Copy full application and re-run to execute scripts if needed
COPY . .
RUN composer install \
    --no-dev \
    --prefer-dist \
    --no-interaction \
    --optimize-autoloader

############################
# Stage 3: Runtime - PHP 8.2 + Apache serving /public
############################
FROM php:8.2-apache AS runtime

# System deps and PHP extensions commonly needed by Laravel
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
       libzip-dev \
       unzip \
    && docker-php-ext-install pdo_mysql zip bcmath \
    && a2enmod rewrite \
    && rm -rf /var/lib/apt/lists/*

# Configure Apache to serve the Laravel public directory
ENV APACHE_DOCUMENT_ROOT=/var/www/html/public
RUN sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/sites-available/*.conf \
    && sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/apache2.conf

WORKDIR /var/www/html

# Copy application code (excluding vendor) then vendor from builder
# Note: We remove any checked-in .env to avoid leaking secrets in images
COPY . .
RUN rm -f .env || true

# Bring in vendor and composer files from builder stage
COPY --from=vendor-builder /app/vendor ./vendor
COPY --from=vendor-builder /app/composer.json ./composer.json
COPY --from=vendor-builder /app/composer.lock ./composer.lock

# Bring in built frontend assets
COPY --from=frontend-builder /app/public/build ./public/build

# Ensure writable directories for Laravel
RUN chown -R www-data:www-data storage bootstrap/cache \
    && chmod -R 775 storage bootstrap/cache

# Useful defaults for production; override at runtime as needed
ENV APP_ENV=production

EXPOSE 80

# Rely on the default apache2-foreground CMD from base image
