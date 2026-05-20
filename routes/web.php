
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\User\DashboardController as UserDashboard;
use App\Http\Controllers\User\OrderController as UserOrder;
use App\Http\Controllers\User\PaymentController as UserPayment;
use App\Http\Controllers\Admin\DashboardController as AdminDashboard;
use App\Http\Controllers\Admin\OrderController as AdminOrder;
use App\Http\Controllers\Admin\HistoryController as AdminHistory;

use Inertia\Inertia;

// ── Landing Page ─────────────────────────────────────
Route::get('/', fn() => Inertia::render('Landing/Index'))->name('home');

// ── Guest only ───────────────────────────────────────
Route::middleware('guest')->group(function() {
    Route::get('auth/login', [AuthController::class, 'showLoginForm'])->name('login');
    Route::post('auth/postLogin', [AuthController::class, 'login'])->name('postLogin');
    Route::get('auth/register', [AuthController::class, 'showRegisterForm'])->name('register');
    Route::post('auth/postRegister', [AuthController::class, 'register'])->name('postRegister');
});

// ── Logout ───────────────────────────────────────────
Route::middleware('auth')->group(function() {
    Route::post('logout', [AuthController::class, 'logout'])->name('logout');
});

// ── User ─────────────────────────────────────────────
Route::middleware(['auth'])->prefix('user')->name('user.')->group(function() {
    Route::get('/dashboard', [UserDashboard::class, 'index'])->name('dashboard');

    // Order
    Route::get('/order/create', [UserOrder::class, 'create'])->name('order.create');
    Route::post('/order', [UserOrder::class, 'store'])->name('order.store');
    Route::get('/order/{order}', [UserOrder::class, 'show'])->name('order.show');

    // Cek konflik jadwal (AJAX)
    Route::get('/check-conflict', [UserOrder::class, 'checkConflict'])->name('order.checkConflict');

    // Payment
    Route::get('/payment/{order}', [UserPayment::class, 'show'])->name('payment.show');
    Route::post('/payment/{order}/upload', [UserPayment::class, 'upload'])->name('payment.upload');
});

// ── Admin ────────────────────────────────────────────
Route::middleware(['auth', 'CekRole:admin'])->prefix('admin')->name('admin.')->group(function() {
    Route::get('/dashboard', [AdminDashboard::class, 'index'])->name('dashboard');

    // Order CRUD + update status
    Route::resource('/order', AdminOrder::class);
    Route::post('/order/{order}/update-status', [AdminOrder::class, 'updateStatus'])->name('order.updateStatus');

    // Riwayat
    Route::get('/history', [AdminHistory::class, 'index'])->name('history');

});
