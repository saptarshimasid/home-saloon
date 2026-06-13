"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function Journal() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fallbackPosts = [
    {
      id: 1,
      title: "The Science of Glass Skin: A Minimalist Approach",
      category: "Skincare",
      snippet: "Discover the refined methodology behind achieving a flawless, translucent complexion using fewer, high-efficacy products.",
      image_url: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop",
      author_name: "Marcus Wei (Lead Esthetician)",
      date_created: "2026-05-12T00:00:00Z"
    },
    {
      id: 2,
      title: "Architectural Cuts: Precision for the Modern Era",
      category: "Styling",
      snippet: "Explore how clean lines and geometric shapes are redefining luxury hair styling for the upcoming season.",
      image_url: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=600&auto=format&fit=crop",
      author_name: "Eleanor Vance (Creative Director)",
      date_created: "2026-05-02T00:00:00Z"
    }
  ];

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/blog");
        if (res.ok) {
          const data = await res.json();
          if (data.length > 0) {
            setPosts(data);
          } else {
            setPosts(fallbackPosts);
          }
        } else {
          setPosts(fallbackPosts);
        }
      } catch (e) {
        console.warn("Backend offline, loading fallback journal posts.");
        setPosts(fallbackPosts);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  const formatDate = (dateStr) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    } catch (e) {
      return "Oct 12, 2024";
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.2 },
    },
  };

  const articleVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.9, ease: [0.25, 1, 0.5, 1] },
    },
  };

  return (
    <section id="journal" className="py-28 px-6 md:px-16 max-w-7xl mx-auto relative">
      {/* Ambient decoration */}
      <div className="absolute top-20 right-0 w-48 h-48 ambient-orb ambient-orb-warm animate-pulse-glow" />

      {/* Header Description */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-[#e2e2e2]/30 pb-6">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10, letterSpacing: "0.15em" }}
            whileInView={{ opacity: 0.8, y: 0, letterSpacing: "0.25em" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-widest text-[#705b3a] font-semibold block mb-3"
          >
            Editorial
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            className="font-serif text-3xl md:text-5xl text-[#1a1c1c] mb-2 font-semibold"
          >
            The Journal
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.6, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-sm text-[#4d463c] font-light"
          >
            Curated insights on aesthetics, trends, and wellbeing.
          </motion.p>
        </div>
        <motion.a
          initial={{ opacity: 0, x: 15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          href="#"
          className="hidden md:inline-flex items-center text-xs font-semibold uppercase tracking-widest text-[#4d463c] hover:text-[#705b3a] transition-colors gap-1 underline-draw"
        >
          View All Entries
          <ArrowUpRight size={16} strokeWidth={1.5} />
        </motion.a>
      </div>

      {/* Grid of Articles */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-12"
      >
        {loading ? (
          [1, 2].map((s) => (
            <div key={s} className="animate-pulse flex flex-col gap-6">
              <div className="bg-[#e2e2e2] rounded-2xl aspect-[4/3]" />
              <div className="h-4 bg-[#e2e2e2] rounded w-1/4" />
              <div className="h-6 bg-[#e2e2e2] rounded w-3/4" />
              <div className="h-4 bg-[#e2e2e2] rounded w-full" />
            </div>
          ))
        ) : (
          posts.map((post) => (
            <motion.article
              key={post.id}
              variants={articleVariants}
              className="group cursor-pointer flex flex-col"
            >
              {/* Photo Frame with cinematic zoom */}
              <div className="overflow-hidden rounded-2xl aspect-[4/3] mb-6 shadow-sm group-hover:shadow-lg transition-shadow duration-700 bg-[#e2e2e2] relative">
                <img
                  src={post.image_url}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                  loading="lazy"
                />
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </div>

              {/* Meta tags */}
              <div className="flex items-center space-x-3 mb-4">
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  className="text-xs font-semibold uppercase tracking-widest text-[#705b3a] bg-[#705b3a]/5 px-3 py-1 rounded-full"
                >
                  {post.category}
                </motion.span>
                <span className="text-[#e2e2e2]">•</span>
                <span className="text-[11px] font-medium uppercase tracking-wider text-[#4d463c]/60">
                  {formatDate(post.date_created)}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl text-[#1a1c1c] group-hover:text-[#705b3a] transition-colors duration-500 mb-3 font-medium leading-snug">
                {post.title}
              </h3>

              {/* Snippet */}
              <p className="font-sans text-sm text-[#4d463c] font-light leading-relaxed mb-4 line-clamp-2">
                {post.snippet}
              </p>

              {/* Read Action with animated arrow */}
              <span className="text-xs font-semibold uppercase tracking-widest text-[#705b3a] flex items-center gap-1.5 group-hover:gap-3 transition-all duration-500">
                Read Article
                <motion.span
                  className="inline-block"
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  →
                </motion.span>
              </span>
            </motion.article>
          ))
        )}
      </motion.div>
    </section>
  );
}
