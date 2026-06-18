"use client";

const logs = [
  "[INFO] Firewall Rules Updated",
  "[ALERT] Port Scan Detected",
  "[BLOCKED] Malicious IP Quarantined",
  "[OK] Endpoint Protection Active",
  "[INFO] Backup Verification Completed",
  "[SCAN] Threat Monitoring Running",
];

export default function ThreatFeed() {
  return (
    <section className="max-w-7xl mx-auto py-24 px-6">
      <h2 className="text-4xl font-bold text-green-400 text-center mb-12">
        Threat Intelligence Feed
      </h2>

      <div
        className="
        bg-[#111827]/80
        border
        border-green-500
        rounded-xl
        p-8
        font-mono
        "
      >
        {logs.map((log, index) => (
          <div
            key={index}
            className="
            py-2
            border-b
            border-green-500/20
            "
          >
            {log}
          </div>
        ))}
      </div>
    </section>
  );
}
