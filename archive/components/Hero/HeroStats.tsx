"use client";

import { motion } from "framer-motion";
import { FolderGit2, Award, Shield } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const stats = [
  {
    icon: FolderGit2,
    value: "08+",
    label: "Featured Projects",
    color: "text-cyan-400",
  },
  {
    icon: FaGithub,
    value: "25+",
    label: "GitHub Repositories",
    color: "text-purple-400",
  },
  {
    icon: Award,
    value: "04",
    label: "Certifications",
    color: "text-yellow-400",
  },
  {
    icon: Shield,
    value: "2+",
    label: "Years Learning",
    color: "text-green-400",
  },
];

export default function HeroStats() {
  return (
    <div className="mt-14 grid grid-cols-2 gap-5 lg:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <motion.div
            key={stat.label}
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.5 + index * 0.1,
              duration: 0.4,
            }}
            whileHover={{
              y: -6,
            }}
            className="
              group
              rounded-2xl
              border
              border-slate-800
              bg-[#0F172A]
              p-5
              transition-all
              duration-300
              hover:border-cyan-500/40
              hover:shadow-[0_0_30px_rgba(56,189,248,.12)]
            "
          >
            <Icon className={`${stat.color} mb-5`} size={30} />

            <h3 className="text-3xl font-bold">{stat.value}</h3>

            <p
              className="
              mt-2
              text-sm
              text-slate-400
              leading-6
              "
            >
              {stat.label}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
