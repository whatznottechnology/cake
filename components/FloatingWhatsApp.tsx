"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp({ onOrderClick }: { onOrderClick?: () => void }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    // Show tooltip automatically after 3.5 seconds, then hide after 9.5 seconds
    const showTimer = setTimeout(() => {
      setShowTooltip(true);
      setHasAnimated(true);
    }, 3500);

    const hideTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 9500);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  const whatsappUrl = "https://wa.me/917001517441?text=Hi%20Puja!%20I%20have%20an%20inquiry%20about%20your%20cakes%20at%20Happy%20Slices.";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      {/* Tooltip Chat Bubble */}
      <AnimatePresence>
        {showTooltip && (
          <motion.button
            onClick={(e) => {
              e.preventDefault();
              if (onOrderClick) onOrderClick();
            }}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-auto mb-3 px-4 py-2.5 rounded-2xl bg-white border border-[#25D366]/20 shadow-xl text-left flex items-start gap-2.5 max-w-[240px] group cursor-pointer select-none focus:outline-none"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-[#25D366] shrink-0 mt-1 animate-ping" />
            <div className="space-y-0.5">
              <p className="text-[10px] font-extrabold uppercase tracking-wide text-[#25D366]">
                Puja Ganguly
              </p>
              <p className="text-[11px] font-semibold text-[#2D2320]/90 leading-relaxed font-sans">
                👋 Need a custom cake? Let's chat on WhatsApp!
              </p>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Main Pulse Floating Button */}
      <motion.button
        onClick={(e) => {
          e.preventDefault();
          if (onOrderClick) onOrderClick();
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="pointer-events-auto relative w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-2xl hover:bg-[#20ba5a] transition-colors focus:outline-none cursor-pointer group"
        aria-label="Chat on WhatsApp"
      >
        {/* Glow pulsing ring */}
        <span className="absolute -inset-1.5 rounded-full border-2 border-[#25D366]/30 animate-pulse group-hover:animate-ping pointer-events-none" />
        
        {/* Lucide MessageCircle Icon */}
        <MessageCircle className="w-7 h-7 fill-current stroke-[2.2]" />
      </motion.button>
    </div>
  );
}
