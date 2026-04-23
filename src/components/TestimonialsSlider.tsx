"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    name: "John Smith",
    role: "CEO, Tech Corp",
    content: "Luxe Estate provided unparalleled service. They found us the perfect penthouse in Downtown Dubai within a week. Highly professional team.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: 2,
    name: "Sarah Al Maktoum",
    role: "Investor",
    content: "The best real estate agency in the UAE. Their off-plan property insights helped me secure a high-ROI investment in Dubai Marina.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "Digital Nomad",
    content: "Seamless process and great communication. The glassmorphism cards on their site caught my eye, but their service sold me.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
  },
];

const TestimonialsSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="relative max-w-4xl mx-auto px-4 py-20">
      <div className="text-center mb-12">
        <Quote className="mx-auto text-gold mb-4 opacity-50" size={48} />
        <h2 className="text-3xl md:text-4xl font-display font-bold">Client Success Stories</h2>
      </div>

      <div className="relative overflow-hidden min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="glass p-8 md:p-12 rounded-3xl text-center"
          >
            <p className="text-lg md:text-xl text-gray-600 italic mb-8 leading-relaxed">
              &quot;{testimonials[currentIndex].content}&quot;
            </p>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border-2 border-gold/30 relative">
                <Image
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  fill
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="text-foreground font-bold text-lg">{testimonials[currentIndex].name}</h4>
              <p className="text-gold text-sm uppercase tracking-widest">{testimonials[currentIndex].role}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-center mt-8 gap-4">
        <button
          onClick={prev}
          className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-gold hover:text-foreground transition-all"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={next}
          className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-gold hover:text-foreground transition-all"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default TestimonialsSlider;
