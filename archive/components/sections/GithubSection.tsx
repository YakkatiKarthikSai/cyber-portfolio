"use client";

import { motion } from "framer-motion";
import { GitBranch, Star, Code2, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import Section from "../layout/Section";

const repositories = [
  {
    name: "ThreatLens-XDR",
    description:
      "AI-powered Security Operations Center dashboard with log analysis and threat visualization.",
    language: "TypeScript",
    stars: 0,
    url: "https://github.com/YakkatiKarthikSai/ThreatLens-XDR",
  },
  {
    name: "Cyber-Developer-Portfolio",
    description:
      "Modern portfolio built with Next.js, TypeScript and Framer Motion.",
    language: "TypeScript",
    stars: 0,
    url: "https://github.com/YakkatiKarthikSai",
  },
  {
    name: "SAI-AI-Assistant",
    description:
      "Personal AI assistant focused on productivity and cybersecurity.",
    language: "Python",
    stars: 0,
    url: "https://github.com/YakkatiKarthikSai",
  },
];

export default function GithubSection() {
  return (
    <Section id="github">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm font-semibold">
          Open Source
        </p>

        <h2 className="text-5xl font-bold mt-4">GitHub</h2>

        <p className="mt-6 text-slate-400 max-w-3xl leading-8">
          My public repositories, open-source work, and ongoing development
          projects.
        </p>

        {/* Stats */}

        <div className="grid md:grid-cols-4 gap-6 mt-14">
          <Stat icon={FaGithub} value="25+" title="Repositories" />

          <Stat icon={GitBranch} value="150+" title="Commits" />

          <Stat icon={Code2} value="8+" title="Projects" />

          <Stat icon={Star} value="Growing" title="Learning" />
        </div>

        {/* Repositories */}

        <div className="grid lg:grid-cols-3 gap-8 mt-14">
          {repositories.map((repo) => (
            <motion.a
              key={repo.name}
              href={repo.url}
              target="_blank"
              whileHover={{
                y: -8,
              }}
              className="
              rounded-3xl
              border
              border-slate-800
              bg-[#0F172A]
              p-7
              hover:border-cyan-500/40
              transition-all
              "
            >
              <FaGithub className="text-cyan-400" size={34} />

              <h3 className="mt-6 text-2xl font-bold">{repo.name}</h3>

              <p
                className="
                mt-5
                text-slate-400
                leading-7
                "
              >
                {repo.description}
              </p>

              <div className="flex justify-between mt-8">
                <span className="text-cyan-400">{repo.language}</span>

                <ExternalLink size={18} />
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}

interface StatProps {
  icon: React.ElementType<{ className?: string; size?: number }>;
  value: string;
  title: string;
}

function Stat({ icon: Icon, value, title }: StatProps) {
  return (
    <div
      className="
      rounded-2xl
      border
      border-slate-800
      bg-[#0F172A]
      p-6
      "
    >
      <Icon className="text-cyan-400" size={30} />

      <h3 className="text-4xl font-bold mt-6">{value}</h3>

      <p className="text-slate-400 mt-2">{title}</p>
    </div>
  );
}
