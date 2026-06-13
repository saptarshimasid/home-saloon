"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

let globalHasLoaded = false;

export function hasLoaded() {
  if (typeof window === "undefined") return false;
  return globalHasLoaded;
}

export function setLoaded(val) {
  globalHasLoaded = val;
}


export default function Loader({ onComplete }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    if (globalHasLoaded) {
      if (onComplete) onComplete();
      return;
    }
    setIsMounted(true);
  }, [onComplete]);

  const handleAnimationComplete = () => {
    globalHasLoaded = true;
    if (onComplete) onComplete();
  };

  if (globalHasLoaded) return null;
  if (!isMounted) return null;


  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: "-100%" }}
      transition={{ delay: 3.2, duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={handleAnimationComplete}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1a1c1c] text-[#f9f9f8]"
    >
      <div className="overflow-hidden flex flex-col items-center gap-2">
        {/* Subtitle Reveal */}
        <motion.span
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 0.6 }}
          transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
          className="text-xs uppercase tracking-[0.3em] font-sans text-[#cdb38b]"
        >
          The Sanctuary of Refinement
        </motion.span>

        {/* Primary Title Reveal */}
        <div className="overflow-hidden py-2">
          <motion.h1
            initial={{ y: 120, letterSpacing: "0.1em" }}
            animate={{ y: 0, letterSpacing: "0.25em" }}
            transition={{
              duration: 1.6,
              ease: [0.76, 0, 0.24, 1],
              delay: 0.8,
            }}
            className="font-serif text-5xl md:text-7xl font-semibold uppercase text-center"
          >
            Luxe Salon
          </motion.h1>
        </div>

        {/* Decorative Luxury Line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "80px" }}
          transition={{ delay: 1.8, duration: 1, ease: "easeInOut" }}
          className="h-[1px] bg-[#cdb38b] mt-4"
        />

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="text-[10px] uppercase tracking-widest mt-3 font-sans"
        >
          Bespoke Beauty Concierge
        </motion.span>
      </div>
    </motion.div>
  );
}
