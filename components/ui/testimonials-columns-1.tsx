"use client";
import React from "react";
import { motion } from "framer-motion";

export type TestimonialItem = {
  text: string;
  name: string;
  role: string;
};

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: TestimonialItem[];
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 12,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, name, role }, i) => (
                <div
                  className="p-6 sm:p-7 rounded-3xl bg-white/80 backdrop-blur-md border border-white/90 shadow-lg shadow-[#FF4769]/5 max-w-xs w-full text-left space-y-3"
                  key={i}
                >
                  <p className="text-xs sm:text-sm text-[#2D2320]/80 font-medium leading-relaxed font-sans">
                    "{text}"
                  </p>
                  <div className="pt-2 border-t border-white/80">
                    <div className="font-display font-extrabold text-xs text-[#2D2320] leading-snug">
                      {name}
                    </div>
                    <div className="text-[11px] font-bold text-[#FF4769] leading-tight">
                      {role}
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};
