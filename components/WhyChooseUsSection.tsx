"use client";

import React from "react";
import { motion } from "framer-motion";
import { Leaf, Clock, Award, Truck, Sparkles, CheckCircle2 } from "lucide-react";

const features = [
  {
    icon: Leaf,
    color: "text-[#00C9A7]",
    bgColor: "bg-[#00C9A7]/10",
    borderColor: "border-[#00C9A7]/20",
    title: "100% Organic Ingredients",
    description:
      "Sourced daily from certified organic farms — pure cream, wild berries, Madagascar vanilla & zero artificial preservatives.",
  },
  {
    icon: Clock,
    color: "text-[#FFC837]",
    bgColor: "bg-[#FFC837]/15",
    borderColor: "border-[#FFC837]/30",
    title: "24-Hour Slow Fermentation",
    description:
      "Sponge layers rest for 24 hours in temperature-controlled vaults to achieve unmatched moisture & velvet texture.",
  },
  {
    icon: Award,
    color: "text-[#FF4769]",
    bgColor: "bg-[#FF4769]/10",
    borderColor: "border-[#FF4769]/20",
    title: "Custom Birthday Designs",
    description:
      "Personalized cake toppers, custom names & tailored flavor pairings handcrafted for your special celebration.",
  },
  {
    icon: Truck,
    color: "text-[#9B51E0]",
    bgColor: "bg-[#9B51E0]/10",
    borderColor: "border-[#9B51E0]/20",
    title: "Express Fresh Delivery",
    description:
      "Same-day doorstep delivery in insulated eco-friendly boxes so your cake arrives picture-perfect & cold.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="relative py-20 px-4 sm:px-8 bg-[#FFF8F3] overflow-hidden border-t border-[#FF4769]/10">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FF4769]/10 text-xs font-extrabold text-[#FF4769] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Our Quality Promise</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D2320]">
            Why Choose Happy Slices?
          </h2>

          <p className="text-xs sm:text-sm text-[#2D2320]/75 font-medium leading-relaxed">
            Four simple reasons why our handcrafted organic cakes bring pure smiles to every party.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-white/90 shadow-sm hover:shadow-xl hover:border-[#FF4769]/30 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className={`w-12 h-12 rounded-2xl ${item.bgColor} border ${item.borderColor} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${item.color}`} />
                  </div>

                  <h3 className="font-display text-lg font-extrabold text-[#2D2320] leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#2D2320]/75 font-medium leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#FF4769] pt-2 border-t border-white/80">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Guaranteed Quality</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
