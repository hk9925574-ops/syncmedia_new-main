"use client";

export default function ScrollIndicator() {
  return (
    <a
      href="#services"
      className="pointer-events-auto mt-8 flex flex-col items-center transition-opacity duration-300 hover:opacity-70"
    >
      <span className="telemetry-label mb-3 text-theme-steel">Scroll</span>
      <div className="relative h-14 w-[2px] overflow-hidden bg-white/10">
        <div className="absolute inset-x-0 top-0 h-1/2 animate-[scrollTick_1.6s_ease-in-out_infinite] bg-theme-ember" />
      </div>
      <style>{`
        @keyframes scrollTick {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
      `}</style>
    </a>
  );
}
