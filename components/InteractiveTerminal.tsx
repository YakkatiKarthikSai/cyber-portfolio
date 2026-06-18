"use client";

import { useState } from "react";

export default function InteractiveTerminal() {
  const [history, setHistory] = useState<string[]>([
    "KS-SOC Terminal v2.0",
    "Security Operations Center",
    "Type 'help' to begin",
  ]);

  const [command, setCommand] = useState("");

  const commands: Record<string, string[]> = {
    help: [
      "",
      "Available Commands",
      "------------------",
      "about",
      "skills",
      "projects",
      "contact",
      "github",
      "resume",
      "clear",
    ],

    about: [
      "",
      "Operator Information",
      "------------------",
      "Name: Karthik Sai",
      "Role: Cybersecurity Engineer",
      "Focus: Blue Team Operations",
      "University: SASTRA University",
    ],

    skills: [
      "",
      "Technical Arsenal",
      "------------------",
      "Python",
      "Linux",
      "Network Security",
      "Digital Forensics",
      "Threat Hunting",
      "Incident Response",
      "Nmap",
      "Wireshark",
    ],

    projects: [
      "",
      "Case Files",
      "------------------",
      "SOC-001 : Network Scanner",
      "AI-007 : SAI Assistant",
      "DFIR-003 : Digital Forensics Toolkit",
    ],

    contact: [
      "",
      "Communication Channels",
      "------------------",
      "GitHub  : github.com/YakkatiKarthikSai",
      "LinkedIn: linkedin.com",
      "Email   : yourmail@example.com",
    ],

    github: ["", "Opening GitHub Profile", "github.com/YakkatiKarthikSai"],

    resume: ["", "Resume available from", "Download Resume button."],
  };

  const executeCommand = () => {
    const cmd = command.trim().toLowerCase();

    if (!cmd) return;

    if (cmd === "clear") {
      setHistory(["KS-SOC Terminal v2.0", "Security Operations Center"]);
      setCommand("");
      return;
    }

    if (commands[cmd]) {
      setHistory((prev) => [...prev, "", `> ${cmd}`, ...commands[cmd]]);
    } else {
      setHistory((prev) => [
        ...prev,
        "",
        `> ${cmd}`,
        `Command '${cmd}' not found.`,
        "Type 'help' to see available commands.",
      ]);
    }

    setCommand("");
  };

  return (
    <section id="terminal" className="max-w-7xl mx-auto py-24 px-6">
      <h2 className="text-4xl font-bold text-green-400 text-center mb-12">
        Security Command Terminal
      </h2>

      <div
        className="
        bg-black
        border
        border-green-500
        rounded-xl
        overflow-hidden
        shadow-[0_0_35px_#00ff99]
        "
      >
        <div className="flex gap-2 p-4 border-b border-green-500">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>

          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>

          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        </div>

        <div
          className="
          p-6
          font-mono
          text-green-400
          min-h-[400px]
          "
        >
          {history.map((line, index) => (
            <div key={index}>{line}</div>
          ))}

          <div className="flex mt-4">
            <span>{">"}</span>

            <input
              className="
              bg-transparent
              outline-none
              ml-2
              flex-1
              "
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  executeCommand();
                }
              }}
              placeholder="Enter command..."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
