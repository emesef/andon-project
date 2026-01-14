<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AndonEvent extends Model
{
    protected $fillable = [
    'production_line_id', 'title', 'description',
    'type', 'priority', 'status', 'color', 'timestamp'
    ];

    protected $casts = [
        'timestamp' => 'datetime',
    ];

    public function productionLine()
    {
        return $this->belongsTo(ProductionLine::class);
    }

    public function comments()
    {
        return $this->hasMany(EventComment::class);
    }

    public function history()
    {
        return $this->hasMany(AndonEventHistory::class);
    }

}
