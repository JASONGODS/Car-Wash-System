<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>{{ config('app.name', 'Cuci Mobil') }}</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="bg-gray-900 text-gray-900 min-h-screen">

    {{-- Navbar --}}
    <nav class="bg-gray-900 border-b border-gray-800 px-6 py-4">
        <div class="max-w-7xl mx-auto flex items-center justify-between flex-wrap">

            {{-- Logo --}}
            <a href="{{ Auth::user()->role === 'admin' ? route('admin.dashboard') : route('user.dashboard') }}"
               class="text-xl font-bold text-blue-400">
                🚗 CuciMobil
            </a>

            {{-- Hamburger Button --}}
            <button id="mobile-menu-btn" class="md:hidden text-gray-400 hover:text-white focus:outline-none">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
            </button>

            {{-- Nav Links --}}
            <div id="nav-links" class="hidden w-full md:flex md:items-center md:w-auto gap-4 md:gap-6 mt-4 md:mt-0 flex-col md:flex-row">
                @if(Auth::user()->role === 'admin')
                    <a href="{{ route('admin.dashboard') }}"
                       class="text-sm block md:inline-block {{ request()->routeIs('admin.dashboard') ? 'text-blue-400' : 'text-gray-400 hover:text-blue-400' }}">
                        Dashboard
                    </a>
                    <a href="{{ route('admin.order.index') }}"
                       class="text-sm block md:inline-block {{ request()->routeIs('admin.order.*') ? 'text-blue-400' : 'text-gray-400 hover:text-blue-400' }}">
                        Kelola Order
                    </a>
                    <a href="{{ route('admin.history') }}"
                       class="text-sm block md:inline-block {{ request()->routeIs('admin.history') ? 'text-blue-400' : 'text-gray-400 hover:text-blue-400' }}">
                        Riwayat
                    </a>
                @else
                    <a href="{{ route('user.dashboard') }}"
                       class="text-sm block md:inline-block {{ request()->routeIs('user.dashboard') ? 'text-blue-400' : 'text-gray-400 hover:text-blue-400' }}">
                        Dashboard
                    </a>
                    <a href="{{ route('user.order.create') }}"
                       class="text-sm block md:inline-block {{ request()->routeIs('user.order.create') ? 'text-blue-400' : 'text-gray-400 hover:text-blue-400' }}">
                        Pesan Sekarang
                    </a>
                @endif

                {{-- User info + Logout --}}
                <div class="flex items-center gap-3 md:ml-4 md:pl-4 md:border-l border-gray-700 mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 w-full md:w-auto justify-between md:justify-start">
                    <div class="flex items-center gap-3">
                        <span class="text-sm text-gray-400">{{ Auth::user()->username }}</span>
                        <span class="text-xs px-2 py-1 rounded-full
                            {{ Auth::user()->role === 'admin' ? 'bg-purple-900 text-purple-300' : 'bg-blue-900 text-blue-300' }}">
                            {{ ucfirst(Auth::user()->role) }}
                        </span>
                    </div>
                    <form action="{{ route('logout') }}" method="POST">
                        @csrf
                        <button type="submit"
                                class="text-sm text-red-400 hover:text-red-300 transition block">
                            Logout
                        </button>
                    </form>
                </div>
            </div>

        </div>
    </nav>

    {{-- Flash Messages --}}
    <div class="max-w-7xl mx-auto px-6 mt-4">
        @if(session('success'))
            <div class="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg mb-4">
                {{ session('success') }}
            </div>
        @endif
        @if(session('error'))
            <div class="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-4">
                {{ session('error') }}
            </div>
        @endif
    </div>


    {{-- Content --}}
    <main class="max-w-7xl mx-auto px-6 py-6">
        @yield('content')
    </main>

    <script>
        document.getElementById('mobile-menu-btn').addEventListener('click', function() {
            var nav = document.getElementById('nav-links');
            if (nav.classList.contains('hidden')) {
                nav.classList.remove('hidden');
                nav.classList.add('flex');
            } else {
                nav.classList.add('hidden');
                nav.classList.remove('flex');
            }
        });
    </script>
</body>
</html>
