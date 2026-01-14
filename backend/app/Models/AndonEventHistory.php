<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AndonEventHistory extends Model
{
    use HasFactory;

    protected $fillable = [
        'andon_event_id',
        'previous_status',
        'new_status',
    ];

    /**
     * 
     */
    public function event()
    {
        return $this->belongsTo(AndonEvent::class, 'andon_event_id');
    }
}