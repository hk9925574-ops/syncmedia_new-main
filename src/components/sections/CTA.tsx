"use client";

import { useState } from "react";
import LazyCanvasMount from "@/components/effects/LazyCanvasMount";
import SectionMark from "@/components/effects/SectionMark";
import CTAIrisAccent from "@/components/worlds/CTAIrisAccent";

export default function CTA() {
  const [buttonHovered, setButtonHovered] = useState(false);

  return (
    <section id="contact" className="relative bg-theme-void px-6 py-28 md:py-36">
      <div className="bracket-frame relative mx-auto max-w-4xl overflow-hidden rounded-lg border border-theme-line bg-gradient-to-b from-theme-ember/[0.06] to-transparent px-8 py-16 text-center">
        <LazyCanvasMount className="pointer-events-none absolute inset-0 opacity-25">
          <CTAIrisAccent hovered={buttonHovered} />
        </LazyCanvasMount>

        <div className="relative flex flex-col items-center">
          <SectionMark label="Start a project" index="03" />
          <h2 className="font-display text-5xl leading-[0.95] text-theme-paper md:text-6xl">
            Ready to measure the whole picture?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-theme-paper/70">
            Tell us what you&apos;re running and where — we&apos;ll show you what synced measurement looks like across it.
          </p>
          <button
            onMouseEnter={() => setButtonHovered(true)}
            onMouseLeave={() => setButtonHovered(false)}
            onFocus={() => setButtonHovered(true)}
            onBlur={() => setButtonHovered(false)}
            className="mt-10 rounded-md bg-theme-ember px-10 py-4 font-semibold text-theme-void transition-transform duration-300 hover:scale-[1.03] focus-visible:scale-[1.03]"
          >
            Start a project
          </button>
        </div>
      </div>

      <footer className="mx-auto mt-24 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-theme-line pt-8 text-sm text-theme-steel md:flex-row">
        <span>© {new Date().getFullYear()} SyncMedia</span>
        <span className="telemetry-label">Cross-Media Audience Measurement</span>
      </footer>
    </section>
  );
}
