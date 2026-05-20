import { motion } from 'framer-motion';
import SectionTag from '../components/SectionTag';
import { steps } from '../data/landing.data';

export default function HowItWorks() {
  return (
    <section id="cara-kerja" className="section-offset max-w-7xl mx-auto px-6 py-24">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }} className="text-center mb-16">
        <SectionTag label="Cara Kerja" />
        <h2 className="text-4xl font-black tracking-tight">3 Langkah <span className="text-amber-400">Mudah</span></h2>
        <div className="line-gold" />
      </motion.div>
      <div className="grid md:grid-cols-3 gap-8 relative">
        <div className="hidden md:block absolute top-5 left-[calc(16.6%+20px)] right-[calc(16.6%+20px)] h-px bg-gradient-to-r from-transparent via-amber-500/25 to-transparent" />
        {steps.map((item, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15, duration: 0.7 }} viewport={{ once: true }} className="text-center relative">
            <div className="step-dot mx-auto">{item.num}</div>
            <div className="step-num">{item.step}</div>
            <h4 className="font-bold text-white text-lg mb-2 -mt-2">{item.title}</h4>
            <p className="text-gray-500 text-sm leading-relaxed px-6">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}