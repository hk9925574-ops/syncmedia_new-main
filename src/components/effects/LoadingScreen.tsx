"use client";

import { useEffect, useState } from "react";
import { useProgress } from "@react-three/drei";
import { theme } from "@/lib/theme";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const { progress, active } = useProgress();
  const [isLoaded, setIsLoaded] = useState(false);
  const [displayProgress, setDisplayProgress] = useState(0);

  // Smoothly interpolate the display progress
  useEffect(() => {
    let raf: number;
    const updateProgress = () => {
      setDisplayProgress((prev) => {
        const diff = progress - prev;
        const next = prev + diff * 0.1;
        if (Math.abs(progress - next) < 0.5) return progress;
        return next;
      });
      raf = requestAnimationFrame(updateProgress);
    };
    raf = requestAnimationFrame(updateProgress);
    return () => cancelAnimationFrame(raf);
  }, [progress]);

  useEffect(() => {
    if (!active && displayProgress >= 99) {
      const timer = setTimeout(() => setIsLoaded(true), 500); // short pause at 100%
      return () => clearTimeout(timer);
    }
  }, [active, displayProgress]);

  return (
    <div
      className="fixed inset-0 z-[100] pointer-events-none"
      style={{ overflow: "hidden" }}
    >
      <AnimatePresence>
        {!isLoaded && (
          <>
            {/* Top Shutter */}
            <motion.div
              initial={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
              className="absolute top-0 left-0 w-full h-[50vh] flex flex-col justify-end items-center pointer-events-auto"
              style={{ background: theme.void, borderBottom: `1px solid ${theme.metal}` }}
            >
              <div className="mb-4">
                <span className="text-[120px] font-bold text-white tracking-tighter leading-none" style={{ fontFamily: "var(--font-bebas)" }}>
                  {Math.round(displayProgress)}
                </span>
                <span className="text-xl text-theme-ember ml-2 font-bold">%</span>
              </div>
            </motion.div>

            {/* Bottom Shutter */}
            <motion.div
              initial={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
              className="absolute bottom-0 left-0 w-full h-[50vh] flex flex-col justify-start items-center pointer-events-auto"
              style={{ background: theme.void, borderTop: `1px solid ${theme.metal}` }}
            >
              <div className="mt-4 text-theme-paper/50 tracking-[0.3em] uppercase text-xs">
                INITIALIZING CROSS-MEDIA ENGINE
              </div>
              <div className="w-64 h-[1px] bg-theme-metal/50 mt-8 relative overflow-hidden">
                <motion.div 
                  className="absolute top-0 left-0 h-full"
                  style={{ 
                    background: theme.ember, 
                    width: `${displayProgress}%`,
                    boxShadow: `0 0 10px ${theme.ember}`
                  }}
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
