"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Shield,
  Database,
  Globe,
  Server,
  Terminal,
  Cloud,
} from "lucide-react";

import Section from "../layout/Section";

const skills = [
  {
    icon: Code2,
    name: "Next.js",
    level: 90,
    color: "bg-cyan-400",
  },
  {
    icon: Code2,
    name: "React",
    level: 88,
    color: "bg-blue-500",
  },
  {
    icon: Terminal,
    name: "Python",
    level: 90,
    color: "bg-yellow-400",
  },
  {
    icon: Shield,
    name: "Cyber Security",
    level: 85,
    color: "bg-green-500",
  },
  {
    icon: Globe,
    name: "Networking",
    level: 80,
    color: "bg-purple-500",
  },
  {
    icon: Database,
    name: "SQL",
    level: 82,
    color: "bg-pink-500",
  },
  {
    icon: Server,
    name: "Linux",
    level: 86,
    color: "bg-orange-500",
  },
  {
    icon: Cloud,
    name: "Cloud",
    level: 70,
    color: "bg-sky-500",
  },
];

export default function Skills() {
  return (
    <Section id="skills">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm font-semibold">
          Technical Expertise
        </p>

        <h2 className="text-5xl font-bold mt-4">Tech Stack</h2>

        <p className="text-slate-400 mt-6 max-w-3xl leading-8">
          Technologies, programming languages, frameworks and cybersecurity
          tools that I use to build secure, scalable and modern applications.
        </p>

        <div className="grid lg:grid-cols-2 gap-8 mt-16">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.name}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -20 : 20,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: index * 0.08,
                }}
                viewport={{
                  once: true,
                }}
                className="
                rounded-2xl
                border
                border-slate-800
                bg-[#0F172A]
                p-6
                hover:border-cyan-500/40
                transition
                "
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div
                      className="
                      w-12
                      h-12
                      rounded-xl
                      bg-slate-900
                      flex
                      items-center
                      justify-center
                      "
                    >
                      <Icon className="text-cyan-400" size={22} />
                    </div>

                    <div>
                      <h3 className="font-bold text-lg">{skill.name}</h3>

                      <p className="text-slate-500 text-sm">
                        Professional Level
                      </p>
                    </div>
                  </div>

                  <span className="text-cyan-400 font-bold">
                    {skill.level}%
                  </span>
                </div>

                <div
                  className="
                  h-3
                  rounded-full
                  bg-slate-800
                  mt-6
                  overflow-hidden
                  "
                >
                  <motion.div
                    initial={{
                      width: 0,
                    }}
                    whileInView={{
                      width: `${skill.level}%`,
                    }}
                    transition={{
                      duration: 1,
                      delay: index * 0.1,
                    }}
                    viewport={{
                      once: true,
                    }}
                    className={`
                    h-full
                    rounded-full
                    ${skill.color}
                    `}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </Section>
  );
}
