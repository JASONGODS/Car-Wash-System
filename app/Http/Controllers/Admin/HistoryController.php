<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HistoryController extends Controller
{
    public function index(Request $request)
    {
        $query = Order::with('user', 'payment');

        // Filter status
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        // Filter tanggal
        if ($request->filled('date')) {
            $query->whereDate('order_date', $request->date);
        }

        // Filter nama / plat
        if ($request->filled('search')) {
            $query->where(function($q) use ($request) {
                $q->where('car_name', 'like', '%' . $request->search . '%')
                  ->orWhere('plate_number', 'like', '%' . $request->search . '%');
            });
        }

        $orders = $query->orderBy('order_date', 'desc')
                        ->orderBy('order_time', 'desc')
                        ->paginate(5);

        // return view('admin.history.index', compact('orders'));
        return Inertia::render('Admin/History/Index', [
            'orders' => $orders,
        ]);
    }
}
