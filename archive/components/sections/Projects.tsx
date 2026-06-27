"use client";

import { motion } from "framer-motion";
import { ShieldCheck, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import Section from "../layout/Section";

const projects = [
  {
    title: "ThreatLens XDR",
    status: "Production",
    description:
      "An AI-powered Security Operations Center dashboard for monitoring threats, analyzing logs, and visualizing security events in real time.",

    tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],

    github: "https://github.com/YakkatiKarthikSai",
    demo: "#",
  },

  {
    title: "Cyber Developer Portfolio",

    status: "Live",

    description:
      "A modern portfolio designed for cybersecurity engineers with an interactive terminal, premium UI, and responsive architecture.",

    tech: ["Next.js", "React", "Tailwind", "TypeScript"],

    github: "https://github.com/YakkatiKarthikSai",

    demo: "#",
  },

  {
    title: "SAI AI Assistant",

    status: "Development",

    description:
      "A personal AI assistant focused on cybersecurity, productivity, and automation workflows inspired by Jarvis.",

    tech: ["Python", "OpenAI", "Next.js"],

    github: "https://github.com/YakkatiKarthikSai",

    demo: "#",
  },
];

export default function Projects() {
  return (
    <Section id="projects">
      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.6,
        }}
      >
        <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm font-semibold">
          Featured Work
        </p>

        <h2 className="text-5xl font-bold mt-4">Projects</h2>

        <p className="text-slate-400 mt-6 max-w-3xl leading-8">
          A collection of cybersecurity applications, developer tools, and
          full-stack projects focused on solving real-world security challenges.
        </p>

        <div className="grid lg:grid-cols-3 gap-8 mt-16">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              whileHover={{
                y: -10,
              }}
              className="
              rounded-3xl
              border
              border-slate-800
              bg-[#0F172A]
              overflow-hidden
              transition-all
              duration-300
              hover:border-cyan-500/40
              hover:shadow-[0_0_40px_rgba(34,211,238,.12)]
              "
            >
              {/* Image */}

              <div
                className="
                h-48
                bg-gradient-to-br
                from-cyan-500/20
                via-slate-900
                to-purple-500/20
                flex
                items-center
                justify-center
                "
              >
                <ShieldCheck size={80} className="text-cyan-400" />
              </div>

              {/* Content */}

              <div className="p-7">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold">{project.title}</h3>

                  <span
                    className="
                    text-xs
                    px-3
                    py-1
                    rounded-full
                    bg-cyan-500/10
                    text-cyan-400
                    "
                  >
                    {project.status}
                  </span>
                </div>

                <p
                  className="
                  mt-5
                  text-slate-400
                  leading-7
                  "
                >
                  {project.description}
                </p>

                {/* Stack */}

                <div
                  className="
                  flex
                  flex-wrap
                  gap-2
                  mt-6
                  "
                >
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="
                      text-sm
                      px-3
                      py-1
                      rounded-lg
                      bg-slate-800
                      "
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Buttons */}

                <div
                  className="
                  flex
                  gap-4
                  mt-8
                  "
                >
                  <a
                    href={project.github}
                    target="_blank"
                    className="
                    flex-1
                    h-11
                    rounded-xl
                    border
                    border-slate-700
                    flex
                    items-center
                    justify-center
                    gap-2
                    hover:border-white
                    transition
                    "
                  >
                    <FaGithub size={18} />
                    Code
                  </a>

                  <a
                    href={project.demo}
                    className="
                    flex-1
                    h-11
                    rounded-xl
                    bg-cyan-500
                    text-black
                    font-semibold
                    flex
                    items-center
                    justify-center
                    gap-2
                    hover:bg-cyan-400
                    "
                  >
                    Demo
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
