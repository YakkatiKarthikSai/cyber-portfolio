"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";

const navigation = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Certifications", href: "#certifications" },
  { name: "Timeline", href: "#timeline" },
  { name: "GitHub", href: "#github" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`
        fixed
        top-0
        left-0
        w-full
        z-50
        transition-all
        duration-300
        ${
          scrolled
            ? "backdrop-blur-xl bg-[#050816]/80 border-b border-slate-800"
            : "bg-transparent"
        }
      `}
    >
      <div className="max-w-7xl mx-auto h-20 flex items-center justify-between px-6">
        {/* Logo */}

        <Link href="/" className="flex items-center gap-4">
          <div
            className="
            h-12
            w-12
            rounded-xl
            bg-cyan-500
            flex
            items-center
            justify-center
            text-black
            font-black
            text-xl
            "
          >
            KS
          </div>

          <div>
            <h2 className="font-bold text-lg">Karthik Sai</h2>

            <p className="text-xs text-cyan-400">Cybersecurity Developer</p>
          </div>
        </Link>

        {/* Desktop Menu */}

        <nav className="hidden lg:flex items-center gap-8">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="
                text-slate-300
                hover:text-cyan-400
                transition-colors
                duration-300
                text-sm
                font-medium
              "
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Resume Button */}

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="/Karthik_Sai_Yakkati_Resume.pdf"
            target="_blank"
            className="
              flex
              items-center
              gap-2
              rounded-xl
              bg-cyan-500
              px-5
              py-3
              text-black
              font-semibold
              hover:bg-cyan-400
              transition-all
            "
          >
            <Download size={18} />
            Resume
          </a>
        </div>

        {/* Mobile */}

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}

      {mobileOpen && (
        <div
          className="
          lg:hidden
          bg-[#09111f]
          border-t
          border-slate-800
          "
        >
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="
              block
              px-6
              py-5
              border-b
              border-slate-800
              hover:bg-slate-900
              "
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
