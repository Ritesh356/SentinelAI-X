import { motion } from "framer-motion";

function HazardZone() {
  return (
    <motion.div
      animate={{
        opacity: [0.3, 1, 0.3],
      }}
      transition={{
        repeat: Infinity,
        duration: 1,
      }}
      className="absolute top-[180px] left-[420px] w-48 h-48 rounded-full bg-red-500/40 border-4 border-red-500"
    />
  );
}

export default HazardZone;