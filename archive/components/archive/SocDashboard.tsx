const stats = [
  {
    title: "Threat Detection",
    value: "87%",
  },
  {
    title: "Incident Response",
    value: "82%",
  },
  {
    title: "Network Security",
    value: "90%",
  },
  {
    title: "Linux Security",
    value: "85%",
  },
];

export default function SocDashboard() {
  return (
    <section id="skills" className="max-w-7xl mx-auto py-24 px-6">
      <h2 className="text-4xl font-bold text-green-400 mb-10 text-center">
        SOC Dashboard
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        {stats.map((item) => (
          <div
            key={item.title}
            className="border border-green-500 rounded-xl p-6 bg-black/40 hover:shadow-[0_0_20px_#00ff99] transition"
          >
            <h3 className="text-lg text-gray-300">{item.title}</h3>

            <p className="text-4xl mt-4 font-bold text-cyan-400">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
