<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\ProductionLine;

class ProductionLineSeeder extends Seeder
{
    public function run(): void
    {
        $lines = [
            'E74 – BGE',
            'E81 – Electromechanic',
            'E71 – EPC',
            'E44 – Valves',
            'S86 – Rail Service',
        ];

        foreach ($lines as $name) {
            ProductionLine::firstOrCreate(['name' => $name]);
        }
    }
}

