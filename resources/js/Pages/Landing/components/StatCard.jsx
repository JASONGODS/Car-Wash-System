import { motion } from 'framer-motion';
import CountUp from 'react-countup';

export default function StatCard({ end, suffix, label, icon, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12, duration: 0.6 }}
      viewport={{ once: true }}
      className="stat-box rounded-2xl p-7 text-center"
    >
      <div className="text-3xl mb-3">{icon}</div>
      <div className="text-4xl font-black text-amber-400 mb-1">
        <CountUp end={end} duration={3} enableScrollSpy scrollSpyOnce />{suffix}
      </div>
      <p className="text-gray-500 text-xs font-medium tracking-wide">{label}</p>
    </motion.div>
  );
}