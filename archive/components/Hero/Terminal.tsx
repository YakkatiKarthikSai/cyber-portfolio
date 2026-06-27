"use client";

import { useState } from "react";
import { Terminal as TerminalIcon } from "lucide-react";
import { terminalCommands } from "@/lib/terminalCommands";

interface TerminalLine {
  type: "input" | "output";
  text: string;
}

export default function Terminal() {
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      type: "output",
      text: "Cyber Developer Terminal v3",
    },
    {
      type: "output",
      text: "Type 'help' to begin.",
    },
  ]);

  const [command, setCommand] = useState("");

  function executeCommand() {
    const value = command.trim().toLowerCase();

    if (!value) return;

    if (value === "clear") {
      setHistory([]);
      setCommand("");
      return;
    }

    const outputs = terminalCommands[value];

    const newHistory: TerminalLine[] = [
      ...history,
      {
        type: "input",
        text: `$ ${command}`,
      },
    ];

    if (outputs) {
      outputs.forEach((line: string) => {
        newHistory.push({
          type: "output",
          text: line,
        });
      });
    } else {
      newHistory.push({
        type: "output",
        text: "Command not found. Type 'help'.",
      });
    }

    setHistory(newHistory);
    setCommand("");
  }

  return (
    <div
      className="
      rounded-3xl
      border
      border-slate-800
      bg-[#0B1220]
      overflow-hidden
      shadow-[0_20px_80px_rgba(0,0,0,.4)]
      "
    >
      {/* Header */}

      <div
        className="
        h-14
        px-5
        border-b
        border-slate-800
        flex
        items-center
        justify-between
        "
      >
        <div className="flex items-center gap-3">
          <TerminalIcon size={18} className="text-cyan-400" />

          <span className="font-medium">Interactive Terminal</span>
        </div>

        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />

          <div className="w-3 h-3 rounded-full bg-yellow-500" />

          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
      </div>

      {/* Body */}

      <div
        className="
        p-6
        font-mono
        text-sm
        h-[520px]
        overflow-y-auto
        "
      >
        {history.map((line, index) => (
          <div
            key={index}
            className={
              line.type === "input"
                ? "text-cyan-400 mb-2"
                : "text-green-400 mb-2"
            }
          >
            {line.text}
          </div>
        ))}

        <div className="flex" role="form" aria-label="Terminal input">
          <span className="text-cyan-400 mr-2">$</span>

          <label htmlFor="terminal-input" className="sr-only">
            Terminal command
          </label>
          <input
            id="terminal-input"
            autoFocus
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                executeCommand();
              }
            }}
            placeholder="Type a command..."
            className="
            bg-transparent
            outline-none
            flex-1
            text-white
            "
          />
        </div>
      </div>
    </div>
  );
}
