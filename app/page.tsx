import Navbar from "@/archive/components/layout/Navbar";
import Background from "@/archive/components/layout/Background";
import Hero from "@/archive/components/Hero/Hero";
import About from "@/archive/components/sections/About";
import Skills from "@/archive/components/sections/Skills";
import Certifications from "@/archive/components/sections/Certifications";
import Projects from "@/archive/components/sections/Projects";
import Timeline from "@/archive/components/sections/Timeline";
import Github from "@/archive/components/sections/GithubSection";
import Contact from "@/archive/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Background />
      <Navbar />

      <main className="relative z-10 pt-24">
        <Hero />

        <section className="mx-auto max-w-7xl px-6 py-20 md:py-24 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <About />
            <div className="rounded-3xl border border-slate-800 bg-[#0F172A]/80 p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.02)_inset]">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
                Core Focus
              </p>
              <h3 className="mt-4 text-2xl font-semibold text-white">
                Secure systems, thoughtful engineering, and reliable delivery.
              </h3>
              <p className="mt-5 text-lg leading-8 text-slate-400">
                I build defense-minded applications, automate security
                workflows, and create polished digital experiences with a strong
                emphasis on clarity, performance, and maintainability.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-8 md:py-10">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <Skills />
            <Certifications />
          </div>
        </section>

        <Projects />
        <Timeline />
        <Github />
        <Contact />
      </main>
    </>
  );
}
