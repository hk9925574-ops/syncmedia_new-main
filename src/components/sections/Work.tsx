"use client";

import LazyCanvasMount from "@/components/effects/LazyCanvasMount";
import SectionMark from "@/components/effects/SectionMark";
import WorkFrame3D from "@/components/worlds/WorkFrame3D";
import { theme } from "@/lib/theme";

const work = [
  { label: "Northline Media Group — Cross-Screen Rollout", tag: "TV + Streaming + Social", color: theme.ember },
  { label: "Vantage Retail — Attribution Study", tag: "Identity Resolution / Modeling", color: theme.violet },
  { label: "Aperture Network — Real-Time Dashboard", tag: "API Integration / Analytics", color: theme.champagne },
];

export default function Work() {
  return (
    <section id="work" className="relative bg-theme-void px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionMark label="Selected work" index="02" />
        <h2 className="max-w-2xl font-display text-5xl leading-[0.95] text-theme-paper md:text-6xl">
          Measured in production.
        </h2>

        <div className="mt-16 flex flex-col divide-y divide-theme-line border-y border-theme-line">
          {work.map((item) => (
            <div
              key={item.label}
              tabIndex={0}
              className="group flex cursor-pointer items-center justify-between gap-6 py-8 transition-colors duration-300 hover:bg-theme-ember/[0.03] focus-visible:bg-theme-ember/[0.03]"
            >
              <div className="flex-1">
                <span className="text-xl font-semibold text-theme-paper transition-colors duration-300 group-hover:text-theme-ember md:text-2xl">
                  {item.label}
                </span>
                <div className="telemetry-label mt-2 text-theme-steel">{item.tag}</div>
              </div>
              <LazyCanvasMount className="h-24 w-32 shrink-0 transition-transform duration-300 group-hover:scale-110">
                <WorkFrame3D color={item.color} />
              </LazyCanvasMount>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
