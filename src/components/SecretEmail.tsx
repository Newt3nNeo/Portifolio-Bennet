"use client";

import React, { useState, useRef, useEffect, MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, RefreshCw } from "lucide-react";

const CHARS = "!@#$%^&*()_+{}[]|:;<>,.?/¥€£0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

interface SecretEmailProps {
  defaultEmail?: string;
  secretEmail?: string;
  className?: string;
}

export default function SecretEmail({
  defaultEmail = "mygmail@gmail.com",
  secretEmail = "newt3nneo@protonmail.com",
  className = "",
}: SecretEmailProps) {
  const [isRevealed, setIsRevealed] = useState(false);
  const [displayText, setDisplayText] = useState(defaultEmail);
  const [isGlitching, setIsGlitching] = useState(false);
  const [copied, setCopied] = useState(false);
  const animationRef = useRef<number | null>(null);
  const hasMounted = useRef(false);

  const currentEmail = isRevealed ? secretEmail : defaultEmail;

  const scramble = (targetText: string) => {
    let iteration = 0;
    const step = targetText.length / 20;

    setIsGlitching(true);
    setTimeout(() => setIsGlitching(false), 150);

    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }

    const tick = () => {
      iteration += step;
      
      let newText = "";
      for (let i = 0; i < targetText.length; i++) {
        if (i < iteration) {
          newText += targetText[i];
        } else {
          newText += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      }

      setDisplayText(newText);

      if (iteration < targetText.length) {
        animationRef.current = requestAnimationFrame(tick);
      } else {
        setDisplayText(targetText);
      }
    };

    animationRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    
    scramble(currentEmail);
    
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRevealed, secretEmail, defaultEmail]);

  const handleCopy = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(currentEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleEmail = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsRevealed(!isRevealed);
  };

  return (
    <div className={`group relative inline-flex items-center gap-3 font-mono transition-all duration-300 ${className}`}>
      <a 
        href={`mailto:${currentEmail}`}
        className={`transition-all duration-300 hover:text-emerald-400 hover:drop-shadow-[0_0_10px_rgba(52,211,153,0.6)] ${
          isGlitching ? "opacity-90" : "opacity-100"
        } ${
          isRevealed 
            ? "text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.4)]" 
            : "text-white/90"
        }`}
      >
        <span>{displayText}</span>
      </a>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button 
          onClick={handleCopy}
          className="p-1.5 text-[#8e96ab] hover:text-emerald-400 transition-colors rounded-md hover:bg-white/5"
          aria-label="Copy email"
          title="Copy to clipboard"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
        </button>

        <button
          onClick={toggleEmail}
          className="p-1.5 text-[#8e96ab] hover:text-emerald-400 transition-colors rounded-md hover:bg-white/5"
          aria-label="Toggle secret email"
          title="Toggle email"
        >
          <RefreshCw size={14} className={isRevealed ? "rotate-180 transition-transform duration-500" : "transition-transform duration-500"} />
        </button>
      </div>
    </div>
  );
}
