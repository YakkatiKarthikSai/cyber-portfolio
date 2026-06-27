"use client";

import { motion } from "framer-motion";
import Section from "../layout/Section";

const certifications = [
  {
    name: "Security+",
    issuer: "CompTIA",
    status: "In Progress",
  },
  {
    name: "CEH (Certified Ethical Hacker)",
    issuer: "EC-Council",
    status: "In Progress",
  },
  {
    name: "CCNA Security",
    issuer: "Cisco",
    status: "Planned",
  },
  {
    name: "OSCP (Offensive Security Certified Professional)",
    issuer: "Offensive Security",
    status: "Planned",
  },
];

export default function Certifications() {
  return (
    <Section id="certifications">
      <div className="text-center mb-12">
        <p className="text-green-400 uppercase tracking-[0.35em] text-sm">
          Professional Development
        </p>
        <h2 className="text-5xl font-black mt-4">Certifications</h2>
      </div>
      <div className="space-y-4">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="p-4 rounded-lg border border-green-500/20 bg-green-500/5"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg">{cert.name}</h3>
                <p className="text-slate-400 text-sm">{cert.issuer}</p>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400">
                {cert.status}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
