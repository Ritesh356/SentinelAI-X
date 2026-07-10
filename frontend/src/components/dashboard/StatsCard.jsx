import { motion } from "framer-motion";

function StatsCard({
  title,
  value,
  unit = "",
  subtitle,
  icon,
  color = "text-blue-400",
}) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.03 }}
      transition={{ duration: 0.25 }}
      className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg"
    >
      <div className="absolute right-0 top-0 h-20 w-20 rounded-full bg-blue-500/10 blur-2xl"></div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{title}</p>
        <div className="text-slate-300">{icon}</div>
      </div>

      <h2 className={`mt-6 text-5xl font-bold ${color}`}>
        {value}
        {unit}
      </h2>

      <p className="mt-3 text-sm text-green-400">{subtitle}</p>
    </motion.div>
  );
}

export default StatsCard;