import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#050816] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-8xl font-black text-cyan-400">404</h1>

        <h2 className="text-3xl mt-6 font-bold">Page Not Found</h2>

        <p className="text-slate-400 mt-4">
          The page you requested does not exist.
        </p>

        <Link
          href="/"
          className="
          inline-block
          mt-8
          px-6
          py-3
          rounded-xl
          bg-cyan-500
          text-black
          font-semibold
          "
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}
