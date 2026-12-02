<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\PasswordEntryController;
use App\Http\Controllers\Api\UserProfileController;
use App\Http\Controllers\Api\AdminUserController;
use App\Http\Controllers\Api\AdminDashboardController;
use App\Http\Controllers\Api\AdminExportController;

// Public authentication routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Authenticated routes
Route::middleware('auth:sanctum')->group(function () {

    // Authentication
    Route::get('/user', [AuthController::class, 'user']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // Participant
    Route::prefix('participant')->group(function () {
        Route::get('/dashboard', [UserController::class, 'index']);
    });

    // Password Entries
    Route::apiResource('password-entries', PasswordEntryController::class);

    // User Profile
    Route::get('/profile', [UserProfileController::class, 'show']);
    Route::put('/profile', [UserProfileController::class, 'update']);

    // Admin-only routes
    Route::middleware('admin')->prefix('admin')->group(function () {

        // Admin access check
        Route::get('/access-check', function () {
            return response()->json([
                'message' => 'Admin access granted.',
            ]);
        });

        // Admin Dashboard
        Route::get('/dashboard', [AdminDashboardController::class, 'index']);

        // Individual participant CSV export
        Route::get('/users/{user}/export', [
            AdminExportController::class,
            'exportParticipant',
        ]);

        // User Management
        Route::apiResource('users', AdminUserController::class)
            ->only(['index', 'show', 'destroy']);
    });

});
