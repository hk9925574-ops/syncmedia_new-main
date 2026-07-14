"use client";

import { useStoryScroll, TOTAL_SCENES } from "@/components/effects/useActiveSceneIndex";
import { theme } from "@/lib/theme";

const SCENE_LABELS = [
  "Portal",
  "Universe",
  "Assembly",
  "Brand",
  "Services",
  "Portfolio",
  "Clients",
  "Command",
  "Analytics",
  "Measurement",
  "Solutions",
];

function scrollToScene(index: number) {
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const fraction = index / (TOTAL_SCENES - 1);
  window.scrollTo({ top: fraction * scrollHeight, behavior: "smooth" });
}

export default function SideNav() {
  const { activeIndex, isPastStory } = useStoryScroll();

  return (
    <nav
      className={`fixed right-6 top-1/2 z-50 -translate-y-1/2 flex-col items-end gap-3 md:flex transition-opacity duration-500 ${
        isPastStory ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      aria-label="Scene navigation"
    >
      <span className="telemetry-label mb-1 text-theme-steel">
        {String(activeIndex + 1).padStart(2, "0")} / {String(TOTAL_SCENES).padStart(2, "0")}
      </span>
      {Array.from({ length: TOTAL_SCENES }, (_, index) => {
        const isActive = index === activeIndex;
        const label = SCENE_LABELS[index] ?? `Scene ${index + 1}`;

        return (
          <button
            key={index}
            onClick={() => scrollToScene(index)}
            className="group flex items-center gap-3 rounded-md px-1 py-0.5"
            aria-label={`Go to ${label}`}
            aria-current={isActive ? "true" : undefined}
          >
            <span
              className="telemetry-label transition-all duration-300 group-hover:text-theme-paper/80"
              style={{ color: isActive ? theme.paper : "transparent" }}
            >
              {label}
            </span>
            <span
              className="block rounded-full transition-all duration-300"
              style={{
                width: isActive ? "22px" : "8px",
                height: "2px",
                background: isActive ? theme.ember : `${theme.paper}33`,
                boxShadow: isActive ? `0 0 10px 1px ${theme.ember}66` : "none",
              }}
            />
          </button>
        );
      })}
    </nav>
  );
}
