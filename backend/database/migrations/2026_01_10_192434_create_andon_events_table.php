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
        Schema::create('andon_events', function (Blueprint $table) {
         $table->id();

            $table->foreignId('production_line_id')
                ->constrained('production_lines')
                ->cascadeOnDelete();

            $table->string('title');
            $table->text('description')->nullable();

            $table->enum('type', ['Quality', 'Machine', 'Material']);
            $table->enum('priority', ['High', 'Medium', 'Low']);

            $table->enum('status', ['new', 'investigating', 'resolved'])->default('new');
            $table->enum('color', ['red', 'yellow', 'green'])->default('red');

            $table->dateTime('timestamp');

            $table->timestamps();
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('andon_events');
    }
};
