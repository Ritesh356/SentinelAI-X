import { motion } from "framer-motion";

function PlantObject({
  icon,
  title,
  color,
  top,
  left,
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      className={`absolute ${color} w-28 h-28 rounded-xl shadow-lg flex flex-col items-center justify-center cursor-pointer`}
      style={{
        top,
        left,
      }}
    >
      <div className="text-white">
        {icon}
      </div>

      <p className="text-xs text-white mt-2">
        {title}
      </p>
    </motion.div>
  );
}

export default PlantObject;