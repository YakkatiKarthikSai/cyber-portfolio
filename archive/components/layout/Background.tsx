"use client";

export default function Background() {
  return (
    <>
      <div className="fixed inset-0 -z-20 bg-[#050816]" />

      <div
        className="
          fixed
          inset-0
          -z-10
          opacity-[0.05]
          bg-[linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)]
          bg-[size:40px_40px]
        "
      />

      <div
        className="
          fixed
          top-[-200px]
          right-[-150px]
          h-[500px]
          w-[500px]
          rounded-full
          bg-cyan-500/10
          blur-[140px]
          -z-10
        "
      />

      <div
        className="
          fixed
          bottom-[-250px]
          left-[-150px]
          h-[500px]
          w-[500px]
          rounded-full
          bg-green-500/10
          blur-[160px]
          -z-10
        "
      />
    </>
  );
}
