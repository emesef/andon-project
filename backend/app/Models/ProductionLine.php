<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProductionLine extends Model
{
    protected $fillable = ['name'];

    public function events()
    {
        return $this->hasMany(AndonEvent::class);
    }
}
