"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const testimonials = [
    {
      quote: "Eleanor Vance doesn't just style hair; she engineers a look that perfectly balances high-fashion edge with effortless daily wear. Her attention to structural detail is unparalleled.",
      author: "Victoria Sterling",
      role: "Fashion Editor, VOGUE",
    },
    {
      quote: "The absolute peak of digital beauty convenience. Marcus Wei transformed my home skin therapy with ultrasonic infusions. Flawless glass skin without visiting a clinic.",
      author: "Charlotte Du Pont",
      role: "Lifestyle Contributor, ELLE Magazine",
    },
    {
      quote: "Impeccable clinical standards, hospital-grade hygiene, and master artisans right in my sanctuary. Luxe Salon is the only luxury beauty concierge I trust.",
      author: "Alexandra Hastings",
      role: "Private Client, Harper's BAZAAR",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
      scale: 0.97,
      filter: "blur(4px)",
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.6,
        ease: [0.25, 1, 0.5, 1],
      },
    },
    exit: (dir) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
      scale: 0.97,
      filter: "blur(4px)",
      transition: {
        duration: 0.4,
        ease: [0.25, 0, 0.5, 0],
      },
    }),
  };

  return (
    <section id="reviews" className="py-28 bg-[#f3f4f3]/40 border-y border-[#e2e2e2]/30 px-6 md:px-16 overflow-hidden relative">
      {/* Ambient orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#cdb38b]/8 rounded-full blur-[100px] -z-10 pointer-events-none animate-pulse-glow" />
      <div className="absolute top-1/4 right-1/4 w-32 h-32 ambient-orb ambient-orb-warm animate-float-slow" />

      <div className="max-w-4xl mx-auto relative text-center">
        {/* Section label */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 0.6, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-6"
        >
          Client Experiences
        </motion.span>

        {/* Animated Quote Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring", stiffness: 200 }}
          className="flex justify-center mb-10"
        >
          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-[#705b3a]/25 shadow-sm border border-[#e2e2e2]/30 animate-float-slow">
            <Quote size={28} strokeWidth={1.5} />
          </div>
        </motion.div>

        {/* Carousel Container with directional sliding */}
        <div className="min-h-[220px] md:min-h-[180px] flex items-center justify-center mb-12 px-4 md:px-10">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="space-y-6"
            >
              <p className="font-serif text-xl md:text-2xl text-[#1a1c1c] italic leading-relaxed font-light">
                "{testimonials[index].quote}"
              </p>
              
              {/* Decorative divider */}
              <div className="w-8 h-[1px] bg-[#705b3a]/30 mx-auto" />

              <div className="space-y-1">
                <span className="font-sans text-xs uppercase tracking-widest text-[#705b3a] font-semibold block">
                  {testimonials[index].author}
                </span>
                <span className="font-sans text-[10px] uppercase tracking-wider text-[#4d463c]/60">
                  {testimonials[index].role}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Enhanced Slider Controls */}
        <div className="flex justify-center items-center gap-6">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handlePrev}
            className="w-10 h-10 rounded-full bg-white border border-[#e2e2e2] flex items-center justify-center text-[#4d463c] hover:border-[#705b3a] hover:text-[#705b3a] transition-all duration-300 shadow-sm cursor-pointer"
          >
            <ChevronLeft size={16} />
          </motion.button>
          
          {/* Animated progress indicators */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                animate={{
                  width: i === index ? 28 : 6,
                  backgroundColor: i === index ? "#705b3a" : "#e2e2e2",
                }}
                transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                className="h-1.5 rounded-full cursor-pointer"
              />
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleNext}
            className="w-10 h-10 rounded-full bg-white border border-[#e2e2e2] flex items-center justify-center text-[#4d463c] hover:border-[#705b3a] hover:text-[#705b3a] transition-all duration-300 shadow-sm cursor-pointer"
          >
            <ChevronRight size={16} />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
