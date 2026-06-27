"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Award,
  Lock,
  GraduationCap,
  Target,
  BookOpen,
} from "lucide-react";

const certifications = [
  {
    name: "Google Cybersecurity Professional",
    provider: "Google",
    status: "Completed",
    progress: 100,
    color: "text-green-400",
    icon: ShieldCheck,
  },
  {
    name: "Cisco CyberOps Associate",
    provider: "Cisco",
    status: "In Progress",
    progress: 75,
    color: "text-cyan-400",
    icon: Lock,
  },
  {
    name: "CompTIA Security+",
    provider: "CompTIA",
    status: "Learning",
    progress: 45,
    color: "text-yellow-400",
    icon: Award,
  },
  {
    name: "Blue Team Level 1",
    provider: "Security Blue Team",
    status: "Planned",
    progress: 15,
    color: "text-purple-400",
    icon: Target,
  },
];

export default function CertificationTracker() {
  return (
    <section className="max-w-7xl mx-auto py-24 px-6">
      <div className="text-center mb-14">
        <p className="text-green-400 tracking-[0.3em] uppercase text-sm">
          Professional Development
        </p>

        <h2 className="text-5xl font-black mt-4">Certification Tracker</h2>

        <p className="text-slate-400 mt-5">
          Current certifications and learning roadmap.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {certifications.map((cert, index) => {
          const Icon = cert.icon;

          return (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              className="glow-card p-8"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center">
                    <Icon size={28} className={cert.color} />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold">{cert.name}</h3>

                    <p className="text-slate-400">{cert.provider}</p>
                  </div>
                </div>

                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold ${cert.color}`}
                >
                  {cert.status}
                </span>
              </div>

              <div className="mt-8">
                <div className="flex justify-between mb-3">
                  <span className="text-slate-400">Progress</span>

                  <span className={cert.color}>{cert.progress}%</span>
                </div>

                <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{
                      width: `${cert.progress}%`,
                    }}
                    transition={{
                      duration: 1.2,
                    }}
                    viewport={{ once: true }}
                    className="h-full bg-gradient-to-r from-green-400 via-cyan-400 to-purple-500"
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* SUMMARY */}

      <div className="grid md:grid-cols-4 gap-6 mt-12">
        <div className="glow-card p-6 text-center">
          <ShieldCheck size={34} className="mx-auto text-green-400" />

          <h2 className="metric-value mt-4">4</h2>

          <p className="metric-title">Certifications</p>
        </div>

        <div className="glow-card p-6 text-center">
          <GraduationCap size={34} className="mx-auto text-cyan-400" />

          <h2 className="metric-value mt-4">220+</h2>

          <p className="metric-title">Learning Hours</p>
        </div>

        <div className="glow-card p-6 text-center">
          <BookOpen size={34} className="mx-auto text-yellow-400" />

          <h2 className="metric-value mt-4">Active</h2>

          <p className="metric-title">Learning Status</p>
        </div>

        <div className="glow-card p-6 text-center">
          <Award size={34} className="mx-auto text-purple-400" />

          <h2 className="metric-value mt-4">100%</h2>

          <p className="metric-title">Commitment</p>
        </div>
      </div>
    </section>
  );
}
