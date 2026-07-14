"use client";

import HeroButtons from "./HeroButtons";
import ScrollIndicator from "./ScrollIndicator";

// Framed layout: headline pinned to the top, tagline/CTAs pinned to the
// bottom, leaving the iris clear in the vertical center. Corner brackets
// turn the whole viewport into a HUD frame — the site's signature move.
export default function HeroContent() {
  return (
    <section className="bracket-frame pointer-events-none absolute inset-6 z-20 flex flex-col items-center justify-between px-6 py-10 text-center md:inset-10 md:py-16">
      <div>
        <p className="telemetry-label mb-4 text-theme-ember">
          Cross-Media Audience Measurement
        </p>
        <h1 className="font-display text-7xl leading-none tracking-wide text-theme-paper md:text-8xl">
          SYNC<span className="text-theme-ember">MEDIA</span>
        </h1>
      </div>

      <div className="flex flex-col items-center">
        <p className="mx-auto max-w-xl text-lg leading-8 text-theme-paper/75">
          One signal, synced across every screen your audience watches —
          TV, streaming, social, and out-of-home, measured as a single truth.
        </p>

        <HeroButtons />
        <ScrollIndicator />
      </div>
    </section>
  );
}
