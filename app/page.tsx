"use client";

import React, { useRef, useEffect, useState } from "react";
import { useScroll, useSpring } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { HeroSequence } from "@/components/HeroSequence";
import { HeroOverlays } from "@/components/HeroOverlays";
import { GallerySection } from "@/components/GallerySection";
import { TypesOfCakesSection } from "@/components/TypesOfCakesSection";
import { AboutKitchenSection } from "@/components/AboutKitchenSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FAQSection } from "@/components/FAQSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { OrderModal } from "@/components/OrderModal";

export default function Home() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 768
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"general" | "flavor">("general");
  const [modalFlavorName, setModalFlavorName] = useState<string | undefined>(undefined);

  const triggerOrderModal = (type: "general" | "flavor", flavorName?: string) => {
    setModalType(type);
    setModalFlavorName(flavorName);
    setModalOpen(true);
  };

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Mobile: more responsive spring (less damping) for snappier feel
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: isMobile ? 150 : 100,
    damping: isMobile ? 15 : 22,
    restDelta: 0.001,
  });

  return (
    <main className="relative min-h-screen bg-[#F6F5F3] text-[#2D2320]">
      {/* Clean Premium Floating Navbar */}
      <Navbar onOrderClick={() => triggerOrderModal("general")} />

      {/* Hero Scroll Section (350vh for smooth frame sequence playback) */}
      <section ref={containerRef} className="relative h-[350vh] w-full">
        <div className="sticky top-0 h-screen w-full overflow-hidden" style={{ willChange: 'transform' }}>
          {/* Ultra-Crisp Canvas Frame Renderer */}
          <HeroSequence key={isMobile ? "m" : "d"} scrollYProgress={smoothProgress} />

          {/* Premium Unblocked Text Overlays */}
          <HeroOverlays scrollYProgress={smoothProgress} onOrderClick={() => triggerOrderModal("general")} />
        </div>
      </section>

      {/* Products & Dynamic Gallery Section (Reads ALL images in public/gallery, 3 cards on mobile) */}
      <GallerySection />

      {/* Types of Cakes We Bake (Mobile 2x2 Grid) */}
      <TypesOfCakesSection onOrderClick={(flavorName) => triggerOrderModal("flavor", flavorName)} />

      {/* Unified Single Animated Showcase: About Me + Kitchen */}
      <AboutKitchenSection />

      {/* Testimonials 3-Column Infinite Carousel Section (No Headshot Images) */}
      <TestimonialsSection />

      {/* Frequently Asked Questions Section */}
      <FAQSection />

      {/* High-Converting Call To Action Section */}
      <CTASection onOrderClick={() => triggerOrderModal("general")} />

      {/* Complete Footer Component */}
      <Footer onOrderClick={() => triggerOrderModal("general")} />

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp onOrderClick={() => triggerOrderModal("general")} />

      {/* WhatsApp Lead Generation Order Modal */}
      <OrderModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        type={modalType}
        flavorName={modalFlavorName}
      />
    </main>
  );
}
