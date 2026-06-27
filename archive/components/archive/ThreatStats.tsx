export default function ThreatStats() {
  const stats = [
    {
      title: "Threats Monitored",
      value: "12,547",
    },
    {
      title: "Incidents Resolved",
      value: "1,284",
    },
    {
      title: "Systems Protected",
      value: "87",
    },
    {
      title: "Uptime",
      value: "99.9%",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto py-16 px-6">
      <div className="grid md:grid-cols-4 gap-6">
        {stats.map((item) => (
          <div
            key={item.title}
            className="border border-green-500 rounded-xl p-6 bg-[#111827]/80 hover:shadow-[0_0_30px_#00ff99] transition-all"
          >
            <h3 className="text-cyan-400">{item.title}</h3>

            <p className="text-4xl mt-4 font-bold">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
