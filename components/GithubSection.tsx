"use client";

export default function GithubSection() {
  return (
    <section className="max-w-7xl mx-auto py-24 px-6">
      <h2 className="text-4xl font-bold text-green-400 text-center mb-12">
        GitHub Activity
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        <div className="border border-green-500 rounded-xl p-6 bg-[#111827]/80">
          <h3 className="text-cyan-400 text-xl">Repositories</h3>

          <p className="text-4xl mt-4 font-bold">10+</p>
        </div>

        <div className="border border-green-500 rounded-xl p-6 bg-[#111827]/80">
          <h3 className="text-cyan-400 text-xl">Cyber Projects</h3>

          <p className="text-4xl mt-4 font-bold">5+</p>
        </div>

        <div className="border border-green-500 rounded-xl p-6 bg-[#111827]/80">
          <h3 className="text-cyan-400 text-xl">Languages</h3>

          <p className="mt-4">Python • Java • JavaScript</p>
        </div>

        <div className="border border-green-500 rounded-xl p-6 bg-[#111827]/80">
          <h3 className="text-cyan-400 text-xl">GitHub</h3>

          <a
            href="https://github.com/YakkatiKarthikSai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-400"
          >
            View Profile →
          </a>
        </div>
      </div>

      <div className="mt-10 border border-green-500 rounded-xl p-8 bg-[#111827]/80">
        <h3 className="text-2xl text-cyan-400 mb-6">Featured Projects</h3>

        <div className="space-y-4">
          <div>🔥 Network Scanner & Risk Scoring</div>

          <div>🤖 SAI AI Assistant</div>

          <div>🛡️ Security Log Analyzer</div>
        </div>
      </div>
    </section>
  );
}
