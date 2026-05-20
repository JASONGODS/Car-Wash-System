@extends('layouts.app')

@section('content')

<div class="section">
    <h2 class="text-2xl font-bold text-white">Dashboard</h2>
    <p class="text-gray-400 text-sm mt-1">Lihat antrian dan status cuci mobil hari ini</p>
</div>

{{-- Tombol Pesan --}}
<div class="section">
    <a href="{{ route('user.order.create') }}"
       class="btn btn-primary w-fit px-6 py-3">
        + Pesan Cuci Mobil
    </a>
</div>

{{-- Order Saya --}}
@if($myOrders->count() > 0)
<div class="mb-6">
    <h3 class="section-title">Order Saya</h3>
    <p class="section-subtitle mb-4">Status order kamu</p>
    <div class="grid gap-3">
@foreach($myOrders as $order)
        @php $badge = $order->statusBadge() @endphp
        <div class="card-surface-soft p-4 flex items-center justify-between">
            <div>
                <p class="font-semibold text-white">{{ $order->car_name }}</p>
                <p class="text-sm text-gray-400">{{ $order->plate_number }}</p>
            </div>
            <div class="text-right">
                <p class="text-sm text-gray-400">
                    {{ \Carbon\Carbon::parse($order->order_date)->format('d M Y') }}
                    {{ $order->order_time }}
                </p>
                @if($order->status === 'menunggu_pembayaran' && !$order->payment)
                    <a href="{{ route('user.payment.show', $order) }}" class="inline-block mt-1 bg-red-600 hover:bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-lg transition shadow-sm">
                        Belum Bayar (Upload Bukti)
                    </a>
                @else
                    <span class="badge {{ $badge['type'] ?? '' }} {{ $badge['class'] }} mt-1 inline-block">
                        {{ $badge['label'] }}
                    </span>
                @endif
            </div>
        </div>
        @endforeach
    </div>
    @if($myOrders->hasPages())
    <div class="mt-4">
        {{ $myOrders->links() }}
    </div>
    @endif
</div>
@endif

{{-- Antrian Hari Ini --}}
<div>
<h3 class="section-title mb-4">
        <span class="text-sm font-normal text-gray-400 ml-2">
            {{ now()->format('d M Y') }}
        </span>
    </h3>

    @if($allOrders->count() > 0)
<div class="card-surface overflow-x-auto">
        <table class="w-full text-sm">
            <thead>
                <tr class="border-b border-gray-800">
                    <th class="text-left text-gray-400 font-semibold px-6 py-4">Jam</th>
                    <th class="text-left text-gray-400 font-semibold px-6 py-4">Nama Mobil</th>
                    <th class="text-left text-gray-400 font-semibold px-6 py-4">Plat</th>
                    <th class="text-left text-gray-400 font-semibold px-6 py-4">Status</th>
                </tr>
            </thead>
            <tbody>
                @foreach($allOrders as $order)
                @php $badge = $order->statusBadge() @endphp
                <tr class="border-b border-gray-100 last:border-0
                    {{ $order->user_id === Auth::id() ? 'bg-gray-800' : '' }}">
                    <td class="px-6 py-4 text-white font-medium">
                        {{ $order->order_time }}
                    </td>

                    <td class="px-6 py-4 text-white">
                        {{ $order->car_name }}
                        @if($order->user_id === Auth::id())
<span class="text-xs text-blue-400 ml-1">(Saya)</span>
                            <a href="{{ route('user.order.show', $order) }}" class="btn btn-link px-0">
                                Detail →
                            </a>
                        @endif
                    </td>
                    <td class="px-6 py-4 text-white">{{ $order->plate_number }}</td>
                    <td class="px-6 py-4">
<span class="badge {{ $badge['type'] ?? '' }} {{ $badge['class'] }}">
                            {{ $badge['label'] }}
                        </span>
                    </td>
                </tr>
                @endforeach
            </tbody>
        </table>
    </div>
    @if($allOrders->hasPages())
    <div class="mt-4">
        {{ $allOrders->links() }}
    </div>
    @endif
    @else
<div class="card-surface p-12 text-center shadow-sm">
        <p class="text-4xl mb-3">🚗</p>
        <p class="text-gray-400">Belum ada antrian hari ini</p>
        <a href="{{ route('user.order.create') }}"
           class="inline-block mt-4 text-blue-400 hover:text-blue-300 text-sm">
            Jadilah yang pertama pesan →
        </a>
    </div>
    @endif
</div>

@endsection
