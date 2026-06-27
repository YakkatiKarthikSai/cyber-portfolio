"use client";

import { motion } from "framer-motion";
import { Mail, FileDown, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import Section from "../layout/Section";

const contacts = [
  {
    title: "Email",
    value: "yakkatikarthiksai08@gmail.com",
    href: "mailto:yakkatikarthiksai08@gmail.com",
    icon: Mail,
  },
  {
    title: "GitHub",
    value: "YakkatiKarthikSai",
    href: "https://github.com/YakkatiKarthikSai",
    icon: FaGithub,
  },
  {
    title: "LinkedIn",
    value: "Karthik Sai Yakkati",
    href: "https://linkedin.com/in/karthik-sai-yakkati",
    icon: FaLinkedin,
  },
  {
    title: "Resume",
    value: "Download PDF",
    href: "/Karthik_Sai_Yakkati_Resume.pdf",
    icon: FileDown,
  },
];

export default function Contact() {
  return (
    <Section id="contact">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm font-semibold">
          Get In Touch
        </p>

        <h2 className="text-4xl sm:text-5xl font-bold mt-4 tracking-tight">
          Let&apos;s Build Something Secure.
        </h2>

        <p className="text-slate-400 mt-6 max-w-3xl leading-8 text-lg">
          I am currently looking for internships, cybersecurity opportunities,
          and exciting software engineering projects. Feel free to connect with
          me.
        </p>

        <div className="grid lg:grid-cols-2 gap-6 mt-14">
          {contacts.map((item) => {
            const Icon = item.icon;

            return (
              <motion.a
                key={item.title}
                href={item.href}
                target="_blank"
                whileHover={{
                  y: -6,
                }}
                className="
                rounded-2xl
                border
                border-slate-800
                bg-[#0F172A]/80
                p-6
                flex
                items-center
                justify-between
                hover:border-cyan-500/40
                hover:bg-[#111c34]
                shadow-[0_0_0_1px_rgba(255,255,255,0.02)_inset]
                transition-all
                duration-300
                "
              >
                <div className="flex gap-4 items-center">
                  <div
                    className="
                    w-14
                    h-14
                    rounded-xl
                    bg-slate-900
                    flex
                    items-center
                    justify-center
                    "
                  >
                    <Icon size={24} className="text-cyan-400" />
                  </div>

                  <div>
                    <p className="text-slate-400 text-sm">{item.title}</p>

                    <h3 className="font-semibold">{item.value}</h3>
                  </div>
                </div>

                <Send size={20} className="text-cyan-400" />
              </motion.a>
            );
          })}
        </div>
      </motion.div>
    </Section>
  );
}
