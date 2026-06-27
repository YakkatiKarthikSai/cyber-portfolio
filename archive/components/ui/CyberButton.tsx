"use client";

import Link from "next/link";
import { ReactNode } from "react";

interface Props {
  href: string;
  children: ReactNode;
  outline?: boolean;
}

export default function CyberButton({ href, children, outline }: Props) {
  return (
    <Link
      href={href}
      className={`
      inline-flex
      items-center
      justify-center
      rounded-xl
      px-6
      h-12
      font-semibold
      transition-all
      duration-300

      ${
        outline
          ? "border border-[#28436b] hover:border-cyan-400 bg-[#101827]"
          : "bg-cyan-400 hover:bg-cyan-300 text-black"
      }
      `}
    >
      {children}
    </Link>
  );
}
