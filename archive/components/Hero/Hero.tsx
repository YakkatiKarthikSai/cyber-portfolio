"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import Section from "../layout/Section";

import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";
import AvailabilityBadge from "./AvailabilityBadge";
import Terminal from "./Terminal";

export default function Hero() {
  return (
    <Section
      id="home"
      className="min-h-screen flex items-center pt-20 md:pt-24"
    >
      <div
        className="
        grid
        lg:grid-cols-[0.95fr_1.05fr]
        gap-12
        xl:gap-16
        items-center
        w-full
        "
      >
        {/* LEFT */}

        <motion.div
          initial={{
            opacity: 0,
            x: -40,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="lg:pr-6"
        >
          <AvailabilityBadge />

          <p
            className="
            mt-8
            uppercase
            tracking-[0.3em]
            text-cyan-400
            text-sm
            font-semibold
            "
          >
            WHO_AM_I
          </p>

          <h1
            className="
            mt-6
            text-5xl
            sm:text-6xl
            lg:text-7xl
            font-black
            leading-[0.95]
            tracking-tight
            font-[family:var(--font-heading)]
            "
          >
            Hello,
            <br />I am{" "}
            <span
              className="
              text-cyan-400
              "
            >
              Karthik Sai
            </span>
          </h1>

          <h2
            className="
            mt-6
            text-2xl
            md:text-4xl
            text-slate-300
            font-bold
            "
          >
            Cybersecurity Developer
          </h2>

          <p
            className="
            mt-8
            max-w-2xl
            leading-8
            text-slate-400
            text-lg
            "
          >
            Passionate about building secure applications, automation tools,
            cybersecurity solutions, and modern web experiences using Next.js,
            TypeScript and Python.
          </p>

          <HeroButtons />

          <HeroStats />
        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{
            opacity: 0,
            x: 40,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            delay: 0.2,
            duration: 0.8,
          }}
          className="relative lg:pl-6"
        >
          {/* Profile */}

          <div
            className="
            absolute
            -top-10
            right-0
            w-40
            h-40
            rounded-full
            border
            border-cyan-500/20
            overflow-hidden
            shadow-[0_0_60px_rgba(0,212,255,.25)]
            hidden
            lg:block
            "
          >
            <Image
              src="/profile.png"
              alt="Karthik Sai"
              fill
              className="object-cover"
            />
          </div>

          <Terminal />
        </motion.div>
      </div>
    </Section>
  );
}
