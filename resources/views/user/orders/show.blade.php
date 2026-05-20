@extends('layouts.app')

@section('content')

<div>

    {{-- Header --}}
<div class="section">
        <a href="{{ route('user.dashboard') }}" class="btn btn-link px-0">
            ← Kembali ke Dashboard
        </a>
        <h2 class="text-2xl font-bold text-white mt-2">Detail Order</h2>
        <p class="text-gray-400 text-sm mt-1">Order #{{ $order->id }}</p>
    </div>

    {{-- Status Banner --}}
    @php $badge = $order->statusBadge() @endphp
    @if($order->status === 'menunggu_pembayaran')
<div class="bg-gray-800 border border-gray-600 rounded-xl px-4 py-3 section flex items-center gap-3">
        <span class="text-gray-400 text-lg">⚠️</span>
        <div>
            <p class="text-gray-300 text-sm font-medium">Belum Bayar</p>
            <p class="text-gray-500 text-xs mt-0.5">Segera lakukan pembayaran dan upload bukti transfer</p>
        </div>
    </div>
    @elseif($order->status === 'konfirmasi')
<div class="bg-orange-950 border border-orange-700 rounded-xl px-4 py-3 section flex items-center gap-3">
        <span class="text-orange-400 text-lg">⏳</span>
        <div>
            <p class="text-orange-300 text-sm font-medium">Menunggu Konfirmasi</p>
            <p class="text-orange-500 text-xs mt-0.5">Bukti transfer sedang diperiksa oleh admin</p>
        </div>
    </div>
    @elseif($order->status === 'pending')
<div class="bg-yellow-950 border border-yellow-700 rounded-xl px-4 py-3 section flex items-center gap-3">
        <span class="text-yellow-400 text-lg">📋</span>
        <div>
            <p class="text-yellow-300 text-sm font-medium">Dalam Antrian</p>
            <p class="text-yellow-500 text-xs mt-0.5">Mobil kamu sudah masuk ke dalam daftar antrian cuci</p>
        </div>
    </div>
    @elseif($order->status === 'proses')
<div class="bg-blue-950 border border-blue-700 rounded-xl px-4 py-3 section flex items-center gap-3">
        <span class="text-blue-400 text-lg">🚿</span>
        <div>
            <p class="text-blue-300 text-sm font-medium">Sedang Diproses</p>
            <p class="text-blue-500 text-xs mt-0.5">Mobil kamu sedang dalam proses pencucian</p>
        </div>
    </div>
    @elseif($order->status === 'selesai')
<div class="bg-green-950 border border-green-700 rounded-xl px-4 py-3 section flex items-center gap-3">
        <span class="text-green-400 text-lg">✅</span>
        <div>
            <p class="text-green-300 text-sm font-medium">Selesai</p>
            <p class="text-green-500 text-xs mt-0.5">Mobil kamu sudah selesai dicuci</p>
        </div>
    </div>
    @endif

    {{-- Detail Order --}}
<div class="card-surface overflow-hidden mb-6">

        {{-- Card Header --}}
<div class="card-header">
            <h3 class="font-semibold text-white">{{ $order->car_name }}</h3>
            <span class="badge {{ $badge['type'] ?? '' }} {{ $badge['class'] }}">
                {{ $badge['label'] }}
            </span>
        </div>

        {{-- Card Body --}}
        <div class="px-6 py-2">

            <div class="flex justify-between items-center py-4 border-b border-gray-800">
                <span class="text-gray-400 text-sm">Plat Nomor</span>
                <span class="text-white text-sm font-medium">{{ $order->plate_number }}</span>
            </div>

            <div class="flex justify-between items-center py-4 border-b border-gray-800">
                <span class="text-gray-400 text-sm">Tanggal</span>
                <span class="text-white text-sm font-medium">
                    {{ \Carbon\Carbon::parse($order->order_date)->translatedFormat('l, d F Y') }}
                </span>
            </div>

            <div class="flex justify-between items-center py-4 border-b border-gray-800">
                <span class="text-gray-400 text-sm">Jam</span>
                <span class="text-white text-sm font-medium">{{ substr($order->order_time, 0, 5) }} WIB</span>
            </div>

            <div class="flex justify-between items-center py-4 border-b border-gray-800">
                <span class="text-gray-400 text-sm">Status</span>
                <span class="badge {{ $badge['type'] ?? '' }} {{ $badge['class'] }}">
                    {{ $badge['label'] }}
                </span>
            </div>

            <div class="flex justify-between items-center py-4">
                <span class="text-gray-400 text-sm">Dipesan pada</span>
                <span class="text-gray-300 text-sm">
                    {{ $order->created_at->format('d M Y, H:i') }} WIB
                </span>
            </div>

        </div>
    </div>

    {{-- Pembayaran (hanya tampil kalau pending) --}}
    @if($order->status === 'menunggu_pembayaran' && !$order->payment)
    <div class="card-surface p-6 mb-6 text-center">
        <h3 class="text-sm font-medium text-gray-400 mb-2">💳 Pembayaran Belum Selesai</h3>
        <p class="text-gray-500 text-xs mb-4">Silakan upload bukti transfer agar pesanan bisa diproses.</p>
        <a href="{{ route('user.payment.show', $order) }}"
           class="inline-block bg-red-600 hover:bg-red-500 text-white text-sm font-semibold px-6 py-3 rounded-xl transition shadow-sm">
            Upload Bukti Pembayaran
        </a>
    </div>
    @endif

    {{-- Tombol Pesan Lagi (hanya kalau selesai) --}}
    @if($order->status === 'selesai')
    <div class="text-center">
        <a href="{{ route('user.order.create') }}"
           class="btn btn-primary px-8 py-3">
            + Pesan Lagi
        </a>
    </div>
    @endif

</div>

@endsection
