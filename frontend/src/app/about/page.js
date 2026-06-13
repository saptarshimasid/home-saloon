"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loader, { hasLoaded } from "@/components/Loader";
import Link from "next/link";
import { ArrowRight, Clock, Calendar, User, Shield, Sparkles, BookOpen, Heart, Activity, Compass } from "lucide-react";

export default function AboutPage() {
  const [loading, setLoading] = useState(() => !hasLoaded());
  const [blogPosts, setBlogPosts] = useState([]);
  const heroRef = useRef(null);

  // Parallax Scroll calculations
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const fallbackBlogs = [
    {
      id: 1,
      title: "The Science of Glass Skin: A Minimalist Approach",
      category: "Skincare",
      snippet: "Discover the refined methodology behind achieving a flawless, translucent complexion using fewer, high-efficacy products.",
      author_name: "Marcus Wei (Lead Esthetician)",
      date_created: "2026-05-20T12:00:00Z"
    },
    {
      id: 2,
      title: "Architectural Cuts: Precision for the Modern Era",
      category: "Styling",
      snippet: "Explore how clean lines and geometric shapes are redefining luxury hair styling for the upcoming season.",
      author_name: "Eleanor Vance (Creative Director)",
      date_created: "2026-05-22T12:00:00Z"
    }
  ];

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/blog");
        if (res.ok) {
          const data = await res.json();
          if (data.length > 0) {
            setBlogPosts(data.slice(0, 2)); // Show only latest 2 articles on About snippet
          } else {
            setBlogPosts(fallbackBlogs);
          }
        } else {
          setBlogPosts(fallbackBlogs);
        }
      } catch (e) {
        setBlogPosts(fallbackBlogs);
      }
    }
    fetchBlogs();
  }, []);

  const listContainerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const listItemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] }
    }
  };

  const artisans = [
    {
      name: "Eleanor Vance",
      role: "Creative Director & Master Stylist",
      desc: "Specializes in geometric precision hair designs, advanced color chemistry mapping, and high-fashion editorial styling.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop"
    },
    {
      name: "Marcus Wei",
      role: "Lead Clinical Esthetician",
      desc: "Pioneer in advanced bio-compatible dermal infusions, lymphatic sculpt therapies, and custom botanical skin formulas.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop"
    },
    {
      name: "Sophia Laurent",
      role: "Master Nail Artisan",
      desc: "Renowned for structured e-file nail overlays, custom glass lacquer chemistry, and geometric hand-painted nail art.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop"
    }
  ];

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <Loader key="loader" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      <div className="flex flex-col min-h-screen bg-[#f9f9f8]" style={{ opacity: loading ? 0 : 1, transition: "opacity 0.6s ease-out" }}>
        <Navbar />

        <main className="flex-grow">
          {/* Parallax Hero Banner */}
          <section
            ref={heroRef}
            className="relative h-[60vh] min-h-[450px] flex items-center justify-center pt-24 overflow-hidden bg-[#dadad9]"
          >
            <motion.div style={{ y: backgroundY }} className="absolute inset-0 z-0 scale-105">
              <img
                alt="Luxury Salon editorial aesthetic interior"
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1600"
                className="w-full h-full object-cover select-none"
              />
              <div className="absolute inset-0 bg-black/45 backdrop-blur-[1px]" />
            </motion.div>

            <motion.div
              style={{ y: textY, opacity: opacityFade }}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
              className="relative z-10 text-center max-w-2xl px-6"
            >
              <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#cdb38b] font-bold block mb-4">
                The Heritage of Luxe
              </span>
              <h1 className="font-serif text-4xl md:text-6xl text-white font-semibold mb-6">
                Our Story & Philosophy
              </h1>
              <p className="font-sans text-sm md:text-base text-white/80 max-w-lg mx-auto leading-relaxed font-light">
                Redefining the premium beauty landscape by delivering hospital-grade precision and master craftsmanship directly to your private domain.
              </p>
            </motion.div>
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#f9f9f8] to-transparent z-10 pointer-events-none" />
          </section>

          {/* Section 1: Philosophy Split Editorial */}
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
                  Crafting the Sanctuary
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold leading-tight">
                  A Quiet Rebellion Against the Ordinary Salon
                </h2>
                <p className="font-sans text-sm text-[#4d463c] font-light leading-relaxed">
                  Luxe Salon was founded in 2026 under a singular, uncompromising vision: that true luxury is not merely about standard treatments, but about custom time, total quietude, and absolute safety. 
                </p>
                <p className="font-sans text-sm text-[#4d463c] font-light leading-relaxed">
                  By bypassing the acoustic distractions of public commercial salons, we translate advanced cellular dermal therapies, structured manicures, and precision geometric hair styling into a private, high-fidelity experience in your sanctuary.
                </p>
                <div className="pt-4 flex gap-8">
                  <div className="space-y-1">
                    <span className="font-serif text-3xl font-bold text-[#705b3a]">100%</span>
                    <p className="text-[10px] uppercase tracking-wider text-[#4d463c]/60 font-semibold">Autoclave Sterile</p>
                  </div>
                  <div className="space-y-1">
                    <span className="font-serif text-3xl font-bold text-[#705b3a]">3</span>
                    <p className="text-[10px] uppercase tracking-wider text-[#4d463c]/60 font-semibold">Master Artisans</p>
                  </div>
                  <div className="space-y-1">
                    <span className="font-serif text-3xl font-bold text-[#705b3a]">2026</span>
                    <p className="text-[10px] uppercase tracking-wider text-[#4d463c]/60 font-semibold">Sanctuary Vow</p>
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
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1000"
                  alt="Precision styling process"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#705b3a]/5" />
              </motion.div>
            </div>
          </section>

          {/* NEW SECTION 1: The Three Pillars of Luxe Mastery (Bento Grid) */}
          <section className="py-24 border-t border-[#e2e2e2]/30 bg-gradient-to-b from-transparent to-[#f3f4f3]/15 px-8 md:px-16 overflow-hidden">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-3">
                  Pillars of Excellence
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                  Our Disciplines of Artistry
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Pillar 1: Geometric Precision */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                  className="bg-white p-8 rounded-[28px] border border-[#e2e2e2]/60 shadow-[0_10px_30px_rgba(0,0,0,0.01)] hover:border-[#7e766a]/60 hover:shadow-md transition-all duration-500"
                >
                  <div className="w-10 h-10 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a] mb-6">
                    <Compass className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-xl text-[#1a1c1c] font-semibold mb-3">
                    Geometric Precision
                  </h3>
                  <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed">
                    We execute hair designs and nail architecture on strict bone structures and custom geometric mappings. Every line is cut and structured dynamically to hold its pristine balance over weeks.
                  </p>
                </motion.div>

                {/* Pillar 2: Botanical Chemistry */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1], delay: 0.1 }}
                  className="bg-white p-8 rounded-[28px] border border-[#e2e2e2]/60 shadow-[0_10px_30px_rgba(0,0,0,0.01)] hover:border-[#7e766a]/60 hover:shadow-md transition-all duration-500"
                >
                  <div className="w-10 h-10 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a] mb-6">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-xl text-[#1a1c1c] font-semibold mb-3">
                    Botanical Skincare Chemistry
                  </h3>
                  <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed">
                    By synthesizing clinically active botanical ingredients with gentle dermal resurfacing chemistry, we trigger powerful collagen renewal safely and restore translucent, luminous glow immediately.
                  </p>
                </motion.div>

                {/* Pillar 3: Environmental Calm */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1], delay: 0.2 }}
                  className="bg-white p-8 rounded-[28px] border border-[#e2e2e2]/60 shadow-[0_10px_30px_rgba(0,0,0,0.01)] hover:border-[#7e766a]/60 hover:shadow-md transition-all duration-500"
                >
                  <div className="w-10 h-10 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a] mb-6">
                    <Heart className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-xl text-[#1a1c1c] font-semibold mb-3">
                    Atmospheric Calm
                  </h3>
                  <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed">
                    Your salon is a private sanctum. Our artists Quietly prepare tables and clinical setups to respect your silent focus, eliminating typical public commercial chatter and noise completely.
                  </p>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Section 2: Master Artisans Profiles */}
          <section className="py-24 bg-[#f3f4f3]/30 border-y border-[#e2e2e2]/20 px-8 md:px-16">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-3">
                  The Master Craftspeople
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                  Meet Our Resident Artists
                </h2>
              </div>

              <motion.div
                variants={listContainerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-50px" }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {artisans.map((art, i) => (
                  <motion.div
                    key={i}
                    variants={listItemVariants}
                    className="bg-white rounded-3xl p-6 border border-[#e2e2e2]/40 shadow-sm flex flex-col items-center text-center group hover:border-[#7e766a]/60 hover:shadow-md transition-all duration-300"
                  >
                    <div className="w-28 h-28 rounded-full overflow-hidden border border-[#e2e2e2] mb-6">
                      <img
                        src={art.image}
                        alt={art.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <span className="text-[9px] uppercase tracking-wider text-[#705b3a] font-semibold block mb-1">
                      {art.role}
                    </span>
                    <h3 className="font-serif text-lg text-[#1a1c1c] font-semibold mb-3">
                      {art.name}
                    </h3>
                    <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed">
                      {art.desc}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* NEW SECTION 2: The Timeline of Sanctuary Journey (Vertical Timeline Stepper) */}
          <section className="py-24 px-8 md:px-16 max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-3">
                Our Sanctuary Journey
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                Chronicles of Refinement
              </h2>
            </div>

            <div className="relative border-l border-[#705b3a]/25 ml-4 md:ml-32 space-y-12">
              {[
                {
                  year: "2023",
                  title: "The Mobile Prototype",
                  desc: "Eleanor Vance designs a customized light-weight aesthetic console to test the hypothesis of delivering high-end structural styling inside celebrity residence domains."
                },
                {
                  year: "2025",
                  title: "Autoclave Sterilization Standards",
                  desc: "Partnering with clinical hygiene scientists, we establish 100% autoclave sterilizations and surgical-grade clean rooms for all metallic mobile tools."
                },
                {
                  year: "2026",
                  title: "Luxe Salon Sanctuary Launch",
                  desc: "Rollout of our high-fidelity experience curator database and reservation wizard, introducing a dynamic, complete silent sanctuary beauty concierge."
                }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.25, 1, 0.5, 1] }}
                  className="relative pl-8 md:pl-12 group"
                >
                  {/* Timeline bullet dot */}
                  <div className="absolute -left-[6px] top-1.5 w-3 h-3 rounded-full bg-[#705b3a] ring-4 ring-[#f9f9f8] transition-all group-hover:scale-125 duration-300" />
                  
                  {/* Floating Year badge on the left for medium screens */}
                  <div className="hidden md:block absolute -left-32 top-0 w-24 text-right">
                    <span className="font-serif text-xl font-bold text-[#705b3a]">{item.year}</span>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-[#e2e2e2]/40 shadow-[0_10px_30px_rgba(0,0,0,0.01)] hover:border-[#7e766a]/60 hover:shadow-md transition-all duration-300">
                    <span className="md:hidden font-serif text-sm font-bold text-[#705b3a] block mb-1">
                      {item.year}
                    </span>
                    <h3 className="font-serif text-base text-[#1a1c1c] font-semibold mb-2 group-hover:text-[#705b3a] transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Section 3: Editorial Journal (Dynamic Blogs - Short Highlight) */}
          <section id="journal" className="py-24 border-t border-[#e2e2e2]/30 px-8 md:px-16 max-w-7xl mx-auto">
            <div className="text-center mb-16 flex flex-col items-center">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-3">
                Latest Insights
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold mb-4">
                The Editorial Journal
              </h2>
              <Link href="/journal" className="text-xs uppercase tracking-widest text-[#705b3a] font-semibold hover:underline flex items-center gap-1">
                Explore Full Journal <ArrowRight size={12} />
              </Link>
            </div>

            <motion.div
              variants={listContainerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12"
            >
              {blogPosts.map((post) => (
                <motion.article
                  key={post.id}
                  variants={listItemVariants}
                  className="bg-white rounded-3xl p-8 border border-[#e2e2e2]/40 shadow-[0_15px_30px_rgba(0,0,0,0.01)] hover:shadow-lg hover:border-[#7e766a]/60 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-[10px] uppercase tracking-wider font-semibold text-[#705b3a]">
                      <span className="bg-[#f3f4f3] px-3 py-1 rounded-full">{post.category}</span>
                      <span className="text-[#4d463c]/50 font-normal">
                        {new Date(post.date_created).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric"
                        })}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl md:text-2xl text-[#1a1c1c] font-medium leading-snug">
                      {post.title}
                    </h3>
                    <p className="font-sans text-xs md:text-sm text-[#4d463c] font-light leading-relaxed">
                      {post.snippet}
                    </p>
                  </div>
                  
                  <div className="pt-6 border-t border-[#e2e2e2]/30 mt-6 flex justify-between items-center">
                    <span className="text-[10px] font-sans font-medium text-[#4d463c] flex items-center gap-1.5">
                      <User size={12} className="text-[#705b3a]" />
                      By {post.author_name}
                    </span>
                    <Link href="/journal" className="text-[10px] uppercase tracking-widest text-[#705b3a] font-semibold flex items-center gap-1 hover:underline">
                      Read Article <ArrowRight size={12} />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </section>

          {/* Section 4: Concierge CTA Callout */}
          <section className="py-16 px-8 md:px-16 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-[#1a1c1c] text-[#f9f9f8] p-10 md:p-16 rounded-[32px] text-center max-w-4xl mx-auto space-y-6 relative overflow-hidden"
            >
              <div className="absolute right-0 top-0 w-48 h-48 bg-[#705b3a]/10 rounded-full blur-[60px] pointer-events-none" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#cdb38b] font-bold block">
                Begin Your Reservation
              </span>
              <h2 className="font-serif text-2xl md:text-4xl text-white font-semibold max-w-xl mx-auto">
                Ready to Experience Complete Sanctuary Serenity?
              </h2>
              <div className="pt-4">
                <Link
                  href="/booking"
                  className="inline-flex items-center gap-2 bg-[#cdb38b] text-[#1a1c1c] px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-md hover:brightness-105"
                >
                  Book Your Session <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
