"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown, Sparkles } from "lucide-react";

const faqData = [
  {
    question: "How far in advance should I order my birthday cake?",
    answer:
      "We recommend placing custom birthday cake orders at least 24 hours in advance so our bakers can prepare fresh organic berries and 24-hour slow fermented sponge layers. For same-day doorstep delivery, place your order before 12 PM.",
  },
  {
    question: "Are all your cakes 100% organic and preservative-free?",
    answer:
      "Yes, 100%! We use certified organic butter, fresh farm eggs, wild raspberries, pure Belgian cocoa, and Madagascar vanilla beans. We never use artificial food dyes, hydrogenated oils, or chemical preservatives.",
  },
  {
    question: "Do you offer vegan, gluten-free, or eggless cake options?",
    answer:
      "Yes! We offer dedicated eggless, dairy-free, and gluten-free sponge variations crafted with pure almond flour and organic fruit compotes. Simply select your dietary preference during checkout.",
  },
  {
    question: "How does same-day doorstep delivery work?",
    answer:
      "Your cake is packed inside a specialized insulated eco-friendly cold box with temperature monitoring to ensure your cake arrives picture-perfect, cold, and fresh right at your doorstep.",
  },
  {
    question: "Can I request custom name toppers or special birthday themes?",
    answer:
      "Absolutely! You can specify custom birthday names, ages, candles, or special color themes when ordering online or messaging us directly on WhatsApp.",
  },
];

export function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFAQ = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="relative py-20 px-4 sm:px-8 bg-[#FFF8F3] overflow-hidden border-t border-[#FF4769]/10">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FF4769]/10 text-xs font-extrabold text-[#FF4769] uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-[#FF4769]" />
            <span>Got Questions?</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D2320]">
            Frequently Asked Questions
          </h2>

          <p className="text-xs sm:text-sm text-[#2D2320]/75 font-medium leading-relaxed">
            Everything you need to know about ordering, organic ingredients, and doorstep delivery.
          </p>
        </div>

        {/* Accordion FAQ Items */}
        <div className="space-y-4">
          {faqData.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white/80 backdrop-blur-md rounded-2xl border border-white/90 shadow-sm overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                >
                  <span className="font-display text-base font-extrabold text-[#2D2320]">
                    {item.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full bg-[#FF4769]/10 flex items-center justify-center text-[#FF4769] transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-[#FF4769] text-white" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-[#2D2320]/80 font-medium leading-relaxed font-sans border-t border-white/60">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
