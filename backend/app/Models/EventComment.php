<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class EventComment extends Model
{

    protected $fillable = ['andon_event_id', 'comment'];

    public function event()
        {
            return $this->belongsTo(AndonEvent::class, 'andon_event_id');
        }

}
