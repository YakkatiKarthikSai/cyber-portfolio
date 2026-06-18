"use client";

export default function Footer() {
  return (
    <footer
      className="
      py-10
      border-t
      border-green-500/20
      text-center
      "
    >
      <h3 className="text-green-400 text-xl font-bold">KS-SOC</h3>

      <p className="text-gray-400 mt-2">
        Cybersecurity Engineer • Blue Team Specialist
      </p>

      <div className="flex justify-center gap-6 mt-6">
        <a
          href="https://github.com/YakkatiKarthikSai"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-400 hover:text-green-400"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/karthik-sai-yakkati/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-400 hover:text-green-400"
        >
          LinkedIn
        </a>

        <a
          href="mailto:yakkatikarthiksai08@gmail.com"
          className="text-cyan-400 hover:text-green-400"
        >
          Email
        </a>
      </div>

      <p className="text-gray-500 mt-6 text-sm">
        © 2026 Karthik Sai. All Rights Reserved.
      </p>
    </footer>
  );
}
