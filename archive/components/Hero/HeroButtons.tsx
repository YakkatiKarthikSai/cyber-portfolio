"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function HeroButtons() {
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
        delay: 0.4,
        duration: 0.6,
      }}
      className="
      mt-10
      flex
      flex-wrap
      gap-4
      "
    >
      {/* View Projects */}

      <a
        href="#projects"
        className="
        group
        inline-flex
        items-center
        gap-3
        rounded-xl
        bg-cyan-500
        px-6
        py-4
        font-semibold
        text-black
        transition-all
        duration-300
        hover:bg-cyan-400
        hover:shadow-[0_0_30px_rgba(34,211,238,.35)]
        "
      >
        View Projects
        <ArrowRight
          size={18}
          className="
          transition-transform
          group-hover:translate-x-1
          "
        />
      </a>

      {/* Resume */}

      <a
        href="/Karthik_Sai_Yakkati_Resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="
        inline-flex
        items-center
        gap-3
        rounded-xl
        border
        border-slate-700
        bg-[#0F172A]
        px-6
        py-4
        font-semibold
        text-white
        transition-all
        duration-300
        hover:border-cyan-500
        hover:bg-slate-900
        "
      >
        <Download size={18} />
        Resume
      </a>

      {/* GitHub */}

      <a
        href="https://github.com/YakkatiKarthikSai"
        target="_blank"
        rel="noopener noreferrer"
        className="
        inline-flex
        items-center
        gap-3
        rounded-xl
        border
        border-slate-700
        px-6
        py-4
        text-slate-300
        transition-all
        duration-300
        hover:border-white
        hover:text-white
        "
      >
        <FaGithub size={18} />
        GitHub
      </a>
    </motion.div>
  );
}
