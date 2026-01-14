<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\AndonEvent;
use App\Models\ProductionLine;

class AndonEventSeeder extends Seeder
{
    public function run(): void
    {
        $lines = ProductionLine::all();

        foreach ($lines as $line) {
            AndonEvent::create([
                'production_line_id' => $line->id,
                'title' => 'Teszt jelzés – ' . $line->name,
                'description' => 'Automatikusan generált teszt Andon esemény.',
                'type' => 'Quality',
                'priority' => 'Medium',
                'status' => 'new',
                'color' => 'red',
                'timestamp' => now(),
            ]);

            AndonEvent::create([
                'production_line_id' => $line->id,
                'title' => 'Vizsgálat alatt – ' . $line->name,
                'description' => 'Seeder által generált esemény.',
                'type' => 'Machine',
                'priority' => 'High',
                'status' => 'investigating',
                'color' => 'yellow',
                'timestamp' => now()->subHours(2),
            ]);

            AndonEvent::create([
                'production_line_id' => $line->id,
                'title' => 'Megoldva – ' . $line->name,
                'description' => 'Lezárt Andon esemény.',
                'type' => 'Material',
                'priority' => 'Low',
                'status' => 'resolved',
                'color' => 'green',
                'timestamp' => now()->subDay(),
            ]);
        }
    }
}

