import { motion } from 'framer-motion';
import SectionTag from '../components/SectionTag';
import TestimonialCard from '../components/TestimonialCard';
import { testimonials } from '../data/landing.data';

export default function Testimonials() {
  return (
    <section id="portofolio" className="section-offset max-w-7xl mx-auto px-6 py-24">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }} className="text-center mb-16">
        <SectionTag label="Testimoni" />
        <h2 className="text-4xl font-black tracking-tight">Apa Kata <span className="text-amber-400">Pelanggan?</span></h2>
        <div className="line-gold" />
      </motion.div>
      <div className="grid md:grid-cols-3 gap-5">
        {testimonials.map((t, i) => (
          <TestimonialCard key={i} {...t} index={i} />
        ))}
      </div>
    </section>
  );
}