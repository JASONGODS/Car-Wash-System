<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - CuciMobil</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="bg-gray-950 min-h-screen flex items-center justify-center">

    <div class="w-full max-w-md px-6">

        {{-- Logo --}}
        <div class="text-center mb-8">
            <h1 class="text-4xl mb-2">🚗</h1>
            <h2 class="text-2xl font-bold text-white">CuciMobil</h2>
            <p class="text-gray-400 text-sm mt-1">Masuk ke akun kamu</p>
        </div>

        {{-- Card --}}
        <div class="bg-gray-900 border border-gray-800 rounded-2xl p-8">

            @if(session('success'))
                <div class="bg-green-900 border border-green-700 text-green-300 px-4 py-3 rounded-lg mb-6 text-sm">
                    {{ session('success') }}
                </div>
            @endif

            <form action="{{ route('postLogin') }}" method="POST">
                @csrf

                {{-- Username --}}
                <div class="mb-5">
                    <label class="block text-sm text-gray-400 mb-2">Username</label>
                    <input
                        type="text"
                        name="username"
                        value="{{ old('username') }}"
                        placeholder="Masukkan username"
                        class="w-full bg-gray-800 border {{ $errors->has('username') ? 'border-red-500' : 'border-gray-700' }}
                               text-white rounded-xl px-4 py-3 text-sm
                               focus:outline-none focus:border-blue-500 transition"
                    >
                    @error('username')
                        <p class="text-red-400 text-xs mt-1">{{ $message }}</p>
                    @enderror
                </div>

                {{-- Password --}}
                <div class="mb-6">
                    <label class="block text-sm text-gray-400 mb-2">Password</label>
                    <input
                        type="password"
                        name="password"
                        placeholder="Masukkan password"
                        class="w-full bg-gray-800 border border-gray-700 text-white rounded-xl px-4 py-3 text-sm
                               focus:outline-none focus:border-blue-500 transition"
                    >
                    @error('password')
                        <p class="text-red-400 text-xs mt-1">{{ $message }}</p>
                    @enderror
                </div>

                {{-- Submit --}}
                <button type="submit"
                        class="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold
                               py-3 rounded-xl transition text-sm">
                    Masuk
                </button>
            </form>

            {{-- Link Register --}}
            <p class="text-center text-gray-400 text-sm mt-6">
                Belum punya akun?
                <a href="{{ route('register') }}" class="text-blue-400 hover:text-blue-300">Daftar di sini</a>
            </p>

        </div>
    </div>

</body>
</html>
