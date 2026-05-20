<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CuciMobil - Cuci Mobil Mudah & Cepat</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="bg-gray-950 text-white">

    {{-- Navbar --}}
    <nav class="border-b border-gray-800 px-6 py-4">
        <div class="max-w-5xl mx-auto flex items-center justify-between">
            <h1 class="text-xl font-bold text-white">🚗 CuciMobil</h1>
            <div class="flex items-center gap-3">
                <a href="{{ route('login') }}"
                   class="text-sm text-gray-400 hover:text-white transition px-4 py-2 rounded-xl hover:bg-gray-800">
                    Masuk
                </a>
                <a href="{{ route('register') }}"
                   class="text-sm bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl transition">
                    Daftar
                </a>
            </div>
        </div>
    </nav>

    {{-- Hero --}}
    <section class="max-w-5xl mx-auto px-6 py-24 text-center">
        <div class="text-6xl mb-6">🚗</div>
        <h2 class="text-5xl font-bold text-white mb-4 leading-tight">
            Cuci Mobil<br>
            <span class="text-blue-400">Mudah & Cepat</span>
        </h2>
        <p class="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
            Pesan jadwal cuci mobil online, pantau status antrian secara realtime,
            dan konfirmasi pembayaran langsung via WhatsApp.
        </p>
        <div class="flex items-center justify-center gap-4">
            <a href="{{ route('register') }}"
               class="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-2xl transition text-sm">
                Mulai Pesan Sekarang
            </a>
            <a href="{{ route('login') }}"
               class="border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white
                      font-semibold px-8 py-4 rounded-2xl transition text-sm">
                Sudah Punya Akun
            </a>
        </div>
    </section>

    {{-- Fitur --}}
    <section class="max-w-5xl mx-auto px-6 py-16">
        <h3 class="text-2xl font-bold text-white text-center mb-12">Kenapa CuciMobil?</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div class="bg-gray-900 border border-gray-800 rounded-2xl p-6 text-center">
                <div class="text-4xl mb-4">📅</div>
                <h4 class="font-semibold text-white mb-2">Pesan Online</h4>
                <p class="text-gray-400 text-sm">
                    Pilih jadwal sesuai waktu kamu tanpa perlu telepon atau datang langsung.
                </p>
            </div>

            <div class="bg-gray-900 border border-gray-800 rounded-2xl p-6 text-center">
                <div class="text-4xl mb-4">🔴</div>
                <h4 class="font-semibold text-white mb-2">Pantau Antrian</h4>
                <p class="text-gray-400 text-sm">
                    Lihat status antrian secara realtime. Tahu kapan giliran mobilmu dicuci.
                </p>
            </div>

            <div class="bg-gray-900 border border-gray-800 rounded-2xl p-6 text-center">
                <div class="text-4xl mb-4">💬</div>
                <h4 class="font-semibold text-white mb-2">Bayar via WhatsApp</h4>
                <p class="text-gray-400 text-sm">
                    Konfirmasi pembayaran langsung ke admin via WhatsApp. Mudah dan cepat.
                </p>
            </div>

        </div>
    </section>

    {{-- CTA --}}
    <section class="max-w-5xl mx-auto px-6 py-16 text-center">
        <div class="bg-blue-950 border border-blue-800 rounded-3xl p-12">
            <h3 class="text-3xl font-bold text-white mb-4">Siap Cuci Mobil?</h3>
            <p class="text-blue-300 mb-8">Daftar sekarang dan buat jadwal pertamamu</p>
            <a href="{{ route('register') }}"
               class="inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold
                      px-8 py-4 rounded-2xl transition">
                Daftar Gratis
            </a>
        </div>
    </section>

    {{-- Footer --}}
    <footer class="border-t border-gray-800 px-6 py-8 text-center">
        <p class="text-gray-500 text-sm">© {{ date('Y') }} CuciMobil. All rights reserved.</p>
    </footer>

</body>
</html>
