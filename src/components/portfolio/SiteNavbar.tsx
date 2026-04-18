"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Certs", href: "#certifications" },
  { name: "Contact", href: "#contact" },
] as const;

export default function SiteNavbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = (
    <>
      {NAV_LINKS.map((link) => (
        <a
          key={link.name}
          href={link.href}
          onClick={() => setOpen(false)}
          className="text-sm font-medium text-[#8e96ab] transition-colors hover:text-emerald-400/95 md:text-[0.9rem]"
        >
          {link.name}
        </a>
      ))}
    </>
  );

  return (
    <nav className="fixed left-0 top-0 z-[1000] w-full px-6 pt-4 sm:px-10 lg:px-16 lg:pt-5">
      <div
        className={`relative z-[1002] mx-auto flex w-full max-w-[1200px] items-center justify-between transition-all duration-300 ${
          scrolled
            ? "rounded-2xl border border-white/[0.12] bg-gradient-to-r from-[#080910]/95 to-[#0a0a14]/95 px-5 py-3.5 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:px-6"
            : "border border-transparent bg-transparent py-2"
        }`}
      >
        <a
          href="#home"
          className="group relative text-[0.95rem] font-bold tracking-tight text-white transition-all hover:text-emerald-400/90"
        >
          Newt3n<span className="text-white/30">.</span><span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent group-hover:from-blue-300 group-hover:to-emerald-300">Sec</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">{links}</div>

        <button
          type="button"
          className="rounded-lg p-1.5 text-white/70 transition-all hover:bg-white/[0.08] hover:text-white md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div
        className={`fixed inset-0 top-0 z-[1001] flex flex-col items-center justify-center gap-10 bg-[#050508]/97 px-8 transition-[opacity,transform,visibility] duration-300 ease-out md:hidden ${
          open
            ? "pointer-events-auto visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-3 opacity-0"
        }`}
        aria-hidden={!open}
      >
        {links}
      </div>
    </nav>
  );
}
