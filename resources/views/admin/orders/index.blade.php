@extends('layouts.app')

@section('content')

<div class="mb-6 flex items-center justify-between">
    <div>
        <h2 class="text-2xl font-bold text-white">Kelola Order</h2>
        <p class="text-gray-400 text-sm mt-1">Semua order masuk</p>
    </div>
    <a href="{{ route('admin.order.create') }}"
       class="bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-xl transition">
        + Tambah Order
    </a>
</div>

{{-- Filter --}}
<form method="GET" action="{{ route('admin.order.index') }}"
      class="bg-gray-900 border border-gray-800 rounded-2xl p-4 mb-6 flex flex-wrap gap-3">
    <input type="text" name="search" value="{{ request('search') }}"
           placeholder="Cari nama mobil / plat..."
           class="bg-gray-800 border border-gray-700 text-white text-sm rounded-xl px-4 py-2
                  focus:outline-none focus:border-blue-500 flex-1 min-w-48">

    <input type="date" name="date" value="{{ request('date') }}"
           class="bg-gray-800 border border-gray-700 text-white text-sm rounded-xl px-4 py-2
                  focus:outline-none focus:border-blue-500">

    <select name="status"
            class="bg-gray-800 border border-gray-700 text-white text-sm rounded-xl px-4 py-2
                   focus:outline-none focus:border-blue-500">
        <option value="">Semua Status</option>
        <option value="menunggu_pembayaran" {{ request('status') === 'menunggu_pembayaran' ? 'selected' : '' }}>Belum Bayar</option>
        <option value="konfirmasi" {{ request('status') === 'konfirmasi' ? 'selected' : '' }}>Konfirmasi</option>
        <option value="pending"  {{ request('status') === 'pending'  ? 'selected' : '' }}>Pending</option>
        <option value="proses"   {{ request('status') === 'proses'   ? 'selected' : '' }}>Proses</option>
        <option value="selesai"  {{ request('status') === 'selesai'  ? 'selected' : '' }}>Selesai</option>
    </select>

    <button type="submit"
            class="bg-blue-600 hover:bg-blue-500 text-white text-sm px-4 py-2 rounded-xl transition">
        Filter
    </button>

    @if(request()->hasAny(['search', 'date', 'status']))
    <a href="{{ route('admin.order.index') }}"
       class="text-gray-400 hover:text-white text-sm px-4 py-2 rounded-xl border border-gray-700 transition">
        Reset
    </a>
    @endif
</form>

{{-- Tabel --}}
<div class="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
    <table class="w-full text-sm">
        <thead>
            <tr class="border-b border-gray-800">
                <th class="text-left text-gray-400 font-medium px-6 py-4">No</th>
                <th class="text-left text-gray-400 font-medium px-6 py-4">Customer</th>
                <th class="text-left text-gray-400 font-medium px-6 py-4">Nama Mobil</th>
                <th class="text-left text-gray-400 font-medium px-6 py-4">Plat</th>
                <th class="text-left text-gray-400 font-medium px-6 py-4">Tanggal & Jam</th>
                <th class="text-left text-gray-400 font-medium px-6 py-4">Status</th>
                <th class="text-left text-gray-400 font-medium px-6 py-4">Aksi</th>
            </tr>
        </thead>
        <tbody>
            @forelse($orders as $order)
            @php $badge = $order->statusBadge() @endphp
            <tr class="border-b border-gray-800 last:border-0 hover:bg-gray-800 transition">
                <td class="px-6 py-4 text-gray-400">{{ $orders->firstItem() + $loop->index }}</td>
                <td class="px-6 py-4 text-gray-300">{{ $order->user->username }}</td>
                <td class="px-6 py-4 text-white font-medium">{{ $order->car_name }}</td>
                <td class="px-6 py-4 text-gray-300">{{ $order->plate_number }}</td>
                <td class="px-6 py-4 text-gray-300">
                    {{ \Carbon\Carbon::parse($order->order_date)->format('d M Y') }}
                    <span class="text-gray-500">{{ $order->order_time }}</span>
                </td>
                <td class="px-6 py-4">
                    <form action="{{ route('admin.order.updateStatus', $order) }}" method="POST">
                        @csrf
                        <select name="status" onchange="this.form.submit()"
                                class="bg-gray-800 border border-gray-700 text-white text-xs
                                       rounded-lg px-2 py-1 focus:outline-none">
                            <option value="menunggu_pembayaran" {{ $order->status === 'menunggu_pembayaran' ? 'selected' : '' }}>Belum Bayar</option>
                            <option value="konfirmasi" {{ $order->status === 'konfirmasi' ? 'selected' : '' }}>Konfirmasi</option>
                            <option value="pending"  {{ $order->status === 'pending'  ? 'selected' : '' }}>Pending</option>
                            <option value="proses"   {{ $order->status === 'proses'   ? 'selected' : '' }}>Proses</option>
                            <option value="selesai"  {{ $order->status === 'selesai'  ? 'selected' : '' }}>Selesai</option>
                        </select>
                    </form>
                </td>
                <td class="px-6 py-4">
                    <div class="flex items-center gap-3">
                        <a href="{{ route('admin.order.edit', $order) }}"
                           class="text-xs text-blue-400 hover:text-blue-300">Edit</a>
                        <form action="{{ route('admin.order.destroy', $order) }}" method="POST"
                              onsubmit="return confirm('Yakin hapus order ini?')">
                            @csrf
                            @method('DELETE')
                            <button type="submit" class="text-xs text-red-400 hover:text-red-300">
                                Hapus
                            </button>
                        </form>
                    </div>
                </td>
            </tr>
            @empty
            <tr>
                <td colspan="7" class="px-6 py-12 text-center text-gray-400">
                    Tidak ada order ditemukan
                </td>
            </tr>
            @endforelse
        </tbody>
    </table>

    {{-- Pagination --}}
    @if($orders->hasPages())
    <div class="px-6 py-4 border-t border-gray-800">
        {{ $orders->withQueryString()->links() }}
    </div>
    @endif
</div>

@endsection
