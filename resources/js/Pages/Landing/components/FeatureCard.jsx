import { motion } from 'framer-motion';

export default function FeatureCard({ icon, title, desc, border, iconBg, accent, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      className={`card-hover glass-card border ${border} rounded-3xl p-8`}
    >
      <div className={`w-14 h-14 ${iconBg} rounded-2xl flex items-center justify-center text-3xl mb-5 border ${border}`}>
        {icon}
      </div>
      <h4 className="font-bold text-white text-lg mb-2">{title}</h4>
      <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
      <div className={`mt-5 text-xs font-bold ${accent} flex items-center gap-1.5`}>
        Pelajari lebih lanjut <span>→</span>
      </div>
    </motion.div>
  );
}