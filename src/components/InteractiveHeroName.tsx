"use client";

import React, { useState, useRef } from "react";
import { motion, useSpring } from "framer-motion";

export default function InteractiveHeroName({ text = "Bennet Binu Varghese" }: { text?: string }) {
  return (
    <>
      <style>{`
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes glitch1 {
          0% { clip-path: inset(20% 0 80% 0); transform: translate(-2px, 1px); }
          20% { clip-path: inset(60% 0 10% 0); transform: translate(2px, -1px); }
          40% { clip-path: inset(40% 0 50% 0); transform: translate(-2px, 2px); }
          60% { clip-path: inset(80% 0 5% 0); transform: translate(2px, -2px); }
          80% { clip-path: inset(10% 0 70% 0); transform: translate(-1px, 1px); }
          100% { clip-path: inset(30% 0 40% 0); transform: translate(1px, -1px); }
        }
        @keyframes glitch2 {
          0% { clip-path: inset(10% 0 60% 0); transform: translate(2px, -1px); }
          20% { clip-path: inset(30% 0 20% 0); transform: translate(-2px, 2px); }
          40% { clip-path: inset(70% 0 10% 0); transform: translate(2px, -2px); }
          60% { clip-path: inset(20% 0 50% 0); transform: translate(-1px, 1px); }
          80% { clip-path: inset(50% 0 30% 0); transform: translate(1px, -1px); }
          100% { clip-path: inset(5% 0 80% 0); transform: translate(-2px, 1px); }
        }
      `}</style>
      <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white pointer-events-auto flex flex-wrap justify-center gap-x-[0.3em] cursor-default w-full">
        {text.split(" ").map((word, wIdx) => (
          <span key={wIdx} className="flex">
            {word.split("").map((char, cIdx) => (
              <Letter key={`${wIdx}-${cIdx}`} char={char} />
            ))}
          </span>
        ))}
      </h1>
    </>
  );
}

const Letter = ({ char }: { char: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isGlitching, setIsGlitching] = useState(false);
  
  // Smooth, tight cubic-bezier-like physics (higher damping = less wobble)
  const springConfig = { stiffness: 500, damping: 30, mass: 0.5 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);
  const scale = useSpring(1, springConfig);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (!ref.current || isGlitching) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    // Magnetic pull (tighter and less loose)
    x.set((clientX - centerX) * 0.2);
    y.set((clientY - centerY) * 0.2 - 6); // Subtle lift on direct interaction
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    scale.set(1.1); // Subtler scale up
    
    // 15% chance for a subtle cyber glitch on fresh enter
    if (Math.random() < 0.15) {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 200);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
    scale.set(1);
  };

  return (
    <motion.span
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ x, y, scale }}
      className="relative inline-block z-10"
    >
      <span
        className={`relative z-10 block transition-all duration-300 ${
          isHovered
            ? "text-transparent bg-clip-text bg-gradient-to-tr from-blue-400 via-cyan-300 to-purple-500 drop-shadow-[0_0_12px_rgba(34,211,238,0.7)]"
            : "text-white"
        }`}
        style={{
          backgroundSize: "200% auto",
          animation: isHovered ? "gradientMove 2.5s ease-in-out infinite" : "none",
        }}
      >
        {char}
      </span>
      
      {/* Glitch Effect - Renders only during glitching */}
      {isGlitching && (
        <>
          <span 
            className="absolute inset-0 block text-pink-500 mix-blend-screen z-0 opacity-70"
            style={{ animation: "glitch1 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) both infinite" }}
          >
            {char}
          </span>
          <span 
            className="absolute inset-0 block text-blue-500 mix-blend-screen z-0 opacity-70"
            style={{ animation: "glitch2 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) both infinite reverse" }}
          >
            {char}
          </span>
        </>
      )}
    </motion.span>
  );
};
