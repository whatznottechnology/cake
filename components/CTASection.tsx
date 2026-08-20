"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cake, Sparkles, ShoppingBag, ArrowRight, Phone } from "lucide-react";

export function CTASection({ onOrderClick }: { onOrderClick?: () => void }) {
  return (
    <section id="order" className="relative py-16 px-4 sm:px-8 bg-[#FFF8F3] overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-r from-[#FF4769] via-[#FF5E8E] to-[#FF8E53] text-white p-8 sm:p-14 rounded-3xl shadow-2xl overflow-hidden text-center space-y-6"
        >
          {/* Subtle Ambient Shapes */}
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />

          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-extrabold uppercase tracking-wider text-white border border-white/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Doorstep Fresh Delivery</span>
          </div>

          {/* Title */}
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight text-white max-w-2xl mx-auto">
            Ready to Taste True Handcrafted Cake Happiness?
          </h2>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm text-white/90 font-medium max-w-xl mx-auto leading-relaxed">
            Order your custom celebration cake today from Puja Ganguly's home bakery in Ranaghat, Nadia. Choose from 13 mouthwatering flavors baked fresh just for your special day.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <a
              href="#cakes"
              className="px-8 py-3.5 rounded-full bg-white text-[#FF4769] font-extrabold text-xs uppercase tracking-wider shadow-lg hover:bg-[#FFF8F3] hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Explore Flavors</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={onOrderClick}
              className="px-7 py-3.5 rounded-full bg-white/15 backdrop-blur-md text-white font-extrabold text-xs uppercase tracking-wider border border-white/40 hover:bg-white/25 transition-all flex items-center gap-2 hover:scale-105 active:scale-95 cursor-pointer focus:outline-none"
            >
              <Phone className="w-4 h-4" />
              <span>WhatsApp Inquiry</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
