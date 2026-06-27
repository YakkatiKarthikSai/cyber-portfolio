"use client";

import {
  Shield,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  Clock3,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const caseFiles = [
  {
    id: "SOC-001",
    title: "Web Vulnerability Scanner",
    status: "DEPLOYED",
    severity: "HIGH",
    description:
      "Automated scanner capable of identifying SQL Injection, XSS, CSRF and common OWASP vulnerabilities.",

    technologies: ["JavaScript", "Security Testing", "OWASP"],

    github: "https://github.com/YakkatiKarthikSai",

    report: "View Repository",
  },

  {
    id: "SOC-002",
    title: "KS-SOC Portfolio",

    status: "ONLINE",

    severity: "MEDIUM",

    description:
      "Interactive cybersecurity portfolio inspired by enterprise Security Operations Centers.",

    technologies: ["Next.js", "TypeScript", "Tailwind"],

    github: "https://github.com/YakkatiKarthikSai",

    report: "Live Dashboard",
  },

  {
    id: "SOC-003",

    title: "SAI AI Assistant",

    status: "DEVELOPMENT",

    severity: "LOW",

    description:
      "AI-powered cybersecurity assistant for automation, learning and SOC operations.",

    technologies: ["Python", "AI", "Automation"],

    github: "https://github.com/YakkatiKarthikSai",

    report: "Coming Soon",
  },
];

export default function CaseFiles() {
  return (
    <section>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="section-title">Security Case Files</h2>

          <p className="section-subtitle">
            Incident reports and cybersecurity projects
          </p>
        </div>

        <Shield size={40} className="text-green-400" />
      </div>

      <div className="space-y-6">
        {caseFiles.map((project) => (
          <div
            key={project.id}
            className="
            glow-card
            p-6
            hover:scale-[1.02]
            transition-all
            duration-300
            "
          >
            {/* HEADER */}

            <div className="flex justify-between items-start flex-wrap gap-4">
              <div>
                <p className="text-green-400 text-sm tracking-[0.3em] uppercase">
                  {project.id}
                </p>

                <h3 className="text-3xl font-bold mt-2">{project.title}</h3>
              </div>

              <div className="flex gap-3">
                <span
                  className={`
                  px-4
                  py-2
                  rounded-full
                  text-xs
                  font-bold

                  ${
                    project.status === "DEPLOYED"
                      ? "bg-green-500/20 text-green-400"
                      : project.status === "ONLINE"
                        ? "bg-cyan-500/20 text-cyan-400"
                        : "bg-yellow-500/20 text-yellow-400"
                  }
                  `}
                >
                  {project.status}
                </span>

                <span
                  className={`
                  px-4
                  py-2
                  rounded-full
                  text-xs
                  font-bold

                  ${
                    project.severity === "HIGH"
                      ? "bg-red-500/20 text-red-400"
                      : project.severity === "MEDIUM"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-green-500/20 text-green-400"
                  }
                  `}
                >
                  {project.severity}
                </span>
              </div>
            </div>

            {/* DESCRIPTION */}

            <p className="text-slate-400 leading-8 mt-6">
              {project.description}
            </p>

            {/* TECH */}

            <div className="flex flex-wrap gap-3 mt-8">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="
                  px-4
                  py-2
                  rounded-full
                  bg-cyan-500/10
                  border
                  border-cyan-500/30
                  text-cyan-400
                  text-sm
                  "
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* FOOTER */}

            <div className="mt-8 pt-6 border-t border-green-500/20 flex justify-between items-center flex-wrap gap-4">
              <div className="flex gap-3">
                <div className="flex items-center gap-2 text-green-400">
                  <CheckCircle2 size={18} />

                  <span>Verified</span>
                </div>

                <div className="flex items-center gap-2 text-yellow-400">
                  <Clock3 size={18} />

                  <span>Updated</span>
                </div>
              </div>

              <div className="flex gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  className="
                  cyber-btn
                  cyber-btn-outline
                  flex
                  items-center
                  gap-2
                  "
                >
                  <FaGithub size={18} />
                  GitHub
                </a>

                <button
                  className="
                  cyber-btn
                  cyber-btn-primary
                  flex
                  items-center
                  gap-2
                  "
                >
                  <ExternalLink size={18} />

                  {project.report}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* SUMMARY */}

      <div className="glow-card mt-8 p-6">
        <div className="flex justify-between items-center">
          <div>
            <p className="metric-title">TOTAL SECURITY CASE FILES</p>

            <h2 className="metric-value mt-2">{caseFiles.length}</h2>
          </div>

          <AlertTriangle size={48} className="text-yellow-400" />
        </div>
      </div>
    </section>
  );
}
