"use client";

const certifications = [
  {
    name: "Google Cybersecurity",
    progress: 80,
    color: "bg-green-500",
  },
  {
    name: "CompTIA Security+",
    progress: 50,
    color: "bg-cyan-500",
  },
  {
    name: "Cisco CyberOps",
    progress: 30,
    color: "bg-purple-500",
  },
  {
    name: "CEH",
    progress: 20,
    color: "bg-yellow-500",
  },
];

export default function CertificationTracker() {
  return (
    <section id="certifications" className="max-w-7xl mx-auto py-24 px-6">
      <h2 className="text-4xl font-bold text-green-400 text-center mb-12">
        Certification Roadmap
      </h2>

      <div className="space-y-6">
        {certifications.map((cert) => (
          <div
            key={cert.name}
            className="
            bg-[#111827]/80
            border
            border-green-500
            rounded-xl
            p-6
            hover:shadow-[0_0_30px_#00ff99]
            transition-all
            "
          >
            <div className="flex justify-between mb-3">
              <span className="text-cyan-400 font-medium">{cert.name}</span>

              <span className="text-green-400">{cert.progress}%</span>
            </div>

            <div className="w-full h-3 bg-zinc-800 rounded-full">
              <div
                className={`${cert.color} h-3 rounded-full`}
                style={{
                  width: `${cert.progress}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
