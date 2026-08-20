"use client";

import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Testimonial = {
  quote: string;
  name: string;
  designation: string;
  src: string;
};

// Deterministic rotation angle generator
const getRotateY = (index: number) => {
  const angles = [-6, 5, -8, 7, -4, 9, -7, 3];
  return angles[index % angles.length];
};

export const AnimatedTestimonials = ({
  testimonials,
  autoplay = false,
  className,
}: {
  testimonials: Testimonial[];
  autoplay?: boolean;
  className?: string;
}) => {
  const [active, setActive] = useState(0);

  const handleNext = () => {
    setActive((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const isActive = (index: number) => {
    return index === active;
  };

  useEffect(() => {
    if (autoplay && testimonials.length > 1) {
      const interval = setInterval(() => {
        setActive((prev) => (prev + 1) % testimonials.length);
      }, 6000);
      return () => clearInterval(interval);
    }
  }, [autoplay, testimonials.length, active]);

  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  const currentTestimonial = testimonials[active] || testimonials[0];

  return (
    <div className={cn("max-w-sm md:max-w-4xl mx-auto px-4 md:px-8 lg:px-12 py-8 sm:py-10", className)}>
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20 items-center">
        <div>
          <div className="relative aspect-[3/4] w-full">
            <AnimatePresence mode="wait">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.src}
                  initial={{
                    opacity: 0,
                    scale: 0.92,
                    rotate: getRotateY(index),
                  }}
                  animate={{
                    opacity: isActive(index) ? 1 : 0,
                    scale: isActive(index) ? 1 : 0.92,
                    rotate: isActive(index) ? 0 : getRotateY(index),
                    zIndex: isActive(index) ? 10 : 1,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.92,
                    rotate: getRotateY(index),
                  }}
                  transition={{
                    duration: 0.35,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 origin-bottom pointer-events-none"
                  style={{
                    display: isActive(index) ? "block" : "none",
                  }}
                >
                  <Image
                    src={testimonial.src}
                    alt={testimonial.name}
                    width={500}
                    height={667}
                    draggable={false}
                    className="h-full w-full rounded-3xl object-cover object-center shadow-lg border border-white/80"
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div className="flex justify-between flex-col py-2 sm:py-4 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{
                y: 12,
                opacity: 0,
              }}
              animate={{
                y: 0,
                opacity: 1,
              }}
              exit={{
                y: -12,
                opacity: 0,
              }}
              transition={{
                duration: 0.3,
                ease: "easeOut",
              }}
            >
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2D2320]">
                {currentTestimonial.name}
              </h3>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#FF4769] mt-1">
                {currentTestimonial.designation}
              </p>
              <p className="text-sm sm:text-base text-[#2D2320]/80 mt-5 leading-relaxed font-sans font-medium">
                "{currentTestimonial.quote}"
              </p>
            </motion.div>
          </AnimatePresence>

          {testimonials.length > 1 && (
            <div className="flex gap-4 pt-4 md:pt-0">
              <button
                onClick={handlePrev}
                className="h-10 w-10 rounded-full bg-white border border-white/80 shadow-md flex items-center justify-center group/button hover:bg-[#FF4769] hover:text-white transition-all cursor-pointer"
                aria-label="Previous Slide"
              >
                <IconArrowLeft className="h-5 w-5 text-[#2D2320] group-hover/button:text-white group-hover/button:-translate-x-0.5 transition-all" />
              </button>
              <button
                onClick={handleNext}
                className="h-10 w-10 rounded-full bg-white border border-white/80 shadow-md flex items-center justify-center group/button hover:bg-[#FF4769] hover:text-white transition-all cursor-pointer"
                aria-label="Next Slide"
              >
                <IconArrowRight className="h-5 w-5 text-[#2D2320] group-hover/button:text-white group-hover/button:translate-x-0.5 transition-all" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
