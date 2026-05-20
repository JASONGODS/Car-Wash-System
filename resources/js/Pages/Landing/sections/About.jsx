import { motion } from 'framer-motion';
import SectionTag from '../components/SectionTag';
import IMG_HEROSS from '@/assets/wash1.jpg';

export default function About() {
  return (
    <section id="tentang" className="section-offset max-w-6xl mx-auto px-6 py-24">
      <div className="grid md:grid-cols-2 gap-14 items-center">
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
          <SectionTag label="Tentang Kami" />
          <h2 className="text-4xl font-black tracking-tight mb-5">
            Platform Cuci Mobil <span className="text-amber-400">Paling Modern</span>
          </h2>
          <p className="text-gray-400 leading-relaxed mb-5 text-sm">
            CuciMobil hadir sebagai solusi digital untuk memudahkan masyarakat menikmati layanan cuci mobil premium tanpa harus antri lama.
          </p>
          <p className="text-gray-400 leading-relaxed text-sm">
            Dengan sistem pemesanan online, pelacakan antrian live, dan pembayaran digital yang mudah — pengalaman cuci mobil Anda akan menjadi jauh lebih menyenangkan.
          </p>
          <div className="mt-8 flex gap-8">
            {[{ v: "5+", l: "Tahun Pengalaman" }, { v: "15+", l: "Teknisi Bersertifikat" }].map((item, i) => (
              <div key={i}>
                <div className="text-3xl font-black text-amber-400">{item.v}</div>
                <div className="text-xs text-gray-500 mt-0.5">{item.l}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden h-72"
          style={{ backgroundImage: `url(${IMG_HEROSS})`, backgroundSize: "cover", backgroundPosition: "center" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-[#0a0f1e]/60 rounded-3xl" />
          <div className="absolute bottom-5 left-5 right-5 glass-card border border-amber-500/20 rounded-2xl px-5 py-3 flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center text-xl">🏆</div>
            <div>
              <div className="font-bold text-sm text-white">Best Car Wash 2024</div>
              <div className="text-xs text-gray-400">Penghargaan layanan terbaik</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}