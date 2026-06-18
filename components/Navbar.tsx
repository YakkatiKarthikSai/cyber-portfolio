"use client";

export default function Navbar() {
  return (
    <nav
      className="
      fixed
      top-0
      left-0
      w-full
      z-50
      backdrop-blur-md
      bg-black/60
      border-b
      border-green-500/30
      "
    >
      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        py-4
        flex
        justify-between
        items-center
        "
      >
        <div>
          <h1
            className="
            text-green-400
            text-xl
            font-bold
            tracking-wider
            "
          >
            KS-SOC
          </h1>

          <p
            className="
            text-[10px]
            text-gray-400
            "
          >
            Security Operations Center
          </p>
        </div>

        <div
          className="
          flex
          gap-6
          text-sm
          font-medium
          "
        >
          <a
            href="#about"
            className="
            hover:text-green-400
            transition-all
            "
          >
            ABOUT
          </a>

          <a
            href="#soc"
            className="
            hover:text-green-400
            transition-all
            "
          >
            DASHBOARD
          </a>

          <a
            href="#projects"
            className="
            hover:text-green-400
            transition-all
            "
          >
            CASE FILES
          </a>

          <a
            href="#terminal"
            className="
            hover:text-green-400
            transition-all
            "
          >
            TERMINAL
          </a>

          <a
            href="#contact"
            className="
            hover:text-green-400
            transition-all
            "
          >
            CONTACT
          </a>
        </div>
      </div>
    </nav>
  );
}
