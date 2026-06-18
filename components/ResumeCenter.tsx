"use client";

export default function ResumeCenter() {
  return (
    <section className="max-w-7xl mx-auto py-24 px-6">
      <h2 className="text-4xl font-bold text-green-400 text-center mb-12">
        Resume Command Center
      </h2>

      <div
        className="
        bg-[#111827]/80
        border
        border-green-500
        rounded-2xl
        p-10
        text-center
        hover:shadow-[0_0_40px_#00ff99]
        transition-all
        "
      >
        <h3 className="text-3xl text-cyan-400 mb-4">Career Operations Hub</h3>

        <p className="text-gray-400 max-w-2xl mx-auto mb-8">
          Access my resume, cybersecurity projects, certifications, and
          professional profiles.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="/Karthik_Sai_Yakkati_Resume.pdf"
            target="_blank"
            className="
            bg-green-500
            text-black
            px-6
            py-3
            rounded-lg
            font-semibold
            hover:bg-green-400
            "
          >
            📄 View Resume
          </a>

          <a
            href="/Karthik_Sai_Yakkati_Resume.pdf"
            download
            className="
            border
            border-green-500
            px-6
            py-3
            rounded-lg
            hover:bg-green-500
            hover:text-black
            transition
            "
          >
            ⬇ Download Resume
          </a>

          <a
            href="https://github.com/YakkatiKarthikSai"
            target="_blank"
            rel="noopener noreferrer"
            className="
            border
            border-cyan-500
            px-6
            py-3
            rounded-lg
            hover:bg-cyan-500
            hover:text-black
            transition
            "
          >
            💻 GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
