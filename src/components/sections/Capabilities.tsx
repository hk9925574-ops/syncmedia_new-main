"use client";

import { useState } from "react";
import LazyCanvasMount from "@/components/effects/LazyCanvasMount";
import SectionMark from "@/components/effects/SectionMark";
import MiniIconScene from "@/components/worlds/MiniIconScene";
import { IconKind } from "@/components/worlds/CapabilityIcon3D";
import { theme } from "@/lib/theme";

const capabilities: { kind: IconKind; color: string; title: string; copy: string }[] = [
  { kind: "video", color: theme.ember, title: "Cross-Screen Tracking", copy: "Follow one viewer across TV, streaming, mobile, and out-of-home without losing the thread." },
  { kind: "photo", color: theme.champagne, title: "Identity Resolution", copy: "Match devices and sessions back to a single audience member, privacy-safe by design." },
  { kind: "post", color: theme.violet, title: "Real-Time Analytics", copy: "Reach, frequency, and overlap, updated as campaigns run — not weeks after they end." },
  { kind: "audio", color: theme.ember, title: "Signal Sync", copy: "One measurement clock across every media source, so numbers from different channels actually compare." },
  { kind: "ai", color: theme.violet, title: "AI-Powered Attribution", copy: "Modeling that closes the gaps between deterministic and probabilistic data, transparently." },
  { kind: "cloud", color: theme.champagne, title: "API & Data Integration", copy: "Pipe synced audience data straight into the stack you already run — no rip and replace." },
];

export default function Capabilities() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="services" className="relative bg-theme-void px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionMark label="What we measure" index="01" />
        <h2 className="max-w-2xl font-display text-5xl leading-[0.95] text-theme-paper md:text-6xl">
          One signal, every screen.
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap, i) => (
            <div
              key={cap.title}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx((cur) => (cur === i ? null : cur))}
              onFocus={() => setHoveredIdx(i)}
              onBlur={() => setHoveredIdx((cur) => (cur === i ? null : cur))}
              tabIndex={0}
              className="bracket-frame group rounded-lg border border-theme-line bg-white/[0.02] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-theme-ember/30 hover:bg-theme-ember/[0.03] focus-visible:-translate-y-1"
            >
              <LazyCanvasMount className="h-24 w-24">
                <MiniIconScene kind={cap.kind} color={cap.color} boost={hoveredIdx === i ? 3 : 1} />
              </LazyCanvasMount>
              <h3 className="mt-3 text-lg font-semibold text-theme-paper">{cap.title}</h3>
              <p className="mt-3 text-sm leading-6 text-theme-paper/70">{cap.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
