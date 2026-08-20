"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { MotionValue, useMotionValueEvent, useTransform } from "framer-motion";
import { Cake } from "lucide-react";

interface HeroSequenceProps {
  scrollYProgress: MotionValue<number>;
  onFrameUpdate?: (frame: number, total: number, isMobile: boolean) => void;
}

export function HeroSequence({ scrollYProgress, onFrameUpdate }: HeroSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [loaded, setLoaded] = useState<boolean>(false);
  const [loadingProgress, setLoadingProgress] = useState<number>(0);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(-1);
  const dimensionsRef = useRef({ width: 0, height: 0, dpr: 1 });

  const desktopConfig = {
    folder: "/hero/d",
    start: 1,
    end: 51,
    total: 51,
  };

  const mobileConfig = {
    folder: "/hero/m",
    start: 7,
    end: 38,
    total: 32,
  };

  const currentConfig = isMobile ? mobileConfig : desktopConfig;

  // Map scroll progress 0-1 to frame index 0 to total-1
  const frameIndexValue = useTransform(
    scrollYProgress,
    [0, 1],
    [0, currentConfig.total - 1]
  );

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const formatFrameNum = (num: number) => {
    return String(num).padStart(3, "0");
  };

  const updateCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const dims = dimensionsRef.current;

    if (width === dims.width && height === dims.height && dpr === dims.dpr) return;

    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const bufferWidth = Math.round(width * dpr);
    const bufferHeight = Math.round(height * dpr);

    if (canvas.width !== bufferWidth || canvas.height !== bufferHeight) {
      canvas.width = bufferWidth;
      canvas.height = bufferHeight;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = isMobile ? "medium" : "high";

    dims.width = width;
    dims.height = height;
    dims.dpr = dpr;
  }, [isMobile]);

  // Ultra-crisp Canvas Rendering with Integer Pixel Snap
  const renderFrame = useCallback(
    (index: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const img = imagesRef.current[index];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;

      updateCanvasSize();

      ctx.save();
      ctx.scale(dpr, dpr);

      // Calculate object fit cover dimensions
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const screenRatio = width / height;

      let drawWidth = width;
      let drawHeight = height;
      let offsetX = 0;
      let offsetY = 0;

      if (screenRatio > imgRatio) {
        drawHeight = width / imgRatio;
        offsetY = (height - drawHeight) / 2;
      } else {
        drawWidth = height * imgRatio;
        offsetX = (width - drawWidth) / 2;
      }

      // Fill crisp studio background
      ctx.fillStyle = "#F6F5F3";
      ctx.fillRect(0, 0, width, height);

      // Draw image with integer pixel rounding to eliminate sub-pixel blurriness
      ctx.drawImage(
        img,
        Math.round(offsetX),
        Math.round(offsetY),
        Math.round(drawWidth),
        Math.round(drawHeight)
      );

      ctx.restore();
      currentFrameRef.current = index;

      if (onFrameUpdate) {
        onFrameUpdate(index + 1, currentConfig.total, isMobile);
      }
    },
    [currentConfig.total, isMobile, onFrameUpdate, updateCanvasSize]
  );

  // Preload frames
  useEffect(() => {
    imagesRef.current = [];
    currentFrameRef.current = -1;

    let loadedCount = 0;
    const totalFrames = currentConfig.total;
    const images: HTMLImageElement[] = [];

    for (let i = 0; i < totalFrames; i++) {
      const frameNum = currentConfig.start + i;
      const imgPath = `${currentConfig.folder}/ezgif-frame-${formatFrameNum(frameNum)}.jpg`;

      const img = new Image();
      img.src = imgPath;

      img.onload = () => {
        loadedCount++;
        setLoadingProgress(Math.round((loadedCount / totalFrames) * 100));
        if (loadedCount === totalFrames) {
          setLoaded(true);
          const initialIndex = Math.min(
            Math.floor(frameIndexValue.get()),
            totalFrames - 1
          );
          renderFrame(initialIndex >= 0 ? initialIndex : 0);
        }
      };

      img.onerror = () => {
        loadedCount++;
        if (loadedCount === totalFrames) {
          setLoaded(true);
        }
      };

      images.push(img);
    }

    imagesRef.current = images;
  }, [isMobile, currentConfig.folder, currentConfig.start, currentConfig.total]);

  // Sync frame scrubbing — direct call, no RAF wrapper (useMotionValueEvent already fires at RAF rate)
  useMotionValueEvent(frameIndexValue, "change", (latest) => {
    const frameIndex = Math.min(
      Math.max(0, Math.round(latest)),
      currentConfig.total - 1
    );
    if (loaded && frameIndex !== currentFrameRef.current) {
      renderFrame(frameIndex);
    }
  });

  useEffect(() => {
    const handleResize = () => {
      if (loaded && currentFrameRef.current >= 0) {
        renderFrame(currentFrameRef.current);
      }
    };
    window.addEventListener("resize", handleResize);

    const handleOrientation = () => {
      dimensionsRef.current = { width: 0, height: 0, dpr: 1 };
      if (loaded && currentFrameRef.current >= 0) {
        renderFrame(currentFrameRef.current);
      }
    };
    window.addEventListener("orientationchange", handleOrientation);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleOrientation);
    };
  }, [loaded, renderFrame]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#F6F5F3]" style={{ willChange: 'transform' }}>
      {/* Premium minimal preloader */}
      {!loaded && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#F6F5F3] text-[#2D2320]">
          <div className="w-10 h-10 rounded-full bg-[#FF4769] flex items-center justify-center text-white shadow-md shadow-[#FF4769]/30 mb-3 animate-pulse">
            <Cake className="w-5 h-5" />
          </div>
          <h3 className="font-display text-sm font-extrabold text-[#2D2320] tracking-wide">
            HAPPY SLICES
          </h3>
          <p className="text-[10px] font-sans text-[#FF4769] mt-1 font-bold uppercase tracking-widest">
            {loadingProgress}%
          </p>
        </div>
      )}

      {/* Main Ultra-Crisp Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full block absolute inset-0 z-0"
      />
    </div>
  );
}
