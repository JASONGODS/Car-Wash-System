import { motion } from 'framer-motion';
import { navLinks } from '../data/landing.data';

export default function Navbar({ scrollTo }) {
  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed w-full z-50 glass-nav border-b border-white/[0.05]"
    >
      <div className="max-w-7xl mx-auto px-6 py-3.5 flex justify-between items-center">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500 flex items-center justify-center font-black text-[#0a0f1e] text-base">C</div>
          <div>
            <span className="font-black text-white text-base tracking-tight">Cuci</span>
            <span className="font-black text-amber-400 text-base tracking-tight">Mobil</span>
            <div className="text-[9px] text-gray-500 uppercase tracking-widest -mt-0.5 font-medium">Premium Car Wash</div>
          </div>
        </div>
        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <button key={link.id} onClick={() => scrollTo(link.id)} className="nav-btn">
              {link.label}
            </button>
          ))}
        </div>
        <button onClick={() => scrollTo('kontak')} className="btn-gold px-5 py-2.5 rounded-xl text-sm font-bold">
          Hubungi Kami
        </button>
      </div>
    </motion.nav>
  );
}