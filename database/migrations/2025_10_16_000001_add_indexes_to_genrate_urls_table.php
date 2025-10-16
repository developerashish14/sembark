<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('genrate_urls', function (Blueprint $table) {
            $table->unique('short_url');
            $table->index('company_id');
            $table->index('member_id');
            $table->index('created_by');
            $table->index('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('genrate_urls', function (Blueprint $table) {
            $table->dropUnique(['short_url']);
            $table->dropIndex(['company_id']);
            $table->dropIndex(['member_id']);
            $table->dropIndex(['created_by']);
            $table->dropIndex(['created_at']);
        });
    }
};
