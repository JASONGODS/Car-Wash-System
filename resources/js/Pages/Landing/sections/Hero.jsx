import { motion } from 'framer-motion';
import IMG_HERO from '@/assets/wash2.jpg';

export default function Hero({ scrollTo }) {
  return (
    <section id="beranda" className="relative min-h-screen flex items-center px-6 overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${IMG_HERO})` }} />
      <div className="absolute inset-0 hero-vignette" />
      <div className="absolute bottom-0 left-0 right-0 h-48 hero-bottom-fade" />
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-amber-500/6 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full pt-28 pb-20 pl-6 md:pl-16 lg:pl-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="hero-badge">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            CUCIMOBIL — Premium Car Wash Service
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl font-black leading-[1.06] tracking-tight max-w-2xl mb-6"
        >
          Cuci Mobil<br />
          <span className="italic text-amber-400 glow-gold">Terpercaya</span>{" "}&{" "}
          Profesional
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="text-gray-300/80 text-lg max-w-md mb-10 leading-relaxed font-light"
        >
          Pesan jadwal online, pantau antrian secara realtime, dan nikmati layanan premium untuk mobil kesayanganmu.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 2, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-wrap gap-3"
        >
          <button onClick={() => scrollTo('layanan')} className="btn-gold px-8 py-4 rounded-2xl text-base font-bold">Lihat Layanan →</button>
          <button onClick={() => scrollTo('tentang')} className="btn-outline px-8 py-4 rounded-2xl text-base font-semibold text-white">Tentang Kami</button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="mt-14 flex flex-wrap gap-10"
        >
          {[
            { val: "1200+", label: "Mobil Dicuci" },
            { val: "800+", label: "Pelanggan Aktif" },
            { val: "4.9★", label: "Rating Kepuasan" },
          ].map((s, i) => (
            <div key={i} className="flex flex-col">
              <span className="text-2xl font-black text-amber-400">{s.val}</span>
              <span className="text-xs text-gray-500 font-medium mt-0.5">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-10 right-12 hidden md:flex flex-col items-center gap-2">
        <span className="text-[10px] text-gray-600 uppercase tracking-widest">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-amber-500/40 to-transparent scroll-line" />
      </div>
    </section>
  );
}