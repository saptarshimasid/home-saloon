"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";

export default function Concierge() {
  const [step, setStep] = useState(1);
  const [focus, setFocus] = useState("");
  const [vibe, setVibe] = useState("");
  const [calculating, setCalculating] = useState(false);

  const focusOptions = [
    { name: "Hair Therapy", id: "Hair", desc: "Color, structural cut & hydration" },
    { name: "Glass Skincare", id: "Face", desc: "Exfoliation, peels & light therapy" },
    { name: "Artisan Nails", id: "Nails", desc: "Cuticle architecture & overlays" },
    { name: "Body & Spa", id: "Body", desc: "Stone massage & clay wrap cocoons" },
  ];

  const vibeOptions = [
    { name: "Deep Relaxation", id: "relax", desc: "Melt stress & calm the mind" },
    { name: "Cellular Revitalization", id: "revitalize", desc: "Re-energize your aura & glow" },
    { name: "High-Fashion Glamour", id: "glam", desc: "Sharp, couture structure & polish" },
  ];

  const handleFocusSelect = (id) => {
    setFocus(id);
    setStep(2);
  };

  const handleVibeSelect = (id) => {
    setVibe(id);
    setStep(3);
    setCalculating(true);
    setTimeout(() => {
      setCalculating(false);
    }, 1800);
  };

  const handleReset = () => {
    setFocus("");
    setVibe("");
    setStep(1);
  };

  // Dynamic Package recommendation generation engine
  const getPackage = () => {
    if (focus === "Hair" && vibe === "relax") {
      return {
        name: "Zenith Hair & Scalp Sanctuary",
        time: "180 min",
        price: "$285",
        items: ["Silk Press & Hydration", "Scalp Oil Therapy Massage", "Deep Keratin Conditioning Treatment"],
        desc: "A fully restorative, quiet therapy melting tension from your scalp while reinforcing absolute hair silkiness.",
      };
    }
    if (focus === "Hair") {
      return {
        name: "Signature Balayage & Couture Bob",
        time: "240 min",
        price: "$325",
        items: ["Balayage & Signature Cut", "Multi-Dimensional Tonal Gloss", "Bouncy Editorial Blowout"],
        desc: "Uncompromising fashion statement. Geometric layering paired with custom hand-painted sunshine tones.",
      };
    }
    if (focus === "Face" && vibe === "relax") {
      return {
        name: "Luminous Cellular Hydration",
        time: "60 min",
        price: "$210",
        items: ["Luminous Facial Therapy", "Ultrasonic Exfoliation", "Hyaluronic Acid Dermal Infusion"],
        desc: "Designed to drench the skin with moisture in a deeply calming, zero-gravity facial session.",
      };
    }
    if (focus === "Face") {
      return {
        name: "Advanced Resurfacing Dermal Peel",
        time: "90 min",
        price: "$250",
        items: ["Bespoke Dermal Peel", "Niacinamide Glowing Therapy", "Clinical Cold Hammer Firming"],
        desc: "Highly structured clinical therapy designed to accelerate epidermal renewal for a translucent glass complexion.",
      };
    }
    if (focus === "Nails") {
      return {
        name: "Artisan Mani-Pedi Architecture",
        time: "120 min",
        price: "$165",
        items: ["Artisan Manicure (Structured Gel)", "Luxury Pedicure Soak", "Volcanic Clay Foot Scrub"],
        desc: "Immaculate geometric hand-painted designs combined with a deeply relaxing volcanic hot-stone foot therapy.",
      };
    }
    // Body & default
    return {
      name: "Sanctuary Stone & Detox wrap",
      time: "150 min",
      price: "$310",
      items: ["Swedish Hot Stone Massage", "Detoxifying Volcanic Clay Wrap", "Botanical Body Glow Moisture"],
      desc: "The ultimate wellness cocoon. Warmed basalt stones followed by a mineral-rich full body envelopment.",
    };
  };

  const recommendedPackage = getPackage();

  return (
    <section id="booking" className="py-24 px-6 md:px-16 bg-[#f3f4f3]/30 border-t border-[#e2e2e2]/30 max-w-7xl mx-auto">
      <div className="bg-white rounded-3xl border border-[#e2e2e2]/40 shadow-[0_30px_60px_-15px_rgba(112,91,58,0.04)] p-8 md:p-16 max-w-4xl mx-auto overflow-hidden relative">
        <div className="absolute top-0 right-0 p-8 text-[#705b3a]/10 pointer-events-none">
          <Sparkles size={120} strokeWidth={1} />
        </div>

        {/* Dynamic Step Titles */}
        <div className="mb-10 relative z-10">
          <span className="text-[10px] uppercase tracking-widest text-[#705b3a] font-semibold block mb-2">
            Bespoke Curator
          </span>
          <h2 className="font-serif text-2xl md:text-3xl text-[#1a1c1c] font-medium">
            {step === 1 && "What is your primary focus today?"}
            {step === 2 && "Which energy fits your desired vibe?"}
            {step === 3 && (calculating ? "Curating your sanctuary experience..." : "Your Bespoke Recommendation")}
          </h2>
        </div>

        {/* Step Contents */}
        <div className="relative z-10 min-h-[250px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            
            {/* Step 1: Select Focus */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full"
              >
                {focusOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => handleFocusSelect(opt.id)}
                    className="p-6 rounded-2xl border border-[#e2e2e2] hover:border-[#705b3a] bg-[#f9f9f8]/50 hover:bg-white text-left transition-all duration-300 group hover:shadow-[0_15px_30px_rgba(112,91,58,0.03)]"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-serif text-lg text-[#1a1c1c] font-medium group-hover:text-[#705b3a] transition-colors">
                        {opt.name}
                      </span>
                      <ArrowRight size={16} className="text-[#4d463c]/40 group-hover:text-[#705b3a] group-hover:translate-x-1 transition-all" />
                    </div>
                    <p className="font-sans text-xs text-[#4d463c] font-light">{opt.desc}</p>
                  </button>
                ))}
              </motion.div>
            )}

            {/* Step 2: Select Vibe */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 gap-4 w-full"
              >
                {vibeOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => handleVibeSelect(opt.id)}
                    className="p-6 rounded-2xl border border-[#e2e2e2] hover:border-[#705b3a] bg-[#f9f9f8]/50 hover:bg-white text-left transition-all duration-300 group hover:shadow-[0_15px_30px_rgba(112,91,58,0.03)] flex justify-between items-center"
                  >
                    <div>
                      <span className="font-serif text-lg text-[#1a1c1c] font-medium group-hover:text-[#705b3a] transition-colors block mb-1">
                        {opt.name}
                      </span>
                      <p className="font-sans text-xs text-[#4d463c] font-light">{opt.desc}</p>
                    </div>
                    <ArrowRight size={18} className="text-[#4d463c]/40 group-hover:text-[#705b3a] group-hover:translate-x-1.5 transition-all" />
                  </button>
                ))}
              </motion.div>
            )}

            {/* Step 3: Reveal Result */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full"
              >
                {calculating ? (
                  /* Calculating Loading Animation */
                  <div className="flex flex-col items-center justify-center py-10 gap-4">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      className="w-12 h-12 rounded-full border-2 border-[#e2e2e2] border-t-[#705b3a]"
                    />
                    <span className="font-sans text-xs uppercase tracking-widest text-[#4d463c] font-light">
                      Analyzing focus & energy patterns...
                    </span>
                  </div>
                ) : (
                  /* Package Recommendation Card */
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    <div className="md:col-span-7 space-y-6">
                      <div className="inline-block px-3 py-1 bg-[#705b3a]/10 text-[#705b3a] rounded-md text-[10px] font-semibold uppercase tracking-widest">
                        Exclusively Tailored
                      </div>
                      <h3 className="font-serif text-2xl md:text-3xl text-[#1a1c1c] font-semibold leading-tight">
                        {recommendedPackage.name}
                      </h3>
                      <p className="font-sans text-sm text-[#4d463c] leading-relaxed font-light">
                        {recommendedPackage.desc}
                      </p>
                      
                      {/* Included Items List */}
                      <div className="space-y-2">
                        {recommendedPackage.items.map((item, index) => (
                          <div key={index} className="flex items-center gap-2 text-xs text-[#1a1c1c] font-medium">
                            <CheckCircle2 size={15} className="text-[#705b3a]" />
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="md:col-span-5 bg-[#f9f9f8] p-8 rounded-2xl border border-[#e2e2e2]/40 text-center flex flex-col justify-center items-center">
                      <span className="text-[10px] uppercase tracking-widest text-[#4d463c]/60 font-semibold block mb-1">
                        Est. Investment
                      </span>
                      <span className="font-serif text-4xl text-[#1a1c1c] font-semibold mb-2 block">
                        {recommendedPackage.price}
                      </span>
                      <span className="font-sans text-xs text-[#4d463c] block mb-6 font-light">
                        Total Time: {recommendedPackage.time}
                      </span>

                      {/* Dynamic CTA */}
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full bg-[#705b3a] text-white py-3.5 rounded-xl text-xs font-semibold uppercase tracking-widest mb-3 hover:brightness-105 shadow-md shadow-[#705b3a]/15 transition-all"
                      >
                        Reserve Package
                      </motion.button>
                      
                      {/* Reset Trigger */}
                      <button
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 text-xs text-[#4d463c]/60 hover:text-[#705b3a] font-medium tracking-wide transition-colors"
                      >
                        <RotateCcw size={13} />
                        Re-Curate Package
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
