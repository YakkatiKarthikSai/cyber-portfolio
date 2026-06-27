"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Shield,
  Target,
  Rocket,
  MapPin,
  Briefcase,
} from "lucide-react";

import Section from "../layout/Section";

const details = [
  {
    icon: GraduationCap,
    title: "Education",
    value: "B.Tech CSE (Cyber Security)",
  },
  {
    icon: Shield,
    title: "Specialization",
    value: "Blue Team & Security Engineering",
  },
  {
    icon: Target,
    title: "Current Focus",
    value: "Next.js • Python • SOC Tools",
  },
  {
    icon: Rocket,
    title: "Career Goal",
    value: "Cybersecurity Engineer",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "India",
  },
  {
    icon: Briefcase,
    title: "Availability",
    value: "Open for Internships",
  },
];

export default function About() {
  return (
    <Section id="about">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm font-semibold">
          Operator Profile
        </p>

        <h2 className="text-5xl font-bold mt-4">About Me</h2>

        <p className="mt-6 max-w-3xl leading-8 text-slate-400">
          I am a Computer Science Engineering student specializing in Cyber
          Security. My interests lie in Blue Team operations, secure software
          development, automation, and building modern cybersecurity
          applications that solve real-world problems.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-14">
          {details.map((item) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                whileHover={{ y: -6 }}
                className="
                  rounded-2xl
                  border
                  border-slate-800
                  bg-[#0F172A]
                  p-6
                  hover:border-cyan-500/40
                  transition-all
                "
              >
                <Icon className="text-cyan-400" size={30} />

                <h3 className="mt-5 font-bold text-xl">{item.title}</h3>

                <p className="mt-3 text-slate-400 leading-7">{item.value}</p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </Section>
  );
}
