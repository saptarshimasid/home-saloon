"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Multi-layer parallax for depth
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.4, 0.7]);

  // Word-by-word reveal for headline
  const headlineWords = ["Redefining", "Beauty"];
  const subWords = ["at", "Your", "Doorstep"];

  const wordRevealContainer = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12, delayChildren: 0.3 },
    },
  };

  const wordReveal = {
    hidden: { y: 80, opacity: 0, rotateX: 40 },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: { duration: 0.9, ease: [0.25, 1, 0.5, 1] },
    },
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-[95vh] flex items-center justify-center pt-24 pb-16 px-6 md:px-16 overflow-hidden bg-[#dadad9]"
    >
      {/* Multi-Layer Parallax Background */}
      <motion.div
        style={{ y: backgroundY, scale: backgroundScale }}
        className="absolute inset-0 z-0"
      >
        <img
          alt="Luxury Salon Living Room Setup"
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop"
          className="w-full h-full object-cover select-none"
        />
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-[#f9f9f8] backdrop-blur-[1px]"
        />
      </motion.div>

      {/* Ambient Floating Orbs */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 ambient-orb ambient-orb-gold animate-float-slow" />
      <div className="absolute bottom-1/3 left-1/5 w-48 h-48 ambient-orb ambient-orb-warm animate-float" style={{ animationDelay: '2s' }} />

      {/* Floating Glassmorphic Content Card */}
      <motion.div
        style={{ y: textY, opacity: opacityFade }}
        initial={{ opacity: 0, y: 60, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
        className="relative z-10 max-w-3xl text-center mx-auto bg-white/70 backdrop-blur-2xl p-10 md:p-16 rounded-3xl border border-white/30 shadow-[0_30px_60px_rgba(0,0,0,0.04)]"
      >
        {/* Label animation */}
        <motion.span
          initial={{ opacity: 0, letterSpacing: "0.1em", y: 10 }}
          animate={{ opacity: 0.8, letterSpacing: "0.25em", y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.25, 1, 0.5, 1] }}
          className="font-sans text-xs text-[#705b3a] font-semibold uppercase block mb-4"
        >
          The Premier Mobile Salon
        </motion.span>

        {/* Word-by-Word Headline Reveal */}
        <motion.h1
          variants={wordRevealContainer}
          initial="hidden"
          animate="visible"
          className="font-serif text-4xl md:text-6xl text-[#1a1c1c] leading-[1.15] mb-6 font-semibold"
          style={{ perspective: "600px" }}
        >
          <span className="inline-flex flex-wrap justify-center gap-x-3">
            {headlineWords.map((word, i) => (
              <motion.span
                key={i}
                variants={wordReveal}
                className="inline-block"
                style={{ transformOrigin: "bottom center" }}
              >
                {word}
              </motion.span>
            ))}
          </span>
          <br />
          <span className="inline-flex flex-wrap justify-center gap-x-3 font-serif italic font-normal text-[#705b3a]">
            {subWords.map((word, i) => (
              <motion.span
                key={i}
                variants={wordReveal}
                className="inline-block"
                style={{ transformOrigin: "bottom center" }}
              >
                {word}
              </motion.span>
            ))}
          </span>
        </motion.h1>

        {/* Paragraph with smooth fade */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.25, 1, 0.5, 1] }}
          className="font-sans text-base md:text-lg text-[#4d463c] mb-10 max-w-xl mx-auto leading-relaxed font-light"
        >
          Experience unparalleled luxury and precision with curated salon services delivered directly to your private sanctuary.
        </motion.p>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.25, 1, 0.5, 1] }}
          className="w-16 h-[1px] bg-[#705b3a]/30 mx-auto mb-8 origin-center"
        />

        {/* Interactive CTA button with enhanced hover */}
        <motion.a
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1, ease: [0.25, 1, 0.5, 1] }}
          whileHover={{
            scale: 1.05,
            boxShadow: "0 20px 50px rgba(112, 91, 58, 0.3)",
          }}
          whileTap={{ scale: 0.97 }}
          href="#booking"
          className="inline-flex items-center justify-center bg-[#705b3a] text-[#f9f9f8] px-10 py-4 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-500 shadow-xl shadow-[#705b3a]/10 hover:shadow-[#705b3a]/25"
        >
          Book Your Experience
        </motion.a>
      </motion.div>

      {/* Elegant Bottom Gradient Mask */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#f9f9f8] to-transparent z-10 pointer-events-none" />
    </section>
  );
}
