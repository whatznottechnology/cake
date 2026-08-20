"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cake, Menu, X, Sparkles, User, ShoppingBag, Phone } from "lucide-react";

export function Navbar({ onOrderClick }: { onOrderClick?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-3 sm:top-5 left-0 right-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none">
        <motion.nav
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className={`pointer-events-auto flex items-center justify-between w-full max-w-6xl px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-full transition-all duration-300 ${
            scrolled
              ? "glass-pill-light border-[#FF4769]/20 bg-white/90 shadow-md scale-[0.99]"
              : "glass-pill-light border-white/80 bg-white/80"
          }`}
        >
          {/* FAR LEFT: LOGO */}
          <a
            href="#"
            className="flex items-center gap-2 group focus:outline-none"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-[#FF4769] to-[#FFC837] flex items-center justify-center text-white font-bold shadow-md shadow-[#FF4769]/20 group-hover:scale-110 transition-transform">
              <Cake className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
            </div>
            <span className="font-display text-base sm:text-lg font-extrabold tracking-tight text-[#2D2320] group-hover:text-[#FF4769] transition-colors leading-none">
              Happy Slices
            </span>
          </a>

          {/* FAR RIGHT GROUP: Cakes, About me, Order cake. */}
          <div className="flex items-center gap-3 sm:gap-5">
            {/* Desktop Menu Links */}
            <div className="hidden md:flex items-center gap-5">
              <a
                href="#cakes"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2D2320]/80 hover:text-[#FF4769] transition-colors relative group py-1"
              >
                <Cake className="w-3.5 h-3.5 text-[#FF4769]" />
                <span>Cakes</span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#FF4769] rounded-full group-hover:w-full transition-all duration-300" />
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2D2320]/80 hover:text-[#FF4769] transition-colors relative group py-1"
              >
                <User className="w-3.5 h-3.5 text-[#FFC837]" />
                <span>About me</span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#FF4769] rounded-full group-hover:w-full transition-all duration-300" />
              </a>

              <a
                href="tel:+917001517441"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2D2320]/80 hover:text-[#FF4769] transition-colors relative group py-1"
              >
                <Phone className="w-3.5 h-3.5 text-[#FF4769]" />
                <span>+91 70015 17441</span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#FF4769] rounded-full group-hover:w-full transition-all duration-300" />
              </a>
            </div>

            {/* Order cake. Button */}
            <button
              onClick={onOrderClick}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-extrabold tracking-wide rounded-full bg-[#FF4769] text-white btn-fun-glow hover:bg-[#FF3054] transition-all cursor-pointer focus:outline-none"
            >
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>Order cake.</span>
            </button>

            {/* Mobile Hamburger Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1 rounded-full text-[#2D2320] hover:text-[#FF4769] focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="fixed inset-0 z-40 bg-[#FFF8F3]/95 backdrop-blur-xl flex flex-col justify-center items-center p-6 md:hidden"
          >
            <div className="flex flex-col items-center gap-6 text-center w-full max-w-xs">
              <div className="w-12 h-12 rounded-full bg-[#FF4769] text-white flex items-center justify-center shadow-lg shadow-[#FF4769]/30">
                <Cake className="w-6 h-6" />
              </div>
              
              <h2 className="font-display text-2xl font-extrabold text-[#2D2320]">
                Happy Slices
              </h2>

              <nav className="flex flex-col gap-4 w-full">
                <a
                  href="#cakes"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-white border border-white/80 text-sm font-extrabold text-[#2D2320] shadow-sm hover:text-[#FF4769]"
                >
                  <Cake className="w-4 h-4 text-[#FF4769]" />
                  <span>Cakes</span>
                </a>

                <a
                  href="#about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-white border border-white/80 text-sm font-extrabold text-[#2D2320] shadow-sm hover:text-[#FF4769]"
                >
                  <User className="w-4 h-4 text-[#FFC837]" />
                  <span>About me</span>
                </a>

                <a
                  href="tel:+917001517441"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 p-3 rounded-2xl bg-white border border-white/80 text-sm font-extrabold text-[#2D2320] shadow-sm hover:text-[#FF4769]"
                >
                  <Phone className="w-4 h-4 text-[#FF4769]" />
                  <span>+91 70015 17441</span>
                </a>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (onOrderClick) onOrderClick();
                  }}
                  className="flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-[#FF4769] text-white text-sm font-extrabold btn-fun-glow shadow-md cursor-pointer w-full focus:outline-none"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Order cake.</span>
                </button>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
