"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Artisans() {
  const artisans = [
    {
      id: 1,
      name: "Eleanor Vance",
      role: "Creative Director",
      bio: "Defining modern elegance through structural cuts and bespoke multi-dimensional color.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop",
      badge: "Master Stylist",
    },
    {
      id: 2,
      name: "Marcus Wei",
      role: "Lead Esthetician",
      bio: "Unlocking cellular health and glass skin vitality using advanced biochemical dermal infusions.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop",
      badge: "Skin Specialist",
    },
    {
      id: 3,
      name: "Sophia Laurent",
      role: "Master Nail Artisan",
      bio: "Crafting structured gel architectures and immaculate geometric hand-painted nail designs.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600&auto=format&fit=crop",
      badge: "Nail Sculptor",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 70, opacity: 0, scale: 0.95 },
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

  return (
    <section id="artisans" className="py-28 px-6 md:px-16 bg-[#f9f9f8] max-w-7xl mx-auto relative">
      {/* Ambient decoration */}
      <div className="absolute bottom-0 left-0 w-64 h-64 ambient-orb ambient-orb-gold animate-pulse-glow" />

      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-20">
        <motion.span
          initial={{ opacity: 0, y: 15, letterSpacing: "0.15em" }}
          whileInView={{ opacity: 0.6, y: 0, letterSpacing: "0.25em" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
          className="text-xs uppercase tracking-widest text-[#705b3a] font-semibold block mb-3"
        >
          The Creators
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.25, 1, 0.5, 1] }}
          className="font-serif text-3xl md:text-5xl text-[#1a1c1c] mb-4 font-semibold"
        >
          Master Craftspeople
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-12 h-[1px] bg-[#705b3a]/40 mx-auto mb-5 origin-center"
        />
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 0.6, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-sans text-sm text-[#4d463c] font-light leading-relaxed"
        >
          Our team represents the pinnacle of industry expertise, each selected for their meticulous attention to detail and artistic vision.
        </motion.p>
      </div>

      {/* Grid List */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {artisans.map((artisan) => (
          <motion.div
            key={artisan.id}
            variants={cardVariants}
            whileHover={{ y: -10, transition: { type: "spring", stiffness: 300, damping: 20 } }}
            className="group flex flex-col bg-white rounded-2xl border border-[#e2e2e2]/40 overflow-hidden shadow-[0_15px_30px_rgba(0,0,0,0.01)] hover:shadow-[0_30px_60px_rgba(112,91,58,0.08)] transition-all duration-700 hover-glow"
          >
            {/* Image Container with Cinematic Hover */}
            <div className="relative aspect-[4/5] overflow-hidden bg-[#e2e2e2]">
              <img
                src={artisan.image}
                alt={artisan.name}
                className="w-full h-full object-cover object-center transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                loading="lazy"
              />
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg text-[10px] font-semibold text-[#1a1c1c] uppercase tracking-widest border border-white/20 shadow-sm"
              >
                {artisan.badge}
              </motion.div>
            </div>

            {/* Content Details */}
            <div className="p-6 flex flex-col flex-grow">
              <span className="text-[10px] uppercase tracking-widest text-[#705b3a] font-semibold block mb-1">
                {artisan.role}
              </span>
              <h3 className="font-serif text-xl text-[#1a1c1c] font-medium mb-3 group-hover:text-[#705b3a] transition-colors duration-500">
                {artisan.name}
              </h3>
              <p className="font-sans text-xs md:text-sm text-[#4d463c] font-light leading-relaxed mb-6">
                {artisan.bio}
              </p>

              {/* Arrow transition Link */}
              <a
                href="#booking"
                className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#705b3a] underline-draw"
              >
                Schedule Session
                <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />
              </a>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
