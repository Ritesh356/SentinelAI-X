import { motion } from "framer-motion";

function RiskGauge() {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.8 }}
      className="bg-slate-900 rounded-2xl border border-slate-800 p-8 flex flex-col items-center"
    >
      <div className="relative w-56 h-56">
        <svg className="w-full h-full rotate-[-90deg]">
          <circle
            cx="112"
            cy="112"
            r="90"
            stroke="#1e293b"
            strokeWidth="16"
            fill="none"
          />

          <circle
            cx="112"
            cy="112"
            r="90"
            stroke="#ef4444"
            strokeWidth="16"
            fill="none"
            strokeDasharray="565"
            strokeDashoffset="80"
            strokeLinecap="round"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h1 className="text-6xl font-bold text-red-500">
            86%
          </h1>

          <p className="text-gray-400">
            HIGH RISK
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default RiskGauge;