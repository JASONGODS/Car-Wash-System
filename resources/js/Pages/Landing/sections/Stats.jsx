import { motion } from 'framer-motion';
import SectionTag from '../components/SectionTag';
import StatCard from '../components/StatCard';
import { stats } from '../data/landing.data';

export default function Stats() {
  return (
    <section id="layanan" className="section-offset max-w-7xl mx-auto px-6 py-24">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }} className="text-center mb-14">
        <SectionTag label="Layanan Kami" />
        <h2 className="text-4xl font-black tracking-tight">Angka yang <span className="text-amber-400">Bicara</span></h2>
        <div className="line-gold" />
      </motion.div>
      <div className="grid md:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <StatCard key={i} {...s} index={i} />
        ))}
      </div>
    </section>
  );
}