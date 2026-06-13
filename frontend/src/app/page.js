"use client";

import { useState } from "react";
import Loader, { hasLoaded } from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import Services from "@/components/Services";
import Concierge from "@/components/Concierge";
import Artisans from "@/components/Artisans";
import Reviews from "@/components/Reviews";
import Journal from "@/components/Journal";
import Footer from "@/components/Footer";
import { AnimatePresence } from "framer-motion";

export default function Home() {
  const [loading, setLoading] = useState(() => !hasLoaded());

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <Loader key="loader" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {!loading && (
        <div className="flex flex-col min-h-screen">
          {/* Main Floating Glass Navigation */}
          <Navbar />
          
          <main className="flex-grow">
            {/* Parallax Hero Banner */}
            <Hero />
            
            {/* Bento Grid Philosophy */}
            <Philosophy />
            
            {/* Dynamic Curated Services Menu */}
            <Services />

            {/* Interactive Experience Curator */}
            <Concierge />

            {/* Master Craftspeople Grid */}
            <Artisans />

            {/* Ambient Client Testimonials */}
            <Reviews />
            
            {/* Editorial Journal Insights */}
            <Journal />
          </main>
          
          {/* Brand Luxury Footer */}
          <Footer />
        </div>
      )}
    </>
  );
}

