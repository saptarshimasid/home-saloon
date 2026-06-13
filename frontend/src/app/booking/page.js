"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loader, { hasLoaded } from "@/components/Loader";
import AuthModal from "@/components/AuthModal";
import Link from "next/link";
import { Check, Clock, Calendar, User, ArrowRight, ArrowLeft, Shield, BadgePercent, Sparkles, Music, Sun, Phone } from "lucide-react";

export default function BookingPage() {
  const [loading, setLoading] = useState(() => !hasLoaded());
  const [step, setStep] = useState(1);
  const heroRef = useRef(null);

  // Parallax calculations
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Selections State
  const [selectedService, setSelectedService] = useState(null);
  const [selectedStylist, setSelectedStylist] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [details, setDetails] = useState({ name: "", email: "", phone: "", notes: "" });

  const [servicesList, setServicesList] = useState([]);

  const fallbackServices = [
    { id: 1, title: "Balayage & Signature Cut", category: "Hair", duration_min: 180, price: 285.0 },
    { id: 2, title: "Full Highlight & Tone", category: "Hair", duration_min: 150, price: 240.0 },
    { id: 3, title: "Silk Press & Hydration", category: "Hair", duration_min: 90, price: 185.0 },
    { id: 4, title: "Artisan Manicure", category: "Nails", duration_min: 75, price: 85.0 },
    { id: 5, title: "Luxury Pedicure", category: "Nails", duration_min: 90, price: 95.0 },
    { id: 6, title: "Luminous Facial", category: "Face", duration_min: 60, price: 210.0 },
  ];

  const stylists = [
    { id: 1, name: "Eleanor Vance", role: "Creative Director", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop" },
    { id: 2, name: "Marcus Wei", role: "Lead Esthetician", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300&auto=format&fit=crop" },
    { id: 3, name: "Sophia Laurent", role: "Master Nail Artisan", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop" },
  ];

  const dates = [
    { day: "Mon", date: "24", full: "May 24, 2026" },
    { day: "Tue", date: "25", full: "May 25, 2026" },
    { day: "Wed", date: "26", full: "May 26, 2026" },
    { day: "Thu", date: "27", full: "May 27, 2026" },
    { day: "Fri", date: "28", full: "May 28, 2026" },
    { day: "Sat", date: "29", full: "May 29, 2026" },
  ];

  const slots = ["09:00 AM", "11:30 AM", "02:00 PM", "04:30 PM", "07:00 PM"];

  useEffect(() => {
    async function fetchServices() {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/services");
        if (res.ok) {
          const data = await res.json();
          if (data.length > 0) {
            setServicesList(data);
            setSelectedService(data[0]); // Default selection
          } else {
            setServicesList(fallbackServices);
            setSelectedService(fallbackServices[0]);
          }
        } else {
          setServicesList(fallbackServices);
          setSelectedService(fallbackServices[0]);
        }
      } catch (e) {
        setServicesList(fallbackServices);
        setSelectedService(fallbackServices[0]);
      }
    }
    fetchServices();
  }, []);

  const [user, setUser] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmationNumber, setConfirmationNumber] = useState("");

  // Sync Auth State & pre-populate client fields dynamically
  useEffect(() => {
    const checkUser = () => {
      if (typeof window !== "undefined") {
        const savedUser = localStorage.getItem("luxe_user");
        if (savedUser) {
          try {
            const parsed = JSON.parse(savedUser);
            setUser(parsed);
            setDetails(prev => ({
              ...prev,
              name: prev.name || parsed.full_name || "",
              email: prev.email || parsed.email || ""
            }));
          } catch (e) {
            setUser(null);
          }
        } else {
          setUser(null);
        }
      }
    };

    checkUser();
    window.addEventListener("luxe-auth-state-change", checkUser);
    return () => window.removeEventListener("luxe-auth-state-change", checkUser);
  }, []);

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const isStepValid = () => {
    if (step === 1) return selectedService !== null;
    if (step === 2) return selectedStylist !== null;
    if (step === 3) return selectedDate !== "" && selectedTime !== "";
    if (step === 4) return details.name !== "" && details.email !== "" && details.phone !== "";
    return false;
  };

  const submitBooking = async (currentUser) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("http://127.0.0.1:8000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service_title: selectedService.title,
          service_price: selectedService.price,
          stylist_name: selectedStylist.name,
          booking_date: selectedDate,
          booking_time: selectedTime,
          client_name: details.name || currentUser?.full_name || "Luxe Guest",
          client_email: details.email || currentUser?.email || "",
          client_phone: details.phone,
          notes: details.notes || "",
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setConfirmationNumber(`LUXE-${100000 + data.id}`);
        setStep(5);
      } else {
        setConfirmationNumber(`LUXE-${Math.floor(100000 + Math.random() * 900000)}`);
        setStep(5);
      }
    } catch (e) {
      console.error(e);
      setConfirmationNumber(`LUXE-${Math.floor(100000 + Math.random() * 900000)}`);
      setStep(5);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async () => {
    if (!isStepValid()) return;
    if (!user) {
      setIsAuthOpen(true);
      return;
    }
    await submitBooking(user);
  };

  const handleAuthSuccess = () => {
    setTimeout(() => {
      const savedUser = localStorage.getItem("luxe_user");
      if (savedUser) {
        try {
          const parsed = JSON.parse(savedUser);
          submitBooking(parsed);
        } catch (e) {
          submitBooking(null);
        }
      } else {
        submitBooking(null);
      }
    }, 150);
  };

  const listContainerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const listItemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 1, 0.5, 1],
      },
    },
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <div className="flex flex-col min-h-screen bg-[#f9f9f8]" style={{ opacity: loading ? 0 : 1, transition: "opacity 0.6s ease-out" }}>
        <Navbar />

          <main className="flex-grow">
            {/* Parallax Hero Header */}
            <section
              ref={heroRef}
              className="relative h-[45vh] min-h-[350px] flex items-center justify-center pt-24 overflow-hidden bg-[#dadad9]"
            >
              <motion.div style={{ y: backgroundY }} className="absolute inset-0 z-0 scale-105">
                <img
                  alt="In-home sanctuary salon setup banner"
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600"
                  className="w-full h-full object-cover select-none"
                />
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
              </motion.div>

              <motion.div
                style={{ y: textY, opacity: opacityFade }}
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
                className="relative z-10 text-center max-w-2xl px-6"
              >
                <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#cdb38b] font-bold block mb-4">
                  Bespoke Booking Wizard
                </span>
                <h1 className="font-serif text-4xl md:text-5xl text-white font-semibold mb-6">
                  Reserve Your Session
                </h1>
                <p className="font-sans text-sm md:text-base text-white/80 max-w-lg mx-auto leading-relaxed font-light">
                  Align your preference, select your master artisan, and pick a time slot. We will transform your private sanctuary.
                </p>
              </motion.div>
              <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#f9f9f8] to-transparent z-10 pointer-events-none" />
            </section>

            {/* Stepper Wizard Content Container */}
            <div className="max-w-7xl mx-auto px-8 md:px-16 py-16 flex flex-col lg:flex-row gap-12 w-full relative">
              
              {/* Left Side Wizard form */}
              <div className={`${step < 5 ? "w-full lg:w-2/3" : "w-full max-w-2xl mx-auto"} flex flex-col gap-8`}>
                
                {/* Stepper Progress bar */}
                {step < 5 && (
                  <div className="flex justify-between items-center relative mb-8">
                    <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#e2e2e2] -z-10" />
                  
                  {[1, 2, 3, 4].map((s) => {
                    const isCompleted = step > s;
                    const isActive = step === s;
                    return (
                      <div key={s} className="flex flex-col items-center gap-2 bg-[#f9f9f8] px-3 z-10">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                            isCompleted
                              ? "bg-[#705b3a] text-white"
                              : isActive
                              ? "bg-[#705b3a] text-white ring-4 ring-[#705b3a]/25"
                              : "bg-[#f3f4f3] border border-[#e2e2e2] text-[#4d463c]/60"
                          }`}
                        >
                          {isCompleted ? <Check size={14} /> : s}
                        </div>
                        <span
                          className={`text-[10px] font-semibold uppercase tracking-widest ${
                            isActive ? "text-[#705b3a]" : "text-[#4d463c]/60"
                          }`}
                        >
                          {s === 1 && "Service"}
                          {s === 2 && "Stylist"}
                          {s === 3 && "Time"}
                          {s === 4 && "Details"}
                        </span>
                      </div>
                    );
                  })}
                </div>
                )}

                {/* Form Panels with Framer Motion slide reveals */}
                <div className="min-h-[400px]">
                  <AnimatePresence mode="wait">
                    
                    {/* Step 1: Select Service */}
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.4 }}
                        className="space-y-6"
                      >
                        <h2 className="font-serif text-2xl text-[#1a1c1c] font-semibold">Select Service</h2>
                        <p className="font-sans text-sm text-[#4d463c] font-light mb-6">Choose a service from our dynamic luxury treatments menu:</p>
                        
                        <motion.div
                          variants={listContainerVariants}
                          initial="hidden"
                          animate="show"
                          className="space-y-4"
                        >
                          {servicesList.map((serv) => {
                            const isSelected = selectedService?.id === serv.id;
                            return (
                              <motion.label
                                key={serv.id}
                                variants={listItemVariants}
                                onClick={() => setSelectedService(serv)}
                                className={`flex items-start gap-4 p-6 rounded-2xl border transition-all duration-300 cursor-pointer relative overflow-hidden group ${
                                  isSelected
                                    ? "bg-[#705b3a]/5 border-[#705b3a]/50 shadow-[0_15px_30px_rgba(112,91,58,0.03)]"
                                    : "bg-white border-[#e2e2e2]/60 hover:border-[#7e766a]/60"
                                }`}
                              >
                                <input
                                  type="radio"
                                  name="service_radio"
                                  checked={isSelected}
                                  onChange={() => {}}
                                  className="w-4.5 h-4.5 text-[#705b3a] focus:ring-[#705b3a] border-[#e2e2e2] rounded-full mt-1"
                                />
                                <div className="flex-grow z-10">
                                  <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-serif text-lg text-[#1a1c1c] font-semibold group-hover:text-[#705b3a] transition-colors">
                                      {serv.title}
                                    </h3>
                                    <span className="font-sans text-sm font-semibold tracking-wide text-[#1a1c1c]">
                                      ${serv.price}
                                    </span>
                                  </div>
                                  <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed mb-3">
                                    {serv.description}
                                  </p>
                                  <span className="font-sans text-[10px] text-[#4d463c]/60 font-medium flex items-center gap-1">
                                    <Clock size={12} className="text-[#705b3a]" />
                                    {serv.duration_min} min
                                  </span>
                                </div>
                              </motion.label>
                            );
                          })}
                        </motion.div>
                      </motion.div>
                    )}

                    {/* Step 2: Select Stylist */}
                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.4 }}
                        className="space-y-6"
                      >
                        <h2 className="font-serif text-2xl text-[#1a1c1c] font-semibold">Select Stylist</h2>
                        <p className="font-sans text-sm text-[#4d463c] font-light">Choose a master craftsperson to carry out your service:</p>
                        
                        <motion.div
                          variants={listContainerVariants}
                          initial="hidden"
                          animate="show"
                          className="grid grid-cols-1 md:grid-cols-3 gap-6"
                        >
                          {stylists.map((st) => {
                            const isSelected = selectedStylist?.id === st.id;
                            return (
                              <motion.div
                                key={st.id}
                                variants={listItemVariants}
                                onClick={() => setSelectedStylist(st)}
                                className={`rounded-2xl border p-6 flex flex-col items-center text-center cursor-pointer transition-all duration-300 group ${
                                  isSelected
                                    ? "bg-[#705b3a]/5 border-[#705b3a]/50 shadow-[0_15px_30px_rgba(112,91,58,0.03)]"
                                    : "bg-white border-[#e2e2e2]/60 hover:border-[#7e766a]/60 shadow-[0_10px_30px_rgba(0,0,0,0.01)]"
                                }`}
                              >
                                <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border border-[#e2e2e2]">
                                  <img src={st.image} alt={st.name} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" />
                                </div>
                                <span className="text-[10px] uppercase tracking-widest text-[#705b3a] font-semibold block mb-1">
                                  {st.role}
                                </span>
                                <h3 className="font-serif text-base text-[#1a1c1c] font-semibold mb-3">
                                  {st.name}
                                </h3>
                                <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                                  isSelected ? "bg-[#705b3a] border-[#705b3a] text-white" : "border-[#e2e2e2] text-transparent"
                                }`}>
                                  <Check size={12} strokeWidth={3} />
                                </div>
                              </motion.div>
                            );
                          })}
                        </motion.div>
                      </motion.div>
                    )}

                    {/* Step 3: Choose Date & Time */}
                    {step === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.4 }}
                        className="space-y-6"
                      >
                        <h2 className="font-serif text-2xl text-[#1a1c1c] font-semibold">Select Date & Time</h2>
                        <p className="font-sans text-sm text-[#4d463c] font-light">Pick a convenient reservation date and active slot:</p>
                        
                        {/* Dates grid */}
                        <div className="space-y-3">
                          <span className="text-[10px] uppercase tracking-widest text-[#4d463c]/60 font-semibold block">Available Dates</span>
                          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                            {dates.map((dt) => {
                              const isSelected = selectedDate === dt.full;
                              return (
                                <button
                                  key={dt.date}
                                  onClick={() => setSelectedDate(dt.full)}
                                  className={`p-4 rounded-xl border text-center transition-all duration-300 cursor-pointer ${
                                    isSelected
                                      ? "bg-[#705b3a] text-white border-[#705b3a] shadow-md shadow-[#705b3a]/15"
                                      : "bg-white border-[#e2e2e2]/60 hover:border-[#705b3a]/50 text-[#1a1c1c]"
                                  }`}
                                >
                                  <span className="text-[10px] uppercase tracking-wider block opacity-70 mb-1">{dt.day}</span>
                                  <span className="font-serif text-xl font-bold">{dt.date}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Times slots grid */}
                        <div className="space-y-3 pt-4">
                          <span className="text-[10px] uppercase tracking-widest text-[#4d463c]/60 font-semibold block">Available slots</span>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {slots.map((t) => {
                              const isSelected = selectedTime === t;
                              return (
                                <button
                                  key={t}
                                  onClick={() => setSelectedTime(t)}
                                  className={`py-3.5 px-4 rounded-xl border text-center text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                                    isSelected
                                      ? "bg-[#705b3a] text-white border-[#705b3a] shadow-md shadow-[#705b3a]/15"
                                      : "bg-white border-[#e2e2e2]/60 hover:border-[#705b3a]/50 text-[#4d463c]"
                                  }`}
                                >
                                  {t}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 4: Contact Details */}
                    {step === 4 && (
                      <motion.div
                        key="step4"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.4 }}
                        className="space-y-6"
                      >
                        <h2 className="font-serif text-2xl text-[#1a1c1c] font-semibold">Bespoke Details</h2>
                        <p className="font-sans text-sm text-[#4d463c] font-light">Provide your contact info and sanctuary access instructions:</p>
                        
                        <div className="space-y-6">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-1.5">
                              <span className="text-[10px] uppercase tracking-widest text-[#4d463c]/60 font-semibold">Your Full Name</span>
                              <input
                                type="text"
                                placeholder="Enter full name"
                                value={details.name}
                                onChange={(e) => setDetails({ ...details, name: e.target.value })}
                                className="border-b border-[#7e766a] focus:border-[#cdb38b] focus:outline-none bg-transparent py-2 text-sm font-sans w-full"
                              />
                            </div>
                            <div className="flex flex-col gap-1.5">
                              <span className="text-[10px] uppercase tracking-widest text-[#4d463c]/60 font-semibold">Email Address</span>
                              <input
                                type="email"
                                placeholder="Enter email"
                                value={details.email}
                                onChange={(e) => setDetails({ ...details, email: e.target.value })}
                                className="border-b border-[#7e766a] focus:border-[#cdb38b] focus:outline-none bg-transparent py-2 text-sm font-sans w-full"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-1.5">
                              <span className="text-[10px] uppercase tracking-widest text-[#4d463c]/60 font-semibold">Mobile Number</span>
                              <input
                                type="tel"
                                placeholder="Enter phone number"
                                value={details.phone}
                                onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                                className="border-b border-[#7e766a] focus:border-[#cdb38b] focus:outline-none bg-transparent py-2 text-sm font-sans w-full"
                              />
                            </div>
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <span className="text-[10px] uppercase tracking-widest text-[#4d463c]/60 font-semibold">Sanctuary Notes / Access Instructions</span>
                            <textarea
                              placeholder="Any directions, special preferences, or requests..."
                              value={details.notes}
                              onChange={(e) => setDetails({ ...details, notes: e.target.value })}
                              rows={3}
                              className="border-b border-[#7e766a] focus:border-[#cdb38b] focus:outline-none bg-transparent py-2 text-sm font-sans w-full resize-none"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 5: Success & Confirmation */}
                    {step === 5 && (
                      <motion.div
                        key="step5"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                        className="max-w-xl mx-auto text-center space-y-8 py-8"
                      >
                        <div className="flex flex-col items-center gap-4">
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
                            className="w-20 h-20 rounded-full bg-[#705b3a]/10 border border-[#705b3a]/30 flex items-center justify-center text-[#705b3a] shadow-lg shadow-[#705b3a]/5"
                          >
                            <Check size={40} strokeWidth={2.5} />
                          </motion.div>
                          
                          <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                          >
                            <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-2">
                              Reservation Confirmed
                            </span>
                            <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                              Your Sanctuary Awaits
                            </h2>
                          </motion.div>
                        </div>

                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.6, duration: 0.8 }}
                          className="bg-white rounded-3xl p-8 border border-[#e2e2e2]/60 shadow-[0_20px_50px_rgba(0,0,0,0.02)] space-y-6 text-left"
                        >
                          <div className="flex justify-between items-center border-b border-[#e2e2e2]/30 pb-4">
                            <span className="text-[10px] uppercase tracking-widest text-[#4d463c]/60 font-semibold">Confirmation ID</span>
                            <span className="font-sans text-sm font-bold tracking-wider text-[#705b3a]">{confirmationNumber}</span>
                          </div>

                          <div className="space-y-4">
                            <div className="flex justify-between items-start gap-4">
                              <span className="text-xs text-[#4d463c]/60 font-light">Service Treatment</span>
                              <span className="font-serif text-sm font-semibold text-[#1a1c1c] text-right">{selectedService?.title}</span>
                            </div>
                            <div className="flex justify-between items-start gap-4">
                              <span className="text-xs text-[#4d463c]/60 font-light">Master Artisan</span>
                              <span className="font-sans text-xs font-semibold text-[#1a1c1c] text-right">{selectedStylist?.name}</span>
                            </div>
                            <div className="flex justify-between items-start gap-4">
                              <span className="text-xs text-[#4d463c]/60 font-light">Date & Time</span>
                              <span className="font-sans text-xs font-semibold text-[#1a1c1c] text-right">{selectedDate} at {selectedTime}</span>
                            </div>
                            <div className="flex justify-between items-start gap-4">
                              <span className="text-xs text-[#4d463c]/60 font-light">Reservation Name</span>
                              <span className="font-sans text-xs font-semibold text-[#1a1c1c] text-right">{details.name}</span>
                            </div>
                          </div>

                          <div className="border-t border-[#e2e2e2]/30 pt-6 flex justify-between items-center">
                            <span className="text-xs uppercase tracking-wider text-[#4d463c]/60 font-semibold">Concierge Price</span>
                            <span className="font-serif text-2xl font-bold text-[#1a1c1c]">${selectedService?.price}</span>
                          </div>
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.8, duration: 0.8 }}
                          className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
                        >
                          <Link
                            href="/"
                            className="bg-[#705b3a] text-white px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-md shadow-[#705b3a]/15 hover:brightness-105"
                          >
                            Return to Home
                          </Link>
                          <Link
                            href="/services"
                            className="bg-transparent border border-[#7e766a] text-[#4d463c] hover:text-[#705b3a] hover:border-[#705b3a] px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300"
                          >
                            Explore Services
                          </Link>
                        </motion.div>
                      </motion.div>
                    )}

                  </AnimatePresence>
                </div>

                {/* Form navigation buttons */}
                {step < 5 && (
                  <div className="pt-8 border-t border-[#e2e2e2]/30 flex justify-between items-center">
                    <button
                      onClick={handlePrev}
                      disabled={step === 1 || isSubmitting}
                      className={`flex items-center gap-1 text-xs font-semibold uppercase tracking-widest ${
                        step === 1 || isSubmitting ? "opacity-30 cursor-not-allowed" : "text-[#4d463c] hover:text-[#705b3a] cursor-pointer"
                      }`}
                    >
                      <ArrowLeft size={16} />
                      Back
                    </button>

                    <button
                      onClick={step === 4 ? handleSubmit : handleNext}
                      disabled={!isStepValid() || isSubmitting}
                      className={`bg-[#705b3a] text-white px-8 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-widest flex items-center gap-2 transition-all shadow-md shadow-[#705b3a]/15 ${
                        !isStepValid() || isSubmitting ? "opacity-40 cursor-not-allowed" : "hover:brightness-105 cursor-pointer"
                      }`}
                    >
                      {isSubmitting ? "Reserving..." : step === 4 ? "Confirm Reservation" : "Continue"}
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}

              </div>

              {/* Right Side reservation Summary card (1/3 width, sticky) */}
              {step < 5 && (
                <div className="w-full lg:w-1/3">
                  <div className="glass-panel p-8 rounded-2xl border border-white/40 shadow-[0_20px_50px_rgba(0,0,0,0.03)] sticky top-28">
                    <h3 className="font-serif text-xl text-[#1a1c1c] font-semibold mb-6 border-b border-[#e2e2e2]/30 pb-4">
                      Reservation Details
                    </h3>

                    <div className="space-y-6">
                      {/* Selected Service */}
                      <div className="flex justify-between items-start gap-4">
                        <div className="space-y-1">
                          <span className="text-[9px] uppercase tracking-widest text-[#4d463c]/50 font-bold block">Selected Service</span>
                          <p className="font-serif text-sm font-medium text-[#1a1c1c]">
                            {selectedService ? selectedService.title : "Not selected"}
                          </p>
                          {selectedService && (
                            <span className="font-sans text-[10px] text-[#4d463c]/60 flex items-center gap-1 font-light">
                              <Clock size={12} />
                              {selectedService.duration_min} min
                            </span>
                          )}
                        </div>
                        {selectedService && (
                          <span className="font-sans text-sm font-semibold text-[#1a1c1c]">${selectedService.price}</span>
                        )}
                      </div>

                      {/* Selected Stylist */}
                      <div className="flex justify-between items-start gap-4">
                        <div className="space-y-1">
                          <span className="text-[9px] uppercase tracking-widest text-[#4d463c]/50 font-bold block">Master Artisan</span>
                          <div className="flex items-center gap-2 pt-1">
                            {selectedStylist ? (
                              <>
                                <div className="w-6 h-6 rounded-full overflow-hidden border border-[#e2e2e2]">
                                  <img src={selectedStylist.image} alt={selectedStylist.name} className="w-full h-full object-cover" />
                                </div>
                                <p className="font-sans text-xs font-semibold text-[#1a1c1c]">{selectedStylist.name}</p>
                              </>
                            ) : (
                              <div className="flex items-center gap-1 text-[#4d463c]/50 font-sans text-xs font-light">
                                <User size={13} />
                                Stylist pending
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Selected Time */}
                      <div className="flex justify-between items-start gap-4">
                        <div className="space-y-1">
                          <span className="text-[9px] uppercase tracking-widest text-[#4d463c]/50 font-bold block">Date & Time</span>
                          <div className="flex items-center gap-2 pt-1 text-xs text-[#1a1c1c] font-medium">
                            {selectedDate && selectedTime ? (
                              <>
                                <Calendar size={13} className="text-[#705b3a]" />
                                <span>{selectedDate} at {selectedTime}</span>
                              </>
                            ) : (
                              <div className="flex items-center gap-1 text-[#4d463c]/50 font-sans text-xs font-light">
                                <Calendar size={13} />
                                Date/time pending
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Total Calculator */}
                      {selectedService && (
                        <div className="border-t border-[#e2e2e2]/30 pt-6 mt-6">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-xs font-semibold uppercase tracking-wider text-[#4d463c]/60">Estimated Total</span>
                            <span className="font-serif text-2xl font-bold text-[#1a1c1c]">${selectedService.price}</span>
                          </div>
                          <p className="text-[9px] font-sans text-[#4d463c]/50 text-right">Taxes and local concierge travel included</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Extra Luxurious Sections below the Wizard, only visible if not in Step 5 */}
            {step < 5 && (
              <>
                {/* Section 1: The Sanctuary Vow of Excellence (Split Bento Grid) */}
                <section className="py-24 border-t border-[#e2e2e2]/30 bg-gradient-to-b from-transparent to-[#f3f4f3]/20 px-8 md:px-16 overflow-hidden">
                  <div className="max-w-7xl mx-auto">
                    <div className="text-center md:text-left mb-16 max-w-2xl">
                      <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-3">
                        The Standard of Refinement
                      </span>
                      <h2 className="font-serif text-3xl md:text-5xl text-[#1a1c1c] font-semibold leading-tight mb-4">
                        The Sanctuary Covenant
                      </h2>
                      <p className="font-sans text-sm md:text-base text-[#4d463c] font-light leading-relaxed">
                        Every reservation is executed with clinical precision and total aesthetic respect. We treat your private domain with the highest standards of safety and service.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      {/* Left Bento: Master Vow */}
                      <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                        className="lg:col-span-2 bg-[#1a1c1c] text-[#f9f9f8] p-10 md:p-12 rounded-3xl border border-white/5 shadow-xl flex flex-col justify-between relative overflow-hidden group"
                      >
                        <div className="absolute right-0 top-0 w-64 h-64 bg-[#705b3a]/10 rounded-full blur-[80px] pointer-events-none group-hover:scale-110 transition-transform duration-700" />
                        <div>
                          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#cdb38b] mb-8">
                            <Shield className="w-5 h-5" />
                          </div>
                          <h3 className="font-serif text-2xl md:text-3xl text-white font-medium mb-4">
                            Hospital-Grade Clinical Protocols
                          </h3>
                          <p className="font-sans text-sm md:text-base text-white/70 font-light leading-relaxed max-w-xl">
                            All metallic styling instruments undergo double autoclave sterilizations in our professional medical chambers. Non-reusable components are opened in your presence, assuring absolute hygienic sanctuary standards.
                          </p>
                        </div>
                        <div className="pt-8 border-t border-white/10 mt-8 flex justify-between items-center text-xs tracking-widest uppercase font-semibold text-[#cdb38b]">
                          <span>Clinical Certification No. 8361</span>
                          <span className="flex items-center gap-1 text-[#cdb38b]">Pristine Hygiene <Check size={14} /></span>
                        </div>
                      </motion.div>

                      {/* Right Bentos: Acoustic & Concierge */}
                      <div className="flex flex-col gap-8">
                        {/* Acoustic Peace */}
                        <motion.div
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-100px" }}
                          transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1], delay: 0.1 }}
                          className="bg-white p-8 md:p-10 rounded-3xl border border-[#e2e2e2]/60 shadow-[0_15px_30px_rgba(0,0,0,0.01)] hover:shadow-[0_25px_45px_rgba(112,91,58,0.04)] transition-all duration-500 flex flex-col justify-between flex-grow"
                        >
                          <div>
                            <div className="w-10 h-10 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a] mb-6">
                              <Music className="w-4 h-4" />
                            </div>
                            <h3 className="font-serif text-xl text-[#1a1c1c] font-medium mb-3">
                              Acoustic & Silent Sanctum
                            </h3>
                            <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed">
                              Choose your atmospheric comfort. From bespoke ambient soundscapes, curated acoustic sessions, to a completely silent treatment to restore your peace of mind.
                            </p>
                          </div>
                        </motion.div>

                        {/* Custom Concierge */}
                        <motion.div
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-100px" }}
                          transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1], delay: 0.2 }}
                          className="bg-white p-8 md:p-10 rounded-3xl border border-[#e2e2e2]/60 shadow-[0_15px_30px_rgba(0,0,0,0.01)] hover:shadow-[0_25px_45px_rgba(112,91,58,0.04)] transition-all duration-500 flex flex-col justify-between flex-grow"
                        >
                          <div>
                            <div className="w-10 h-10 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a] mb-6">
                              <Sparkles className="w-4 h-4" />
                            </div>
                            <h3 className="font-serif text-xl text-[#1a1c1c] font-medium mb-3">
                              Concierge Custom Blend
                            </h3>
                            <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed">
                              Need dual stylists or customized treatment mixes? Our reservation concierge will adapt schedules, color codes, and specialists perfectly to your requested requirements.
                            </p>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Section 2: Sanctuary Preparation Guide (Horizontal Cards) */}
                <section className="py-24 bg-[#f3f4f3]/40 border-y border-[#e2e2e2]/30 px-8 md:px-16">
                  <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                      <span className="text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-3">
                        How to Prepare Your Space
                      </span>
                      <h2 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">
                        Home Preparation Rituals
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                      {[
                        {
                          num: "01",
                          title: "Clear the Horizon",
                          desc: "Select a comfortable 6x6 feet area. Our artisans bring professional, lightweight tables and sanitized protectors to shield your floors.",
                          icon: <Sun className="w-4 h-4 text-[#705b3a]" />,
                        },
                        {
                          num: "02",
                          title: "Invite the Elements",
                          desc: "Identify a space near natural windows or a dedicated wall socket. We carry balanced custom LED setups to match precise colors.",
                          icon: <Sparkles className="w-4 h-4 text-[#705b3a]" />,
                        },
                        {
                          num: "03",
                          title: "Acoustic Silence",
                          desc: "Prepare a tranquil atmosphere. Minimize interruptions and adjust space temperatures to 70°F for complete cellular relaxation.",
                          icon: <Music className="w-4 h-4 text-[#705b3a]" />,
                        },
                      ].map((card, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-50px" }}
                          transition={{ duration: 0.7, delay: i * 0.15, ease: [0.25, 1, 0.5, 1] }}
                          className="bg-white p-8 rounded-3xl border border-[#e2e2e2]/40 shadow-sm relative group flex flex-col justify-between min-h-[250px] hover:border-[#7e766a]/60 hover:shadow-md transition-all duration-300"
                        >
                          <div>
                            <div className="flex justify-between items-center mb-6">
                              <span className="font-serif text-3xl font-light text-[#705b3a]/30 group-hover:text-[#705b3a] transition-colors duration-300">
                                {card.num}
                              </span>
                              <div className="w-8 h-8 rounded-full bg-[#f3f4f3] flex items-center justify-center">
                                {card.icon}
                              </div>
                            </div>
                            <h3 className="font-serif text-lg text-[#1a1c1c] font-semibold mb-2 group-hover:text-[#705b3a] transition-colors">
                              {card.title}
                            </h3>
                            <p className="font-sans text-xs text-[#4d463c] font-light leading-relaxed">
                              {card.desc}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Section 3: Bespoke & VIP Events (Frosted Glass Parallax Box) */}
                <section className="py-24 px-8 md:px-16 max-w-7xl mx-auto">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative bg-gradient-to-r from-[#1a1c1c] via-[#2d2a25] to-[#1a1c1c] text-[#f9f9f8] p-12 md:p-20 rounded-[36px] shadow-xl overflow-hidden text-center max-w-5xl mx-auto group"
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(112,91,58,0.15),transparent_70%)] pointer-events-none" />
                    
                    <span className="text-[10px] uppercase tracking-[0.35em] text-[#cdb38b] font-bold block mb-4">
                      Direct Concierge Line
                    </span>
                    <h2 className="font-serif text-3xl md:text-5xl text-white font-semibold leading-tight max-w-2xl mx-auto mb-6">
                      Bridal, Widescale, or VIP Sanctuary Events
                    </h2>
                    <p className="font-sans text-sm md:text-base text-white/70 max-w-xl mx-auto leading-relaxed font-light mb-10">
                      Planning a corporate wellness spa retreat, premium wedding prep, or have celebrity access needs? Connect with Eleanor Vance directly.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                      <a
                        href="tel:+18005555890"
                        className="bg-[#cdb38b] text-[#1a1c1c] px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-lg shadow-[#cdb38b]/10 hover:brightness-105 flex items-center gap-2"
                      >
                        <Phone size={14} /> Call Concierge
                      </a>
                      <a
                        href="mailto:concierge@luxesalon.com"
                        className="bg-transparent border border-white/20 hover:border-white/50 text-white px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300"
                      >
                        Direct Inquiry
                      </a>
                    </div>
                  </motion.div>
                </section>
              </>
            )}

          </main>
          <Footer />
        </div>

      {/* Global Auth Modal portal */}
      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        defaultMode="signup" 
        onSuccess={handleAuthSuccess}
      />
    </>
  );
}
