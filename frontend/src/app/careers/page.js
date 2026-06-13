"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loader, { hasLoaded } from "@/components/Loader";
import { Briefcase, Heart, Sparkles, Shield, Users, Clock, MapPin, ArrowRight, Mail, Star, Palette, Scissors } from "lucide-react";
import Head from "next/head";

export default function CareersPage() {
  const [loading, setLoading] = useState(() => !hasLoaded());
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const itemVariants = {
    hidden: { y: 35, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] },
    },
  };

  const values = [
    {
      icon: <Sparkles className="w-4 h-4" />,
      title: "Relentless Craftsmanship",
      desc: "We pursue mastery in every technique. Continuous training, international workshops, and mentorship programs ensure our artisans stay at the absolute forefront of their disciplines.",
    },
    {
      icon: <Heart className="w-4 h-4" />,
      title: "Empathy & Presence",
      desc: "Every client interaction is an opportunity to create something meaningful. We value emotional intelligence, active listening, and the quiet art of making people feel genuinely cared for.",
    },
    {
      icon: <Shield className="w-4 h-4" />,
      title: "Uncompromising Standards",
      desc: "From autoclave sterilization to product sourcing, we maintain hospital-grade clinical protocols and never compromise on safety, hygiene, or the quality of materials we use.",
    },
  ];

  const benefits = [
    { title: "Competitive Compensation", desc: "Industry-leading base salary plus performance-based bonuses and tips" },
    { title: "Flexible Scheduling", desc: "Choose your hours — we respect work-life balance and personal boundaries" },
    { title: "Premium Tool Allowance", desc: "Annual stipend for professional-grade tools, products, and equipment upgrades" },
    { title: "Continuous Education", desc: "Sponsored masterclasses, certifications, and international workshop access" },
    { title: "Health & Wellness", desc: "Comprehensive medical insurance and quarterly wellness retreats for the team" },
    { title: "Growth Trajectory", desc: "Clear advancement paths from Artisan to Senior Artisan to Creative Director" },
  ];

  const positions = [
    {
      title: "Master Stylist — Hair Architecture",
      type: "Full-time",
      location: "Mumbai Metropolitan",
      icon: <Scissors className="w-4 h-4" />,
      description: "Execute precision geometric cuts, multi-dimensional color formulations, and editorial-level styling in private client sanctuaries.",
      requirements: [
        "5+ years of professional hair styling experience",
        "Advanced certification in color chemistry and balayage techniques",
        "Experience with celebrity or high-net-worth clientele preferred",
        "Own transportation and valid professional license",
      ],
    },
    {
      title: "Clinical Esthetician — Skin Therapist",
      type: "Full-time",
      location: "Mumbai Metropolitan",
      icon: <Sparkles className="w-4 h-4" />,
      description: "Deliver advanced facial therapies, bio-compatible dermal infusions, and customized botanical skincare protocols in client residences.",
      requirements: [
        "Certified esthetician with 3+ years clinical experience",
        "Training in chemical peels, microdermabrasion, and LED therapy",
        "Knowledge of ingredient science and skin diagnostics",
        "Exceptional client communication and consultation skills",
      ],
    },
    {
      title: "Nail Artisan — Structural Manicurist",
      type: "Full-time / Part-time",
      location: "Mumbai Metropolitan",
      icon: <Palette className="w-4 h-4" />,
      description: "Create structured e-file nail overlays, custom glass lacquer applications, and geometric hand-painted nail art for discerning luxury clients.",
      requirements: [
        "3+ years of professional nail artistry experience",
        "Proficiency in e-file techniques and gel/acrylic systems",
        "Portfolio demonstrating artistic nail design capabilities",
        "Commitment to autoclave sterilization and clinical hygiene protocols",
      ],
    },
    {
      title: "Operations Coordinator — Concierge Desk",
      type: "Full-time",
      location: "Lower Parel, Mumbai (Studio Office)",
      icon: <Users className="w-4 h-4" />,
      description: "Orchestrate daily scheduling, artisan dispatch, client communications, and operational logistics to ensure seamless sanctuary experiences.",
      requirements: [
        "2+ years in operations, hospitality, or luxury service coordination",
        "Exceptional organizational and multitasking abilities",
        "Proficiency with scheduling software and CRM platforms",
        "Fluent in English and Hindi; additional languages are a plus",
      ],
    },
  ];

  return (
    <>
      <Head>
        <title>Careers | LUXE SALON — Join Our Artisan Collective</title>
        <meta name="description" content="Join the LUXE SALON team. Explore open positions for master stylists, estheticians, nail artisans, and operations roles. Build your career with Mumbai's premier mobile luxury salon." />
        <meta name="keywords" content="LUXE SALON careers, salon jobs Mumbai, luxury beauty careers, hair stylist jobs, esthetician careers, nail artist positions, beauty industry employment" />
        <meta property="og:title" content="Careers | LUXE SALON — Join Our Artisan Collective" />
        <meta property="og:description" content="Explore open positions and build your career with Mumbai's premier mobile luxury salon." />
      </Head>

      <AnimatePresence mode="wait">
        {loading && (
          <Loader key="loader" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      <div className="flex flex-col min-h-screen bg-[#f9f9f8]" style={{ opacity: loading ? 0 : 1, transition: "opacity 0.6s ease-out" }}>
        <Navbar />

        <main className="flex-grow">
          {/* Parallax Hero */}
          <section
            ref={heroRef}
            className="relative h-[55vh] min-h-[400px] flex items-center justify-center pt-24 overflow-hidden bg-[#dadad9]"
          >
            <motion.div style={{ y: backgroundY }} className="absolute inset-0 z-0 scale-105">
              <img
                alt="Creative team collaborating in a modern luxury workspace"
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1600"
                className="w-full h-full object-cover select-none"
              />
              <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px]" />
            </motion.div>

            <motion.div
              style={{ y: textY, opacity: opacityFade }}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
              className="relative z-10 text-center max-w-2xl px-6"
            >
              <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#cdb38b] font-bold block mb-4">
                Shape the Future of Beauty
              </span>
              <h1 className="font-serif text-4xl md:text-6xl text-white font-semibold mb-6">
                Careers at Luxe
              </h1>
              <p className="font-sans text-sm md:text-base text-white/80 max-w-lg mx-auto leading-relaxed font-light">
                Join an artisan collective that values mastery, empathy, and the relentless pursuit of perfection. Your craft deserves a stage worthy of its brilliance.
              </p>
            </motion.div>
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#f9f9f8] to-transparent z-10 pointer-events-none" />
          </section>

          {/* Why Join Luxe — Editorial Split */}
          <section className="py-24 px-8 md:px-16 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block">
                  Why Luxe Salon
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold leading-tight">
                  More Than a Job — A Calling for True Artisans
                </h2>
                <p className="font-sans text-sm text-[#4d463c] font-light leading-relaxed">
                  At LUXE SALON, we believe that beauty professionals deserve an environment that honors their craft. No more factory-floor salon chaos, no more undervalued talent. Here, every artisan is treated as the master craftsperson they are.
                </p>
                <p className="font-sans text-sm text-[#4d463c] font-light leading-relaxed">
                  We provide the tools, training, and creative freedom for you to do the best work of your career — all within the intimate, respectful setting of private client sanctuaries.
                </p>
                <div className="pt-4 flex gap-8">
                  <div className="space-y-1">
                    <span className="font-serif text-3xl font-bold text-[#705b3a]">3:1</span>
                    <p className="text-[10px] uppercase tracking-wider text-[#4d463c]/60 font-semibold">Client Ratio</p>
                  </div>
                  <div className="space-y-1">
                    <span className="font-serif text-3xl font-bold text-[#705b3a]">40+</span>
                    <p className="text-[10px] uppercase tracking-wider text-[#4d463c]/60 font-semibold">Training Hours/Year</p>
                  </div>
                  <div className="space-y-1">
                    <span className="font-serif text-3xl font-bold text-[#705b3a]">100%</span>
                    <p className="text-[10px] uppercase tracking-wider text-[#4d463c]/60 font-semibold">Tips Retained</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="relative rounded-3xl overflow-hidden shadow-lg h-[400px] border border-[#e2e2e2]/40"
              >
                <img
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1000"
                  alt="Luxury salon workspace with premium tools"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#705b3a]/5" />
              </motion.div>
            </div>
          </section>

          {/* Culture & Values — Bento Grid */}
          <section className="py-24 border-t border-[#e2e2e2]/30 bg-gradient-to-b from-transparent to-[#f3f4f3]/15 px-8 md:px-16">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-3">
                  Our DNA
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                  Culture & Values
                </h2>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {values.map((item, i) => (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    className="bg-white p-8 rounded-[28px] border border-[#e2e2e2]/60 shadow-[0_10px_30px_rgba(0,0,0,0.01)] hover:border-[#7e766a]/60 hover:shadow-md transition-all duration-500"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a] mb-6">
                      {item.icon}
                    </div>
                    <h3 className="font-serif text-xl text-[#1a1c1c] font-semibold mb-3">{item.title}</h3>
                    <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Benefits Grid */}
          <section className="py-24 px-8 md:px-16">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-3">
                  What We Offer
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                  Benefits & Perks
                </h2>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {benefits.map((item, i) => (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    className="bg-white p-7 rounded-2xl border border-[#e2e2e2]/40 shadow-[0_10px_30px_rgba(0,0,0,0.01)] hover:border-[#7e766a]/60 hover:shadow-md transition-all duration-500"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a] mb-4">
                      <Star className="w-3.5 h-3.5" />
                    </div>
                    <h3 className="font-serif text-base text-[#1a1c1c] font-semibold mb-2">{item.title}</h3>
                    <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Open Positions */}
          <section className="py-24 bg-[#f3f4f3]/30 border-y border-[#e2e2e2]/20 px-8 md:px-16">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-3">
                  Current Openings
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                  Open Positions
                </h2>
              </div>

              <div className="space-y-6">
                {positions.map((pos, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.7, delay: i * 0.1, ease: [0.25, 1, 0.5, 1] }}
                    className="bg-white p-8 md:p-10 rounded-3xl border border-[#e2e2e2]/40 shadow-[0_15px_30px_rgba(0,0,0,0.01)] hover:border-[#7e766a]/60 hover:shadow-md transition-all duration-300 group"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#705b3a]/8 flex items-center justify-center text-[#705b3a] flex-shrink-0">
                          {pos.icon}
                        </div>
                        <div>
                          <h3 className="font-serif text-lg text-[#1a1c1c] font-semibold group-hover:text-[#705b3a] transition-colors">{pos.title}</h3>
                          <div className="flex flex-wrap items-center gap-3 mt-1.5">
                            <span className="text-[10px] uppercase tracking-wider text-[#705b3a] font-bold bg-[#705b3a]/8 px-3 py-1 rounded-full">{pos.type}</span>
                            <span className="text-[10px] text-[#4d463c]/60 font-medium flex items-center gap-1">
                              <MapPin className="w-3 h-3" /> {pos.location}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="font-sans text-sm text-[#4d463c] font-light leading-relaxed mb-5">{pos.description}</p>
                    <div className="space-y-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#705b3a] font-bold block">Requirements</span>
                      {pos.requirements.map((req, j) => (
                        <div key={j} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#705b3a] mt-1.5 flex-shrink-0" />
                          <span className="font-sans text-xs text-[#4d463c] font-light leading-relaxed">{req}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Application CTA */}
          <section className="py-16 px-8 md:px-16 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-[#1a1c1c] text-[#f9f9f8] p-10 md:p-16 rounded-[32px] text-center max-w-4xl mx-auto space-y-6 relative overflow-hidden"
            >
              <div className="absolute right-0 top-0 w-48 h-48 bg-[#705b3a]/10 rounded-full blur-[60px] pointer-events-none" />
              <div className="absolute left-0 bottom-0 w-32 h-32 bg-[#cdb38b]/8 rounded-full blur-[40px] pointer-events-none" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#cdb38b] font-bold block">
                Ready to Create Something Extraordinary?
              </span>
              <h2 className="font-serif text-2xl md:text-4xl text-white font-semibold max-w-xl mx-auto">
                Send Us Your Portfolio
              </h2>
              <p className="font-sans text-sm text-white/70 max-w-lg mx-auto leading-relaxed font-light">
                Share your resume, portfolio, and a brief note about why you're drawn to the Luxe philosophy. We review every application personally within 5 business days.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="mailto:careers@luxesalon.com"
                  className="inline-flex items-center gap-2 bg-[#cdb38b] text-[#1a1c1c] px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-md hover:brightness-105"
                >
                  <Mail className="w-3.5 h-3.5" />
                  careers@luxesalon.com
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 text-white/80 hover:text-[#cdb38b] text-xs font-semibold uppercase tracking-widest transition-colors duration-300"
                >
                  Or Contact Us <ArrowRight size={14} />
                </a>
              </div>
            </motion.div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
