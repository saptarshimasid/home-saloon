"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Concierge from "@/components/Concierge";
import Footer from "@/components/Footer";
import Loader, { hasLoaded } from "@/components/Loader";
import { Plus, Minus, Shield, Sparkles, Check, HeartPulse } from "lucide-react";

export default function ServicesPage() {
  const [loading, setLoading] = useState(() => !hasLoaded());
  const heroRef = useRef(null);
  
  // Parallax banner calculations
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Sanctuary FAQs state
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      q: "How do I prepare my home space for a premium service?",
      a: "Our master artisans bring everything required—including professional lighting, mobile styling chairs, sanitized towels, and floor protectors. All we require is a clear 6x6 feet area near a standard power outlet.",
    },
    {
      q: "What are your sanitization and clinical standards?",
      a: "We maintain hospital-grade clinical protocols. All tools undergo double autoclave sterilization between appointments, and stylists wear fresh masks/uniforms tailored for exclusive mobile treatment environments.",
    },
    {
      q: "Can I book multiple complementary treatments simultaneously?",
      a: "Absolutely. Our 'Experience Builder' concierge allows you to combine hair, nails, and facial therapies into a single, seamless, multi-stylist session tailored to your schedule.",
    },
    {
      q: "What is your booking cancellation and rescheduling policy?",
      a: "We understand calendars change. You can reschedule or cancel any appointment up to 24 hours in advance at no cost. Cancellations within 24 hours incur a 50% reservation fee.",
    },
  ];

  const benefits = [
    {
      title: "Autoclave Sterilization",
      desc: "Hospital-grade double-sterilizations for all metallic styling tools, ensuring pristine clinical hygiene.",
      icon: <Shield className="w-5 h-5" />,
    },
    {
      title: "Bespoke Formulations",
      desc: "Tailored multi-dimensional color mapping and botanical skincare formulations matched to your diagnostic skin profile.",
      icon: <Sparkles className="w-5 h-5" />,
    },
    {
      title: "Silent Sanctuary",
      desc: "Unwind in absolute tranquility. Our artists respect your quietude, transforming your room into a private retreat.",
      icon: <HeartPulse className="w-5 h-5" />,
    },
  ];

  const steps = [
    {
      num: "01",
      title: "Digital Consultation",
      desc: "Submit your hair/skin profiles or use our Curator concierge to craft your perfect experience.",
    },
    {
      num: "02",
      title: "Sanctuary Setup",
      desc: "We arrive at your sanctuary, quietly transforming your chosen space with premium amenities.",
    },
    {
      num: "03",
      title: "Bespoke Artistry",
      desc: "Relax as our master craftspeople execute your tailored treatments with absolute precision.",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] },
    },
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <Loader key="loader" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      <div className="flex flex-col min-h-screen bg-[#f9f9f8]" style={{ opacity: loading ? 0 : 1, transition: "opacity 0.6s ease-out" }}>
          {/* Floating Glass Navigation Header */}
          <Navbar />

          <main className="flex-grow">
            {/* Parallax Services Header Banner */}
            <section
              ref={heroRef}
              className="relative h-[65vh] min-h-[500px] flex items-center justify-center pt-24 overflow-hidden bg-[#dadad9]"
            >
              <motion.div
                style={{ y: backgroundY }}
                className="absolute inset-0 z-0 scale-105"
              >
                <img
                  alt="Luxury Skincare Bottles and Creams close-up"
                  src="https://images.unsplash.com/photo-1556229010-aa3f7ff66b24?auto=format&fit=crop&q=80&w=1600"
                  className="w-full h-full object-cover select-none"
                />
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
              </motion.div>

              {/* Floating Glass Text Box */}
              <motion.div
                style={{ y: textY, opacity: opacityFade }}
                initial={{ opacity: 0, y: 45 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
                className="relative z-10 text-center max-w-2xl px-6"
              >
                <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#cdb38b] font-bold block mb-4">
                  Luxe Salon Catalog
                </span>
                <h1 className="font-serif text-4xl md:text-6xl text-white font-semibold mb-6">
                  Curated Treatment Menu
                </h1>
                <p className="font-sans text-sm md:text-base text-white/80 max-w-lg mx-auto leading-relaxed font-light">
                  Discover a symphony of advanced cellular skincare, precision hair chemistry, and geometric nail artistry curated specifically for your private domain.
                </p>
              </motion.div>

              {/* Elegant bottom mask */}
              <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#f9f9f8] to-transparent z-10 pointer-events-none" />
            </section>

            {/* Section 1: The Science of Luxury Benefits Bento Grid */}
            <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-xs uppercase tracking-widest text-[#705b3a] font-semibold block mb-3">
                  Standard of Perfection
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                  The Protocol of Serenity
                </h2>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {benefits.map((b, i) => (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    whileHover={{ y: -5 }}
                    className="bg-white p-8 rounded-2xl border border-[#e2e2e2]/40 shadow-[0_15px_30px_rgba(0,0,0,0.01)] hover:shadow-[0_25px_45px_rgba(112,91,58,0.04)] transition-all duration-500"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a] mb-6">
                      {b.icon}
                    </div>
                    <h3 className="font-serif text-xl text-[#1a1c1c] font-medium mb-3">
                      {b.title}
                    </h3>
                    <p className="font-sans text-sm text-[#4d463c] font-light leading-relaxed">
                      {b.desc}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </section>

            {/* Section 2: Stepper Sanctuary Workflow */}
            <section className="py-24 bg-[#f3f4f3]/40 border-y border-[#e2e2e2]/30 px-6 md:px-16">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                  <span className="text-xs uppercase tracking-widest text-[#705b3a] font-semibold block mb-3">
                    How It Works
                  </span>
                  <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                    Your Sanctuary Experience
                  </h2>
                </div>

                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-12 relative"
                >
                  {steps.map((step, idx) => (
                    <motion.div
                      key={idx}
                      variants={itemVariants}
                      className="flex flex-col relative group"
                    >
                      <div className="font-serif text-5xl md:text-7xl font-bold text-[#705b3a]/15 mb-4 group-hover:text-[#705b3a]/30 transition-colors duration-300">
                        {step.num}
                      </div>
                      <h3 className="font-serif text-xl text-[#1a1c1c] font-medium mb-2">
                        {step.title}
                      </h3>
                      <p className="font-sans text-sm text-[#4d463c] font-light leading-relaxed">
                        {step.desc}
                  </p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </section>

            {/* Dynamic Curated Services Grid Section */}
            <Services />

            {/* Experience Curator Constructor */}
            <Concierge />

            {/* Section 3: Animated Sanctuary FAQ Accordion */}
            <section className="py-24 px-6 md:px-16 max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-xs uppercase tracking-widest text-[#705b3a] font-semibold block mb-3">
                  Common Questions
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                  Sanctuary Consultation FAQ
                </h2>
              </div>

              <div className="space-y-4">
                {faqs.map((faq, i) => {
                  const isOpen = openFaq === i;
                  return (
                    <div
                      key={i}
                      className="bg-white rounded-2xl border border-[#e2e2e2]/40 shadow-[0_15px_30px_rgba(0,0,0,0.01)] overflow-hidden transition-all duration-300"
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : i)}
                        className="w-full p-6 text-left flex justify-between items-center group"
                      >
                        <span className="font-serif text-base md:text-lg text-[#1a1c1c] font-medium group-hover:text-[#705b3a] transition-colors duration-300">
                          {faq.q}
                        </span>
                        <div className="w-8 h-8 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#4d463c] group-hover:text-[#705b3a] transition-colors">
                          {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                          >
                            <div className="px-6 pb-6 pt-2 border-t border-[#e2e2e2]/20 font-sans text-sm text-[#4d463c] font-light leading-relaxed">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>
          </main>

          {/* Brand Footer */}
          <Footer />
        </div>
    </>
  );
}
