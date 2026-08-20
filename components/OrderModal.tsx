"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle, User, Phone, Cake, Sparkles } from "lucide-react";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  flavorName?: string;
  type: "general" | "flavor";
}

export function OrderModal({ isOpen, onClose, flavorName, type }: OrderModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!phone.trim() || phone.length < 10) {
      setError("Please enter a valid mobile number.");
      return;
    }

    // Build the custom WhatsApp text message
    let messageText = "";
    if (type === "flavor" && flavorName) {
      messageText = `Hi Puja! I'm ${name} (Phone: ${phone}). I'd like to order a custom ${flavorName} cake from Happy Slices. Please guide me with the details.`;
    } else {
      messageText = `Hi Puja! I'm ${name} (Phone: ${phone}). I'd like to inquire about ordering a custom celebration cake from Happy Slices.`;
    }

    const whatsappUrl = `https://wa.me/917001517441?text=${encodeURIComponent(messageText)}`;
    
    // Redirect to WhatsApp
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    
    // Reset form and close modal
    setName("");
    setPhone("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Glass Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#2D2320]/40 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative w-full max-w-md bg-white rounded-[32px] shadow-2xl p-6 sm:p-8 border border-[#FF4769]/10 overflow-hidden text-[#2D2320] pointer-events-auto"
          >
            {/* Visual background accents */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#FF4769]/5 rounded-full blur-xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[#FFC837]/5 rounded-full blur-xl pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-[#FFF8F3] text-[#2D2320]/60 hover:text-[#FF4769] transition-all focus:outline-none cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              {/* Header */}
              <div className="text-center space-y-2.5">
                <div className="mx-auto w-12 h-12 rounded-full bg-[#FF4769]/10 flex items-center justify-center text-[#FF4769]">
                  {type === "flavor" ? (
                    <Cake className="w-6 h-6" />
                  ) : (
                    <Sparkles className="w-6 h-6" />
                  )}
                </div>
                
                <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight">
                  {type === "flavor" && flavorName
                    ? `Order ${flavorName} Cake`
                    : "Order Custom Cake"}
                </h3>
                
                <p className="text-xs text-[#2D2320]/75 font-medium leading-relaxed font-sans max-w-xs mx-auto">
                  Provide your contact details so we can directly connect on WhatsApp. We bake all types of custom cakes (themed, birthday, multi-tier, and custom designs) fresh to order!
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name Input */}
                <div className="space-y-1.5">
                  <label htmlFor="modal-name" className="text-[11px] font-extrabold uppercase tracking-wide text-[#2D2320]/70 flex items-center gap-1.5 pl-1">
                    <User className="w-3.5 h-3.5 text-[#FF4769]" />
                    <span>Your Name</span>
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    placeholder="e.g. Priyadarshini Dey"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border border-[#FF4769]/20 bg-[#FFF8F3]/50 focus:bg-white focus:border-[#FF4769] focus:outline-none font-sans font-medium text-sm transition-all shadow-inner"
                  />
                </div>

                {/* Phone Input */}
                <div className="space-y-1.5">
                  <label htmlFor="modal-phone" className="text-[11px] font-extrabold uppercase tracking-wide text-[#2D2320]/70 flex items-center gap-1.5 pl-1">
                    <Phone className="w-3.5 h-3.5 text-[#FFC837]" />
                    <span>Mobile Number</span>
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    placeholder="e.g. 7001517441"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border border-[#FF4769]/20 bg-[#FFF8F3]/50 focus:bg-white focus:border-[#FF4769] focus:outline-none font-sans font-medium text-sm transition-all shadow-inner"
                  />
                </div>

                {/* Error Banner */}
                {error && (
                  <div className="text-[11px] font-extrabold text-red-500 bg-red-50 border border-red-100 px-3.5 py-2.5 rounded-xl text-center leading-normal">
                    {error}
                  </div>
                )}

                {/* Submit Action */}
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-[#25D366]/20 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-95"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Connect on WhatsApp</span>
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
