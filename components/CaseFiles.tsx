"use client";

const cases = [
  {
    id: "WV-001",
    status: "DEPLOYED",
    title: "Web Vulnerability Scanner",
    description:
      "Comprehensive web vulnerability scanner capable of detecting common security flaws including XSS, SQL Injection, CSRF, and other web application vulnerabilities.",
    tech: "JavaScript • Web Security • Vulnerability Assessment",
  },

  {
    id: "PF-002",
    status: "DEPLOYED",
    title: "Portfolio Frontend",
    description:
      "Modern responsive portfolio built with cybersecurity-inspired design principles, showcasing projects, skills, certifications, and security operations concepts.",
    tech: "HTML • CSS • JavaScript • UI/UX",
  },

  {
    id: "AI-007",
    status: "DEVELOPMENT",
    title: "SAI AI Security Assistant",
    description:
      "Personal AI-powered cybersecurity assistant designed to automate workflows, provide security insights, and assist with daily security operations.",
    tech: "Python • AI • Automation",
  },

  {
    id: "SOC-003",
    status: "DEVELOPMENT",
    title: "Network Scanner & Risk Scoring",
    description:
      "Security-focused network discovery tool that identifies hosts, analyzes open ports, and generates risk-based security assessments.",
    tech: "Python • Nmap • Networking",
  },

  {
    id: "THREAT-004",
    status: "PLANNED",
    title: "Threat Intelligence Dashboard",
    description:
      "Dashboard for monitoring threat indicators, security alerts, and threat intelligence feeds in a centralized interface.",
    tech: "Next.js • APIs • Cyber Threat Intelligence",
  },

  {
    id: "LAB-005",
    status: "ACTIVE",
    title: "Cybersecurity Learning Labs",
    description:
      "Collection of practical cybersecurity labs covering Linux, networking, digital forensics, threat hunting, and blue team operations.",
    tech: "Linux • DFIR • Security Operations",
  },
];

export default function CaseFiles() {
  return (
    <section id="projects" className="max-w-7xl mx-auto py-24 px-6">
      <h2 className="text-4xl font-bold text-green-400 text-center mb-12">
        Project Case Files
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cases.map((item) => (
          <div
            key={item.id}
            className="
            bg-[#111827]/80
            border
            border-green-500
            rounded-xl
            p-6
            hover:shadow-[0_0_35px_#00ff99]
            hover:-translate-y-2
            transition-all
            duration-300
            "
          >
            <p className="font-mono text-green-400">CASE FILE: {item.id}</p>

            <p
              className={`mt-2 ${
                item.status === "DEPLOYED"
                  ? "text-green-400"
                  : item.status === "ACTIVE"
                    ? "text-cyan-400"
                    : item.status === "DEVELOPMENT"
                      ? "text-yellow-400"
                      : "text-purple-400"
              }`}
            >
              STATUS: {item.status}
            </p>

            <h3 className="text-2xl text-cyan-400 mt-4">{item.title}</h3>

            <p className="text-gray-400 mt-4 leading-7">{item.description}</p>

            <div className="mt-6 border-t border-green-500/30 pt-4">
              <p className="text-sm text-green-300">{item.tech}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
