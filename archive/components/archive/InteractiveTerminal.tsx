"use client";

import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import {
  Terminal,
  FolderOpen,
  User,
  Award,
  Mail,
  FileText,
} from "lucide-react";

interface Line {
  type: "input" | "output";
  text: string;
}

const bootMessages = [
  "[ OK ] Initializing Security Operations Center...",
  "[ OK ] Loading Threat Intelligence...",
  "[ OK ] Starting Interactive Terminal...",
  "[ OK ] Loading Operator Profile...",
  "[ OK ] KS-SOC v2 Ready.",
];

export default function InteractiveTerminal() {
  const [lines, setLines] = useState<Line[]>([]);
  const [command, setCommand] = useState("");

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let delay = 0;

    bootMessages.forEach((msg) => {
      setTimeout(() => {
        setLines((prev) => [
          ...prev,
          {
            type: "output",
            text: msg,
          },
        ]);
      }, delay);

      delay += 450;
    });
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [lines]);

  function executeCommand(cmd: string) {
    const value = cmd.trim().toLowerCase();

    setLines((prev) => [
      ...prev,
      {
        type: "input",
        text: `> ${cmd}`,
      },
    ]);

    switch (value) {
      case "help":
        setLines((prev) => [
          ...prev,
          {
            type: "output",
            text: "Commands: help about whoami projects skills certifications github linkedin contact resume clear",
          },
        ]);

        break;

      case "about":
        setLines((prev) => [
          ...prev,
          {
            type: "output",
            text: "Cybersecurity student focused on Blue Team Operations, Threat Hunting and Security Engineering.",
          },
        ]);

        break;

      case "whoami":
        setLines((prev) => [
          ...prev,
          {
            type: "output",
            text: "Karthik Sai | Cybersecurity Engineer | Blue Team Specialist",
          },
        ]);

        break;

      case "projects":
        setLines((prev) => [
          ...prev,
          {
            type: "output",
            text: "Web Vulnerability Scanner | KS-SOC Portfolio | SAI Assistant | Threat Intelligence Dashboard",
          },
        ]);

        break;

      case "skills":
        setLines((prev) => [
          ...prev,
          {
            type: "output",
            text: "Python | Linux | Network Security | Wireshark | Nmap | Threat Hunting",
          },
        ]);

        break;

      case "certifications":
        setLines((prev) => [
          ...prev,
          {
            type: "output",
            text: "Google Cybersecurity | Cisco CyberOps | Security+ (Learning)",
          },
        ]);

        break;

      case "github":
        window.open("https://github.com/YakkatiKarthikSai", "_blank");

        setLines((prev) => [
          ...prev,
          {
            type: "output",
            text: "Opening GitHub profile...",
          },
        ]);

        break;

      case "linkedin":
        window.open(
          "https://www.linkedin.com/in/karthik-sai-yakkati/",
          "_blank",
        );

        setLines((prev) => [
          ...prev,
          {
            type: "output",
            text: "Opening LinkedIn profile...",
          },
        ]);

        break;

      case "contact":
        window.open(
          "https://mail.google.com/mail/?view=cm&fs=1&to=yakkatikarthiksai08@gmail.com",
          "_blank",
        );

        setLines((prev) => [
          ...prev,
          {
            type: "output",
            text: "Opening mail client...",
          },
        ]);

        break;

      case "resume":
        window.open("/Karthik_Sai_Yakkati_Resume.pdf", "_blank");

        setLines((prev) => [
          ...prev,
          {
            type: "output",
            text: "Downloading Resume...",
          },
        ]);

        break;

      case "clear":
        setLines([]);

        break;

      default:
        setLines((prev) => [
          ...prev,
          {
            type: "output",
            text: "Command not found. Type 'help' to view available commands.",
          },
        ]);
    }

    setCommand("");
  }

  return (
    <section className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Terminal className="text-green-400" size={28} />

          <div>
            <h2 className="text-2xl font-bold">Interactive Terminal</h2>

            <p className="text-slate-400 text-sm">KS-SOC Command Console</p>
          </div>
        </div>

        <div className="online-dot" />
      </div>

      <div
        className="
        bg-black/70
        rounded-xl
        border
        border-green-500/30
        p-5
        flex-1
        h-[520px]
        overflow-y-auto
        font-mono
        "
      >
        {lines.map((line, index) => (
          <div
            key={index}
            className={`mb-3 ${
              line.type === "input" ? "text-cyan-400" : "text-green-400"
            }`}
          >
            {line.text}
          </div>
        ))}

        <div className="flex items-center">
          <span className="text-green-400 mr-2">$</span>

          <input
            autoFocus
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                executeCommand(command);
              }
            }}
            className="
            bg-transparent
            outline-none
            flex-1
            text-white
            "
            placeholder="Type 'help'..."
          />
        </div>

        <div ref={bottomRef} />
      </div>

      <div className="grid grid-cols-4 gap-3 mt-6">
        <button
          title="Help"
          aria-label="Help"
          onClick={() => executeCommand("help")}
          className="glow-card p-3 flex justify-center"
        >
          <Terminal size={20} />
        </button>

        <button
          title="Projects"
          aria-label="Projects"
          onClick={() => executeCommand("projects")}
          className="glow-card p-3 flex justify-center"
        >
          <FolderOpen size={20} />
        </button>

        <button
          title="About"
          aria-label="About"
          onClick={() => executeCommand("about")}
          className="glow-card p-3 flex justify-center"
        >
          <User size={20} />
        </button>

        <button
          title="Certifications"
          aria-label="Certifications"
          onClick={() => executeCommand("certifications")}
          className="glow-card p-3 flex justify-center"
        >
          <Award size={20} />
        </button>
      </div>

      <div className="flex justify-center gap-6 mt-8">
        <button
          title="GitHub"
          aria-label="Open GitHub"
          onClick={() => executeCommand("github")}
          className="hover:text-green-400 transition"
        >
          <FaGithub size={26} />
        </button>

        <button
          title="LinkedIn"
          aria-label="Open LinkedIn"
          onClick={() => executeCommand("linkedin")}
          className="hover:text-cyan-400 transition"
        >
          <FaLinkedin size={26} />
        </button>

        <button
          title="Email"
          aria-label="Open Email"
          onClick={() => executeCommand("contact")}
          className="hover:text-green-400 transition"
        >
          <Mail size={24} />
        </button>

        <button
          title="Resume"
          aria-label="Open Resume"
          onClick={() => executeCommand("resume")}
          className="hover:text-yellow-400 transition"
        >
          <FileText size={24} />
        </button>
      </div>
    </section>
  );
}
