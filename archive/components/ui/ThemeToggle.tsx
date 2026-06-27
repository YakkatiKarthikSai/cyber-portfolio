"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="
      w-11
      h-11
      rounded-xl
      border
      border-slate-700
      flex
      items-center
      justify-center
      hover:border-cyan-400
      transition
      "
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
