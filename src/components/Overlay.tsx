"use client";

import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import InteractiveHeroName from "./InteractiveHeroName";
import TextScramble from "./TextScramble";

export default function Overlay({ progress }: { progress: MotionValue<number> }) {
  // Section 1 — fade out, then fully remove from paint (no faint residue from opacity/filters)
  const opacity1 = useTransform(progress, [0, 0.03, 0.1], [1, 1, 0]);
  const y1 = useTransform(progress, [0, 0.1], [0, -80]);
  const heroVisibility = useTransform(progress, (p) => (p < 0.1 ? "visible" : "hidden"));

  // Section 2 — starts as hero finishes
  const opacity2 = useTransform(progress, [0.12, 0.22, 0.45, 0.5], [0, 1, 1, 0]);
  const y2 = useTransform(progress, [0.12, 0.5], [100, -100]);

  // Section 3 (55% to 75%)
  const opacity3 = useTransform(progress, [0.5, 0.6, 0.75, 0.8], [0, 1, 1, 0]);
  const y3 = useTransform(progress, [0.5, 0.8], [100, -100]);

  // Section 4 (85% to 100%) - final fade out into projects
  const opacity4 = useTransform(progress, [0.75, 0.85, 1], [0, 1, 0]);
  const y4 = useTransform(progress, [0.75, 1], [100, -50]);

  return (
    <div className="absolute inset-0 z-20 pointer-events-none flex items-center p-8 lg:p-24">

      {/* Section 1: Center */}
      <motion.div
        style={{ opacity: opacity1, y: y1, visibility: heroVisibility }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center"
      >
        <InteractiveHeroName text="Bennet Binu Varghese" />
        <p className="mt-4 text-xl md:text-2xl font-light tracking-wide text-zinc-300 pointer-events-auto">
          <TextScramble text="Cyber Security Engineer" />
        </p>
      </motion.div>

      {/* Section 2: Left aligned */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute left-8 lg:left-24 top-1/2 -translate-y-1/2 max-w-lg"
      >
        <h2 className="text-4xl md:text-6xl font-semibold leading-tight text-white drop-shadow-2xl">
          I build secure <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">systems</span>
        </h2>
        <p className="mt-6 text-lg text-zinc-400 font-light max-w-md drop-shadow-md">
          Combining cloud scalability with deep cybersecurity. Delivering infrastructures that are robust, intelligent, and threat-resilient
        </p>
      </motion.div>

      {/* Section 4: Scroll prompt to projects */}
      <motion.div
        style={{ opacity: opacity4, y: y4 }}
        className="absolute inset-0 flex flex-col items-center justify-end pb-32 text-center"
      >
        <a
          href="#projects"
          className="pointer-events-auto text-3xl font-medium tracking-wide text-white mb-2 drop-shadow-md transition-opacity hover:opacity-80"
        >
          Explore My Work
        </a>
        <div className="w-[1px] h-16 bg-gradient-to-b from-white/50 to-transparent mx-auto mt-4" />
      </motion.div>

    </div>
  );
}
