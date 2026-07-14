"use client";

export default function HeroButtons() {
  return (
    <div className="pointer-events-auto mt-6 flex flex-col gap-4 sm:flex-row sm:gap-6">
      <button className="group relative overflow-hidden rounded-md bg-theme-ember px-8 py-4 font-semibold text-theme-void transition-transform duration-300 hover:scale-[1.03] focus-visible:scale-[1.03]">
        <span className="relative z-10">See It In Action</span>
        <span className="absolute inset-0 -translate-x-full bg-theme-paper/30 transition-transform duration-500 group-hover:translate-x-0" />
      </button>

      <button className="rounded-md border border-white/15 bg-white/[0.03] px-8 py-4 font-semibold text-theme-paper backdrop-blur-xl transition-all duration-300 hover:border-theme-ember/50 hover:bg-theme-ember/5">
        Talk To Us
      </button>
    </div>
  );
}
