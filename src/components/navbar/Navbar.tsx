"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 z-50 w-full">
      <nav
        className={`mx-4 mt-4 flex h-[72px] items-center justify-between rounded-xl border px-6 backdrop-blur-2xl transition-all duration-500 md:mx-6 md:mt-6 md:px-8 ${
          scrolled
            ? "border-theme-ember/20 bg-theme-void/80 shadow-[0_0_40px_-12px_rgba(255,106,61,0.15)]"
            : "border-white/10 bg-white/[0.03]"
        }`}
      >
        <a
          href="#top"
          className="group flex cursor-pointer items-center gap-3"
        >
          {/* Drop the real SyncMedia logo file at public/logo.svg (or .png) —
              this is the only place it needs to go. */}
          <img
            src="/sync-logo.png"
            alt="SyncMedia"
            className="h-8 w-auto shrink-0"
            style={{ filter: "invert(1) brightness(2)" }}
          />
          <h1 className="font-display text-2xl tracking-[0.2em] text-theme-paper transition-colors duration-300 group-hover:text-theme-ember">
            SYNCMEDIA
          </h1>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => {
            if (link.href.startsWith("/")) {
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="telemetry-label relative text-theme-paper/70 transition-colors duration-300 hover:text-theme-ember cursor-pointer"
                >
                  {link.label}
                </a>
              );
            }
            return (
              <button
                key={link.label}
                onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
                className="telemetry-label relative text-theme-paper/70 transition-colors duration-300 hover:text-theme-ember cursor-pointer"
              >
                {link.label}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
          className="telemetry-label rounded-md border border-theme-ember/40 bg-theme-ember/10 px-5 py-3 text-theme-ember transition-all duration-300 hover:bg-theme-ember hover:text-theme-void hover:shadow-[0_0_24px_-4px_rgba(255,106,61,0.6)] cursor-pointer"
        >
          Get Started
        </button>
      </nav>
    </header>
  );
}
