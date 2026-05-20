<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        // Semua order hari ini dan ke depan (untuk lihat antrian)
        $allOrders = Order::with('user')
            ->whereDate('order_date', '>=', today())
            ->orderBy('order_date')
            ->orderBy('order_time')
            ->paginate(10);

        // Order milik user yang login
        $myOrders = Order::where('user_id', Auth::id())
            ->orderBy('order_date', 'desc')
            ->paginate(5);

        // return view('user.dashboard', compact('allOrders', 'myOrders'));
        return Inertia::render('User/Dashboard', [
            'allOrders' => $allOrders,
            'myOrders'  => $myOrders,
        ]);
    }
}
