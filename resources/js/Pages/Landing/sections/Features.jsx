import { motion } from 'framer-motion';
import SectionTag from '../components/SectionTag';
import FeatureCard from '../components/FeatureCard';
import { features } from '../data/landing.data';

export default function Features() {
  return (
    <section id="keunggulan" className="section-offset max-w-6xl mx-auto px-6 py-24">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }} className="mb-14">
        <SectionTag label="Keunggulan" />
        <h2 className="text-4xl font-black tracking-tight max-w-md">
          Kenapa Pilih <span className="text-amber-400">CuciMobil?</span>
        </h2>
        <div className="line-gold" style={{ margin: "14px 0" }} />
        <p className="text-gray-500 text-sm max-w-sm leading-relaxed">Platform cuci mobil modern yang dirancang untuk pengalaman terbaik Anda.</p>
      </motion.div>
      <div className="grid md:grid-cols-3 gap-5">
        {features.map((f, i) => (
          <FeatureCard key={i} {...f} index={i} />
        ))}
      </div>
    </section>
  );
}