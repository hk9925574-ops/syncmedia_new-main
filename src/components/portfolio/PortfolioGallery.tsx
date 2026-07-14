"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { theme } from "@/lib/theme";

type Project = {
  title: string;
  category: string;
  gradient: string;
};

// Placeholder projects — swap `title`, `category`, and drop a real image/video
// into the card (see comment in ProjectCard) once real assets are ready.
const PROJECTS: Project[] = [
  { title: "Aperture Launch Film", category: "Brand Film", gradient: `linear-gradient(135deg, ${theme.ember}, ${theme.violet})` },
  { title: "Nova Streaming Campaign", category: "OTT / Digital", gradient: `linear-gradient(135deg, ${theme.violet}, ${theme.champagne})` },
  { title: "Command Series", category: "Documentary", gradient: `linear-gradient(135deg, ${theme.champagne}, ${theme.ember})` },
  { title: "Assembly Product Reveal", category: "Product Film", gradient: `linear-gradient(135deg, ${theme.ember}, ${theme.metalLight})` },
  { title: "Portal Rebrand", category: "Brand Identity", gradient: `linear-gradient(135deg, ${theme.metalLight}, ${theme.violet})` },
  { title: "Universe Live Event", category: "Live / Broadcast", gradient: `linear-gradient(135deg, ${theme.violet}, ${theme.ember})` },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      tabIndex={0}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="pointer-events-auto cursor-pointer rounded-lg transition-transform duration-300"
      style={{
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
      }}
    >
      <div
        className="bracket-frame relative overflow-hidden rounded-lg transition-shadow duration-300"
        style={{
          aspectRatio: "16 / 10",
          background: project.gradient,
          boxShadow: hovered
            ? `0 20px 50px -15px ${theme.violet}55`
            : `0 10px 30px -15px ${theme.void}`,
        }}
      >
        {/* Placeholder thumbnail area — replace this div with a real
            <img src="..." /> or <video /> once assets are ready. */}
        <div
          className="telemetry-label absolute inset-0 flex items-center justify-center transition-opacity duration-300"
          style={{
            background: `${theme.void}55`,
            color: theme.ember,
            opacity: hovered ? 1 : 0,
          }}
        >
          View project →
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div style={{ color: theme.paper, fontSize: "15px", fontWeight: 500, fontFamily: "var(--font-body)" }}>{project.title}</div>
        <div className="telemetry-label" style={{ color: theme.steel }}>
          {project.category}
        </div>
      </div>
    </motion.div>
  );
}

export default function PortfolioGallery() {
  return (
    <div className="w-full max-w-5xl px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-auto mb-10 text-center"
        style={{ color: theme.paper }}
      >
        <h2 className="font-display text-5xl tracking-wide text-theme-paper">SELECTED WORK</h2>
        <p className="telemetry-label mt-3" style={{ color: theme.steel }}>
          A sample of recent projects
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}
