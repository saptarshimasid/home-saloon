"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loader, { hasLoaded } from "@/components/Loader";
import { Shield, Eye, Database, Users, Lock, Mail, FileText, Globe } from "lucide-react";
import Head from "next/head";

export default function PrivacyPolicyPage() {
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

  const collectItems = [
    {
      icon: <Users className="w-4 h-4" />,
      title: "Personal Identification",
      desc: "Full name, email address, phone number, and residential address provided during account registration or booking.",
    },
    {
      icon: <Database className="w-4 h-4" />,
      title: "Service & Booking Records",
      desc: "Your appointment history, treatment preferences, stylist notes, product sensitivities, and session feedback.",
    },
    {
      icon: <Globe className="w-4 h-4" />,
      title: "Device & Usage Analytics",
      desc: "Browser type, IP address, pages visited, session duration, and interaction patterns collected via cookies and analytics tools.",
    },
    {
      icon: <Lock className="w-4 h-4" />,
      title: "Payment Information",
      desc: "Billing details processed securely through PCI-DSS-compliant third-party payment gateways. We never store full card numbers.",
    },
  ];

  const usageItems = [
    {
      title: "Delivering & Personalizing Services",
      desc: "We use your profile and history to tailor treatment recommendations, match you with specialist artisans, and ensure seamless scheduling.",
    },
    {
      title: "Communicating With You",
      desc: "Booking confirmations, appointment reminders, policy updates, and — only with your consent — exclusive promotional offers and loyalty rewards.",
    },
    {
      title: "Improving Our Platform",
      desc: "Aggregated usage analytics help us optimize our website performance, refine our service catalog, and enhance the overall client experience.",
    },
    {
      title: "Legal & Safety Compliance",
      desc: "To meet regulatory obligations, prevent fraudulent activity, resolve disputes, and enforce our Terms of Service.",
    },
  ];

  const rightsItems = [
    { title: "Access & Portability", desc: "Request a complete copy of all personal data we hold about you in a portable, machine-readable format." },
    { title: "Correction & Updates", desc: "Rectify any inaccurate or incomplete personal information associated with your account at any time." },
    { title: "Deletion & Erasure", desc: "Request permanent deletion of your account and all associated data, subject to legal retention requirements." },
    { title: "Consent Withdrawal", desc: "Opt out of marketing communications or withdraw previously granted consent for data processing activities." },
    { title: "Objection & Restriction", desc: "Object to certain data processing activities or request restriction of processing under specific circumstances." },
  ];

  return (
    <>
      <Head>
        <title>Privacy Policy | LUXE SALON — Your Data, Our Commitment</title>
        <meta name="description" content="Learn how LUXE SALON collects, uses, and protects your personal data. Our privacy policy outlines your rights, our data practices, and our commitment to safeguarding your information." />
        <meta name="keywords" content="LUXE SALON privacy policy, salon data protection, personal data rights, beauty salon privacy, mobile salon data security" />
        <meta property="og:title" content="Privacy Policy | LUXE SALON" />
        <meta property="og:description" content="Your data, our commitment. Learn how LUXE SALON protects your personal information." />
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
                alt="Privacy and data security concept with elegant minimalist workspace"
                src="https://images.unsplash.com/photo-1633265486064-086b219458ec?auto=format&fit=crop&q=80&w=1600"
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
                Your Trust, Our Foundation
              </span>
              <h1 className="font-serif text-4xl md:text-6xl text-white font-semibold mb-6">
                Privacy Policy
              </h1>
              <p className="font-sans text-sm md:text-base text-white/80 max-w-lg mx-auto leading-relaxed font-light">
                We are committed to transparency and protecting your personal data with the same precision and care we bring to every treatment.
              </p>
            </motion.div>
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#f9f9f8] to-transparent z-10 pointer-events-none" />
          </section>

          {/* Effective Date & Intro */}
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
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#705b3a] font-bold block">Effective Date</span>
                  <span className="text-xs text-[#4d463c]/70 font-medium">January 1, 2026</span>
                </div>
              </div>
              <p className="font-sans text-sm text-[#4d463c] font-light leading-relaxed">
                This Privacy Policy describes how LUXE SALON ("we," "us," or "our") collects, uses, discloses, and safeguards your information when you visit our website, book our mobile salon services, or interact with our digital platforms. By using our services, you consent to the data practices described in this policy. We encourage you to review this document periodically, as we may update it to reflect changes in our practices or applicable regulations.
              </p>
            </motion.div>
          </section>

          {/* Section 1: Information We Collect */}
          <section className="py-20 border-t border-[#e2e2e2]/30 bg-gradient-to-b from-transparent to-[#f3f4f3]/15 px-8 md:px-16">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-3">
                  Data Collection
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                  Information We Collect
                </h2>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {collectItems.map((item, i) => (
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

          {/* Section 2: How We Use Your Information */}
          <section className="py-24 px-8 md:px-16 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block">
                  Purpose & Usage
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold leading-tight">
                  How We Use Your Information
                </h2>
                <p className="font-sans text-sm text-[#4d463c] font-light leading-relaxed">
                  Every piece of information we collect serves a specific, purposeful function. We never sell, rent, or trade your personal data to third-party advertisers. Below are the core purposes for which we process your information.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                {usageItems.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    className="bg-white p-6 rounded-2xl border border-[#e2e2e2]/40 shadow-[0_10px_30px_rgba(0,0,0,0.01)]"
                  >
                    <h3 className="font-serif text-base text-[#1a1c1c] font-semibold mb-2">{item.title}</h3>
                    <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Section 3: Data Sharing & Third Parties */}
          <section className="py-24 bg-[#f3f4f3]/30 border-y border-[#e2e2e2]/20 px-8 md:px-16">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-3">
                  Third-Party Practices
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                  Data Sharing & Disclosure
                </h2>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8 }}
                className="bg-white p-8 md:p-12 rounded-3xl border border-[#e2e2e2]/40 shadow-[0_15px_30px_rgba(0,0,0,0.01)] space-y-8"
              >
                {[
                  {
                    title: "Service Partners",
                    desc: "We may share limited information with vetted service partners (e.g., payment processors, scheduling platforms) strictly necessary to fulfill your bookings. All partners are bound by confidentiality agreements.",
                  },
                  {
                    title: "Analytics Providers",
                    desc: "Anonymized usage data may be shared with analytics providers to help us understand traffic patterns and improve website functionality. No personally identifiable information is disclosed.",
                  },
                  {
                    title: "Legal Requirements",
                    desc: "We may disclose your data if required by law, court order, or governmental request, or when we believe disclosure is necessary to protect our rights, your safety, or the safety of others.",
                  },
                  {
                    title: "Business Transfers",
                    desc: "In the event of a merger, acquisition, or sale of assets, your personal data may be transferred to the acquiring entity, who will be bound by this Privacy Policy.",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="border-b border-[#e2e2e2]/30 last:border-b-0 pb-6 last:pb-0"
                  >
                    <h3 className="font-serif text-base text-[#1a1c1c] font-semibold mb-2">{item.title}</h3>
                    <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Section 4: Your Rights & Choices */}
          <section className="py-24 px-8 md:px-16 max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-3">
                Your Data Rights
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                Your Rights & Choices
              </h2>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {rightsItems.map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="bg-white p-7 rounded-2xl border border-[#e2e2e2]/40 shadow-[0_10px_30px_rgba(0,0,0,0.01)] hover:border-[#7e766a]/60 hover:shadow-md transition-all duration-500"
                >
                  <div className="w-8 h-8 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a] mb-4">
                    <Shield className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="font-serif text-base text-[#1a1c1c] font-semibold mb-2">{item.title}</h3>
                  <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* Section 5: Cookies & Retention */}
          <section className="py-24 bg-[#f3f4f3]/30 border-y border-[#e2e2e2]/20 px-8 md:px-16">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7 }}
                  className="bg-white p-8 rounded-[28px] border border-[#e2e2e2]/60 shadow-[0_10px_30px_rgba(0,0,0,0.01)]"
                >
                  <div className="w-10 h-10 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a] mb-5">
                    <Eye className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-xl text-[#1a1c1c] font-semibold mb-3">Cookies & Tracking</h3>
                  <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed mb-3">
                    Our website uses essential cookies for basic functionality (session management, authentication) and optional analytics cookies to understand usage patterns.
                  </p>
                  <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed">
                    You can manage cookie preferences through your browser settings. Disabling essential cookies may impact core website functionality.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className="bg-white p-8 rounded-[28px] border border-[#e2e2e2]/60 shadow-[0_10px_30px_rgba(0,0,0,0.01)]"
                >
                  <div className="w-10 h-10 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a] mb-5">
                    <Database className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-xl text-[#1a1c1c] font-semibold mb-3">Data Retention</h3>
                  <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed mb-3">
                    We retain your personal data only for as long as necessary to fulfill the purposes outlined in this policy, typically for the duration of your account plus 24 months.
                  </p>
                  <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed">
                    Transaction records may be retained longer to comply with financial regulations and tax requirements. Anonymized analytics data may be retained indefinitely.
                  </p>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Section 6: Contact for Privacy CTA */}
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
                Privacy Inquiries
              </span>
              <h2 className="font-serif text-2xl md:text-4xl text-white font-semibold max-w-xl mx-auto">
                Questions About Your Data?
              </h2>
              <p className="font-sans text-sm text-white/70 max-w-lg mx-auto leading-relaxed font-light">
                Our privacy team is dedicated to addressing your concerns. Reach out to us for data access requests, corrections, or any questions regarding your personal information.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="mailto:privacy@luxesalon.com"
                  className="inline-flex items-center gap-2 bg-[#cdb38b] text-[#1a1c1c] px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-md hover:brightness-105"
                >
                  <Mail className="w-3.5 h-3.5" />
                  privacy@luxesalon.com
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
