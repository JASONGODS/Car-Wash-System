<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class OrderController extends Controller
{
    // Form buat order baru
    public function create()
    {
        // return view('user.orders.create');
        return Inertia::render('User/Orders/Create');
    }

    // Simpan order baru
    public function store(Request $request)
    {
        $request->validate([
            'car_name'     => 'required|string|max:100',
            'plate_number' => 'required|string|max:20',
            'order_date'   => 'required|date|after_or_equal:today|before_or_equal:tomorrow',
            'order_time'   => [
                'required',
                'date_format:H:i',
                'after_or_equal:09:00',
                'before_or_equal:18:00',
            ],
        ]);

        // Cek konflik jadwal
        $conflict = Order::where('order_date', $request->order_date)
            ->where('order_time', $request->order_time)
            ->exists();

        if ($conflict) {
            return back()
                ->withInput()
                ->withErrors(['order_time' => 'Jadwal ini sudah dipesan, pilih jam lain.']);
        }

        $order = Order::create([
            'user_id'      => Auth::id(),
            'car_name'     => $request->car_name,
            'plate_number' => $request->plate_number,
            'order_date'   => $request->order_date,
            'order_time'   => $request->order_time,
            'status'       => 'menunggu_pembayaran',
        ]);

        return redirect()->route('user.payment.show', $order->id)
            ->with([
                'conflict' => $conflict,
            ]);
    }

    // Detail order milik sendiri
    public function show(Order $order)
    {
        // Pastikan user hanya bisa lihat order miliknya sendiri
        if ($order->user_id !== Auth::id()) {
            abort(403, 'Anda tidak punya akses ke order ini.');
        }

        // return view('user.orders.show', compact('order'));
        return Inertia::render('User/Orders/Show', [
            'order' => $order,
        ]);
    }

    // Cek konflik jadwal via AJAX
    public function checkConflict(Request $request)
    {
        $conflict = Order::where('order_date', $request->date)
            ->where('order_time', $request->time)
            ->exists();

        return response()->json(['conflict' => $conflict]);
    }
}
