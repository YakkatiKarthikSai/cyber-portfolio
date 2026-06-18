"use client";

import { motion } from "framer-motion";

const stats = [
  {
    title: "Threats Monitored",
    value: "12,547",
    color: "text-red-400",
  },
  {
    title: "Incidents Resolved",
    value: "1,284",
    color: "text-green-400",
  },
  {
    title: "Systems Protected",
    value: "87",
    color: "text-cyan-400",
  },
  {
    title: "Uptime",
    value: "99.99%",
    color: "text-purple-400",
  },
];

export default function SocDashboardPro() {
  return (
    <section id="soc" className="max-w-7xl mx-auto py-24 px-6">
      <h2 className="text-4xl font-bold text-green-400 text-center mb-12">
        Security Operations Center
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <motion.div
            key={stat.title}
            whileHover={{
              scale: 1.05,
            }}
            className="
            bg-[#111827]/80
            border
            border-green-500
            rounded-xl
            p-6
            hover:shadow-[0_0_35px_#00ff99]
            transition-all
            duration-300
            "
          >
            <h3 className="text-gray-400">{stat.title}</h3>

            <p className={`text-4xl font-bold mt-4 ${stat.color}`}>
              {stat.value}
            </p>
          </motion.div>
        ))}
      </div>

      <div
        className="
        mt-10
        border
        border-green-500
        rounded-xl
        p-8
        bg-[#111827]/80
        "
      >
        <h3 className="text-cyan-400 text-2xl mb-6">Active Monitoring Feed</h3>

        <div className="space-y-4 font-mono">
          <p className="text-green-400">[INFO] Firewall Status: ACTIVE</p>

          <p className="text-yellow-400">
            [WARN] Suspicious Login Attempt Detected
          </p>

          <p className="text-cyan-400">[SCAN] Network Monitoring Running</p>

          <p className="text-red-400">[BLOCKED] Malicious IP Quarantined</p>

          <p className="text-green-400">[OK] Endpoint Protection Operational</p>
        </div>
      </div>
    </section>
  );
}
