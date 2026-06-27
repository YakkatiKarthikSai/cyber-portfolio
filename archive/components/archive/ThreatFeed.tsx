"use client";

import { motion } from "framer-motion";
import {
  ShieldAlert,
  Bug,
  Globe2,
  Skull,
  ShieldCheck,
  Radar,
} from "lucide-react";

const threats = [
  {
    title: "Critical CVE Published",
    source: "NVD",
    severity: "CRITICAL",
    time: "2 mins ago",
    color: "text-red-500",
    icon: ShieldAlert,
    description:
      "New remote code execution vulnerability affecting enterprise applications.",
  },

  {
    title: "Phishing Campaign",
    source: "Microsoft Defender",
    severity: "HIGH",
    time: "6 mins ago",
    color: "text-yellow-400",
    icon: Globe2,
    description:
      "Large-scale phishing campaign targeting Microsoft 365 credentials.",
  },

  {
    title: "Malware Hash Added",
    source: "VirusTotal",
    severity: "MEDIUM",
    time: "14 mins ago",
    color: "text-cyan-400",
    icon: Bug,
    description:
      "New malware indicators uploaded to global threat intelligence feeds.",
  },

  {
    title: "APT Activity Detected",
    source: "MITRE ATT&CK",
    severity: "HIGH",
    time: "21 mins ago",
    color: "text-purple-400",
    icon: Skull,
    description: "Suspicious activity matching known APT behavior patterns.",
  },

  {
    title: "IOC Feed Updated",
    source: "Threat Intelligence",
    severity: "INFO",
    time: "31 mins ago",
    color: "text-green-400",
    icon: ShieldCheck,
    description: "Indicators of Compromise synchronized successfully.",
  },
];

export default function ThreatFeed() {
  return (
    <section id="threat-feed" className="max-w-7xl mx-auto py-24 px-6">
      <div className="flex justify-between items-center mb-14">
        <div>
          <p className="text-green-400 uppercase tracking-[0.35em] text-sm">
            Threat Intelligence
          </p>

          <h2 className="text-5xl font-black mt-4">Live Threat Feed</h2>

          <p className="text-slate-400 mt-4">
            Simulated enterprise threat intelligence dashboard.
          </p>
        </div>

        <div className="glow-card p-5 flex items-center gap-4">
          <Radar className="text-green-400 animate-pulse" size={34} />

          <div>
            <p className="metric-title">FEED STATUS</p>

            <h3 className="text-green-400 font-bold">LIVE</h3>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {threats.map((threat, index) => {
          const Icon = threat.icon;

          return (
            <motion.div
              key={threat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              viewport={{ once: true }}
              className="
              glow-card
              p-6
              hover:border-green-400/40
              transition-all
              duration-300
              "
            >
              <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6">
                <div className="flex items-start gap-5">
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
                    <Icon size={28} className={threat.color} />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold">{threat.title}</h3>

                    <p className="text-slate-400 mt-2">{threat.description}</p>

                    <div className="flex gap-6 mt-4 text-sm">
                      <span className="text-cyan-400">
                        Source: {threat.source}
                      </span>

                      <span className="text-slate-500">{threat.time}</span>
                    </div>
                  </div>
                </div>

                <div
                  className={`
                  px-5
                  py-2
                  rounded-full
                  font-bold
                  border

                  ${
                    threat.severity === "CRITICAL"
                      ? "text-red-500 border-red-500/30 bg-red-500/10"
                      : threat.severity === "HIGH"
                        ? "text-yellow-400 border-yellow-400/30 bg-yellow-400/10"
                        : threat.severity === "MEDIUM"
                          ? "text-cyan-400 border-cyan-400/30 bg-cyan-400/10"
                          : "text-green-400 border-green-400/30 bg-green-400/10"
                  }
                  `}
                >
                  {threat.severity}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Intelligence Summary */}

      <div className="grid md:grid-cols-4 gap-6 mt-10">
        <div className="glow-card p-6 text-center">
          <h2 className="metric-value">1,248</h2>

          <p className="metric-title mt-2">IOC Indicators</p>
        </div>

        <div className="glow-card p-6 text-center">
          <h2 className="metric-value">126</h2>

          <p className="metric-title mt-2">CVEs Monitored</p>
        </div>

        <div className="glow-card p-6 text-center">
          <h2 className="metric-value">24/7</h2>

          <p className="metric-title mt-2">Feed Updates</p>
        </div>

        <div className="glow-card p-6 text-center">
          <h2 className="text-3xl font-black text-green-400">LIVE</h2>

          <p className="metric-title mt-2">Intelligence</p>
        </div>
      </div>

      {/* Sync Status */}

      <div className="glow-card mt-8 p-8">
        <div className="flex justify-between items-center flex-wrap gap-6">
          <div>
            <h2 className="text-2xl font-bold">
              Threat Intelligence Synchronization
            </h2>

            <p className="text-slate-400 mt-3">
              All intelligence feeds synchronized successfully.
            </p>
          </div>

          <div className="text-right">
            <h2 className="text-green-400 text-3xl font-black">100%</h2>

            <p className="metric-title">Synchronization Complete</p>
          </div>
        </div>

        <div className="mt-8">
          <div className="w-full h-4 rounded-full bg-slate-800 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 2 }}
              viewport={{ once: true }}
              className="h-full bg-gradient-to-r from-green-400 via-cyan-400 to-purple-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
