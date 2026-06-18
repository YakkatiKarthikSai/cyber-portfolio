const projects = [
  {
    id: "SOC-001",
    title: "Network Scanner & Risk Scoring",
    status: "Completed",
  },
  {
    id: "AI-007",
    title: "SAI AI Assistant",
    status: "In Development",
  },
  {
    id: "THREAT-003",
    title: "Threat Intelligence Dashboard",
    status: "Research",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="max-w-7xl mx-auto py-24 px-6">
      <h2 className="text-4xl font-bold text-green-400 mb-10 text-center">
        Case Files
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="border border-green-500 rounded-xl p-6 bg-black/40 hover:shadow-[0_0_20px_#00ff99] transition"
          >
            <p className="text-green-400">{project.id}</p>

            <h3 className="text-xl mt-2 font-semibold">{project.title}</h3>

            <p className="mt-4 text-cyan-400">{project.status}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
