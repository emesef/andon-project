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
        Schema::create('andon_event_histories', function (Blueprint $table) {
            $table->id();

            $table->foreignId('andon_event_id')
                  ->constrained('andon_events')
                  ->cascadeOnDelete();

            $table->string('previous_status')->nullable();

            $table->string('new_status');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('andon_event_histories');
    }
};