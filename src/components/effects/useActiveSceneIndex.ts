"use client";

import { useEffect, useState } from "react";

// Must match the number of <SceneN /> entries in GlobalScene.tsx and the
// totalZ math in CameraRig.tsx (scenes sit at z = 0, -20, -40 ... -20*(N-1)).
export const TOTAL_SCENES = 11;

// The 9 3D scenes each occupy one 100vh block at the top of the page. Work
// and Contact come after them as plain HTML sections with their own
// (often taller than 100vh) height. Scroll progress for the camera/scene
// system must be measured against just that first 9-viewport block —
// dividing by the *whole* document (document.documentElement.scrollHeight)
// stretches "offset 1" out to the bottom of the Contact form, so the camera
// keeps crawling toward scene 9's position — and scene 9 stays mounted,
// its floating Html dashboard panel drifting on top of Work/Contact —
// for the entire time the visitor is scrolling through them.
function getStoryHeight() {
  return (TOTAL_SCENES - 1) * window.innerHeight;
}

/**
 * Tracks which scene the camera is currently closest to, and whether the
 * visitor has scrolled past the 3D story entirely (into Work/Contact).
 * Only the *rounded* index changing triggers a re-render, so this does not
 * fire on every scroll pixel - just at most 8 times for a full scroll
 * through the 9 scenes.
 */
export function useStoryScroll() {
  const [state, setState] = useState(() => {
    return { activeIndex: 0, progress: 0, isPastStory: false };
  });

  useEffect(() => {
    let ticking = false;

    const compute = () => {
      const storyHeight = getStoryHeight();
      const progress = storyHeight > 0 ? Math.min(1, window.scrollY / storyHeight) : 0;
      const rawIndex = progress * (TOTAL_SCENES - 1);
      const activeIndex = Math.round(Math.min(TOTAL_SCENES - 1, Math.max(0, rawIndex)));
      const isPastStory = window.scrollY >= storyHeight;
      return { activeIndex, progress, isPastStory };
    };

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setState((prev) => {
          const next = compute();
          return prev.activeIndex === next.activeIndex && prev.isPastStory === next.isPastStory
            ? prev
            : next;
        });
        ticking = false;
      });
    };

    // Re-sync in case layout shifted between the lazy initializer above and
    // mount (e.g. scrollbars changing innerHeight), without ever calling
    // setState synchronously in the effect body itself — this listener
    // firing async on the next scroll/resize event is enough.
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return state;
}

// Back-compat default export for call sites that only need the index.
export default function useActiveSceneIndex(): number {
  return useStoryScroll().activeIndex;
}
