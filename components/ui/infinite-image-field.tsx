"use client";

import { cn } from "@/lib/utils";
import { useCallback, useEffect, useRef } from "react";

export interface GalleryItem {
  src: string;
  name: string;
}

export const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  {
    src: "/gallery/Berry Chantilly Cake.jpg",
    name: "Berry Chantilly Cake",
  },
  {
    src: "/gallery/Chocolate Truffle Cake.jpg",
    name: "Chocolate Truffle Cake",
  },
  {
    src: "/gallery/Red Velvet Celebration.jpg",
    name: "Red Velvet Celebration",
  },
  {
    src: "/gallery/Vanilla Birthday Delight.jpg",
    name: "Vanilla Birthday Delight",
  },
];

export interface InfiniteImageFieldProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  className?: string;
  items?: GalleryItem[];
  images?: string[];
  imageWidth?: number;
  imageHeight?: number;
  gap?: number;
  maxSpeed?: number;
  smoothing?: number;
  borderRadius?: number;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const clampedR = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + clampedR, y);
  ctx.lineTo(x + w - clampedR, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + clampedR);
  ctx.lineTo(x + w, y + h - clampedR);
  ctx.quadraticCurveTo(x + w, y + h, x + w - clampedR, y + h);
  ctx.lineTo(x + clampedR, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - clampedR);
  ctx.lineTo(x, y + clampedR);
  ctx.quadraticCurveTo(x, y, x + clampedR, y);
  ctx.closePath();
}

export function InfiniteImageField({
  className,
  items,
  images,
  imageWidth = 240,
  imageHeight = 240, // 1:1 Aspect Ratio
  gap = 36,
  maxSpeed = 4,
  smoothing = 0.08,
  borderRadius = 20,
  ...rest
}: InfiniteImageFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loadedImagesRef = useRef<HTMLImageElement[]>([]);
  const galleryItemsRef = useRef<GalleryItem[]>([]);
  const dimsRef = useRef({ w: 0, h: 0 });
  const camRef = useRef({ x: 0, y: 0 });
  const velRef = useRef({ x: 0, y: 0 });
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const isInsideRef = useRef(false);
  const hoverCellRef = useRef<{ col: number; row: number } | null>(null);
  const rafRef = useRef<number>(0);

  // Prepare gallery items
  useEffect(() => {
    let list: GalleryItem[] = [];

    if (items && items.length > 0) {
      list = items;
    } else if (images && images.length > 0) {
      list = images.map((src, idx) => {
        // Extract filename without path and extension
        const filename = src.split("/").pop() || src;
        let nameWithoutExt = decodeURIComponent(filename).replace(/\.[^/.]+$/, "");
        
        // Clean up WhatsApp default camera filenames into elegant labels
        if (nameWithoutExt.toLowerCase().includes("whatsapp image")) {
          nameWithoutExt = `Happy Slice #${idx + 1}`;
        }
        
        return { src, name: nameWithoutExt };
      });
    } else {
      list = DEFAULT_GALLERY_ITEMS;
    }

    galleryItemsRef.current = list;

    const imgs = list.map((item) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = item.src;
      return img;
    });
    loadedImagesRef.current = imgs;
  }, [items, images]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { w: W, h: H } = dimsRef.current;
    if (W === 0 || H === 0) {
      rafRef.current = requestAnimationFrame(draw);
      return;
    }

    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const labelHeight = 32;
    const cellW = imageWidth + gap;
    const cellH = imageHeight + labelHeight + gap;
    const imgs = loadedImagesRef.current;
    const itemsList = galleryItemsRef.current;
    const numImages = imgs.length || 1;

    // Physics — cursor offset from center drives velocity
    const tx = isInsideRef.current
      ? (mouseRef.current.x - 0.5) * 2 * maxSpeed
      : 0.5;
    const ty = isInsideRef.current
      ? (mouseRef.current.y - 0.5) * 2 * maxSpeed
      : 0.3;

    velRef.current.x += (tx - velRef.current.x) * smoothing;
    velRef.current.y += (ty - velRef.current.y) * smoothing;

    camRef.current.x += velRef.current.x;
    camRef.current.y += velRef.current.y;

    const camX = camRef.current.x;
    const camY = camRef.current.y;

    ctx.clearRect(0, 0, W, H);

    // Compute visible cell range
    const colMin = Math.floor((camX - W / 2) / cellW) - 1;
    const colMax = Math.ceil((camX + W / 2) / cellW) + 1;
    const rowMin = Math.floor((camY - H / 2) / cellH) - 1;
    const rowMax = Math.ceil((camY + H / 2) / cellH) + 1;

    for (let row = rowMin; row <= rowMax; row++) {
      for (let col = colMin; col <= colMax; col++) {
        const sx = col * cellW - camX + W / 2 - imageWidth / 2;
        const sy = row * cellH - camY + H / 2 - imageHeight / 2;

        const imgIdx =
          Math.abs(col * 7 + row * 13 + ((col * row * 3) | 0)) % numImages;
        const img = imgs[imgIdx];
        const itemInfo = itemsList[imgIdx] || { name: `Cake ${imgIdx + 1}` };

        const isHovered =
          hoverCellRef.current?.col === col && hoverCellRef.current?.row === row;

        // Card Image Clip (1:1 Ratio)
        ctx.save();
        drawRoundedRect(ctx, sx, sy, imageWidth, imageHeight, borderRadius);
        ctx.clip();

        if (img && img.complete && img.naturalWidth > 0) {
          ctx.drawImage(img, sx, sy, imageWidth, imageHeight);
        } else {
          ctx.fillStyle = "rgba(255, 71, 105, 0.08)";
          ctx.fillRect(sx, sy, imageWidth, imageHeight);
        }

        // Hover Overlay Glow Effect
        if (isHovered) {
          ctx.fillStyle = "rgba(255, 71, 105, 0.15)";
          ctx.fillRect(sx, sy, imageWidth, imageHeight);
        }

        ctx.restore();

        // Card Border Overlay
        ctx.save();
        drawRoundedRect(ctx, sx, sy, imageWidth, imageHeight, borderRadius);
        ctx.strokeStyle = isHovered
          ? "rgba(255, 71, 105, 0.6)"
          : "rgba(255, 255, 255, 0.8)";
        ctx.lineWidth = isHovered ? 2 : 1;
        ctx.stroke();
        ctx.restore();

        // Image Title Label Below Card (Without extension)
        ctx.save();
        ctx.font = "bold 13px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = isHovered ? "#FF4769" : "#2D2320";
        ctx.fillText(itemInfo.name, sx + imageWidth / 2, sy + imageHeight + 22);
        ctx.restore();
      }
    }

    rafRef.current = requestAnimationFrame(draw);
  }, [imageWidth, imageHeight, gap, maxSpeed, smoothing, borderRadius]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      dimsRef.current = { w: rect.width, h: rect.height };
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
    };

    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = (e.clientX - rect.left) / rect.width;
      const my = (e.clientY - rect.top) / rect.height;
      mouseRef.current = { x: mx, y: my };

      // Calculate hover cell
      const W = dimsRef.current.w;
      const H = dimsRef.current.h;
      const cellW = imageWidth + gap;
      const cellH = imageHeight + 32 + gap;

      const mouseCanvasX = mx * W;
      const mouseCanvasY = my * H;

      const camX = camRef.current.x;
      const camY = camRef.current.y;

      const worldX = mouseCanvasX - W / 2 + camX + imageWidth / 2;
      const worldY = mouseCanvasY - H / 2 + camY + imageHeight / 2;

      const col = Math.floor(worldX / cellW);
      const row = Math.floor(worldY / cellH);

      hoverCellRef.current = { col, row };
    };

    const onEnter = () => {
      isInsideRef.current = true;
    };
    const onLeave = () => {
      isInsideRef.current = false;
      hoverCellRef.current = null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const rect = canvas.getBoundingClientRect();
        mouseRef.current = {
          x: (touch.clientX - rect.left) / rect.width,
          y: (touch.clientY - rect.top) / rect.height,
        };
        isInsideRef.current = true;
      }
    };

    const onTouchEnd = () => {
      isInsideRef.current = false;
      hoverCellRef.current = null;
    };

    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseenter", onEnter);
    canvas.addEventListener("mouseleave", onLeave);
    canvas.addEventListener("touchstart", onTouchMove, { passive: true });
    canvas.addEventListener("touchmove", onTouchMove, { passive: true });
    canvas.addEventListener("touchend", onTouchEnd);

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseenter", onEnter);
      canvas.removeEventListener("mouseleave", onLeave);
      canvas.removeEventListener("touchstart", onTouchMove);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchend", onTouchEnd);
    };
  }, [draw, gap, imageHeight, imageWidth]);

  return (
    <div
      {...rest}
      className={cn("relative w-full h-full overflow-hidden", className)}
    >
      <canvas ref={canvasRef} className="block w-full h-full bg-transparent cursor-grab active:cursor-grabbing" />
    </div>
  );
}

export default InfiniteImageField;
