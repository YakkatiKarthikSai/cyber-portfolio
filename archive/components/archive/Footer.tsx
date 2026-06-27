"use client";

import { Shield, Mail, Heart, Activity } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-green-500/20 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* LEFT */}

          <div>
            <div className="flex items-center gap-4">
              <div
                className="
                w-14
                h-14
                rounded-xl
                bg-green-500/10
                border
                border-green-500/30
                flex
                items-center
                justify-center
                "
              >
                <Shield size={28} className="text-green-400" />
              </div>

              <div>
                <h2 className="text-3xl font-black">KS-SOC</h2>

                <p className="text-green-400">Blue Team Command Center</p>
              </div>
            </div>

            <p className="text-slate-400 leading-8 mt-8">
              Enterprise-inspired cybersecurity portfolio showcasing Security
              Operations Center concepts, threat intelligence, defensive
              security, incident response and modern web technologies.
            </p>
          </div>

          {/* CENTER */}

          <div>
            <h3 className="text-xl font-bold mb-6">Quick Navigation</h3>

            <div className="grid grid-cols-2 gap-4">
              <a href="#about" className="hover:text-green-400 transition">
                About
              </a>

              <a href="#skills" className="hover:text-green-400 transition">
                Skills
              </a>

              <a href="#projects" className="hover:text-green-400 transition">
                Projects
              </a>

              <a href="#dashboard" className="hover:text-green-400 transition">
                Dashboard
              </a>

              <a href="#timeline" className="hover:text-green-400 transition">
                Timeline
              </a>

              <a href="#contact" className="hover:text-green-400 transition">
                Contact
              </a>
            </div>
          </div>

          {/* RIGHT */}

          <div>
            <h3 className="text-xl font-bold mb-6">Connect</h3>

            <div className="flex gap-5">
              <a
                href="https://github.com/YakkatiKarthikSai"
                target="_blank"
                rel="noopener noreferrer"
                className="glow-card p-4"
                aria-label="GitHub"
                title="GitHub"
              >
                <FaGithub size={24} />
              </a>

              <a
                href="https://www.linkedin.com/in/karthik-sai-yakkati/"
                target="_blank"
                rel="noopener noreferrer"
                className="glow-card p-4"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <FaLinkedin size={24} />
              </a>

              <a
                href="mailto:yakkatikarthiksai08@gmail.com"
                className="glow-card p-4"
                aria-label="Email"
                title="Email"
              >
                <Mail />
              </a>
            </div>

            <div className="flex items-center gap-3 mt-10">
              <Activity size={18} className="text-green-400 animate-pulse" />

              <span className="text-green-400">SOC ONLINE</span>
            </div>

            <p className="text-slate-500 mt-3">Version 2.0</p>
          </div>
        </div>

        {/* Bottom */}

        <div className="border-t border-white/10 mt-14 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <p className="text-slate-500 text-center">
              © {year} Karthik Sai. All Rights Reserved.
            </p>

            <div className="flex items-center gap-3 text-slate-500">
              Built with
              <Heart size={18} className="text-red-500" />
              using Next.js, TypeScript, Tailwind CSS, Framer Motion & Three.js
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
