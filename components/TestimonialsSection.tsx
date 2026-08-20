"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import {
  TestimonialsColumn,
  TestimonialItem,
} from "@/components/ui/testimonials-columns-1";

const cakeTestimonials: TestimonialItem[] = [
  {
    text: "The Berry Chantilly cake was the star of my daughter's 5th birthday! Organic cream, fresh berries, and zero artificial colors. Everyone loved it!",
    name: "Elena Rostova",
    role: "Verified Birthday Parent",
  },
  {
    text: "Finally a bakery that uses 100% real organic butter and Belgian cocoa. You can taste the purity in every single slice.",
    name: "Marcus Vance",
    role: "Food Critic & Gourmet Lover",
  },
  {
    text: "Same-day doorstep delivery saved our anniversary celebration! The cake arrived in an insulated cold box, picture perfect.",
    name: "Sarah Jenkins",
    role: "Anniversary Customer",
  },
  {
    text: "Ordered a custom Red Velvet cake for my husband. The personalized cake topper and moist sponge layers were absolute perfection.",
    name: "David Chen",
    role: "Regular Party Customer",
  },
  {
    text: "The 24-hour slow fermentation sponge is unmatched. Super light, fluffy, and not overly sweet. Truly artisanal quality!",
    name: "Amara Okonjo",
    role: "Pastry Enthusiast",
  },
  {
    text: "We ordered 50 slice boxes for our corporate milestone event. Every box was fresh, beautifully packed, and delicious.",
    name: "Jessica Taylor",
    role: "Event Coordinator",
  },
  {
    text: "My kids are sensitive to artificial dyes, so finding Happy Slices' organic fruit-dyed cakes was a blessing for our family.",
    name: "Robert Martinez",
    role: "Organic Family Advocate",
  },
  {
    text: "The Chocolate Truffle cake melted in our mouths. Rich 70% dark Belgian cocoa with zero bitter aftertaste.",
    name: "Daniel Kim",
    role: "Chocolate Specialist",
  },
  {
    text: "Customer service on WhatsApp was super helpful in choosing custom flavors. Delivered right on time for our party!",
    name: "Priya Sharma",
    role: "Birthday Party Host",
  },
];

const firstColumn = cakeTestimonials.slice(0, 3);
const secondColumn = cakeTestimonials.slice(3, 6);
const thirdColumn = cakeTestimonials.slice(6, 9);

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-20 px-4 sm:px-8 bg-[#FFF8F3] overflow-hidden border-t border-[#FF4769]/10">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-xl mx-auto space-y-3"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FF4769]/10 text-xs font-extrabold text-[#FF4769] uppercase tracking-wider">
            <Heart className="w-3.5 h-3.5 text-[#FF4769]" />
            <span>Loved By Cake Enthusiasts</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D2320]">
            What Our Happy Customers Say
          </h2>

          <p className="text-xs sm:text-sm text-[#2D2320]/75 font-medium leading-relaxed">
            Real stories from parents, birthday hosts, and organic cake lovers who celebrated with Happy Slices.
          </p>
        </motion.div>

        {/* 3 Infinite Moving Columns Container (No Customer Images) */}
        <div className="flex justify-center gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] max-h-[640px] overflow-hidden pt-4">
          <TestimonialsColumn testimonials={firstColumn} duration={16} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={20} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={18} />
        </div>
      </div>
    </section>
  );
}
