@extends('layouts.app')

@section('content')

<div class="mb-6">
    <h2 class="text-2xl font-bold text-white">Dashboard Admin</h2>
    <p class="text-gray-400 text-sm mt-1">{{ now()->format('l, d M Y') }}</p>
</div>

{{-- Statistik --}}
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    <div class="bg-gray-900 border border-gray-500 rounded-2xl p-5">
        <p class="text-gray-400 text-sm">Total Order</p>
        <p class="text-3xl font-bold text-white mt-1">{{ $totalOrders }}</p>
    </div>
    <div class="bg-gray-900 border border-yellow-900 rounded-2xl p-5">
        <p class="text-yellow-400 text-sm">Pending</p>
        <p class="text-3xl font-bold text-white mt-1">{{ $totalPending }}</p>
    </div>
    <div class="bg-gray-900 border border-blue-900 rounded-2xl p-5">
        <p class="text-blue-400 text-sm">Proses</p>
        <p class="text-3xl font-bold text-white mt-1">{{ $totalProses }}</p>
    </div>
    <div class="bg-gray-900 border border-green-900 rounded-2xl p-5">
        <p class="text-green-400 text-sm">Selesai</p>
        <p class="text-3xl font-bold text-white mt-1">{{ $totalSelesai }}</p>
    </div>
</div>

{{-- Order Hari Ini --}}
<div class="mb-8">
    <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-semibold text-white">Order Hari Ini</h3>
        <a href="{{ route('admin.order.create') }}"
           class="text-sm bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl transition">
            + Tambah Order
        </a>
    </div>

    @if($todayOrders->count() > 0)
    <div class="bg-gray-900 border border-gray-800 rounded-2xl overflow-x-auto">
        <table class="w-full text-sm">
            <thead>
                <tr class="border-b border-gray-800">
                    <th class="text-left text-gray-400 font-medium px-6 py-4">Jam</th>
                    <th class="text-left text-gray-400 font-medium px-6 py-4">Customer</th>
                    <th class="text-left text-gray-400 font-medium px-6 py-4">Nama Mobil</th>
                    <th class="text-left text-gray-400 font-medium px-6 py-4">Plat</th>
                    <th class="text-left text-gray-400 font-medium px-6 py-4">Status</th>
                    <th class="text-left text-gray-400 font-medium px-6 py-4">Aksi</th>
                </tr>
            </thead>
            <tbody>
                @foreach($todayOrders as $order)
                @php $badge = $order->statusBadge() @endphp
                <tr class="border-b border-gray-800 last:border-0 hover:bg-gray-800 transition">
                    <td class="px-6 py-4 text-white font-medium">{{ $order->order_time }}</td>
                    <td class="px-6 py-4 text-gray-300">{{ $order->user->username }}</td>
                    <td class="px-6 py-4 text-white">{{ $order->car_name }}</td>
                    <td class="px-6 py-4 text-gray-300">{{ $order->plate_number }}</td>
                    <td class="px-6 py-4">
                        {{-- Form update status langsung --}}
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
                        <div class="flex items-center gap-2">
                            <a href="{{ route('admin.order.edit', $order) }}"
                               class="text-xs text-blue-400 hover:text-blue-300">Edit</a>
                            <form action="{{ route('admin.order.destroy', $order) }}" method="POST"
                                  onsubmit="return confirm('Hapus order ini?')">
                                @csrf
                                @method('DELETE')
                                <button type="submit" class="text-xs text-red-400 hover:text-red-300">
                                    Hapus
                                </button>
                            </form>
                        </div>
                    </td>
                </tr>
                @endforeach
            </tbody>
        </table>
    </div>
    @if($todayOrders->hasPages())
    <div class="mt-4">
        {{ $todayOrders->links() }}
    </div>
    @endif
    @else
    <div class="bg-gray-900 border border-gray-800 rounded-2xl p-12 text-center">
        <p class="text-gray-400">Belum ada order hari ini</p>
    </div>
    @endif
</div>

@endsection
