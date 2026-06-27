"use client";

import { motion } from "framer-motion";

import {
  Shield,
  Activity,
  Server,
  AlertTriangle,
  Globe2,
  Radar,
  Cpu,
  HardDrive,
} from "lucide-react";

const metrics = [
  {
    title: "Security Score",
    value: "98%",
    color: "text-green-400",
    icon: Shield,
    status: "Excellent",
  },
  {
    title: "Active Threats",
    value: "03",
    color: "text-red-400",
    icon: AlertTriangle,
    status: "Monitored",
  },
  {
    title: "Endpoints",
    value: "248",
    color: "text-cyan-400",
    icon: Server,
    status: "Protected",
  },
  {
    title: "SOC Status",
    value: "ONLINE",
    color: "text-green-400",
    icon: Activity,
    status: "24/7",
  },
];

export default function SocDashboardPro() {
  return (
    <section id="dashboard" className="max-w-7xl mx-auto py-24 px-6">
      {/* HEADER */}

      <div className="flex justify-between items-center mb-14">
        <div>
          <p className="text-green-400 uppercase tracking-[0.35em] text-sm">
            Security Operations Center
          </p>

          <h2 className="text-5xl font-black mt-4">SOC Dashboard</h2>

          <p className="text-slate-400 mt-4">
            Enterprise Security Monitoring Platform
          </p>
        </div>

        <div
          className="
          glow-card
          px-6
          py-4
          flex
          items-center
          gap-4
          "
        >
          <Radar className="text-green-400 animate-pulse" size={32} />

          <div>
            <p className="metric-title">MONITORING</p>

            <h3 className="text-green-400 font-bold">ACTIVE</h3>
          </div>
        </div>
      </div>

      {/* TOP METRICS */}

      <div className="grid lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;

          return (
            <motion.div
              key={metric.title}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{
                once: true,
              }}
              className="glow-card p-6"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="metric-title">{metric.title}</p>

                  <h2 className={`text-4xl font-black mt-3 ${metric.color}`}>
                    {metric.value}
                  </h2>

                  <p className="text-slate-400 mt-2">{metric.status}</p>
                </div>

                <div
                  className="
                  w-14
                  h-14
                  rounded-xl
                  border
                  border-green-500/30
                  bg-green-500/10
                  flex
                  items-center
                  justify-center
                  "
                >
                  <Icon size={28} className={metric.color} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      {/* SECURITY ANALYTICS */}

      <div className="grid lg:grid-cols-3 gap-6 mt-8">
        {/* Security Score */}

        <div className="glow-card p-8">
          <div className="flex justify-between items-center">
            <div>
              <p className="metric-title">SECURITY SCORE</p>

              <h2 className="text-6xl font-black text-green-400 mt-4">98%</h2>

              <p className="text-slate-400 mt-3">
                Enterprise security posture is excellent.
              </p>
            </div>

            <Shield size={56} className="text-green-400" />
          </div>

          <div className="mt-8">
            <div className="w-full h-4 rounded-full bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "98%" }}
                transition={{ duration: 1.5 }}
                viewport={{ once: true }}
                className="h-full bg-gradient-to-r from-green-400 via-cyan-400 to-blue-500"
              />
            </div>
          </div>
        </div>

        {/* System Health */}

        <div className="glow-card p-8">
          <h3 className="text-2xl font-bold mb-8">System Health</h3>

          {/* CPU */}

          <div className="mb-6">
            <div className="flex justify-between mb-2">
              <div className="flex items-center gap-2">
                <Cpu size={18} className="text-cyan-400" />

                <span>CPU Usage</span>
              </div>

              <span className="text-green-400">32%</span>
            </div>

            <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "32%" }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="h-full bg-cyan-400"
              />
            </div>
          </div>

          {/* RAM */}

          <div className="mb-6">
            <div className="flex justify-between mb-2">
              <div className="flex items-center gap-2">
                <HardDrive size={18} className="text-purple-400" />

                <span>Memory</span>
              </div>

              <span className="text-purple-400">64%</span>
            </div>

            <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "64%" }}
                transition={{ duration: 1.2 }}
                viewport={{ once: true }}
                className="h-full bg-purple-500"
              />
            </div>
          </div>

          {/* Network */}

          <div>
            <div className="flex justify-between mb-2">
              <div className="flex items-center gap-2">
                <Globe2 size={18} className="text-green-400" />

                <span>Network</span>
              </div>

              <span className="text-green-400">91%</span>
            </div>

            <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "91%" }}
                transition={{ duration: 1.3 }}
                viewport={{ once: true }}
                className="h-full bg-green-400"
              />
            </div>
          </div>
        </div>

        {/* SOC Status */}

        <div className="glow-card p-8">
          <h3 className="text-2xl font-bold mb-8">SOC Status</h3>

          <div className="space-y-6">
            <div className="flex justify-between">
              <span className="text-slate-400">Threat Feed</span>

              <span className="text-green-400">CONNECTED</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-400">Firewall</span>

              <span className="text-green-400">ACTIVE</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-400">IDS / IPS</span>

              <span className="text-green-400">RUNNING</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-400">Endpoint Security</span>

              <span className="text-green-400">PROTECTED</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-400">Threat Intelligence</span>

              <span className="text-cyan-400">LIVE</span>
            </div>
          </div>
        </div>
      </div>
      {/* INCIDENTS & ALERTS */}

      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        {/* Recent Alerts */}

        <div className="glow-card p-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-bold">Recent Alerts</h3>

            <AlertTriangle size={28} className="text-red-400" />
          </div>

          <div className="space-y-5">
            {[
              {
                title: "Unauthorized Login Attempt",
                severity: "HIGH",
                time: "2 min ago",
                color: "text-red-400",
              },

              {
                title: "Port Scan Detected",
                severity: "MEDIUM",
                time: "8 min ago",
                color: "text-yellow-400",
              },

              {
                title: "Suspicious DNS Query",
                severity: "LOW",
                time: "14 min ago",
                color: "text-green-400",
              },

              {
                title: "Failed SSH Authentication",
                severity: "MEDIUM",
                time: "22 min ago",
                color: "text-yellow-400",
              },

              {
                title: "Privilege Escalation Attempt",
                severity: "CRITICAL",
                time: "37 min ago",
                color: "text-red-500",
              },
            ].map((alert) => (
              <div
                key={alert.title}
                className="
                border
                border-white/5
                rounded-xl
                p-5
                hover:border-green-500/30
                transition
                "
              >
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold">{alert.title}</h4>

                  <span className={`${alert.color} font-bold`}>
                    {alert.severity}
                  </span>
                </div>

                <p className="text-slate-500 mt-2">{alert.time}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Live Threat Feed */}

        <div className="glow-card p-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-bold">Live Threat Feed</h3>

            <Activity className="text-green-400 animate-pulse" size={26} />
          </div>

          <div className="space-y-4 font-mono text-sm">
            <div className="flex justify-between">
              <span className="text-red-400">CVE-2026-0147</span>

              <span className="text-slate-400">Critical</span>
            </div>

            <div className="flex justify-between">
              <span className="text-yellow-400">Phishing Campaign</span>

              <span className="text-slate-400">Active</span>
            </div>

            <div className="flex justify-between">
              <span className="text-cyan-400">IOC Feed Updated</span>

              <span className="text-slate-400">3 mins</span>
            </div>

            <div className="flex justify-between">
              <span className="text-green-400">Malware Hash Added</span>

              <span className="text-slate-400">8 mins</span>
            </div>

            <div className="flex justify-between">
              <span className="text-purple-400">Threat Intel Sync</span>

              <span className="text-green-400">Success</span>
            </div>
          </div>

          <div className="mt-8">
            <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{
                  width: "100%",
                }}
                transition={{
                  duration: 2,
                }}
                viewport={{
                  once: true,
                }}
                className="h-full bg-gradient-to-r from-green-400 via-cyan-400 to-purple-500"
              />
            </div>

            <p className="text-center text-green-400 mt-3">
              Threat Intelligence Feed Synced
            </p>
          </div>
        </div>
      </div>
      {/* NETWORK OVERVIEW */}

      <div className="grid lg:grid-cols-4 gap-6 mt-8">
        <div className="glow-card p-6">
          <p className="metric-title">Network Uptime</p>

          <h2 className="metric-value mt-3">99.99%</h2>

          <p className="text-green-400 mt-3">Excellent</p>
        </div>

        <div className="glow-card p-6">
          <p className="metric-title">Blocked Attacks</p>

          <h2 className="metric-value mt-3">12,847</h2>

          <p className="text-cyan-400 mt-3">Last 30 Days</p>
        </div>

        <div className="glow-card p-6">
          <p className="metric-title">Incidents Closed</p>

          <h2 className="metric-value mt-3">97%</h2>

          <p className="text-green-400 mt-3">Automated Response</p>
        </div>

        <div className="glow-card p-6">
          <p className="metric-title">Detection Time</p>

          <h2 className="metric-value mt-3">1.8m</h2>

          <p className="text-purple-400 mt-3">Mean Time to Detect</p>
        </div>
      </div>

      {/* SOC SUMMARY */}

      <div className="glow-card p-8 mt-8">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-8">
          <div>
            <h2 className="text-3xl font-black text-green-400">
              Security Operations Center
            </h2>

            <p className="text-slate-400 mt-4 max-w-2xl">
              This dashboard demonstrates a modern Security Operations Center
              interface featuring simulated monitoring, incident response,
              threat intelligence, endpoint protection, and security analytics.
              It showcases cybersecurity concepts using React, Next.js,
              TypeScript, Tailwind CSS, Framer Motion, and Three.js.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 min-w-[300px]">
            <div className="text-center">
              <h3 className="text-green-400 text-4xl font-black">24/7</h3>

              <p className="metric-title mt-2">Monitoring</p>
            </div>

            <div className="text-center">
              <h3 className="text-cyan-400 text-4xl font-black">AI</h3>

              <p className="metric-title mt-2">Assisted Detection</p>
            </div>

            <div className="text-center">
              <h3 className="text-purple-400 text-4xl font-black">SOC</h3>

              <p className="metric-title mt-2">Blue Team</p>
            </div>

            <div className="text-center">
              <h3 className="text-yellow-400 text-4xl font-black">LIVE</h3>

              <p className="metric-title mt-2">Intelligence</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
