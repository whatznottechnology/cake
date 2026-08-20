"use client";

import React from "react";
import { Cake, Phone, Mail, MapPin, MessageCircle, Heart } from "lucide-react";

export function Footer({ onOrderClick }: { onOrderClick?: () => void }) {
  return (
    <footer className="relative bg-white border-t border-[#FF4769]/10 pt-16 pb-12 px-6 sm:px-12 text-[#2D2320]">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Brand & Slogan */}
          <div className="space-y-4">
            <a href="#" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#FF4769] to-[#FFC837] flex items-center justify-center text-white font-bold shadow-md shadow-[#FF4769]/20">
                <Cake className="w-4 h-4 stroke-[2.5]" />
              </div>
              <span className="font-display text-xl font-extrabold tracking-tight text-[#2D2320]">
                Happy Slices
              </span>
            </a>

            <p className="text-xs text-[#2D2320]/75 font-medium leading-relaxed font-sans">
              Delicious, custom-designed celebration cakes baked fresh to order by Puja Ganguly in Ranaghat, Nadia. Delivering 13 mouthwatering flavors with eggless and sugar-free options.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/puja_ganguly5?igsh=MW82cmw5MnUyeDk2dQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#FFF8F3] border border-[#FF4769]/20 flex items-center justify-center text-[#FF4769] hover:bg-[#FF4769] hover:text-white transition-all"
                aria-label="Instagram Profile"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a
                href="https://www.facebook.com/share/1BfFowh1wS/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#FFF8F3] border border-[#FF4769]/20 flex items-center justify-center text-[#FF4769] hover:bg-[#FF4769] hover:text-white transition-all"
                aria-label="Facebook Page"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a
                href="https://wa.me/917001517441"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#FFF8F3] border border-[#FF4769]/20 flex items-center justify-center text-[#FF4769] hover:bg-[#FF4769] hover:text-white transition-all"
                aria-label="Message Us"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-display text-sm font-extrabold text-[#2D2320] uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-[#2D2320]/75">
              <li>
                <a href="#cakes" className="hover:text-[#FF4769] transition-colors">
                  Signature Cakes
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FF4769] transition-colors">
                  About Me & Kitchen
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#FF4769] transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[#FF4769] transition-colors">
                  Customer Reviews
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#FF4769] transition-colors">
                  FAQ & Delivery
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Bakery Hours */}
          <div className="space-y-3">
            <h4 className="font-display text-sm font-extrabold text-[#2D2320] uppercase tracking-wider">
              Bakery Hours
            </h4>
            <div className="space-y-1.5 text-xs text-[#2D2320]/75 font-medium">
              <div className="flex justify-between">
                <span>Monday - Saturday:</span>
                <span className="font-bold text-[#FF4769]">8 AM - 8 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday:</span>
                <span className="font-bold text-[#FF4769]">9 AM - 6 PM</span>
              </div>
              <p className="text-[11px] text-[#2D2320]/60 pt-2">
                Fresh morning baking starts every day at 6:00 AM.
              </p>
            </div>
          </div>

          {/* Column 4: Contact Info */}
          <div className="space-y-3">
            <h4 className="font-display text-sm font-extrabold text-[#2D2320] uppercase tracking-wider">
              Get In Touch
            </h4>
            <ul className="space-y-2.5 text-xs text-[#2D2320]/75 font-medium">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#FF4769]" />
                <a href="tel:+917001517441" className="hover:text-[#FF4769] transition-colors">+91 70015 17441</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#FF4769]" />
                <a href="mailto:Pujaganguly199@gmail.com" className="hover:text-[#FF4769] transition-colors">Pujaganguly199@gmail.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#FF4769] shrink-0 mt-0.5" />
                <span>Purbanoapara, Dhantala, Ranaghat, Nadia, 741501</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#FF4769]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#2D2320]/60">
          <p>© {new Date().getFullYear()} Happy Slices Organic Bakery. All rights reserved.</p>
          <div className="flex items-center gap-1 font-semibold text-[#FF4769]">
            <span>Crafted with</span>
            <Heart className="w-3 h-3 fill-current text-[#FF4769]" />
            <span>for your special celebrations</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
