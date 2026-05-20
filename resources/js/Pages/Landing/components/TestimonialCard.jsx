import { motion } from 'framer-motion';

export default function TestimonialCard({ name, role, quote, avatar, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      className="card-hover glass-card border border-white/[0.06] rounded-3xl p-8 relative overflow-hidden"
    >
      <div className="quote-mark">"</div>
      <div className="flex gap-0.5 mb-4 relative z-10">
        {[...Array(5)].map((_, j) => <span key={j} className="text-amber-400 text-sm">★</span>)}
      </div>
      <p className="text-gray-300 text-sm leading-relaxed mb-6 italic relative z-10">"{quote}"</p>
      <div className="flex items-center gap-3 relative z-10">
        <img src={avatar} alt={name} className="w-10 h-10 rounded-full avatar-ring" />
        <div>
          <h4 className="font-bold text-white text-sm">{name}</h4>
          <span className="text-gray-500 text-xs">{role}</span>
        </div>
      </div>
    </motion.div>
  );
}