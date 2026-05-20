import { navLinks } from '../data/landing.data';

export default function Footer({ scrollTo }) {
  return (
    <footer className="border-t border-white/[0.05] bg-[#070b18] pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/[0.05]">

          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center font-black text-[#0a0f1e] text-lg">C</div>
              <div>
                <h3 className="font-black text-lg text-white">Cuci<span className="text-amber-400">Mobil</span></h3>
                <p className="text-[10px] uppercase tracking-[0.25em] text-gray-500">Premium Car Wash</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Layanan cuci mobil premium dengan sistem modern, booking online, antrian realtime, dan pelayanan profesional.
            </p>
          </div>

          <div className="lg:mx-auto">
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-wider">Navigasi</h4>
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <button key={link.id} onClick={() => scrollTo(link.id)} className="text-gray-400 hover:text-amber-400 text-sm text-left transition">
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-wider">Jam Operasional</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex justify-between"><span>Senin - Jumat</span><span>08:00 - 21:00</span></div>
              <div className="flex justify-between"><span>Sabtu</span><span>08:00 - 22:00</span></div>
              <div className="flex justify-between"><span>Minggu</span><span>09:00 - 20:00</span></div>
            </div>
          </div>

          <div className="lg:mx-auto">
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-wider">Kontak</h4>
            <div className="space-y-4 text-sm text-gray-400">
              <p>📍 Tanjungpinang, Indonesia</p>
              <p>📞 +62 899-2048-915</p>
              <p>✉️ support@cucimobil.com</p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">© {new Date().getFullYear()} CuciMobil. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-gray-500">
            <button className="hover:text-amber-400 transition">Privacy Policy</button>
            <button className="hover:text-amber-400 transition">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
}