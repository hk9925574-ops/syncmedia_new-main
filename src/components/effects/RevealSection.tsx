"use client";

import { motion } from "framer-motion";

// Scroll-triggered fade + slide + scale reveal for the two HTML sections
// that come after the 3D scene stack (Work, Contact). Those sections
// previously just appeared with a hard cut once scrolled into view; this
// gives them the same "arriving" feel as the camera-driven 3D scenes above.
// `once` keeps it a one-time entrance rather than a re-trigger on every
// scroll direction change, so it doesn't get distracting on long pages.
export default function RevealSection({
  children,
  id,
  delay = 0,
}: {
  children: React.ReactNode;
  id?: string;
  delay?: number;
}) {
  return (
    <motion.div
      id={id}
      style={{ minHeight: "100vh", width: "100%", display: "flex", alignItems: "center", justifyContent: "center", padding: "100px 20px" }}
      initial={{ opacity: 0, y: 56, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
