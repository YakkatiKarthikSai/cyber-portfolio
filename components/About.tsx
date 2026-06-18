"use client";

import FadeIn from "./FadeIn";

export default function About() {
  return (
    <FadeIn>
      <section id="about" className="max-w-7xl mx-auto py-24 px-6">
        <h2 className="text-4xl font-bold text-green-400 text-center mb-12">
          Security Profile
        </h2>

        <div
          className="
          bg-[#111827]/80
          border
          border-green-500
          rounded-2xl
          p-8
          hover:shadow-[0_0_35px_#00ff99]
          transition-all
          duration-300
          "
        >
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h3 className="text-cyan-400 text-2xl mb-6">
                Operator Information
              </h3>

              <div className="space-y-4">
                <p>
                  <span className="text-green-400">Operator:</span> Karthik Sai
                </p>

                <p>
                  <span className="text-green-400">Role:</span> Cybersecurity
                  Engineer
                </p>

                <p>
                  <span className="text-green-400">Focus:</span> Blue Team
                  Operations
                </p>

                <p>
                  <span className="text-green-400">Domain:</span> Cyber Security
                  & Blockchain
                </p>

                <p>
                  <span className="text-green-400">University:</span> SASTRA
                  Deemed University
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-cyan-400 text-2xl mb-6">Mission Statement</h3>

              <p className="text-gray-300 leading-8">
                Passionate about cybersecurity, digital defense, threat
                detection, incident response, and security automation. My goal
                is to become a professional Cybersecurity Engineer capable of
                protecting critical infrastructure, building innovative security
                solutions, and continuously learning emerging technologies in
                the cybersecurity landscape.
              </p>
            </div>
          </div>

          <div
            className="
            mt-10
            border-t
            border-green-500/30
            pt-8
            "
          >
            <div className="grid md:grid-cols-3 gap-6">
              <div
                className="
                border
                border-green-500/30
                rounded-xl
                p-4
                "
              >
                <h4 className="text-green-400">Specialization</h4>

                <p className="mt-2 text-gray-300">Blue Team Security</p>
              </div>

              <div
                className="
                border
                border-green-500/30
                rounded-xl
                p-4
                "
              >
                <h4 className="text-cyan-400">Interests</h4>

                <p className="mt-2 text-gray-300">Threat Hunting & DFIR</p>
              </div>

              <div
                className="
                border
                border-green-500/30
                rounded-xl
                p-4
                "
              >
                <h4 className="text-purple-400">Current Goal</h4>

                <p className="mt-2 text-gray-300">Security Engineer</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
