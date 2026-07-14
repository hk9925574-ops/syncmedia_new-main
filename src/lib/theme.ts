// SyncMedia design tokens — 3D scene + UI both read from here.
//
// Palette pulled directly from the reference capture: warm near-black,
// record-light ember for the primary accent/CTA, violet for the
// "sync pulse" motif, and champagne as a sparing rim-light highlight.
export const theme = {
  void: "#0B0710",       // background
  ink: "#1B1224",        // panel / card surfaces
  ink2: "#241831",       // raised panel (hover / active state)
  line: "rgba(245,239,232,0.08)", // hairline borders
  lineStrong: "rgba(245,239,232,0.16)",

  ember: "#FF6A3D",       // primary accent — record-light energy / CTAs
  emberDim: "#B84D2B",    // muted ember for subtle/disabled states
  emberDeep: "#2A140A",   // ember tinted into near-black, for glows on dark

  violet: "#A855F7",      // secondary accent — the "sync" pulse/connection color
  champagne: "#F2C879",   // tertiary highlight — used sparingly for rim light
  paper: "#F5EFE8",       // primary text, warm off-white (not pure white)
  steel: "#9C8F94",       // muted secondary/label text — warm neutral gray, not an accent
  fog: "#1A0F14",

  // Metal tones for the 3D scenes — warm charcoals so the ember/violet
  // rim lights produce visible gradients instead of flat silhouettes.
  metal: "#3A2E22",
  metalDark: "#241C15",
  metalLight: "#4A3B2C",
} as const;

export const type = {
  display: "var(--font-display)", // Bebas Neue — headline / scene titles
  body: "var(--font-body)",       // Space Grotesk — UI, copy
  mono: "var(--font-mono)",       // JetBrains Mono — telemetry, labels, data
} as const;
