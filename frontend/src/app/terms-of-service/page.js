"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loader, { hasLoaded } from "@/components/Loader";
import { Scale, FileText, CreditCard, AlertTriangle, Clock, BookOpen, Mail, ShieldCheck } from "lucide-react";
import Head from "next/head";

export default function TermsOfServicePage() {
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

  const serviceTerms = [
    {
      icon: <Clock className="w-4 h-4" />,
      title: "Booking & Scheduling",
      desc: "All appointments must be booked through our website or concierge service at least 24 hours in advance. Confirmation is sent via email and SMS. Walk-in services are not available as a mobile salon.",
    },
    {
      icon: <CreditCard className="w-4 h-4" />,
      title: "Pricing & Payment",
      desc: "All prices are listed in INR and include applicable taxes unless stated otherwise. Payment is due at the time of booking. We accept all major credit/debit cards and UPI payments through our secure payment portal.",
    },
    {
      icon: <ShieldCheck className="w-4 h-4" />,
      title: "Service Guarantee",
      desc: "We stand behind the quality of every treatment. If you are unsatisfied with any service, contact us within 48 hours of your appointment for a complimentary correction session with the same artisan.",
    },
  ];

  const cancellationSteps = [
    {
      num: "01",
      title: "48+ Hours Notice",
      desc: "Full refund or free rescheduling to any available slot. No cancellation fee applies.",
    },
    {
      num: "02",
      title: "24–48 Hours Notice",
      desc: "Complimentary rescheduling available. Refunds processed with a 15% administrative processing fee deducted.",
    },
    {
      num: "03",
      title: "Under 24 Hours Notice",
      desc: "A 50% late-cancellation fee applies to cover artisan preparation and travel costs. Rescheduling subject to availability.",
    },
    {
      num: "04",
      title: "No-Show Policy",
      desc: "Missed appointments without prior notice are charged the full service amount. Repeated no-shows may result in account suspension.",
    },
  ];

  const legalSections = [
    {
      title: "Limitation of Liability",
      content: "LUXE SALON and its artisans shall not be held liable for any indirect, incidental, special, or consequential damages arising from the use of our services. Our total liability for any claim shall not exceed the amount paid for the specific service in question. We carry comprehensive professional liability insurance for all treatments performed.",
    },
    {
      title: "Client Responsibilities",
      content: "Clients are responsible for providing accurate health information, including allergies, skin conditions, medications, and pregnancy status, prior to any treatment. Failure to disclose relevant medical information releases LUXE SALON from liability for adverse reactions. Clients must provide a safe, clean workspace with adequate lighting and power access for service delivery.",
    },
    {
      title: "Intellectual Property",
      content: "All content on the LUXE SALON website — including text, graphics, logos, images, and software — is the exclusive property of LUXE SALON and is protected by international copyright, trademark, and intellectual property laws. Unauthorized reproduction, distribution, or modification of any content is strictly prohibited.",
    },
    {
      title: "Account Termination",
      content: "We reserve the right to suspend or terminate your account at our discretion if we detect violations of these Terms, fraudulent activity, abusive behavior toward our artisans, or any conduct that jeopardizes the safety and well-being of our team members.",
    },
    {
      title: "Governing Law",
      content: "These Terms of Service are governed by and construed in accordance with the laws of India. Any disputes arising from these terms or our services shall be subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra. We encourage resolving disputes through mediation before pursuing legal action.",
    },
    {
      title: "Modifications to Terms",
      content: "LUXE SALON reserves the right to modify these Terms of Service at any time. Material changes will be communicated via email to registered users at least 14 days before taking effect. Continued use of our services after the effective date constitutes acceptance of the revised terms.",
    },
  ];

  return (
    <>
      <Head>
        <title>Terms of Service | LUXE SALON — Service Agreement & Policies</title>
        <meta name="description" content="Read the LUXE SALON Terms of Service covering booking policies, cancellation terms, liability, and your rights as a valued client of our premium mobile salon." />
        <meta name="keywords" content="LUXE SALON terms of service, salon booking policy, cancellation policy, mobile salon terms, beauty service agreement" />
        <meta property="og:title" content="Terms of Service | LUXE SALON" />
        <meta property="og:description" content="Our service agreement, booking policies, and cancellation terms for premium mobile salon services." />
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
                alt="Elegant legal document and pen on luxury desk"
                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1600"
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
                Our Commitment to Clarity
              </span>
              <h1 className="font-serif text-4xl md:text-6xl text-white font-semibold mb-6">
                Terms of Service
              </h1>
              <p className="font-sans text-sm md:text-base text-white/80 max-w-lg mx-auto leading-relaxed font-light">
                A transparent framework governing our relationship — designed to protect both our artisans and our valued sanctuary members.
              </p>
            </motion.div>
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#f9f9f8] to-transparent z-10 pointer-events-none" />
          </section>

          {/* Agreement Overview */}
          <section className="py-20 px-8 md:px-16 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a]">
                  <Scale className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#705b3a] font-bold block">Last Updated</span>
                  <span className="text-xs text-[#4d463c]/70 font-medium">January 1, 2026</span>
                </div>
              </div>
              <p className="font-sans text-sm text-[#4d463c] font-light leading-relaxed">
                Welcome to LUXE SALON. These Terms of Service ("Terms") constitute a legally binding agreement between you and LUXE SALON regarding your use of our website, mobile salon services, and digital platforms. By accessing our services or creating an account, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree with any part of these Terms, please discontinue use of our services immediately.
              </p>
              <p className="font-sans text-sm text-[#4d463c] font-light leading-relaxed">
                These Terms apply to all visitors, registered users, and clients who book or receive services through LUXE SALON. Supplementary terms or conditions may apply to specific services and will be communicated at the time of booking.
              </p>
            </motion.div>
          </section>

          {/* Service Terms & Booking Policies */}
          <section className="py-20 border-t border-[#e2e2e2]/30 bg-gradient-to-b from-transparent to-[#f3f4f3]/15 px-8 md:px-16">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-3">
                  Service Framework
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                  Booking & Service Policies
                </h2>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {serviceTerms.map((item, i) => (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    className="bg-white p-8 rounded-[28px] border border-[#e2e2e2]/60 shadow-[0_10px_30px_rgba(0,0,0,0.01)] hover:border-[#7e766a]/60 hover:shadow-md transition-all duration-500"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a] mb-6">
                      {item.icon}
                    </div>
                    <h3 className="font-serif text-lg text-[#1a1c1c] font-semibold mb-3">{item.title}</h3>
                    <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Cancellation & Refund Stepper */}
          <section className="py-24 px-8 md:px-16">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-3">
                  Flexibility & Fairness
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                  Cancellation & Refund Policy
                </h2>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
              >
                {cancellationSteps.map((step, idx) => (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="flex flex-col relative group"
                  >
                    <div className="font-serif text-5xl font-bold text-[#705b3a]/15 mb-4 group-hover:text-[#705b3a]/30 transition-colors duration-300">
                      {step.num}
                    </div>
                    <h3 className="font-serif text-lg text-[#1a1c1c] font-medium mb-2">{step.title}</h3>
                    <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed">{step.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Liability & Legal Sections */}
          <section className="py-24 bg-[#f3f4f3]/30 border-y border-[#e2e2e2]/20 px-8 md:px-16">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-3">
                  Legal Framework
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                  Liability, Rights & Governance
                </h2>
              </div>

              <div className="relative border-l border-[#705b3a]/25 ml-4 md:ml-8 space-y-10">
                {legalSections.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.25, 1, 0.5, 1] }}
                    className="relative pl-8 md:pl-10 group"
                  >
                    <div className="absolute -left-[6px] top-1.5 w-3 h-3 rounded-full bg-[#705b3a] ring-4 ring-[#f9f9f8] transition-all group-hover:scale-125 duration-300" />
                    <div className="bg-white p-6 rounded-2xl border border-[#e2e2e2]/40 shadow-[0_10px_30px_rgba(0,0,0,0.01)] hover:border-[#7e766a]/60 hover:shadow-md transition-all duration-300">
                      <h3 className="font-serif text-base text-[#1a1c1c] font-semibold mb-2 group-hover:text-[#705b3a] transition-colors">{item.title}</h3>
                      <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed">{item.content}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Contact CTA */}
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
                Need Clarification?
              </span>
              <h2 className="font-serif text-2xl md:text-4xl text-white font-semibold max-w-xl mx-auto">
                Questions About Our Terms?
              </h2>
              <p className="font-sans text-sm text-white/70 max-w-lg mx-auto leading-relaxed font-light">
                Our concierge team is available to clarify any aspect of these terms. We believe in transparent, honest communication with every sanctuary member.
              </p>
              <div className="pt-4">
                <a
                  href="mailto:legal@luxesalon.com"
                  className="inline-flex items-center gap-2 bg-[#cdb38b] text-[#1a1c1c] px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-md hover:brightness-105"
                >
                  <Mail className="w-3.5 h-3.5" />
                  legal@luxesalon.com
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
