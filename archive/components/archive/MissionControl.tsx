"use client";

import { motion } from "framer-motion";

import {
  Target,
  Rocket,
  BookOpen,
  Trophy,
  CheckCircle2,
  Brain,
  Shield,
  Terminal,
} from "lucide-react";

const missions = [
  {
    title: "Become SOC Analyst",
    progress: 82,
    icon: Shield,
    color: "text-green-400",
  },

  {
    title: "Master Blue Team",
    progress: 74,
    icon: Target,
    color: "text-cyan-400",
  },

  {
    title: "Security Automation",
    progress: 63,
    icon: Terminal,
    color: "text-purple-400",
  },

  {
    title: "Threat Hunting",
    progress: 70,
    icon: Brain,
    color: "text-yellow-400",
  },
];

const roadmap = [
  "Complete Google Cybersecurity Certificate",
  "Complete Cisco CyberOps",
  "Learn Splunk & Microsoft Sentinel",
  "Build ThreatLens XDR",
  "Master DFIR & Threat Hunting",
  "Crack SOC Analyst Internship",
];

export default function MissionControl() {
  return (
    <section id="mission" className="max-w-7xl mx-auto py-24 px-6">
      <div className="text-center mb-14">
        <p className="text-green-400 uppercase tracking-[0.35em] text-sm">
          Mission Control
        </p>

        <h2 className="text-5xl font-black mt-4">Cyber Mission Center</h2>

        <p className="text-slate-400 mt-4">
          Current objectives, roadmap and cybersecurity goals.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* LEFT */}

        <div className="space-y-6">
          {missions.map((mission, index) => {
            const Icon = mission.icon;

            return (
              <motion.div
                key={mission.title}
                initial={{
                  opacity: 0,
                  x: -40,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                viewport={{
                  once: true,
                }}
                className="glow-card p-6"
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div
                      className="
                      w-14
                      h-14
                      rounded-xl
                      bg-green-500/10
                      border
                      border-green-500/20
                      flex
                      items-center
                      justify-center
                      "
                    >
                      <Icon size={26} className={mission.color} />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold">{mission.title}</h3>

                      <p className="text-slate-400">Mission Progress</p>
                    </div>
                  </div>

                  <span className={`${mission.color} font-bold`}>
                    {mission.progress}%
                  </span>
                </div>

                <div className="mt-6">
                  <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
                    <motion.div
                      initial={{
                        width: 0,
                      }}
                      whileInView={{
                        width: `${mission.progress}%`,
                      }}
                      transition={{
                        duration: 1.2,
                      }}
                      viewport={{
                        once: true,
                      }}
                      className="h-full bg-gradient-to-r from-green-400 via-cyan-400 to-purple-500"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* RIGHT */}

        <motion.div
          initial={{
            opacity: 0,
            x: 40,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          viewport={{
            once: true,
          }}
          className="glow-card p-8"
        >
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-black">2026 Roadmap</h2>

              <p className="text-slate-400 mt-2">Current learning objectives</p>
            </div>

            <Rocket size={42} className="text-green-400" />
          </div>

          <div className="space-y-5">
            {roadmap.map((item) => (
              <div key={item} className="flex items-center gap-4">
                <CheckCircle2 size={20} className="text-green-400" />

                <span className="text-slate-300">{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-white/10 pt-8">
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <BookOpen className="mx-auto text-cyan-400" size={34} />

                <h2 className="metric-value mt-3">300+</h2>

                <p className="metric-title">Learning Hours</p>
              </div>

              <div className="text-center">
                <Trophy className="mx-auto text-yellow-400" size={34} />

                <h2 className="metric-value mt-3">08+</h2>

                <p className="metric-title">Major Projects</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* STATUS */}

      <div className="glow-card mt-10 p-8">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
          <div>
            <p className="metric-title">CURRENT MISSION</p>

            <h2 className="text-3xl font-black text-green-400 mt-3">
              Become a SOC Analyst
            </h2>

            <p className="text-slate-400 mt-4 max-w-2xl">
              Continuously improving Blue Team knowledge, building enterprise
              cybersecurity projects, completing professional certifications,
              and preparing for Security Operations Center roles.
            </p>
          </div>

          <div className="text-center">
            <Target size={60} className="mx-auto text-green-400" />

            <h2 className="text-green-400 text-4xl font-black mt-4">ACTIVE</h2>

            <p className="metric-title">Mission Status</p>
          </div>
        </div>
      </div>
    </section>
  );
}
