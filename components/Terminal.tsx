"use client";

import { TypeAnimation } from "react-type-animation";

export default function Terminal() {
  return (
    <section className="max-w-6xl mx-auto py-24 px-6">
      <h2 className="text-4xl font-bold text-green-400 text-center mb-10">
        Command Center
      </h2>

      <div className="bg-black border border-green-500 rounded-xl overflow-hidden shadow-[0_0_20px_#00ff99]">
        <div className="flex gap-2 p-3 border-b border-green-500">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>

        <div className="p-6 font-mono text-green-400 text-sm md:text-base">
          <pre className="whitespace-pre m-0">
            <TypeAnimation
              sequence={
                [
                  "root@ks-soc:~$ whoami",
                  1000,
                  "root@ks-soc:~$ whoami\nKarthik Sai",
                  1000,

                  "root@ks-soc:~$ role\nCybersecurity Engineer",
                  1000,

                  "root@ks-soc:~$ focus\nBlue Team Operations",
                  1000,

                  "root@ks-soc:~$ mission\nBecome a Security Engineer",
                  1000,
                ] as (string | number)[]
              }
              wrapper="span"
              speed={60}
              repeat={Infinity as number}
            />
          </pre>
        </div>
      </div>
    </section>
  );
}
