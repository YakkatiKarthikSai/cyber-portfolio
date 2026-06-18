"use client";

export default function Contact() {
  return (
    <section id="contact" className="max-w-7xl mx-auto py-24 px-6">
      <h2 className="text-4xl font-bold text-green-400 text-center mb-12">
        Contact Command Center
      </h2>

      <p className="text-center text-gray-400 mb-12">
        Open for internships, cybersecurity opportunities, collaborations and
        networking.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        <a
          href="https://github.com/YakkatiKarthikSai"
          target="_blank"
          rel="noopener noreferrer"
          className="
          bg-[#111827]/80
          border border-green-500
          rounded-xl p-6 text-center
          hover:shadow-[0_0_35px_#00ff99]
          hover:-translate-y-2
          transition-all duration-300
          "
        >
          <div className="text-5xl mb-4">💻</div>

          <h3 className="text-cyan-400 text-xl">GitHub</h3>

          <p className="text-gray-400 mt-2">View Repositories</p>
        </a>

        <a
          href="https://www.linkedin.com/in/karthik-sai-yakkati/"
          target="_blank"
          rel="noopener noreferrer"
          className="
          bg-[#111827]/80
          border border-green-500
          rounded-xl p-6 text-center
          hover:shadow-[0_0_35px_#00ff99]
          hover:-translate-y-2
          transition-all duration-300
          "
        >
          <div className="text-5xl mb-4">🔗</div>

          <h3 className="text-cyan-400 text-xl">LinkedIn</h3>

          <p className="text-gray-400 mt-2">Professional Network</p>
        </a>

        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=yakkatikarthiksai08@gmail.com&su=Portfolio%20Inquiry"
          target="_blank"
          rel="noopener noreferrer"
          className="
          bg-[#111827]/80
          border border-green-500
          rounded-xl p-6 text-center
          hover:shadow-[0_0_35px_#00ff99]
          hover:-translate-y-2
          transition-all duration-300
          "
        >
          <div className="text-5xl mb-4">📧</div>

          <h3 className="text-cyan-400 text-xl">Email</h3>

          <p className="text-gray-400 mt-2">Send Message</p>

          <p className="text-green-400 mt-4 text-sm break-all">
            yakkatikarthiksai08@gmail.com
          </p>
        </a>
      </div>

      <div
        className="
        mt-12
        bg-[#111827]/80
        border border-green-500
        rounded-xl
        p-8
        text-center
        "
      >
        <h3 className="text-green-400 text-2xl mb-4">STATUS: AVAILABLE</h3>

        <p className="text-gray-400">
          Cybersecurity Student • Blue Team Enthusiast • Security Engineering
          Aspirant
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <a
            href="https://github.com/YakkatiKarthikSai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:text-green-400"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/karthik-sai-yakkati/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:text-green-400"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
