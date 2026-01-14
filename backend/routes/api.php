<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\EventController;
use App\Http\Controllers\Api\ProductionLineController;

Route::apiResource('events', EventController::class);
Route::get('production-lines', [ProductionLineController::class, 'index']);
