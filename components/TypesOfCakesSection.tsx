"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cake, Sparkles, Leaf, Heart, Coffee, Star, ArrowRight, Smile } from "lucide-react";

interface FlavorItem {
  id: string;
  title: string;
  category: "chocolate" | "classic_fruit" | "specialty";
  description: string;
  tag: string;
  icon: any;
  color: string;
  bgColor: string;
  borderColor: string;
}

const flavors: FlavorItem[] = [
  {
    id: "vanilla",
    title: "Classic Vanilla",
    category: "classic_fruit",
    description: "Light, fluffy vanilla sponge layered with silky vanilla whipped cream and white chocolate curls.",
    tag: "All-Time Classic",
    icon: Cake,
    color: "text-[#FFC837]",
    bgColor: "bg-[#FFC837]/10",
    borderColor: "border-[#FFC837]/20",
  },
  {
    id: "chocolate",
    title: "Rich Chocolate",
    category: "chocolate",
    description: "Decadent, moist dark chocolate sponge layered with smooth chocolate fudge ganache.",
    tag: "Choco Lover's Dream",
    icon: Heart,
    color: "text-[#FF4769]",
    bgColor: "bg-[#FF4769]/10",
    borderColor: "border-[#FF4769]/20",
  },
  {
    id: "black-forest",
    title: "Traditional Black Forest",
    category: "classic_fruit",
    description: "Moist chocolate and vanilla sponge layers topped with fresh cherries and dark chocolate shavings.",
    tag: "Classic German",
    icon: Star,
    color: "text-[#FF3054]",
    bgColor: "bg-[#FF3054]/10",
    borderColor: "border-[#FF3054]/20",
  },
  {
    id: "butterscotch",
    title: "Crunchy Butterscotch",
    category: "classic_fruit",
    description: "Moist sponge layers frosted with caramel whipped cream and loaded with crunchy caramelized butterscotch chips.",
    tag: "Best Seller",
    icon: Sparkles,
    color: "text-[#FFC837]",
    bgColor: "bg-[#FFC837]/10",
    borderColor: "border-[#FFC837]/20",
  },
  {
    id: "mango",
    title: "Fresh Mango",
    category: "classic_fruit",
    description: "Tropical seasonal delight filled with real sweet mango compote layers and light whipped cream.",
    tag: "Seasonal Favorite",
    icon: Leaf,
    color: "text-[#FF8E53]",
    bgColor: "bg-[#FF8E53]/10",
    borderColor: "border-[#FF8E53]/20",
  },
  {
    id: "pineapple",
    title: "Classic Pineapple",
    category: "classic_fruit",
    description: "Traditional moist cake packed with juicy sliced pineapple chunks and premium whipped frosting.",
    tag: "Party Classic",
    icon: Cake,
    color: "text-[#FFC837]",
    bgColor: "bg-[#FFC837]/10",
    borderColor: "border-[#FFC837]/20",
  },
  {
    id: "strawberry",
    title: "Sweet Strawberry",
    category: "classic_fruit",
    description: "Sweet strawberry-infused sponge layers filled with real organic strawberry pulp compote.",
    tag: "Fruity Treat",
    icon: Leaf,
    color: "text-[#FF5E8E]",
    bgColor: "bg-[#FF5E8E]/10",
    borderColor: "border-[#FF5E8E]/20",
  },
  {
    id: "red-velvet",
    title: "Royal Red Velvet",
    category: "specialty",
    description: "Stunning crimson cake layers with a light cocoa touch, paired with signature silky cream cheese icing.",
    tag: "Premium Choice",
    icon: Sparkles,
    color: "text-[#FF3054]",
    bgColor: "bg-[#FF3054]/10",
    borderColor: "border-[#FF3054]/20",
  },
  {
    id: "coffee",
    title: "Aromatic Coffee",
    category: "classic_fruit",
    description: "Rich espresso-soaked sponge layers filled with smooth and creamy mocha buttercream.",
    tag: "Premium Cafe",
    icon: Coffee,
    color: "text-[#9B51E0]",
    bgColor: "bg-[#9B51E0]/10",
    borderColor: "border-[#9B51E0]/20",
  },
  {
    id: "rasmalai",
    title: "Rasmalai Fusion",
    category: "specialty",
    description: "Premium royal fusion cake soaked in rich saffron milk, topped with pistachios, cardamoms, and soft Rasmalai.",
    tag: "Royal Indian Special",
    icon: Star,
    color: "text-[#FFC837]",
    bgColor: "bg-[#FFC837]/10",
    borderColor: "border-[#FFC837]/20",
  },
  {
    id: "sugar-free",
    title: "Sugar-Free Cake",
    category: "specialty",
    description: "A delicious, naturally-sweetened, fluffy cake crafted for healthy and guilt-free celebrations.",
    tag: "100% Guilt-Free",
    icon: Leaf,
    color: "text-[#00C9A7]",
    bgColor: "bg-[#00C9A7]/10",
    borderColor: "border-[#00C9A7]/20",
  },
  {
    id: "chocolate-truffle",
    title: "Chocolate Truffle",
    category: "chocolate",
    description: "Rich, dense chocolate layers layered with heavy 70% dark Belgian chocolate truffle ganache.",
    tag: "Double Decadence",
    icon: Heart,
    color: "text-[#FF4769]",
    bgColor: "bg-[#FF4769]/10",
    borderColor: "border-[#FF4769]/20",
  },
  {
    id: "oreo",
    title: "Cookies & Cream Oreo",
    category: "chocolate",
    description: "Crunchy Oreo cookies mixed into smooth cookies-and-cream buttercream between cocoa sponge layers.",
    tag: "Kids' Favorite",
    icon: Smile,
    color: "text-[#2D2320]",
    bgColor: "bg-[#2D2320]/10",
    borderColor: "border-[#2D2320]/20",
  },
];

const categoryTabs = [
  { id: "all", label: "All Flavors" },
  { id: "chocolate", label: "Chocolate & Cookies" },
  { id: "classic_fruit", label: "Fruit & Classics" },
  { id: "specialty", label: "Specialty & Dietary" },
];

export function TypesOfCakesSection({ onOrderClick }: { onOrderClick?: (flavorName: string) => void }) {
  const [filter, setFilter] = useState<"all" | "chocolate" | "classic_fruit" | "specialty">("all");

  const filteredFlavors = filter === "all" ? flavors : flavors.filter((f) => f.category === filter);

  return (
    <section id="types-of-cakes" className="relative py-16 sm:py-20 px-4 sm:px-8 bg-[#FFF8F3] overflow-hidden border-t border-[#FF4769]/10">
      <div className="max-w-6xl mx-auto space-y-8 sm:space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FF4769]/10 text-xs font-extrabold text-[#FF4769] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Premium Cake Selection</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D2320]">
            Our 13 Mouthwatering Flavors
          </h2>

          <p className="text-xs sm:text-sm text-[#2D2320]/75 font-medium leading-relaxed">
            Every flavor is baked fresh to order by Puja Ganguly. We bake all types of custom cakes (themed, birthday, wedding, multi-tier, and custom designs) with high-quality ingredients. Custom options like eggless and sugar-free are available!
          </p>
        </div>

        {/* Interactive Filtering Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto">
          {categoryTabs.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 border focus:outline-none cursor-pointer ${
                  isActive
                    ? "bg-[#FF4769] text-white border-[#FF4769] shadow-md shadow-[#FF4769]/25 scale-[1.03]"
                    : "bg-white text-[#2D2320]/80 border-white/80 hover:border-[#FF4769]/30 hover:text-[#FF4769]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Flavors Grid with Animations */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredFlavors.map((item, idx) => {
              const Icon = item.icon;
              const whatsappText = `Hi Puja! I'd like to order a custom ${item.title} cake from Happy Slices. Please let me know the details.`;
              const orderUrl = `https://wa.me/917001517441?text=${encodeURIComponent(whatsappText)}`;

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: idx * 0.03 }}
                  whileHover={{ y: -5 }}
                  className="bg-white/85 backdrop-blur-md rounded-2xl sm:rounded-3xl p-4 sm:p-5 border border-white/95 shadow-sm hover:shadow-xl hover:border-[#FF4769]/30 transition-all flex flex-col justify-between space-y-3.5 text-left relative overflow-hidden group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      {/* Icon Container */}
                      <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl ${item.bgColor} border ${item.borderColor} flex items-center justify-center`}>
                        <Icon className={`w-4.5 h-4.5 sm:w-5 sm:h-5 ${item.color}`} />
                      </div>

                      {/* Pill Tag */}
                      <span className="text-[9px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded-full bg-[#FFF8F3] border border-[#FF4769]/10 text-[#FF4769]/90">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="font-display text-sm sm:text-base font-extrabold text-[#2D2320] leading-snug group-hover:text-[#FF4769] transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-[11px] sm:text-xs text-[#2D2320]/75 font-medium leading-relaxed font-sans min-h-[54px]">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#FF4769]/5 flex items-center justify-between">
                    <button
                      onClick={() => onOrderClick && onOrderClick(item.title)}
                      className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-extrabold text-[#FF4769] hover:text-[#FF3054] transition-colors w-full group/link cursor-pointer focus:outline-none text-left"
                    >
                      <span>Order on WhatsApp</span>
                      <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
