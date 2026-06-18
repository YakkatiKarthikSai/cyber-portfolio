const milestones = [
  {
    year: "2023",
    event: "Started Programming Journey",
  },
  {
    year: "2024",
    event: "Entered Cyber Security Domain",
  },
  {
    year: "2025",
    event: "Built Security Projects",
  },
  {
    year: "2026",
    event: "Cybersecurity Portfolio Launch",
  },
  {
    year: "Future",
    event: "Security Engineer",
  },
];

export default function Timeline() {
  return (
    <section className="max-w-5xl mx-auto py-24 px-6">
      <h2 className="text-4xl font-bold text-green-400 text-center mb-12">
        Journey Timeline
      </h2>

      <div className="space-y-6">
        {milestones.map((item) => (
          <div
            key={item.year}
            className="border-l-4 border-green-500 pl-6 py-2"
          >
            <h3 className="text-cyan-400 text-xl font-bold">{item.year}</h3>

            <p className="text-gray-300">{item.event}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
