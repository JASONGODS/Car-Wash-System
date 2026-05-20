@extends('layouts.app')

@section('content')

<div class="max-w-2xl mx-auto">

    {{-- Header --}}
    <div class="mb-6">
        <a href="{{ route('admin.order.index') }}"
           class="text-gray-400 hover:text-white text-sm transition">
            ← Kembali
        </a>
        <h2 class="text-2xl font-bold text-white mt-2">Tambah Order</h2>
        <p class="text-gray-400 text-sm mt-1">Buat order baru secara manual</p>
    </div>

    {{-- Form --}}
    <div class="bg-gray-900 border border-gray-800 rounded-2xl p-8">
        <form action="{{ route('admin.order.store') }}" method="POST">
            @csrf

            {{-- Customer --}}
            <div class="mb-5">
                <label class="block text-sm text-gray-400 mb-2">Customer</label>
                <select
                    name="user_id"
                    class="w-full bg-gray-800 border {{ $errors->has('user_id') ? 'border-red-500' : 'border-gray-700' }}
                           text-white rounded-xl px-4 py-3 text-sm
                           focus:outline-none focus:border-blue-500 transition"
                >
                    <option value="">-- Pilih Customer --</option>
                    @foreach($users as $user)
                        <option value="{{ $user->id }}" {{ old('user_id') == $user->id ? 'selected' : '' }}>
                            {{ $user->username }}
                        </option>
                    @endforeach
                </select>
                @error('user_id')
                    <p class="text-red-400 text-xs mt-1">{{ $message }}</p>
                @enderror
            </div>

            {{-- Nama Mobil --}}
            <div class="mb-5">
                <label class="block text-sm text-gray-400 mb-2">Nama Mobil</label>
                <input
                    type="text"
                    name="car_name"
                    value="{{ old('car_name') }}"
                    placeholder="Contoh: Toyota Avanza"
                    class="w-full bg-gray-800 border {{ $errors->has('car_name') ? 'border-red-500' : 'border-gray-700' }}
                           text-white rounded-xl px-4 py-3 text-sm
                           focus:outline-none focus:border-blue-500 transition"
                >
                @error('car_name')
                    <p class="text-red-400 text-xs mt-1">{{ $message }}</p>
                @enderror
            </div>

            {{-- Plat Nomor --}}
            <div class="mb-5">
                <label class="block text-sm text-gray-400 mb-2">Plat Nomor</label>
                <input
                    type="text"
                    name="plate_number"
                    value="{{ old('plate_number') }}"
                    placeholder="Contoh: BP 1234 AB"
                    class="w-full bg-gray-800 border {{ $errors->has('plate_number') ? 'border-red-500' : 'border-gray-700' }}
                           text-white rounded-xl px-4 py-3 text-sm
                           focus:outline-none focus:border-blue-500 transition"
                >
                @error('plate_number')
                    <p class="text-red-400 text-xs mt-1">{{ $message }}</p>
                @enderror
            </div>

            {{-- Tanggal & Jam (2 kolom) --}}
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">

                {{-- Tanggal --}}
                <div>
                    <label class="block text-sm text-gray-400 mb-2">Tanggal</label>
                    <input
                        type="date"
                        name="order_date"
                        value="{{ old('order_date') }}"
                        min="{{ date('Y-m-d') }}"
                        max="{{ date('Y-m-d', strtotime('+1 day')) }}"
                        class="w-full bg-gray-800 border {{ $errors->has('order_date') ? 'border-red-500' : 'border-gray-700' }}
                               text-white rounded-xl px-4 py-3 text-sm
                               focus:outline-none focus:border-blue-500 transition"
                    >
                    @error('order_date')
                        <p class="text-red-400 text-xs mt-1">{{ $message }}</p>
                    @enderror
                </div>

                {{-- Jam --}}
                <div>
                    <label class="block text-sm text-gray-400 mb-2">Jam</label>
                    <select
                        name="order_time"
                        class="w-full bg-gray-800 border {{ $errors->has('order_time') ? 'border-red-500' : 'border-gray-700' }}
                               text-white rounded-xl px-4 py-3 text-sm
                               focus:outline-none focus:border-blue-500 transition"
                    >
                        <option value="">-- Pilih Jam --</option>
                        @foreach(['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'] as $jam)
                            <option value="{{ $jam }}" {{ old('order_time') == $jam ? 'selected' : '' }}>
                                {{ $jam }} WIB
                            </option>
                        @endforeach
                    </select>
                    @error('order_time')
                        <p class="text-red-400 text-xs mt-1">{{ $message }}</p>
                    @enderror
                </div>

            </div>

            {{-- Status --}}
            <div class="mb-8">
                <label class="block text-sm text-gray-400 mb-2">Status</label>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                    @foreach(['menunggu_pembayaran' => ['label' => 'Belum Bayar', 'color' => 'gray'], 'konfirmasi' => ['label' => 'Konfirmasi', 'color' => 'orange'], 'pending' => ['label' => 'Pending', 'color' => 'yellow'], 'proses' => ['label' => 'Proses', 'color' => 'blue'], 'selesai' => ['label' => 'Selesai', 'color' => 'green']] as $value => $item)
                    <label class="cursor-pointer">
                        <input type="radio" name="status" value="{{ $value }}"
                               {{ old('status', 'pending') === $value ? 'checked' : '' }}
                               class="sr-only peer">
                        <div class="text-center py-3 rounded-xl border text-sm transition
                                    border-gray-700 text-gray-400
                                    peer-checked:border-{{ $item['color'] }}-500
                                    peer-checked:bg-{{ $item['color'] }}-950
                                    peer-checked:text-{{ $item['color'] }}-300">
                            {{ $item['label'] }}
                        </div>
                    </label>
                    @endforeach
                </div>
                @error('status')
                    <p class="text-red-400 text-xs mt-1">{{ $message }}</p>
                @enderror
            </div>

            {{-- Tombol --}}
            <div class="flex gap-3">
                <a href="{{ route('admin.order.index') }}"
                   class="flex-1 text-center py-3 rounded-xl border border-gray-700
                          text-gray-400 hover:text-white hover:border-gray-500 text-sm transition">
                    Batal
                </a>
                <button
                    type="submit"
                    class="flex-1 bg-blue-600 hover:bg-blue-500 text-white
                           font-semibold py-3 rounded-xl transition text-sm">
                    Simpan Order
                </button>
            </div>

        </form>
    </div>

</div>

@endsection
