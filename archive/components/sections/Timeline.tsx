"use client";

import { motion } from "framer-motion";
import { GraduationCap, Shield, Code2, Briefcase } from "lucide-react";

import Section from "../layout/Section";

const timeline = [
  {
    year: "2024",
    icon: GraduationCap,
    title: "Started B.Tech",
    description:
      "Started Computer Science Engineering with specialization in Cyber Security.",
  },
  {
    year: "2025",
    icon: Shield,
    title: "Google Cybersecurity",
    description:
      "Completed cybersecurity learning and started building security-focused projects.",
  },
  {
    year: "2025",
    icon: Code2,
    title: "ThreatLens XDR",
    description:
      "Built an AI-powered SOC dashboard using Next.js and TypeScript.",
  },
  {
    year: "2026",
    icon: Briefcase,
    title: "Career Goal",
    description:
      "Seeking internships and opportunities as a Cybersecurity Developer.",
  },
];

export default function Timeline() {
  return (
    <Section id="timeline">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm font-semibold">
          Journey
        </p>

        <h2 className="text-5xl font-bold mt-4">Career Timeline</h2>

        <div className="relative mt-16">
          {/* Vertical Line */}
          <div className="absolute left-5 top-0 h-full w-[2px] bg-slate-700" />

          <div className="space-y-10">
            {timeline.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  whileHover={{ x: 8 }}
                  className="relative flex gap-6"
                >
                  <div
                    className="
                    relative
                    z-10
                    w-10
                    h-10
                    rounded-full
                    bg-cyan-500
                    flex
                    items-center
                    justify-center
                    "
                  >
                    <Icon size={18} className="text-black" />
                  </div>

                  <div
                    className="
                    flex-1
                    rounded-2xl
                    border
                    border-slate-800
                    bg-[#0F172A]
                    p-6
                    "
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="text-xl font-bold">{item.title}</h3>

                      <span className="text-cyan-400 font-semibold">
                        {item.year}
                      </span>
                    </div>

                    <p className="mt-4 text-slate-400 leading-7">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
