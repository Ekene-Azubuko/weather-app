import { motion } from "framer-motion";
import type { PropsWithChildren } from "react";

interface WeatherCardProps extends PropsWithChildren {
  className?: string;
}

export default function WeatherCard({ className = "", children }: WeatherCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.25)" }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className={`surface-card rounded-3xl p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}
