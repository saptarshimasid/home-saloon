"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loader, { hasLoaded } from "@/components/Loader";
import { MapPin, Car, Clock, IndianRupee, Zap, ChevronRight, Phone, ArrowRight } from "lucide-react";
import Link from "next/link";
import Head from "next/head";

export default function ServiceAreasPage() {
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
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { y: 35, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] },
    },
  };

  const primaryZones = [
    {
      area: "South Mumbai",
      neighborhoods: "Colaba, Malabar Hill, Worli, Lower Parel, Bandra West",
      travelFee: "Complimentary",
      eta: "Within 45 minutes",
      highlight: true,
    },
    {
      area: "Central Mumbai",
      neighborhoods: "Dadar, Prabhadevi, Mahim, Matunga, Sion",
      travelFee: "Complimentary",
      eta: "Within 45 minutes",
      highlight: true,
    },
    {
      area: "Western Suburbs",
      neighborhoods: "Bandra East, Khar, Santacruz, Juhu, Andheri West",
      travelFee: "Complimentary",
      eta: "Within 60 minutes",
      highlight: true,
    },
  ];

  const extendedZones = [
    {
      area: "Northern Suburbs",
      neighborhoods: "Goregaon, Malad, Kandivali, Borivali, Dahisar",
      travelFee: "₹500",
    },
    {
      area: "Navi Mumbai",
      neighborhoods: "Vashi, Nerul, Belapur, Kharghar, Panvel",
      travelFee: "₹800",
    },
    {
      area: "Thane District",
      neighborhoods: "Thane West, Thane East, Ghodbunder Road, Mulund",
      travelFee: "₹700",
    },
    {
      area: "Powai & Beyond",
      neighborhoods: "Powai, Chandivali, Vikhroli, Kanjurmarg",
      travelFee: "₹400",
    },
  ];

  const travelInfo = [
    {
      icon: <Car className="w-4 h-4" />,
      title: "Mobile Setup",
      desc: "Our artisans arrive with a fully self-contained mobile studio — professional lighting, autoclave-sterilized tools, premium products, and protective floor coverings. No infrastructure required from your end.",
    },
    {
      icon: <Clock className="w-4 h-4" />,
      title: "Arrival Window",
      desc: "We guarantee arrival within the scheduled 30-minute window. Real-time location tracking is shared 15 minutes before arrival so you can prepare your space comfortably.",
    },
    {
      icon: <IndianRupee className="w-4 h-4" />,
      title: "Travel Surcharges",
      desc: "Travel fees apply only to extended zones and are clearly displayed during booking. Primary zone clients enjoy complimentary travel for all appointments.",
    },
    {
      icon: <Zap className="w-4 h-4" />,
      title: "Space Requirements",
      desc: "A clear 6×6 feet area near a standard power outlet is all we need. Kitchen, living room, or bedroom — any well-lit space transforms into your private sanctuary.",
    },
  ];

  return (
    <>
      <Head>
        <title>Service Areas | LUXE SALON — Premium Mobile Salon Coverage in Mumbai</title>
        <meta name="description" content="Discover LUXE SALON's service coverage areas across Mumbai. Our premium mobile salon serves South Mumbai, Western Suburbs, Navi Mumbai, and Thane with door-to-door luxury beauty services." />
        <meta name="keywords" content="LUXE SALON service areas, mobile salon Mumbai, home beauty services Mumbai, salon coverage areas, mobile salon Western suburbs, luxury salon Bandra Worli" />
        <meta property="og:title" content="Service Areas | LUXE SALON — Mobile Salon Coverage" />
        <meta property="og:description" content="Premium mobile salon services across Mumbai — South Mumbai, Western Suburbs, Navi Mumbai & Thane." />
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
                alt="Aerial view of Mumbai cityscape at golden hour"
                src="https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&q=80&w=1600"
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
                Your Sanctuary, Wherever You Are
              </span>
              <h1 className="font-serif text-4xl md:text-6xl text-white font-semibold mb-6">
                Service Areas
              </h1>
              <p className="font-sans text-sm md:text-base text-white/80 max-w-lg mx-auto leading-relaxed font-light">
                We bring the luxury salon experience directly to your doorstep across the Mumbai Metropolitan Region.
              </p>
            </motion.div>
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#f9f9f8] to-transparent z-10 pointer-events-none" />
          </section>

          {/* Introduction */}
          <section className="py-20 px-8 md:px-16 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              className="text-center space-y-5"
            >
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block">
                Mumbai Metropolitan Coverage
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                Where Luxury Meets Your Doorstep
              </h2>
              <p className="font-sans text-sm text-[#4d463c] font-light leading-relaxed max-w-2xl mx-auto">
                LUXE SALON serves clients across the greater Mumbai metropolitan region. Our primary coverage zones enjoy complimentary travel, while extended zones carry a modest travel surcharge clearly communicated during the booking process.
              </p>
            </motion.div>
          </section>

          {/* Primary Coverage Zones */}
          <section className="py-20 border-t border-[#e2e2e2]/30 bg-gradient-to-b from-transparent to-[#f3f4f3]/15 px-8 md:px-16">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-3">
                  Complimentary Travel
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                  Primary Coverage Zones
                </h2>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {primaryZones.map((zone, i) => (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    className="bg-white p-8 rounded-[28px] border border-[#705b3a]/20 shadow-[0_10px_30px_rgba(112,91,58,0.04)] hover:shadow-lg transition-all duration-500 relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-[#705b3a]/5 rounded-full blur-[30px] pointer-events-none" />
                    <div className="w-10 h-10 rounded-full bg-[#705b3a]/10 flex items-center justify-center text-[#705b3a] mb-5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif text-xl text-[#1a1c1c] font-semibold mb-2">{zone.area}</h3>
                    <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed mb-4">{zone.neighborhoods}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-[#e2e2e2]/30">
                      <span className="text-[10px] uppercase tracking-wider text-[#705b3a] font-bold">{zone.travelFee}</span>
                      <span className="text-[10px] text-[#4d463c]/60 font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {zone.eta}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Extended Coverage Zones */}
          <section className="py-24 px-8 md:px-16">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-3">
                  Extended Reach
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                  Extended Coverage Zones
                </h2>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {extendedZones.map((zone, i) => (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    className="bg-white p-6 rounded-2xl border border-[#e2e2e2]/40 shadow-[0_10px_30px_rgba(0,0,0,0.01)] hover:border-[#7e766a]/60 hover:shadow-md transition-all duration-500"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a] mb-4">
                      <MapPin className="w-3.5 h-3.5" />
                    </div>
                    <h3 className="font-serif text-base text-[#1a1c1c] font-semibold mb-1">{zone.area}</h3>
                    <p className="font-sans text-[11px] text-[#4d463c] font-light leading-relaxed mb-3">{zone.neighborhoods}</p>
                    <span className="text-[10px] uppercase tracking-wider text-[#705b3a] font-bold">
                      Travel Fee: {zone.travelFee}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Travel & Setup Info */}
          <section className="py-24 bg-[#f3f4f3]/30 border-y border-[#e2e2e2]/20 px-8 md:px-16">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-3">
                  Logistics & Setup
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                  How We Come to You
                </h2>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {travelInfo.map((item, i) => (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    className="bg-white p-8 rounded-[28px] border border-[#e2e2e2]/60 shadow-[0_10px_30px_rgba(0,0,0,0.01)] hover:border-[#7e766a]/60 hover:shadow-md transition-all duration-500"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a] mb-5">
                      {item.icon}
                    </div>
                    <h3 className="font-serif text-lg text-[#1a1c1c] font-semibold mb-2">{item.title}</h3>
                    <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Request New Area CTA */}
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
                Expanding Horizons
              </span>
              <h2 className="font-serif text-2xl md:text-4xl text-white font-semibold max-w-xl mx-auto">
                Don't See Your Area Listed?
              </h2>
              <p className="font-sans text-sm text-white/70 max-w-lg mx-auto leading-relaxed font-light">
                We're constantly expanding our sanctuary network. Let us know your location and we'll notify you the moment we launch in your area — or arrange a special one-time session.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#cdb38b] text-[#1a1c1c] px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-md hover:brightness-105"
                >
                  Request Your Area <ArrowRight size={14} />
                </Link>
                <a
                  href="tel:+919876543210"
                  className="inline-flex items-center gap-2 text-white/80 hover:text-[#cdb38b] text-xs font-semibold uppercase tracking-widest transition-colors duration-300"
                >
                  <Phone className="w-3.5 h-3.5" /> +91 98765 43210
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
