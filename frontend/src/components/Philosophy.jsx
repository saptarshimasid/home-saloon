"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { Sparkles, Clock, ShieldCheck, ArrowRight } from "lucide-react";

export default function Philosophy() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.18,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 60, opacity: 0, scale: 0.97 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.9,
        ease: [0.25, 1, 0.5, 1],
      },
    },
  };

  // Heading word reveal
  const headingVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.06 },
    },
  };

  const letterVariant = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] },
    },
  };

  const headingText = "Our Philosophy";

  return (
    <section id="about" className="py-28 px-6 md:px-16 max-w-7xl mx-auto relative">
      {/* Ambient background orb */}
      <div className="absolute top-0 right-0 w-80 h-80 ambient-orb ambient-orb-gold animate-pulse-glow" />

      {/* Header Description */}
      <div className="text-center mb-20">
        <motion.span
          initial={{ opacity: 0, y: 15, letterSpacing: "0.15em" }}
          whileInView={{ opacity: 0.6, y: 0, letterSpacing: "0.25em" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
          className="text-xs uppercase tracking-widest text-[#705b3a] font-semibold block mb-3"
        >
          Our Purpose
        </motion.span>
        
        {/* Character-stagger heading */}
        <motion.h2
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="font-serif text-3xl md:text-5xl text-[#1a1c1c] mb-5 font-semibold inline-flex flex-wrap justify-center"
        >
          {headingText.split("").map((char, i) => (
            <motion.span key={i} variants={letterVariant} className={char === " " ? "w-3" : ""}>
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h2>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
          className="w-12 h-[1px] bg-[#705b3a]/40 mx-auto mb-5 origin-center"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 0.6, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-sans text-sm md:text-base text-[#4d463c] max-w-2xl mx-auto leading-relaxed"
        >
          We believe true luxury is a blend of exceptional skill, absolute convenience, and meticulous attention to detail.
        </motion.p>
      </div>

      {/* Bento Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {/* Bento Item 1 - Uncompromising Artistry (Span 2) */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -8, transition: { type: "spring", stiffness: 300, damping: 20 } }}
          className="md:col-span-2 bg-[#f3f4f3] rounded-3xl p-8 md:p-10 border border-[#e2e2e2]/40 flex flex-col justify-between relative overflow-hidden group min-h-[280px] hover-glow"
        >
          <div className="absolute inset-0 z-0 opacity-[0.06] group-hover:opacity-[0.14] transition-opacity duration-1000">
            <img
              alt="Luxury Cosmetics arrange"
              src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=600&auto=format&fit=crop"
              className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-[1.5s] ease-out"
            />
          </div>
          
          <div className="relative z-10">
            <motion.div
              whileHover={{ rotate: 15, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#705b3a] shadow-sm mb-6"
            >
              <Sparkles size={20} strokeWidth={1.5} />
            </motion.div>
            <h3 className="font-serif text-2xl text-[#1a1c1c] mb-3 font-medium">Uncompromising Artistry</h3>
            <p className="font-sans text-sm text-[#4d463c] max-w-md leading-relaxed font-light">
              Our stylists and technicians are master artisans, selected for their precision, creativity, and dedication to the craft of personalized beauty.
            </p>
          </div>
        </motion.div>

        {/* Bento Item 2 - Your Time, Elevated */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -8, transition: { type: "spring", stiffness: 300, damping: 20 } }}
          className="bg-[#cdb38b] text-[#1a1c1c] rounded-3xl p-8 flex flex-col justify-center items-center text-center relative overflow-hidden group"
        >
          {/* Subtle animated gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <motion.div
            whileHover={{ rotate: -15, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-6 relative z-10"
          >
            <Clock size={20} strokeWidth={1.5} />
          </motion.div>
          <h3 className="font-serif text-xl mb-3 font-medium relative z-10">Your Time, Elevated</h3>
          <p className="font-sans text-sm opacity-90 leading-relaxed font-light relative z-10">
            Skip the commute. We transform your private domain into a peaceful sanctuary of total relaxation.
          </p>
        </motion.div>

        {/* Bento Item 3 - Impeccable Standards */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -8, transition: { type: "spring", stiffness: 300, damping: 20 } }}
          className="bg-white rounded-3xl p-8 border border-[#e2e2e2]/40 flex flex-col justify-center items-center text-center shadow-[0_15px_30px_rgba(0,0,0,0.01)] hover-glow"
        >
          <motion.div
            whileHover={{ rotate: 15, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-12 h-12 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a] mb-6"
          >
            <ShieldCheck size={20} strokeWidth={1.5} />
          </motion.div>
          <h3 className="font-serif text-xl text-[#1a1c1c] mb-3 font-medium">Impeccable Standards</h3>
          <p className="font-sans text-sm text-[#4d463c] leading-relaxed font-light">
            Hospital-grade hygiene protocols and exclusive use of premium, ethically sourced, botanical formulas.
          </p>
        </motion.div>

        {/* Bento Item 4 - Only the Finest Formulas (Span 2) */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -8, transition: { type: "spring", stiffness: 300, damping: 20 } }}
          className="md:col-span-2 bg-[#f3f4f3] rounded-3xl p-8 md:p-10 border border-[#e2e2e2]/40 flex flex-col md:flex-row items-center justify-between overflow-hidden relative group min-h-[280px] hover-glow"
        >
          <div className="relative z-10 max-w-md mb-6 md:mb-0">
            <span className="text-xs uppercase tracking-widest text-[#705b3a] font-semibold mb-2 block">Curated Products</span>
            <h3 className="font-serif text-2xl text-[#1a1c1c] mb-4 font-medium">Only the Finest Formulas</h3>
            <a href="#" className="inline-flex items-center text-xs font-semibold uppercase tracking-widest text-[#705b3a] hover:underline gap-1.5 transition-all group/link">
              Discover Our Brands 
              <ArrowRight size={14} className="group-hover/link:translate-x-1.5 transition-transform duration-300" />
            </a>
          </div>
          
          <div className="w-full md:w-1/2 h-48 md:h-full relative overflow-hidden rounded-2xl md:rounded-none">
            <img
              alt="Premium Hair Care bottles"
              src="https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=600&auto=format&fit=crop"
              className="w-full h-full object-cover rounded-2xl img-reveal"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
