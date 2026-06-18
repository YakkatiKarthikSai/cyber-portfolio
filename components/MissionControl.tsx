"use client";

export default function MissionControl() {
  const goals = [
    {
      title: "Cybersecurity Engineer",
      icon: "🛡️",
      description:
        "Build expertise in Blue Team operations, DFIR, threat hunting and security engineering.",
    },

    {
      title: "Master's Abroad",
      icon: "🎓",
      description:
        "Pursue advanced education in cybersecurity and gain global exposure.",
    },

    {
      title: "Financial Freedom",
      icon: "💰",
      description:
        "Create a successful career and improve my family's financial future.",
    },

    {
      title: "Technology Leadership",
      icon: "🚀",
      description:
        "Build impactful security solutions and lead innovative projects.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto py-24 px-6">
      <h2 className="text-4xl font-bold text-green-400 text-center mb-12">
        Mission Control
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {goals.map((goal) => (
          <div
            key={goal.title}
            className="
            bg-[#111827]/80
            border
            border-green-500
            rounded-xl
            p-6
            hover:shadow-[0_0_35px_#00ff99]
            hover:-translate-y-2
            transition-all
            duration-300
            "
          >
            <div className="text-5xl mb-4">{goal.icon}</div>

            <h3 className="text-cyan-400 text-xl mb-3">{goal.title}</h3>

            <p className="text-gray-400 leading-7">{goal.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
