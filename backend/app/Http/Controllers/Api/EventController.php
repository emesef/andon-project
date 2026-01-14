<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AndonEvent;
use App\Models\ProductionLine;
use Illuminate\Http\Request;

class EventController extends Controller
{
    public function index()
    {
        $events = AndonEvent::with('productionLine')->orderByDesc('id')->get();
        return $events->map(fn ($e) => $this->toDto($e));
    }

    public function show(AndonEvent $event)
    {
        $event->load(['productionLine', 'history']);
    }

    public function store(Request $request)
    {
        $data = $this->validatePayload($request);

        $pl = ProductionLine::firstOrCreate(['name' => $data['productionLine']]);

        $event = AndonEvent::create([
            'production_line_id' => $pl->id,
            'title' => $data['title'],
            'description' => $data['description'] ?? null,
            'type' => $data['type'],
            'priority' => $data['priority'],
            'status' => $data['status'],
            'color' => $data['color'] ?? $this->colorFromStatus($data['status']),
            'timestamp' => $data['timestamp'] ?? now(),
        ]);


        $event->history()->create([
            'previous_status' => null,
            'new_status' => $event->status,
        ]);

        $event->load('productionLine');
        return response()->json($this->toDto($event), 201);
    }

    public function update(Request $request, AndonEvent $event)
    {
        $data = $this->validatePayload($request);

        $pl = ProductionLine::firstOrCreate(['name' => $data['productionLine']]);

        $oldStatus = $event->status;

        $event->update([
            'production_line_id' => $pl->id,
            'title' => $data['title'],
            'description' => $data['description'] ?? null,
            'type' => $data['type'],
            'priority' => $data['priority'],
            'status' => $data['status'],
            'color' => $data['color'] ?? $this->colorFromStatus($data['status']),
            'timestamp' => $data['timestamp'] ?? $event->timestamp,
        ]);


        if ($oldStatus !== $event->status) {
            $event->history()->create([
                'previous_status' => $oldStatus,
                'new_status' => $event->status,
            ]);
        }

        $event->load('productionLine');
        return $this->toDto($event);
    }



    public function destroy(AndonEvent $event)
    {
        $event->delete();
        return response()->noContent();
    }

    private function validatePayload(Request $request): array
    {
        return $request->validate([
            'productionLine' => ['required', 'string', 'max:255'],
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'type' => ['required', 'in:Quality,Machine,Material'],
            'priority' => ['required', 'in:High,Medium,Low'],
            'status' => ['required', 'in:new,investigating,resolved'],
            'color' => ['nullable', 'in:red,yellow,green'],
            'timestamp' => ['nullable'], 
        ]);
    }

    private function colorFromStatus(string $status): string
    {
        return match ($status) {
            'new' => 'red',
            'investigating' => 'yellow',
            'resolved' => 'green',
            default => 'red',
        };
    }

    private function toDto(AndonEvent $e): array
    {
        return [
            'id' => $e->id,
            'productionLine' => $e->productionLine?->name ?? '',
            'title' => $e->title,
            'description' => $e->description ?? '',
            'type' => $e->type,
            'priority' => $e->priority,
            'timestamp' => $e->timestamp?->toIso8601String(),
            'status' => $e->status,
            'color' => $e->color,
            'history' => $e->history->map(fn($h) => [
                'previous' => $h->previous_status,
                'new' => $h->new_status,
                'date' => $h->created_at->toIso8601String(),
            ]),
        ];
    }

 
}
