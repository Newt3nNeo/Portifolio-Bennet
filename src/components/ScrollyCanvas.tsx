"use client";

import React, { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 64;

import Overlay from "./Overlay";

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(0);

  // Scroll logic
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    // Preload images
    const loadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];

      for (let i = 0; i < FRAME_COUNT; i++) {
        const img = new Image();
        const paddedIndex = String(i).padStart(2, "0");
        img.src = `/sequence/frame_${paddedIndex}_delay-0.062s.png`;
        
        await new Promise<void>((resolve) => {
          img.onload = () => {
            loadedImages.push(img);
            setImagesLoaded((prev) => prev + 1);
            resolve();
          };
          img.onerror = () => {
            console.error(`Error loading image: ${img.src}`);
            resolve();
          }
        });
      }
      setImages(loadedImages);
    };

    loadImages();
  }, []);

  const drawImage = (index: number) => {
    if (images.length === 0 || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[Math.round(index)];
    if (!img) return;

    // object-fit: cover logic
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgRatio;
      offsetX = 0;
      offsetY = (canvas.height - drawHeight) / 2;
    } else {
      drawWidth = canvas.height * imgRatio;
      drawHeight = canvas.height;
      offsetX = (canvas.width - drawWidth) / 2;
      offsetY = 0;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Resize listener
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        drawImage(frameIndex.get());
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [images]); // Re-bind when images load

  // Draw exactly on frame change
  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (images.length === FRAME_COUNT) {
      drawImage(latest);
    }
  });

  return (
    <div
      ref={containerRef}
      id="home"
      className="relative h-[500vh] w-full bg-[#0F0F11]"
    >
      <div className="relative sticky top-0 h-screen w-full overflow-hidden">
        {/* Loading Indicator */}
        {imagesLoaded < FRAME_COUNT && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#0F0F11] text-white">
            <p className="mb-4 text-xs font-mono uppercase tracking-widest text-zinc-400">
              Initializing Experience
            </p>
            <div className="h-0.5 w-48 overflow-hidden rounded-full bg-white/10">
              <div 
                className="h-full bg-white transition-all duration-200"
                style={{ width: `${(imagesLoaded / FRAME_COUNT) * 100}%` }}
              />
            </div>
          </div>
        )}

        <canvas
          ref={canvasRef}
          className="absolute inset-0 z-0 h-full w-full object-cover"
        />

        <Overlay progress={scrollYProgress} />
      </div>
    </div>
  );
}
