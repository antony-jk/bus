
<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\BusController;
use App\Http\Controllers\Api\InspectionController;

Route::apiResource('buses', BusController::class)->parameters(['buses'=>'reg_no']);
Route::apiResource('inspections', InspectionController::class);
