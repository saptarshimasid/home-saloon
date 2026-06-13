"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loader, { hasLoaded } from "@/components/Loader";
import { Mail, Phone, Clock, MapPin, Send, Camera, Globe, MessageCircle, ArrowRight, CheckCircle } from "lucide-react";
import Head from "next/head";

export default function ContactPage() {
  const [loading, setLoading] = useState(() => !hasLoaded());
  const heroRef = useRef(null);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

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

  const contactCards = [
    {
      icon: <Mail className="w-4 h-4" />,
      title: "Email Us",
      primary: "concierge@luxesalon.com",
      secondary: "For booking inquiries & support",
      href: "mailto:concierge@luxesalon.com",
    },
    {
      icon: <Phone className="w-4 h-4" />,
      title: "Call Us",
      primary: "+91 98765 43210",
      secondary: "Direct line to our concierge desk",
      href: "tel:+919876543210",
    },
    {
      icon: <Clock className="w-4 h-4" />,
      title: "Business Hours",
      primary: "9:00 AM – 8:00 PM",
      secondary: "Monday through Saturday (IST)",
      href: null,
    },
    {
      icon: <MapPin className="w-4 h-4" />,
      title: "Studio Office",
      primary: "Lower Parel, Mumbai",
      secondary: "Maharashtra 400013, India",
      href: null,
    },
  ];

  const socialLinks = [
    { icon: <Camera className="w-5 h-5" />, name: "Instagram", handle: "@luxesalon", href: "#" },
    { icon: <Globe className="w-5 h-5" />, name: "Facebook", handle: "LUXE SALON", href: "#" },
    { icon: <MessageCircle className="w-5 h-5" />, name: "X (Twitter)", handle: "@luxesalon", href: "#" },
  ];

  const validate = () => {
    const newErrors = {};
    if (!formState.name.trim()) newErrors.name = "Full name is required";
    if (!formState.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (formState.phone && !/^[+]?[\d\s()-]{7,15}$/.test(formState.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }
    if (!formState.subject.trim()) newErrors.subject = "Subject is required";
    if (!formState.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formState.message.trim().length < 20) {
      newErrors.message = "Please provide at least 20 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setFormState({ name: "", email: "", phone: "", subject: "", message: "" });
      setErrors({});
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const handleChange = (field, value) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const inputClasses = (field) =>
    `w-full bg-white border ${
      errors[field] ? "border-red-300 focus:ring-red-200" : "border-[#e2e2e2]/60 focus:ring-[#705b3a]/20"
    } rounded-xl px-5 py-3.5 font-sans text-sm text-[#1a1c1c] placeholder:text-[#4d463c]/40 focus:outline-none focus:ring-2 focus:border-[#705b3a]/40 transition-all duration-300`;

  return (
    <>
      <Head>
        <title>Contact Us | LUXE SALON — Reach Our Concierge Team</title>
        <meta name="description" content="Get in touch with LUXE SALON's concierge team. Book appointments, ask questions, or share feedback. Available Monday to Saturday, 9 AM to 8 PM IST." />
        <meta name="keywords" content="contact LUXE SALON, salon phone number, beauty salon email, book salon appointment Mumbai, mobile salon contact, LUXE SALON address" />
        <meta property="og:title" content="Contact Us | LUXE SALON" />
        <meta property="og:description" content="Reach our concierge team for bookings, inquiries, and feedback." />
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
                alt="Luxury concierge desk with golden warm lighting"
                src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&q=80&w=1600"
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
                We're Here for You
              </span>
              <h1 className="font-serif text-4xl md:text-6xl text-white font-semibold mb-6">
                Contact Us
              </h1>
              <p className="font-sans text-sm md:text-base text-white/80 max-w-lg mx-auto leading-relaxed font-light">
                Your sanctuary experience begins with a conversation. Reach out to our dedicated concierge team for bookings, inquiries, or any assistance.
              </p>
            </motion.div>
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#f9f9f8] to-transparent z-10 pointer-events-none" />
          </section>

          {/* Contact Info Cards */}
          <section className="py-20 px-8 md:px-16">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-3">
                  Reach Our Concierge
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                  Get In Touch
                </h2>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {contactCards.map((card, i) => (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    className="bg-white p-7 rounded-[28px] border border-[#e2e2e2]/60 shadow-[0_10px_30px_rgba(0,0,0,0.01)] hover:border-[#7e766a]/60 hover:shadow-md transition-all duration-500 text-center"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a] mb-5 mx-auto">
                      {card.icon}
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#705b3a] font-bold block mb-2">
                      {card.title}
                    </span>
                    {card.href ? (
                      <a href={card.href} className="font-serif text-base text-[#1a1c1c] font-semibold block hover:text-[#705b3a] transition-colors">
                        {card.primary}
                      </a>
                    ) : (
                      <span className="font-serif text-base text-[#1a1c1c] font-semibold block">{card.primary}</span>
                    )}
                    <p className="font-sans text-[11px] text-[#4d463c]/60 mt-1">{card.secondary}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Contact Form Section */}
          <section className="py-24 border-t border-[#e2e2e2]/30 bg-gradient-to-b from-transparent to-[#f3f4f3]/15 px-8 md:px-16">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                {/* Left: Form Info */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="space-y-6"
                >
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block">
                    Send a Message
                  </span>
                  <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold leading-tight">
                    We'd Love to Hear From You
                  </h2>
                  <p className="font-sans text-sm text-[#4d463c] font-light leading-relaxed">
                    Whether you have a question about our services, need help selecting the perfect treatment, or want to share your experience — our concierge team typically responds within 2 hours during business hours.
                  </p>
                  <div className="pt-4 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a]">
                        <CheckCircle className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-sans text-xs text-[#4d463c] font-medium">Average response time: under 2 hours</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a]">
                        <CheckCircle className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-sans text-xs text-[#4d463c] font-medium">Dedicated concierge for complex inquiries</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a]">
                        <CheckCircle className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-sans text-xs text-[#4d463c] font-medium">Multi-language support available</span>
                    </div>
                  </div>
                </motion.div>

                {/* Right: Form */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                >
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.4 }}
                        className="bg-white p-10 rounded-3xl border border-[#705b3a]/20 shadow-[0_15px_30px_rgba(112,91,58,0.05)] text-center space-y-4"
                      >
                        <div className="w-16 h-16 rounded-full bg-[#705b3a]/10 flex items-center justify-center text-[#705b3a] mx-auto mb-4">
                          <CheckCircle className="w-7 h-7" />
                        </div>
                        <h3 className="font-serif text-2xl text-[#1a1c1c] font-semibold">Message Sent</h3>
                        <p className="font-sans text-sm text-[#4d463c] font-light leading-relaxed">
                          Thank you for reaching out. Our concierge team will get back to you within 2 business hours.
                        </p>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSubmit}
                        className="bg-white p-8 md:p-10 rounded-3xl border border-[#e2e2e2]/40 shadow-[0_15px_30px_rgba(0,0,0,0.01)] space-y-5"
                      >
                        {/* Name */}
                        <div>
                          <label htmlFor="contact-name" className="text-[10px] uppercase tracking-[0.2em] text-[#705b3a] font-bold block mb-2">
                            Full Name *
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={formState.name}
                            onChange={(e) => handleChange("name", e.target.value)}
                            placeholder="Your full name"
                            className={inputClasses("name")}
                          />
                          {errors.name && <p className="text-[10px] text-red-500 mt-1 font-medium">{errors.name}</p>}
                        </div>

                        {/* Email & Phone Row */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label htmlFor="contact-email" className="text-[10px] uppercase tracking-[0.2em] text-[#705b3a] font-bold block mb-2">
                              Email Address *
                            </label>
                            <input
                              id="contact-email"
                              type="email"
                              value={formState.email}
                              onChange={(e) => handleChange("email", e.target.value)}
                              placeholder="your@email.com"
                              className={inputClasses("email")}
                            />
                            {errors.email && <p className="text-[10px] text-red-500 mt-1 font-medium">{errors.email}</p>}
                          </div>
                          <div>
                            <label htmlFor="contact-phone" className="text-[10px] uppercase tracking-[0.2em] text-[#705b3a] font-bold block mb-2">
                              Phone (Optional)
                            </label>
                            <input
                              id="contact-phone"
                              type="tel"
                              value={formState.phone}
                              onChange={(e) => handleChange("phone", e.target.value)}
                              placeholder="+91 98765 43210"
                              className={inputClasses("phone")}
                            />
                            {errors.phone && <p className="text-[10px] text-red-500 mt-1 font-medium">{errors.phone}</p>}
                          </div>
                        </div>

                        {/* Subject */}
                        <div>
                          <label htmlFor="contact-subject" className="text-[10px] uppercase tracking-[0.2em] text-[#705b3a] font-bold block mb-2">
                            Subject *
                          </label>
                          <select
                            id="contact-subject"
                            value={formState.subject}
                            onChange={(e) => handleChange("subject", e.target.value)}
                            className={inputClasses("subject")}
                          >
                            <option value="">Select a subject</option>
                            <option value="booking">Booking Inquiry</option>
                            <option value="services">Service Information</option>
                            <option value="feedback">Feedback & Reviews</option>
                            <option value="partnership">Partnership Proposal</option>
                            <option value="careers">Career Inquiry</option>
                            <option value="other">Other</option>
                          </select>
                          {errors.subject && <p className="text-[10px] text-red-500 mt-1 font-medium">{errors.subject}</p>}
                        </div>

                        {/* Message */}
                        <div>
                          <label htmlFor="contact-message" className="text-[10px] uppercase tracking-[0.2em] text-[#705b3a] font-bold block mb-2">
                            Message *
                          </label>
                          <textarea
                            id="contact-message"
                            rows={5}
                            value={formState.message}
                            onChange={(e) => handleChange("message", e.target.value)}
                            placeholder="Tell us how we can help you..."
                            className={`${inputClasses("message")} resize-none`}
                          />
                          {errors.message && <p className="text-[10px] text-red-500 mt-1 font-medium">{errors.message}</p>}
                        </div>

                        {/* Submit */}
                        <motion.button
                          type="submit"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full bg-[#705b3a] text-[#f9f9f8] py-4 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-md shadow-[#705b3a]/15 hover:brightness-105 flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" />
                          Send Message
                        </motion.button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Social Media */}
          <section className="py-24 px-8 md:px-16">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-3">
                  Follow Our Journey
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                  Connect With Us
                </h2>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {socialLinks.map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    variants={itemVariants}
                    whileHover={{ y: -5 }}
                    className="bg-white p-8 rounded-2xl border border-[#e2e2e2]/40 shadow-[0_10px_30px_rgba(0,0,0,0.01)] hover:border-[#7e766a]/60 hover:shadow-md transition-all duration-500 text-center group block"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a] mx-auto mb-4 group-hover:bg-[#705b3a]/10 transition-colors duration-300">
                      {social.icon}
                    </div>
                    <h3 className="font-serif text-base text-[#1a1c1c] font-semibold mb-1">{social.name}</h3>
                    <p className="font-sans text-xs text-[#705b3a] font-medium">{social.handle}</p>
                  </motion.a>
                ))}
              </motion.div>
            </div>
          </section>

          {/* CTA */}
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
                Ready to Begin?
              </span>
              <h2 className="font-serif text-2xl md:text-4xl text-white font-semibold max-w-xl mx-auto">
                Book Your Sanctuary Session Today
              </h2>
              <div className="pt-4">
                <a
                  href="/booking"
                  className="inline-flex items-center gap-2 bg-[#cdb38b] text-[#1a1c1c] px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-md hover:brightness-105"
                >
                  Book Now <ArrowRight size={14} />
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
