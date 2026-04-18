"use client";

import React, { useEffect, useState, useRef } from "react";

const CHARS = "!@#$%^&*()_+{}[]|:;<>,.?/¥€£0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

interface TextScrambleProps {
  text: string;
  className?: string;
}

export default function TextScramble({ text, className = "" }: TextScrambleProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isHovering, setIsHovering] = useState(false);
  const [isGlitching, setIsGlitching] = useState(false);
  const animationRef = useRef<number | null>(null);

  const scramble = () => {
    let iteration = 0;
    const maxIterations = text.length;
    // Aim for around 1.2s total depending on framerate (assuming 60fps)
    // 60 frames * 1.2 = 72 frames
    const step = Math.max(maxIterations / 70, 0.25); 

    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }

    setIsGlitching(true);
    setTimeout(() => setIsGlitching(false), 150);

    const startTime = Date.now();
    const SCRAMBLE_DURATION = 1000; // 1 second of pure scrambling

    const tick = () => {
      const elapsed = Date.now() - startTime;
      
      // Only start resolving the text after the scramble duration
      if (elapsed > SCRAMBLE_DURATION) {
        iteration += step;
      }

      setDisplayText(
        text
          .split("")
          .map((letter, index) => {
            if (letter === " ") return " ";
            if (index < iteration) {
              return text[index];
            }
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (iteration < maxIterations) {
        animationRef.current = requestAnimationFrame(tick);
      }
    };

    animationRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    // Small delay to allow the hero section to start animating in before scrambling
    const initDelay = setTimeout(scramble, 300);
    return () => {
      clearTimeout(initDelay);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  const handleMouseEnter = () => {
    if (!isHovering) {
      setIsHovering(true);
      scramble();
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
  };

  return (
    <span
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`inline-block transition-colors duration-300 pointer-events-auto cursor-default font-mono ${
        isHovering ? "text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.7)]" : ""
      } ${isGlitching ? "opacity-80" : "opacity-100"} ${className}`}
    >
      {displayText}
    </span>
  );
}
