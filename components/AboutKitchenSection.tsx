"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

const slides = [
  {
    quote:
      "Baking started as a passion in my home kitchen in Purbanoapara, Ranaghat. Every cake at Happy Slices is handcrafted by me with fresh ingredients, absolute hygiene, and a touch of love to bring sweet smiles to your special moments.",
    name: "Puja Ganguly",
    designation: "About Me • Master Home Baker",
    src: "/about/baker1.jpeg",
  },
  {
    quote:
      "Whether it's rich Rasmalai fusion, velvety Chocolate Truffle, or a healthy Sugar-Free option, we bake and style it to perfection. Every flavor is crafted fresh to order to give you that perfect, happy slice!",
    name: "Our Bakery Kitchen",
    designation: "Our Kitchen • Custom Baking & Styling",
    src: "/kitchen/kitchen2.jpg",
  },
];

export function AboutKitchenSection() {
  return (
    <section id="about" className="relative py-20 px-4 sm:px-8 bg-[#FFF8F3] overflow-hidden border-t border-[#FF4769]/10">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FF4769]/10 text-xs font-extrabold text-[#FF4769] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Story & Bakery Workshop</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D2320]">
            About Me & Our Kitchen
          </h2>

          <p className="text-xs sm:text-sm text-[#2D2320]/75 font-medium leading-relaxed">
            Explore my baking journey and step inside our artisanal kitchen.
          </p>
        </div>

        {/* Unified Single Animated Showcase Container */}
        <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-white/90 shadow-xl p-2 sm:p-6">
          <AnimatedTestimonials testimonials={slides} autoplay={false} />
        </div>
      </div>
    </section>
  );
}
