export default function Loading() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#050816]">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto" />

        <h2 className="mt-6 text-xl font-semibold">Loading Portfolio...</h2>
      </div>
    </main>
  );
}
