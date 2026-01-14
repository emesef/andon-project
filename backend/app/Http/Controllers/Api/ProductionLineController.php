<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ProductionLine;

class ProductionLineController extends Controller
{
    public function index()
    {
        return ProductionLine::orderBy('name')->get(['id', 'name']);
    }
}
