"use client";

import FadeIn from "./FadeIn";

const skills = [
  {
    title: "Network Security",
    icon: "🌐",
  },
  {
    title: "Linux",
    icon: "🐧",
  },
  {
    title: "Python",
    icon: "🐍",
  },
  {
    title: "Nmap",
    icon: "🔍",
  },
  {
    title: "Wireshark",
    icon: "🦈",
  },
  {
    title: "Digital Forensics",
    icon: "🕵️",
  },
  {
    title: "Threat Hunting",
    icon: "🎯",
  },
  {
    title: "Incident Response",
    icon: "🛡️",
  },
];

export default function Skills() {
  return (
    <FadeIn>
      <section id="skills" className="max-w-7xl mx-auto py-24 px-6">
        <h2 className="text-4xl font-bold text-green-400 text-center mb-12">
          Technical Arsenal
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.title}
              className="
              bg-[#111827]/80
              border
              border-green-500
              rounded-xl
              p-6
              text-center
              hover:shadow-[0_0_35px_#00ff99]
              hover:-translate-y-2
              transition-all
              duration-300
              "
            >
              <div className="text-5xl mb-4">{skill.icon}</div>

              <h3 className="text-cyan-400 text-lg">{skill.title}</h3>
            </div>
          ))}
        </div>
      </section>
    </FadeIn>
  );
}
