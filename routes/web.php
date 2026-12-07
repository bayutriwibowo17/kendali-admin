<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return inertia('Dashboard');
});

Route::get('/dashboard', function () {
    return inertia('Dashboard');
});

Route::get('/components', function () {
    return inertia('Components/Index');
});

Route::get('/settings', function () {
    return inertia('Settings');
});
