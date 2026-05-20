<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

use Illuminate\Http\Request;

class PaymentController extends Controller
{
    public function show(Order $order)
    {
        // Pastikan hanya pemilik order yang bisa akses
        if ($order->user_id !== Auth::id()) {
            abort(403, 'Anda tidak punya akses ke halaman ini.');
        }

        $waLink = session('waLink');

        // return view('user.payment.show', compact('order', 'waLink'));
        return Inertia::render('User/Payment/Show', [
            'order' => $order,
            'waLink' => $waLink,
        ]);
    }

    public function upload(Request $request, Order $order)
    {
        // Pastikan hanya pemilik order yang bisa akses
        if ($order->user_id !== Auth::id()) {
            abort(403, 'Anda tidak punya akses ke halaman ini.');
        }

        $request->validate([
            'payment_proof' => 'required|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        if ($order->payment && $order->payment->payment_proof) {
            Storage::disk('public')->delete($order->payment->payment_proof);
        }

        $path = $request->file('payment_proof')->store('payments', 'public');

        if ($order->payment) {
            $order->payment()->update([
                'payment_proof' => $path,
                'status'        => 'paid',
                'paid_at'       => now(),
            ]);

        } else {
            $order->payment()->create([
                'payment_proof' => $path,
                'status'        => 'paid',
                'paid_at'       => now(),
            ]);
        }

        $order->update(['status' => 'konfirmasi']);

        return redirect()->route('user.dashboard')
            ->with('success', 'Bukti pembayaran berhasil diunggah. Mohon tunggu konfirmasi admin.');
    }
}
