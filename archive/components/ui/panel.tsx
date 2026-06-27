"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PanelProps {
  children: ReactNode;
  className?: string;
}

export default function Panel({ children, className = "" }: PanelProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.45,
      }}
      className={`
        relative
        overflow-hidden
        rounded-3xl
        border
        border-[#1B2A45]
        bg-[#0B1220]
        p-7
        shadow-[0_0_0_1px_rgba(255,255,255,.02),0_20px_60px_rgba(0,0,0,.45)]
        hover:border-cyan-500/40
        hover:shadow-[0_0_40px_rgba(0,212,255,.08)]
        transition-all
        duration-300
        ${className}
      `}
    >
      {/* Background Glow */}

      <div
        className="
        absolute
        inset-0
        opacity-[0.04]
        bg-[radial-gradient(circle_at_top_right,#00D4FF,transparent_45%)]
        pointer-events-none
        "
      />

      {/* Grid */}

      <div
        className="
        absolute
        inset-0
        opacity-[0.03]
        bg-[linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)]
        bg-[size:30px_30px]
        "
      />

      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
