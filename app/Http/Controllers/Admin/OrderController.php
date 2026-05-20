<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class OrderController extends Controller
{
    // Tampilkan semua order
    public function index(Request $request)
    {
        $query = Order::with('user');

        // Filter status
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        // Filter tanggal
        if ($request->filled('date')) {
            $query->whereDate('order_date', $request->date);
        }

        // Filter search nama mobil / plat
        if ($request->filled('search')) {
            $query->where(function($q) use ($request) {
                $q->where('car_name', 'like', '%' . $request->search . '%')
                  ->orWhere('plate_number', 'like', '%' . $request->search . '%');
            });
        }

        $orders = $query->orderBy('order_date')
                        ->orderBy('order_time')
                        ->paginate(10);

        // return view('admin.orders.index', compact('orders'));
        return Inertia::render('Admin/Orders/Index', [
            'orders' => $orders,
        ]);
    }

    // Form tambah order manual oleh admin
    public function create()
    {
        $users = User::where('role', 'user')->get();
        return Inertia::render('Admin/Orders/Create', [
            'users' => $users,
        ]);
        // return view('admin.orders.create', compact('users'));
    }

    // Simpan order baru oleh admin
    public function store(Request $request)
    {
        $request->validate([
            'user_id'      => 'required|exists:users,id',
            'car_name'     => 'required|string|max:100',
            'plate_number' => 'required|string|max:20',
            'order_date'   => 'required|date|after_or_equal:today|before_or_equal:tomorrow',
            'order_time'   => [
                'required',
                'date_format:H:i',
                'after_or_equal:09:00',
                'before_or_equal:18:00',
            ],
            'status'       => 'required|in:pending,proses,selesai',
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

        $data = $request->only([
            'user_id',
            'car_name',
            'plate_number',
            'order_date',
            'order_time',
            'status',
        ]);

        $data['created_by_admin'] = true;

        Order::create($data);

        return redirect()->route('admin.order.index')
            ->with('success', 'Order berhasil ditambahkan.');
    }

    // Detail order
    public function show(Order $order)
    {
        $order->load('user', 'payment');
        return Inertia::render('Admin/Orders/Show', [
            'order' => $order,
        ]);
        // return view('admin.orders.show', compact('order'));
    }

    // Form edit order
    public function edit(Order $order)
    {   
        $order->load('user', 'payment');
        $users = User::where('role', 'user')->get();
        return Inertia::render('Admin/Orders/Edit', [
            'order' => $order,
            'users' => $users,
        ]);
        // return view('admin.orders.edit', compact('order', 'users'));
    }

    // Update order
    public function update(Request $request, Order $order)
    {
        $request->validate([
            'status' => 'required|in:menunggu_pembayaran,konfirmasi,pending,proses,selesai',
        ]);

        if ($request->status === 'menunggu_pembayaran' && $order->payment) {
        $proofPath = $order->payment->payment_proof;

            if ($proofPath) {
                // Pastikan pakai disk yang benar (misalnya 'public')
                $cleanPath = str_replace('storage/', '', $proofPath);

                if (Storage::disk('public')->exists($cleanPath)) {
                    Storage::disk('public')->delete($cleanPath);
                }
            }
            $order->payment->update([
                'payment_proof' => null,
            ]);
        }
        $order->update([
                'status' => $request->status,
        ]);
        return redirect()->route('admin.order.index')
                ->with('success', 'Order berhasil diupdate.');
    }

    // Hapus order
    public function destroy(Order $order)
    {
        if ($order->payment && $order->payment->payment_proof) {
            Storage::disk('public')->delete($order->payment->payment_proof);
        }

        $order->delete();

        return redirect()->back()->with('success', 'Order berhasil dihapus.');
    }

    // Update status saja (tombol cepat di dashboard)
    public function updateStatus(Request $request, Order $order)
    {
        $request->validate([
            'status' => 'required|in:menunggu_pembayaran,konfirmasi,pending,proses,selesai',
        ]);

        $order->update(['status' => $request->status]);

        return back()->with('success', 'Status berhasil diupdate.');
    }
}
