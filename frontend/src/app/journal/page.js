"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loader, { hasLoaded } from "@/components/Loader";
import Link from "next/link";
import { ArrowRight, User, Sparkles, BookOpen, Clock, Calendar } from "lucide-react";

const cleanAuthorName = (name) => {
  if (!name) return "Luxe Expert";
  const baseName = name.split("(")[0].trim();
  return baseName || "Luxe Expert";
};

export default function JournalPage() {
  const [loading, setLoading] = useState(() => !hasLoaded());
  const [blogPosts, setBlogPosts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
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
      content: "Achieving a transparent, radiant 'glass skin' complexion isn't about layering dozens of skin products. Instead, it relies on selecting high-performance, bio-compatible ingredients like hyaluronic acid, niacinamide, and gentle polyhydroxy acids (PHAs) that work in perfect synergy.",
      author_name: "Marcus Wei (Lead Esthetician)",
      date_created: "2026-05-20T12:00:00Z"
    },
    {
      id: 2,
      title: "Architectural Cuts: Precision for the Modern Era",
      category: "Styling",
      snippet: "Explore how clean lines and geometric shapes are redefining luxury hair styling for the upcoming season.",
      content: "This season, hair design takes a strong cue from modern structural architecture. Heavy geometric layering, blunt structural bobs, and invisible interior texturizing are designed to allow cuts to holds their precise form even as they grow out over weeks.",
      author_name: "Eleanor Vance (Creative Director)",
      date_created: "2026-05-22T12:00:00Z"
    }
  ];

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const res = await fetch(`http://127.0.0.1:8000/api/blog?t=${Date.now()}`, { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (data.length > 0) {
            setBlogPosts(data);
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

  const categories = ["All", "Skincare", "Styling", "Nails", "Aesthetics"];

  const filteredPosts = activeCategory === "All"
    ? (blogPosts || [])
    : (blogPosts || []).filter(p => p && p.category && p.category.toLowerCase() === activeCategory.toLowerCase());

  const featuredPost = blogPosts.length > 0 ? blogPosts[0] : fallbackBlogs[0];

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
            className="relative h-[55vh] min-h-[400px] flex items-center justify-center pt-24 overflow-hidden bg-[#dadad9]"
          >
            <motion.div style={{ y: backgroundY }} className="absolute inset-0 z-0 scale-105">
              <img
                alt="Luxe Editorial Journal background"
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1600"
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
                Luxe Salon Chronicles
              </span>
              <h1 className="font-serif text-4xl md:text-6xl text-white font-semibold mb-6">
                The Editorial Journal
              </h1>
              <p className="font-sans text-sm md:text-base text-white/80 max-w-lg mx-auto leading-relaxed font-light">
                Insights, clinical methodology, and beauty reflections curated carefully by our resident master craftspeople.
              </p>
            </motion.div>
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#f9f9f8] to-transparent z-10 pointer-events-none" />
          </section>

          {/* Section 1: Featured Widescale Post */}
          {featuredPost && (
            <section className="py-16 px-8 md:px-16 max-w-7xl mx-auto">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-6 text-center md:text-left">
                Editor's Pick
              </span>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="bg-white rounded-[32px] border border-[#e2e2e2]/60 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.01)] hover:shadow-md transition-all duration-300 grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch"
              >
                {/* Widescale Image */}
                <div className="h-[300px] lg:h-auto min-h-[350px] relative bg-[#dadad9]">
                  <img
                    src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop"
                    alt={featuredPost.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[#705b3a]/5" />
                </div>

                {/* Editorial Content */}
                <div className="p-8 md:p-12 flex flex-col justify-between space-y-8">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-[10px] uppercase tracking-wider font-semibold text-[#705b3a]">
                      <span className="bg-[#f3f4f3] px-3.5 py-1 rounded-full">{featuredPost.category}</span>
                      <span className="text-[#4d463c]/50 font-normal">
                        {new Date(featuredPost.date_created).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric"
                        })}
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-[#1a1c1c] font-semibold leading-tight">
                      {featuredPost.title}
                    </h2>
                    <p className="font-sans text-sm text-[#4d463c] font-light leading-relaxed">
                      {featuredPost.snippet}
                    </p>
                    <p className="font-sans text-xs text-[#4d463c]/80 font-light leading-relaxed">
                      {featuredPost.content?.slice(0, 180)}...
                    </p>
                  </div>

                  <div className="pt-6 border-t border-[#e2e2e2]/30 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a]">
                        <User size={14} />
                      </div>
                      <span className="text-[10px] font-sans font-semibold text-[#1a1c1c]">
                        {cleanAuthorName(featuredPost?.author_name)}
                      </span>
                    </div>
                    <span className="text-[10px] uppercase tracking-widest text-[#705b3a] font-bold flex items-center gap-1 cursor-pointer hover:underline">
                      Read Widescale Article <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </motion.div>
            </section>
          )}

          {/* Section 2: Interactive Category Filter Bar */}
          <section className="py-8 border-y border-[#e2e2e2]/30 bg-[#f3f4f3]/20 px-8 md:px-16 text-center">
            <div className="max-w-7xl mx-auto flex flex-wrap justify-center items-center gap-3">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`py-2 px-5 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${
                      isActive
                        ? "bg-[#705b3a] text-white shadow-md shadow-[#705b3a]/15"
                        : "bg-white border border-[#e2e2e2] text-[#4d463c] hover:border-[#705b3a]/50"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Section 3: Dynamic Grid Cards */}
          <section className="py-24 px-8 md:px-16 max-w-7xl mx-auto">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-16">
                <p className="font-sans text-sm text-[#4d463c]/60 font-light">No articles published in this category yet.</p>
              </div>
            ) : (
              <motion.div
                variants={listContainerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-50px" }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filteredPosts.map((post) => (
                  <motion.article
                    key={post.id}
                    variants={listItemVariants}
                    className="bg-white rounded-[32px] p-6 border border-[#e2e2e2]/60 shadow-[0_15px_30px_rgba(0,0,0,0.01)] hover:shadow-lg hover:border-[#7e766a]/60 transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      {/* Editorial Card Cover Image */}
                      <div className="relative h-[220px] rounded-2xl overflow-hidden mb-6 bg-[#dadad9]">
                        {post.image_url ? (
                          <img
                            src={post.image_url}
                            alt={post.title}
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-[#f3f4f3] text-[#705b3a]">
                            <BookOpen size={24} />
                          </div>
                        )}
                        <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-[9px] uppercase tracking-wider font-semibold text-[#705b3a] px-3.5 py-1 rounded-full shadow-sm">
                          {post.category}
                        </span>
                      </div>

                      <div className="space-y-3">
                        <span className="text-[10px] text-[#4d463c]/50 font-normal block">
                          {new Date(post.date_created).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric"
                          })}
                        </span>
                        <h3 className="font-serif text-xl text-[#1a1c1c] font-semibold leading-snug group-hover:text-[#705b3a] transition-colors cursor-pointer">
                          {post.title}
                        </h3>
                        <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed line-clamp-3">
                          {post.snippet}
                        </p>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-[#e2e2e2]/30 mt-6 flex justify-between items-center">
                      <span className="text-[9px] font-sans font-medium text-[#4d463c] flex items-center gap-1.5">
                        <User size={11} className="text-[#705b3a]" />
                        By {cleanAuthorName(post.author_name)}
                      </span>
                      <span className="text-[9px] uppercase tracking-widest text-[#705b3a] font-bold flex items-center gap-0.5 cursor-pointer hover:underline">
                        Read <ArrowRight size={10} />
                      </span>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            )}
          </section>

          {/* Section 3.5: Premium Scrollytelling Text Reveal Banner */}
          <section className="py-32 bg-[#dadad9]/20 border-t border-[#e2e2e2]/40 relative overflow-hidden">
            <div className="max-w-5xl mx-auto px-8 text-center relative z-10">
              <motion.span
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-6"
              >
                Philosophy of Beauty
              </motion.span>
              
              <h2 className="font-serif text-2xl md:text-4xl text-[#1a1c1c] font-medium leading-relaxed max-w-4xl mx-auto mb-8">
                {"\"We believe in geometry over decoration, cellular health over superficial coating, and quiet luxury over noise.\""
                  .split(" ")
                  .map((word, i) => (
                    <motion.span
                      key={i}
                      className="inline-block mr-2"
                      initial={{ opacity: 0, y: 15, rotateX: 30 }}
                      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{
                        duration: 0.5,
                        delay: i * 0.03,
                        ease: [0.215, 0.61, 0.355, 1],
                      }}
                    >
                      {word}
                    </motion.span>
                  ))}
              </h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="font-sans text-xs md:text-sm text-[#4d463c] font-light max-w-xl mx-auto leading-relaxed"
              >
                Every procedure in our salon is treated as an architectural commission. From the precise angles of a structural bob to the molecular science of a dermal infusion, we craft experiences that endure.
              </motion.p>
            </div>
            
            {/* Soft decorative background circles */}
            <div className="absolute top-1/2 left-[-10%] w-[300px] h-[300px] rounded-full bg-[#705b3a]/5 blur-3xl pointer-events-none -translate-y-1/2" />
            <div className="absolute top-1/2 right-[-10%] w-[300px] h-[300px] rounded-full bg-[#cdb38b]/5 blur-3xl pointer-events-none -translate-y-1/2" />
          </section>

          {/* Section A: Author Spotlight Section */}
          <section className="py-24 bg-white border-b border-[#e2e2e2]/40 px-8 md:px-16">
            <div className="max-w-7xl mx-auto">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-4">
                  Our Editorial Panel
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold mb-6">
                  Meet the Masters Behind the Craft
                </h2>
                <p className="font-sans text-xs md:text-sm text-[#4d463c] font-light leading-relaxed">
                  Our resident experts combine years of rigorous scientific study, geometric discipline, and practical mastery to curate the Luxe Chronicles.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {[
                  {
                    name: "Marcus Wei",
                    role: "Lead Esthetician",
                    bio: "Specializing in micro-cellular dermal health and clinical ingredient synergy. Marcus studied botanical chemistry in Kyoto and advanced aesthetics in Seoul.",
                    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600",
                    specialty: "Molecular Dermal Science"
                  },
                  {
                    name: "Eleanor Vance",
                    role: "Creative Director",
                    bio: "Architect of geometric hair framing. Eleanor spent a decade styling for Paris editorial fashion houses, bringing architectural bone-structure cutting to Luxe.",
                    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600",
                    specialty: "Structural Geometry"
                  },
                  {
                    name: "Sophia Laurent",
                    role: "Lead Nail Artist",
                    bio: "Pioneer of the e-file structured cuticle protocol. Sophia blends clinical sanitation discipline with high-end linear nail artwork.",
                    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600",
                    specialty: "Nail Apex Architecture"
                  }
                ].map((author, index) => (
                  <motion.div
                    key={author.name}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8, delay: index * 0.15, ease: [0.25, 1, 0.5, 1] }}
                    className="flex flex-col items-center text-center p-8 bg-[#f9f9f8]/40 border border-[#e2e2e2]/40 rounded-[32px] hover:shadow-md transition-all duration-300 group"
                  >
                    {/* Circular Image Container with Parallax Zoom */}
                    <div className="w-32 h-32 rounded-full overflow-hidden mb-6 border-2 border-[#705b3a]/20 shadow-inner bg-[#dadad9] relative">
                      <img
                        src={author.img}
                        alt={author.name}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-[#705b3a]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    <span className="text-[9px] uppercase tracking-wider text-[#705b3a] bg-[#705b3a]/10 px-3.5 py-1 rounded-full font-semibold mb-3">
                      {author.specialty}
                    </span>
                    <h3 className="font-serif text-lg text-[#1a1c1c] font-semibold mb-1">
                      {author.name}
                    </h3>
                    <p className="text-[10px] uppercase tracking-widest text-[#4d463c]/60 font-medium mb-4">
                      {author.role}
                    </p>
                    <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed max-w-xs">
                      {author.bio}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Section B: Botanical Bulletin Subscription Section */}
          <section className="py-24 bg-[#f3f4f3]/40 border-b border-[#e2e2e2]/40 px-8 md:px-16 relative overflow-hidden">
            <div className="max-w-4xl mx-auto relative z-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                className="bg-white border border-[#e2e2e2]/70 rounded-[40px] p-8 md:p-16 text-center shadow-xl shadow-black/5 relative overflow-hidden"
              >
                {/* Glow highlight */}
                <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,#705b3a/2%,transparent_70%)] pointer-events-none opacity-40" />

                <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                  <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block">
                    Clinical Bulletins
                  </span>
                  <h2 className="font-serif text-2xl md:text-3xl text-[#1a1c1c] font-semibold">
                    Subscribe to the Botanical Chronicles
                  </h2>
                  <p className="font-sans text-xs md:text-sm text-[#4d463c] font-light leading-relaxed">
                    Receive refined molecular dermal guides, seasonal scalp health analyses, and premium private invitations directly to your digital mail portal.
                  </p>

                  {/* Input form */}
                  <form onSubmit={(e) => { e.preventDefault(); alert("Welcome to the Luxe Circle. Your subscription is secured."); }} className="pt-6 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                    <input
                      type="email"
                      placeholder="Your digital mail address"
                      required
                      className="flex-grow bg-[#f9f9f8] border border-[#e2e2e2] px-6 py-3 rounded-full text-xs font-sans text-[#1a1c1c] placeholder-[#4d463c]/50 focus:outline-none focus:border-[#705b3a] transition-all duration-300"
                    />
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="bg-[#705b3a] text-white text-[10px] font-semibold uppercase tracking-widest px-8 py-3 rounded-full shadow-lg shadow-[#705b3a]/15 hover:brightness-105 transition-all duration-300"
                    >
                      Request Entry
                    </motion.button>
                  </form>
                  
                  <p className="text-[10px] text-[#4d463c]/55 font-light">
                    We respect complete visual and digital minimalism. Your contact remains fully private.
                  </p>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Section 4: Editorial Standards */}
          <section className="py-24 bg-[#1a1c1c] text-[#f9f9f8] border-y border-white/10 px-8 md:px-16 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
              <div className="lg:col-span-2 space-y-6">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#cdb38b] font-bold block">
                  Journal standard
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-white font-medium">
                  Refined Science, Geometric Discipline
                </h2>
                <p className="font-sans text-sm text-white/70 font-light leading-relaxed max-w-xl">
                  Our articles are not basic tips. Each publication explores advanced skin cellular diagnostics, structural hair mapping techniques, and autoclave sanitation standards, backed by clinical practitioners Vance, Wei, and Laurent.
                </p>
              </div>
              <div className="flex gap-6 justify-start lg:justify-end">
                <div className="text-center bg-white/5 border border-white/10 rounded-2xl p-6 w-32">
                  <BookOpen className="w-6 h-6 text-[#cdb38b] mx-auto mb-2" />
                  <span className="font-serif text-2xl font-semibold text-white block">10+</span>
                  <p className="text-[8px] uppercase tracking-wider text-white/50">Essays</p>
                </div>
                <div className="text-center bg-white/5 border border-white/10 rounded-2xl p-6 w-32">
                  <Clock className="w-6 h-6 text-[#cdb38b] mx-auto mb-2" />
                  <span className="font-serif text-2xl font-semibold text-white block">5m</span>
                  <p className="text-[8px] uppercase tracking-wider text-white/50">Avg Read</p>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
