<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        // Statistik untuk dashboard
        $totalOrders   = Order::count();
        $totalPending  = Order::where('status', 'pending')->count();
        $totalProses   = Order::where('status', 'proses')->count();
        $totalSelesai  = Order::where('status', 'selesai')->count();

        // Order hari ini
        $todayOrders = Order::with('user')
            ->whereDate('order_date', today())
            ->orderBy('order_time')
            ->paginate(10);

        // Order terbaru (semua)
        $latestOrders = Order::with('user')
            ->orderBy('created_at', 'desc')
            ->take(10)
            ->get();
        
        //return view('admin.dashboard', compact(
        return Inertia::render('Admin/Dashboard', [
            'totalOrders' => $totalOrders,
            'totalPending' => $totalPending,
            'totalProses' => $totalProses,
            'totalSelesai' => $totalSelesai,
            'todayOrders' => $todayOrders,
            'latestOrders' => $latestOrders,
        ]);
    }
}
