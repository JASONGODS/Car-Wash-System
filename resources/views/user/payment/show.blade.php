@extends('layouts.app')

@section('content')

<div>

    <div class="section">
        <h2 class="text-2xl font-bold text-white">Selesaikan Pembayaran</h2>
        <p class="text-gray-400 text-sm mt-1">Order kamu sudah masuk, sekarang lakukan pembayaran</p>
    </div>

    {{-- Conflict Warning --}}
    @if(session('conflict'))
    <div class="bg-yellow-950 border border-yellow-700 text-yellow-300 px-4 py-3 rounded-xl mb-6 text-sm">
        ⚠️ Info: Slot waktu yang kamu pilih sudah ada order lain. Admin akan mengkonfirmasi jadwalmu.
    </div>
    @endif

    {{-- Detail Order --}}
    <div class="card-surface p-6 mb-6">
        <h3 class="text-sm font-medium text-gray-400 mb-4">Detail Order</h3>
        <div class="space-y-3">
            <div class="flex justify-between">
                <span class="text-gray-400 text-sm">Nama Mobil</span>
                <span class="text-white text-sm font-medium">{{ $order->car_name }}</span>
            </div>
            <div class="flex justify-between">
                <span class="text-gray-400 text-sm">Plat Nomor</span>
                <span class="text-white text-sm font-medium">{{ $order->plate_number }}</span>
            </div>
            <div class="flex justify-between">
                <span class="text-gray-400 text-sm">Tanggal</span>
                <span class="text-white text-sm font-medium">
                    {{ \Carbon\Carbon::parse($order->order_date)->format('d M Y') }}
                </span>
            </div>
            <div class="flex justify-between">
                <span class="text-gray-400 text-sm">Jam</span>
                <span class="text-white text-sm font-medium">{{ $order->order_time }} WIB</span>
            </div>
            <div class="flex justify-between">
                <span class="text-gray-400 text-sm">Status</span>
                @php $badge = $order->statusBadge() @endphp
                <span class="badge {{ $badge['type'] ?? '' }} {{ $badge['class'] }}">
                    {{ $badge['label'] }}
                </span>
            </div>
        </div>
    </div>

    {{-- Info Pembayaran --}}
    <div class="card-surface p-6 mb-6">
        <h3 class="text-sm font-medium text-gray-400 mb-4">Info Pembayaran</h3>
        <div class="text-center py-4">
            <p class="text-gray-400 text-sm mb-1">Transfer ke rekening</p>
            <p class="text-3xl font-bold text-white">BCA</p>
            <p class="text-2xl font-bold text-blue-400 mt-1">1234567890</p>
            <p class="text-gray-400 text-sm mt-1">a/n Admin CuciMobil</p>
        </div>
    </div>

    {{-- Upload Bukti Pembayaran --}}
    <div class="card-surface p-6 mb-6">
        <h3 class="text-sm font-medium text-gray-400 mb-4">Upload Bukti Transfer</h3>
        <form action="{{ route('user.payment.upload', $order->id) }}" method="POST" enctype="multipart/form-data">
            @csrf
            <div class="mb-4">
                <input type="file" name="payment_proof" accept="image/*" required
                       class="w-full text-sm text-gray-400
                              file:mr-4 file:py-2 file:px-4
                              file:rounded-xl file:border-0
                              file:text-sm file:font-semibold
                              file:bg-blue-900 file:text-blue-300
                              hover:file:bg-blue-800 transition">
                @error('payment_proof')
                    <p class="text-red-400 text-xs mt-1">{{ $message }}</p>
                @enderror
            </div>
            <button type="submit" class="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-xl transition text-sm">
                Kirim Bukti Pembayaran
            </button>
        </form>
    </div>

</div>

@endsection
