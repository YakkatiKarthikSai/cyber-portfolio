const certifications = [
  {
    name: "CompTIA Security+",
    status: "Planned",
  },
  {
    name: "CEH",
    status: "Planned",
  },
  {
    name: "Cisco CyberOps",
    status: "Planned",
  },
  {
    name: "Google Cybersecurity",
    status: "In Progress",
  },
];

export default function Certifications() {
  return (
    <section className="max-w-7xl mx-auto py-24 px-6">
      <h2 className="text-4xl font-bold text-green-400 text-center mb-12">
        Certification Vault
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        {certifications.map((cert) => (
          <div
            key={cert.name}
            className="border border-green-500 rounded-xl p-6 bg-black/40 hover:shadow-[0_0_25px_#00ff99] transition duration-300"
          >
            <h3 className="text-lg font-semibold text-cyan-400">{cert.name}</h3>

            <p className="mt-4 text-gray-300">Status: {cert.status}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
