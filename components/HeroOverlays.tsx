"use client";

import React, { useState } from "react";
import { motion, MotionValue, useMotionValueEvent, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Cake,
  Leaf,
  PartyPopper,
  CheckCircle2,
  Heart,
  Star,
  Award,
  Truck,
} from "lucide-react";

interface HeroOverlaysProps {
  scrollYProgress: MotionValue<number>;
  onOrderClick?: () => void;
}

export function HeroOverlays({ scrollYProgress, onOrderClick }: HeroOverlaysProps) {
  const [activeStep, setActiveStep] = useState<number>(0);

  // Compute discrete step (0, 1, 2, 3) from scroll progress
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.25) {
      if (activeStep !== 0) setActiveStep(0);
    } else if (latest < 0.50) {
      if (activeStep !== 1) setActiveStep(1);
    } else if (latest < 0.75) {
      if (activeStep !== 2) setActiveStep(2);
    } else {
      if (activeStep !== 3) setActiveStep(3);
    }
  });

  const stepsData = [
    {
      id: 0,
      badgeText: "Happy Slices Bakery",
      badgeIcon: Cake,
      heading: "Handcrafted With Smiles & Love",
      subheading: "Custom celebration cakes baked fresh to order by Puja Ganguly in Ranaghat.",
      buttonText: "Order cake.",
      buttonHref: "#order",
      rightIcon: Star,
      rightText: "Oven-Fresh Custom Baking",
    },
    {
      id: 1,
      badgeText: "13 Delicious Flavors",
      badgeIcon: Leaf,
      heading: "Choose Your Happy Flavor",
      subheading: "From classic Vanilla & Chocolate to rich Rasmalai, Red Velvet & Oreo.",
      buttonText: "Explore flavors",
      buttonHref: "#cakes",
      rightIcon: CheckCircle2,
      rightText: "Eggless & Sugar-Free Options",
    },
    {
      id: 2,
      badgeText: "Custom Designs",
      badgeIcon: PartyPopper,
      heading: "Make Celebrations Special",
      subheading: "Tailored decorations, custom themes, and names handcrafted for your day.",
      buttonText: "About me",
      buttonHref: "#about",
      rightIcon: Heart,
      rightText: "Personalized Toppers & Themes",
    },
    {
      id: 3,
      badgeText: "Nadia Doorstep Delivery",
      badgeIcon: Truck,
      heading: "Ready to Order Your Slice?",
      subheading: "Fresh and hygienic doorstep delivery in Ranaghat, Dhantala, and nearby areas.",
      buttonText: "Order cake now.",
      buttonHref: "#order",
      rightIcon: Award,
      rightText: "Safe Doorstep Delivery",
    },
  ];

  const currentStepData = stepsData[activeStep] || stepsData[0];
  const BadgeIcon = currentStepData.badgeIcon;
  const RightIcon = currentStepData.rightIcon;

  return (
    <div className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between p-4 sm:p-6 lg:p-8 text-[#2D2320]">
      {/* Top Navbar Spacer - Aligned with Navbar */}
      <div className="h-16 sm:h-20" />

      {/* FULLY ALIGNED CONTAINER PARALLEL WITH NAVBAR (max-w-6xl mx-auto px-4 sm:px-6) */}
      <div className="relative w-full max-w-6xl mx-auto px-1 sm:px-6 flex-1 flex items-end sm:items-center pb-4 sm:pb-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="w-full grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center justify-between"
          >
            {/* LEFT SIDE CONTENT (Neatly bounded width max-w-xs sm:max-w-sm, perfectly parallel with Navbar left edge) */}
            <div className="md:col-span-5 lg:col-span-4 max-w-xs sm:max-w-sm pointer-events-auto bg-white/80 sm:bg-white/50 backdrop-blur-md p-4 sm:p-5 lg:p-6 rounded-2xl sm:rounded-3xl border border-white/90 sm:border-white/80 shadow-md space-y-2.5 sm:space-y-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:py-1 rounded-full bg-[#FF4769]/10 text-[10px] sm:text-xs font-extrabold text-[#FF4769] uppercase tracking-wider">
                <BadgeIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#FF4769]" />
                <span>{currentStepData.badgeText}</span>
              </div>

              <h1 className="font-display text-lg sm:text-2xl lg:text-3xl font-extrabold leading-tight tracking-tight text-[#2D2320]">
                {currentStepData.heading}
              </h1>

              <p className="text-[11px] sm:text-xs text-[#2D2320]/80 leading-relaxed font-sans font-medium">
                {currentStepData.subheading}
              </p>

              <div className="pt-1">
                {currentStepData.buttonHref === "#order" ? (
                  <button
                    onClick={onOrderClick}
                    className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#FF4769] text-white font-extrabold text-[11px] sm:text-xs tracking-wide btn-fun-glow hover:bg-[#FF3054] transition-all cursor-pointer focus:outline-none"
                  >
                    <span>{currentStepData.buttonText}</span>
                    <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </button>
                ) : (
                  <a
                    href={currentStepData.buttonHref}
                    className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#FF4769] text-white font-extrabold text-[11px] sm:text-xs tracking-wide btn-fun-glow hover:bg-[#FF3054] transition-all"
                  >
                    <span>{currentStepData.buttonText}</span>
                    <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* CENTER IS 100% UNBLOCKED FOR CAKE ANIMATION */}
            <div className="hidden md:block md:col-span-2 lg:col-span-4 pointer-events-none" />

            {/* RIGHT SIDE FLOATING BADGE (Aligned with Navbar right edge) */}
            <div className="hidden md:flex md:col-span-5 lg:col-span-4 justify-end pointer-events-auto">
              <div className="bg-white/50 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/80 shadow-md text-right flex items-center gap-2 max-w-xs">
                <RightIcon className="w-4 h-4 text-[#FF4769] shrink-0" />
                <p className="text-xs text-[#2D2320] font-extrabold leading-snug">
                  {currentStepData.rightText}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>


    </div>
  );
}
