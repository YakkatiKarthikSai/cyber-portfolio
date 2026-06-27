"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const bootLines = [
  "[✓] Initializing Cyber Developer Portfolio",
  "[✓] Loading Projects",
  "[✓] Loading GitHub Activity",
  "[✓] Loading Skills Matrix",
  "[✓] Starting Interactive Terminal",
  "[✓] Verifying Security Modules",
  "[✓] Launching Portfolio",
];

interface BootScreenProps {
  onComplete: () => void;
}

export default function BootScreen({ onComplete }: BootScreenProps) {
  const [progress, setProgress] = useState(0);
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer);

          setTimeout(() => {
            onComplete();
          }, 700);

          return 100;
        }

        return prev + 2;
      });
    }, 50);

    return () => clearInterval(progressTimer);
  }, [onComplete]);

  useEffect(() => {
    if (visibleLines < bootLines.length) {
      const timer = setTimeout(() => {
        setVisibleLines((prev) => prev + 1);
      }, 350);

      return () => clearTimeout(timer);
    }
  }, [visibleLines]);

  return (
    <AnimatePresence>
      <motion.div
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#050816]"
      >
        <div className="w-full max-w-2xl rounded-3xl border border-cyan-500/20 bg-[#0B1220] p-10 shadow-2xl">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-4xl font-black text-cyan-400"
          >
            CYBER DEVELOPER PORTFOLIO
          </motion.h1>

          <p className="mt-3 text-center font-mono text-slate-400">
            Boot Sequence
          </p>

          <div className="mt-10 space-y-3 font-mono text-green-400">
            {bootLines.slice(0, visibleLines).map((line) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                {line}
              </motion.p>
            ))}
          </div>

          <div className="mt-10 h-3 overflow-hidden rounded-full bg-slate-800">
            <motion.div
              className="h-full rounded-full bg-cyan-400"
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
            />
          </div>

          <div className="mt-4 flex items-center justify-between font-mono text-sm text-slate-400">
            <span>Loading...</span>
            <span>{progress}%</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
