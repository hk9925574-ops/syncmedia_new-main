"use client";

import { useEffect, useRef } from "react";
import { motion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  // Smooth springs for trailing effect
  const cursorX = useSpring(0, { damping: 25, stiffness: 200, mass: 0.5 });
  const cursorY = useSpring(0, { damping: 25, stiffness: 200, mass: 0.5 });

  useEffect(() => {
    // Center initially
    cursorX.set(window.innerWidth / 2);
    cursorY.set(window.innerHeight / 2);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16); // Center the 32px cursor
      cursorY.set(e.clientY - 16);
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [cursorX, cursorY]);

  return (
    <>
      <style>{`
        /* Hide default cursor globally */
        body {
          cursor: none;
        }
        /* Except on links and buttons, where we might want the pointer */
        a, button, select, input, textarea {
          cursor: pointer;
        }
      `}</style>
      <motion.div
        ref={cursorRef}
        className="pointer-events-none fixed left-0 top-0 z-[10000] h-8 w-8 rounded-full border border-white/50 mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      >
        <div className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
      </motion.div>
    </>
  );
}
