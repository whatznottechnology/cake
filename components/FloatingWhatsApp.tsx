"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Official WhatsApp brand icon (SVG)
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}


const WHATSAPP_URL =
  "https://wa.me/917001517441?text=Hi%20Puja!%20I%20have%20an%20inquiry%20about%20your%20cakes%20at%20Happy%20Slices.";

export function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip automatically after 3.5s, hide after 9.5s
    const showTimer = setTimeout(() => setShowTooltip(true), 3500);
    const hideTimer = setTimeout(() => setShowTooltip(false), 9500);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      {/* Tooltip Chat Bubble */}
      <AnimatePresence>
        {showTooltip && (
          <motion.a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-auto mb-3 px-4 py-2.5 rounded-2xl bg-white border border-[#25D366]/20 shadow-xl text-left flex items-start gap-2.5 max-w-[240px] cursor-pointer select-none focus:outline-none no-underline"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-[#25D366] shrink-0 mt-1 animate-ping" />
            <div className="space-y-0.5">
              <p className="text-[10px] font-extrabold uppercase tracking-wide text-[#25D366]">
                Puja Ganguly
              </p>
              <p className="text-[11px] font-semibold text-[#2D2320]/90 leading-relaxed font-sans">
                👋 Need a custom cake? Let&apos;s chat on WhatsApp!
              </p>
            </div>
          </motion.a>
        )}
      </AnimatePresence>

      {/* Main Floating Button */}
      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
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

        <WhatsAppIcon className="w-7 h-7" />
      </motion.a>
    </div>
  );
}
