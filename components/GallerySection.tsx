"use client";

import React, { useEffect, useState } from "react";
import { Sparkles, Image as ImageIcon } from "lucide-react";
import { InfiniteImageField } from "@/components/ui/infinite-image-field";

export function GallerySection() {
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    async function fetchGalleryImages() {
      try {
        const res = await fetch("/api/gallery");
        const data = await res.json();
        if (data.images && Array.isArray(data.images)) {
          setImages(data.images);
        }
      } catch (err) {
        console.error("Failed to load gallery images:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchGalleryImages();
  }, []);

  return (
    <section id="cakes" className="relative py-14 sm:py-20 px-3 sm:px-8 bg-[#FFF8F3] overflow-hidden border-t border-[#FF4769]/10">
      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5 sm:space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 sm:py-1 rounded-full bg-[#FF4769]/10 text-[11px] sm:text-xs font-extrabold text-[#FF4769] uppercase tracking-wider">
            <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span>Artisanal Products Gallery</span>
          </div>

          <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D2320]">
            Our Signature Organic Cakes
          </h2>

          <p className="text-[11px] sm:text-sm text-[#2D2320]/75 font-medium leading-relaxed">
            Move your cursor or swipe to explore all 1:1 handcrafted cakes in our gallery.
          </p>
        </div>

        {/* Canvas Interactive Gallery Showcase (5 per row x 3 per column on Desktop in 1:1 ratio) */}
        <div className="relative h-[340px] md:h-[640px] w-full rounded-2xl sm:rounded-3xl overflow-hidden glass-card-light border border-white shadow-xl">
          {loading ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-[#2D2320]">
              <ImageIcon className="w-7 h-7 text-[#FF4769] animate-bounce mb-2" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF4769]">
                Loading Gallery Images...
              </span>
            </div>
          ) : (
            <InfiniteImageField
              imageWidth={isMobile ? 100 : 196}
              imageHeight={isMobile ? 100 : 196}
              gap={isMobile ? 12 : 20}
              borderRadius={isMobile ? 12 : 20}
              images={images}
            />
          )}
        </div>
      </div>
    </section>
  );
}
