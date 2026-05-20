@extends('layouts.app')

@section('content')

<div class="max-w-xl mx-auto">

    <div class="mb-6">
        <a href="{{ route('user.dashboard') }}" class="text-gray-400 hover:text-white text-sm">
            ← Kembali
        </a>
        <h2 class="text-2xl font-bold text-white mt-2">Pesan Cuci Mobil</h2>
        <p class="text-gray-400 text-sm mt-1">Isi form di bawah untuk membuat pesanan</p>
    </div>

    {{-- Conflict Warning --}}
    <div id="conflict-warning"
         class="hidden bg-red-950 border border-red-700 text-red-300 px-4 py-3 rounded-xl mb-6 text-sm">
        ⚠️ Slot waktu ini sudah dipesan orang lain! Silakan pilih jam yang berbeda.
    </div>

    <div class="bg-gray-900 border border-gray-800 rounded-2xl p-8">
        <form action="{{ route('user.order.store') }}" method="POST" id="orderForm">
            @csrf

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

            {{-- Tanggal --}}
            <div class="mb-5">
                <label class="block text-sm text-gray-400 mb-2">Tanggal</label>
                <input
                    type="date"
                    name="order_date"
                    id="order_date"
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
            <div class="mb-8">
                <label class="block text-sm text-gray-400 mb-2">Jam</label>
                <select
                    name="order_time"
                    id="order_time"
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

            <button
                type="submit"
                id="submitBtn"
                class="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold
                       py-3 rounded-xl transition text-sm">
                Lanjut ke Pembayaran →
            </button>

        </form>
    </div>
</div>

<script>
    const dateInput = document.getElementById('order_date');
    const timeInput = document.getElementById('order_time');
    const warning   = document.getElementById('conflict-warning');
    const submitBtn = document.getElementById('submitBtn');

    async function checkConflict() {
        const date = dateInput.value;
        const time = timeInput.value;
        if (!date || !time) return;

        const res  = await fetch(`{{ route('user.order.checkConflict') }}?date=${date}&time=${time}`);
        const data = await res.json();

        if (data.conflict) {
            warning.classList.remove('hidden');
            submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
            submitBtn.disabled = true;
        } else {
            warning.classList.add('hidden');
            submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
            submitBtn.disabled = false;
        }
    }

    dateInput.addEventListener('change', checkConflict);
    timeInput.addEventListener('change', checkConflict);
</script>

@endsection
