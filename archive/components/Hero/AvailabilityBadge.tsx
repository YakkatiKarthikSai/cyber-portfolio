"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Circle } from "lucide-react";

export default function AvailabilityBadge() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -10,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: 0.2,
        duration: 0.5,
      }}
      className="
      inline-flex
      items-center
      gap-3
      rounded-full
      border
      border-emerald-500/20
      bg-emerald-500/10
      px-5
      py-2.5
      "
    >
      <Circle
        size={10}
        fill="#22c55e"
        className="text-emerald-400 animate-pulse"
      />

      <span
        className="
        text-sm
        font-medium
        text-emerald-400
        "
      >
        Available for Internships
      </span>

      <ShieldCheck size={18} className="text-cyan-400" />
    </motion.div>
  );
}
