<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;


class GenrateUrl extends Model
{
    use HasFactory;
    protected $guarded = [];

    public function company() : BelongsTo
    {
        return $this->belongsTo(Company::Class, 'company_id');
    }

    public function member() : BelongsTo
    {
        return $this->belongsTo(User::Class,'member_id');
    }

    public static function genrateShortUrl(): string
    {
        // Ensure generated code is unique. Try a few times before failing.
        for ($attempt = 0; $attempt < 5; $attempt++) {
            $code = Str::random(10);
            if (!self::where('short_url', $code)->exists()) {
                return $code;
            }
        }
        // Fallback to a hash-based code if collisions persist
        do {
            $code = substr(md5(uniqid((string) random_int(PHP_INT_MIN, PHP_INT_MAX), true)), 0, 10);
        } while (self::where('short_url', $code)->exists());

        return $code;
    }

}
 