"use client";

import LazyCanvasMount from "./LazyCanvasMount";
import ApertureMark from "@/components/worlds/ApertureMark";

export default function SectionMark({ label, index }: { label: string; index?: string }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <LazyCanvasMount className="h-7 w-7 shrink-0">
        <ApertureMark />
      </LazyCanvasMount>
      {index && <span className="telemetry-label text-theme-steel">{index}</span>}
      <p className="telemetry-label text-theme-ember">{label}</p>
      <span className="h-px flex-1 bg-theme-line-strong" />
    </div>
  );
}
