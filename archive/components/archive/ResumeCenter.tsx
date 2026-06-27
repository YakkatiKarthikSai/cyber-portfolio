"use client";

import { motion } from "framer-motion";

import {
  FileText,
  Download,
  GraduationCap,
  Shield,
  Briefcase,
  Award,
} from "lucide-react";

const highlights = [
  {
    icon: GraduationCap,
    title: "Education",
    value: "B.Tech CSE (Cyber Security & Blockchain)",
    color: "text-cyan-400",
  },
  {
    icon: Shield,
    title: "Specialization",
    value: "Blue Team Operations",
    color: "text-green-400",
  },
  {
    icon: Briefcase,
    title: "Projects",
    value: "08+ Security Projects",
    color: "text-purple-400",
  },
  {
    icon: Award,
    title: "Certifications",
    value: "04 Completed",
    color: "text-yellow-400",
  },
];

export default function ResumeCenter() {
  return (
    <section id="resume" className="max-w-7xl mx-auto py-24 px-6">
      <div className="text-center mb-14">
        <p className="text-green-400 tracking-[0.35em] uppercase text-sm">
          Intelligence Dossier
        </p>

        <h2 className="text-5xl font-black mt-4">Resume Center</h2>

        <p className="text-slate-400 mt-4">
          Professional profile and career highlights.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Resume Card */}

        <motion.div
          initial={{
            opacity: 0,
            x: -40,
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
          <div className="flex justify-between items-center">
            <div>
              <p className="metric-title">DOCUMENT</p>

              <h2 className="text-3xl font-black mt-3">Resume.pdf</h2>

              <p className="text-green-400 mt-3">Latest Professional Resume</p>
            </div>

            <FileText size={52} className="text-green-400" />
          </div>

          <div
            className="
            mt-10
            rounded-xl
            border
            border-green-500/20
            bg-black/30
            h-72
            flex
            items-center
            justify-center
            "
          >
            <div className="text-center">
              <FileText size={80} className="mx-auto text-green-400" />

              <h3 className="mt-6 text-xl font-bold">Karthik Sai Resume</h3>

              <p className="text-slate-400 mt-2">Cybersecurity Engineer</p>
            </div>
          </div>

          <a
            href="/Karthik_Sai_Yakkati_Resume.pdf"
            target="_blank"
            className="
            cyber-btn
            cyber-btn-primary
            mt-8
            w-full
            flex
            items-center
            justify-center
            gap-3
            "
          >
            <Download size={20} />
            Download Resume
          </a>
        </motion.div>

        {/* Highlights */}

        <div className="space-y-6">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  x: 40,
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
                <div className="flex items-center gap-5">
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
                    <Icon size={28} className={item.color} />
                  </div>

                  <div>
                    <p className="metric-title">{item.title}</p>

                    <h3 className={`text-xl font-bold mt-2 ${item.color}`}>
                      {item.value}
                    </h3>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Recruiter Highlights */}

      <div className="grid md:grid-cols-4 gap-6 mt-10">
        <div className="glow-card p-6 text-center">
          <h2 className="metric-value">08+</h2>

          <p className="metric-title mt-2">Security Projects</p>
        </div>

        <div className="glow-card p-6 text-center">
          <h2 className="metric-value">15+</h2>

          <p className="metric-title mt-2">Technical Skills</p>
        </div>

        <div className="glow-card p-6 text-center">
          <h2 className="metric-value">04</h2>

          <p className="metric-title mt-2">Certifications</p>
        </div>

        <div className="glow-card p-6 text-center">
          <h2 className="text-3xl font-black text-green-400">READY</h2>

          <p className="metric-title mt-2">Internship Status</p>
        </div>
      </div>

      {/* Resume Summary */}

      <div className="glow-card mt-10 p-8">
        <div className="flex flex-col lg:flex-row justify-between gap-10">
          <div className="flex-1">
            <h2 className="text-3xl font-black text-green-400">
              Professional Summary
            </h2>

            <p className="text-slate-400 leading-8 mt-6">
              Dedicated Cybersecurity student specializing in Blue Team
              operations, Security Operations Center workflows, Threat Hunting,
              Incident Response, Digital Forensics, and Security Automation.
              Passionate about developing enterprise security solutions using
              modern technologies including React, Next.js, TypeScript, Tailwind
              CSS, Python, Linux, and cloud-based security tools.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 min-w-[320px]">
            <div className="text-center">
              <Shield size={36} className="mx-auto text-green-400" />

              <h3 className="text-green-400 text-3xl font-black mt-4">SOC</h3>

              <p className="metric-title">Operations</p>
            </div>

            <div className="text-center">
              <Award size={36} className="mx-auto text-yellow-400" />

              <h3 className="text-yellow-400 text-3xl font-black mt-4">CTF</h3>

              <p className="metric-title">Learning</p>
            </div>

            <div className="text-center">
              <GraduationCap size={36} className="mx-auto text-cyan-400" />

              <h3 className="text-cyan-400 text-3xl font-black mt-4">B.Tech</h3>

              <p className="metric-title">Student</p>
            </div>

            <div className="text-center">
              <Briefcase size={36} className="mx-auto text-purple-400" />

              <h3 className="text-purple-400 text-3xl font-black mt-4">2026</h3>

              <p className="metric-title">Career Goal</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
