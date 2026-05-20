import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import SectionTag from '../components/SectionTag';
import IMG_HEROS from '@/assets/wash.png';

export default function CTA() {
  return (
    <section id="kontak" className="section-offset max-w-7xl mx-auto px-6 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}
        className="relative rounded-3xl overflow-hidden"
        style={{ backgroundImage: `url(${IMG_HEROS})`, backgroundSize: "cover", backgroundPosition: "center top" }}
      >
        <div className="absolute inset-0 cta-overlay" />
        <div className="relative z-10 px-12 py-20 max-w-2xl">
          <SectionTag label="Bergabung Sekarang" />
          <h3 className="text-4xl md:text-5xl font-black mb-4 tracking-tight leading-tight">
            Siap Cuci Mobil <span className="text-amber-400 italic">Hari Ini?</span>
          </h3>
          <p className="text-gray-300/70 mb-8 text-base font-light leading-relaxed">
            Bergabung bersama 800+ pelanggan yang sudah merasakan layanan premium kami.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href={route('register')} className="btn-gold px-8 py-4 rounded-2xl text-base font-bold">Daftar Gratis Sekarang →</Link>
            <Link href={route('login')} className="btn-outline px-8 py-4 rounded-2xl text-base font-semibold text-white">Masuk ke Akun</Link>
          </div>
          <p className="mt-5 text-gray-600 text-xs">Tidak diperlukan kartu kredit • Gratis untuk fitur dasar</p>
        </div>
      </motion.div>
    </section>
  );
}