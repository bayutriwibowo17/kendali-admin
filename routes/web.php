<?php

use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\Auth\LoginController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return redirect()->route('login');
});

// Guest Routes
Route::middleware('guest')->group(function () {
    Route::get('register', [RegisteredUserController::class, 'create'])->name('register');
    Route::post('register', [RegisteredUserController::class, 'store']);

    Route::get('login', [LoginController::class, 'create'])->name('login');
    Route::post('login', [LoginController::class, 'store']);
});

// Verification Notice Placeholder (M05 will expand full OTP)
Route::get('verify-email', function () {
    return inertia('Auth/VerifyEmail');
})->name('verification.notice');

// Authenticated Routes
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', function () {
        return inertia('Dashboard');
    })->name('dashboard');

    Route::get('/components', function () {
        return inertia('Components/Index');
    })->name('components');

    Route::get('/settings', function () {
        return inertia('Settings');
    })->name('settings');

    Route::post('logout', [LoginController::class, 'destroy'])->name('logout');
});
