"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section
      className="
      min-h-screen
      flex
      items-center
      justify-center
      px-6
      "
    >
      <motion.div
        className="text-center"
        initial={{
          opacity: 0,
          y: 50,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
        }}
      >
        <div
          className="
          inline-flex
          items-center
          gap-2
          px-4
          py-2
          rounded-full
          border
          border-green-500
          bg-green-500/10
          mb-6
          "
        >
          <div
            className="
            w-2
            h-2
            rounded-full
            bg-green-400
            animate-pulse
            "
          />

          <span
            className="
            text-green-400
            text-sm
            "
          >
            AVAILABLE FOR OPPORTUNITIES
          </span>
        </div>

        <p
          className="
          text-green-400
          tracking-[0.4em]
          mb-4
          "
        >
          SECURITY OPERATIONS CENTER
        </p>

        <img
          src="/profile.png"
          alt="Karthik Sai"
          className="
          w-44
          h-44
          rounded-full
          mx-auto
          mb-8
          border-4
          border-green-500
          object-cover
          shadow-[0_0_35px_#00ff99]
          "
        />

        <h1
          className="
          text-6xl
          md:text-8xl
          font-bold
          "
        >
          KARTHIK SAI
        </h1>

        <div
          className="
          mt-6
          text-2xl
          md:text-3xl
          text-cyan-400
          "
        >
          <TypeAnimation
            sequence={[
              "Cybersecurity Engineer",
              2000,
              "Blue Team Specialist",
              2000,
              "Threat Hunter",
              2000,
              "SOC Analyst",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </div>

        <p
          className="
          max-w-2xl
          mx-auto
          mt-8
          text-gray-400
          text-lg
          "
        >
          Passionate about cybersecurity, threat detection, incident response,
          digital forensics, and security automation. Building solutions that
          protect digital infrastructure.
        </p>

        <div
          className="
          grid
          grid-cols-3
          gap-6
          max-w-2xl
          mx-auto
          mt-12
          "
        >
          <div
            className="
            border
            border-green-500
            rounded-xl
            p-4
            bg-[#111827]/70
            "
          >
            <h3 className="text-green-400 text-3xl font-bold">06+</h3>

            <p className="text-gray-400">Projects</p>
          </div>

          <div
            className="
            border
            border-green-500
            rounded-xl
            p-4
            bg-[#111827]/70
            "
          >
            <h3 className="text-cyan-400 text-3xl font-bold">06+</h3>

            <p className="text-gray-400">Repositories</p>
          </div>

          <div
            className="
            border
            border-green-500
            rounded-xl
            p-4
            bg-[#111827]/70
            "
          >
            <h3 className="text-purple-400 text-3xl font-bold">Active</h3>

            <p className="text-gray-400">Learning</p>
          </div>
        </div>

        <div
          className="
          mt-10
          flex
          justify-center
          gap-4
          "
        >
          <a
            href="#projects"
            className="
            bg-green-500
            text-black
            px-6
            py-3
            rounded-lg
            font-semibold
            hover:bg-green-400
            transition
            "
          >
            View Projects
          </a>

          <a
            href="/Karthik_Sai_Yakkati_Resume.pdf"
            className="
            border
            border-green-500
            px-6
            py-3
            rounded-lg
            hover:bg-green-500
            hover:text-black
            transition
            "
          >
            Download Resume
          </a>
        </div>
      </motion.div>
    </section>
  );
}
