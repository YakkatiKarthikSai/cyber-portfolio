"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="min-h-screen bg-[#050816] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold">Something went wrong</h1>

        <button
          onClick={() => reset()}
          className="
          mt-8
          px-6
          py-3
          rounded-xl
          bg-cyan-500
          text-black
          "
        >
          Try Again
        </button>
      </div>
    </main>
  );
}
