"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Clock, Tag } from "lucide-react";

export default function Services() {
  const [services, setServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const [activeTab, setActiveTab] = useState("All Services");
  const [loading, setLoading] = useState(true);

  // Fallback services in case backend is offline
  const fallbackServices = [
    {
      id: 1,
      title: "Balayage & Signature Cut",
      category: "Hair",
      description: "A bespoke hand-painted color technique tailored to your skin tone, paired with our signature layered cut and blowout.",
      duration_min: 180,
      price: 285.0,
      image_url: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=1000"
    },
    {
      id: 2,
      title: "Full Highlight & Tone",
      category: "Hair",
      description: "Comprehensive foil work for maximum brightness, finished with a custom gloss and styling.",
      duration_min: 150,
      price: 240.0,
      image_url: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&q=80&w=1000"
    },
    {
      id: 3,
      title: "Silk Press & Hydration",
      category: "Hair",
      description: "A transformative heat-styling process utilizing nano-keratin technology to impart unmatched silkiness and brilliant shine without chemical relaxers.",
      duration_min: 90,
      price: 185.0,
      image_url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1000"
    },
    {
      id: 4,
      title: "Artisan Manicure",
      category: "Nails",
      description: "Detail-oriented nail care featuring e-file cuticle work, structured gel overlay for durability, and precision color application tailored to your skin tone.",
      duration_min: 75,
      price: 85.0,
      image_url: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&q=80&w=1000"
    },
    {
      id: 5,
      title: "Luxury Pedicure",
      category: "Nails",
      description: "Indulgent foot therapy including a organic botanical soak, cuticle shaping, volcanic scrub exfoliation, and a restorative hot stone massage.",
      duration_min: 90,
      price: 95.0,
      image_url: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=1000"
    },
    {
      id: 6,
      title: "Luminous Facial",
      category: "Face",
      description: "Our signature dermal infusion treatment utilizing ultrasonic exfoliation and bespoke serum cocktails to instantly plump, brighten, and refine skin texture.",
      duration_min: 60,
      price: 210.0,
      image_url: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=1000"
    },
    {
      id: 7,
      title: "Bespoke Dermal Peel",
      category: "Face",
      description: "A clinical resurfacing treatment engineered to address hyperpigmentation, fine lines, and texture, tailored carefully to your unique skin type.",
      duration_min: 75,
      price: 250.0,
      image_url: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=1000"
    },
    {
      id: 8,
      title: "Detoxifying Body Wrap",
      category: "Body",
      description: "An ultra-nourishing full body cocoon featuring volcanic clay, cellular nutrient wraps, and custom moisture infusions for complete detoxification.",
      duration_min: 90,
      price: 195.0,
      image_url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1000"
    },
    {
      id: 9,
      title: "Swedish Hot Stone Massage",
      category: "Body",
      description: "Timeless massage technique incorporating warmed basalt stones to melt away deep muscular tension and fully align body and mind.",
      duration_min: 75,
      price: 175.0,
      image_url: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=1000"
    }
  ];

  const categories = ["All Services", "Hair", "Nails", "Face", "Body"];

  useEffect(() => {
    async function fetchServices() {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/services");
        if (res.ok) {
          const data = await res.json();
          if (data.length > 0) {
            setServices(data);
            setFilteredServices(data);
          } else {
            setServices(fallbackServices);
            setFilteredServices(fallbackServices);
          }
        } else {
          setServices(fallbackServices);
          setFilteredServices(fallbackServices);
        }
      } catch (e) {
        console.warn("Backend offline, loading high-fidelity fallback services.");
        setServices(fallbackServices);
        setFilteredServices(fallbackServices);
      } finally {
        setLoading(false);
      }
    }
    fetchServices();
  }, []);

  const handleTabChange = (category) => {
    setActiveTab(category);
    if (category === "All Services") {
      setFilteredServices(services);
    } else {
      setFilteredServices(services.filter(s => s.category.toLowerCase() === category.toLowerCase()));
    }
  };

  return (
    <section id="services" className="py-24 bg-[#f3f4f3]/40 border-y border-[#e2e2e2]/30 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Description */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto gap-4 mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.6, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-widest text-[#705b3a] font-semibold block"
          >
            Curated Experiences
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-serif text-3xl md:text-5xl text-[#1a1c1c] font-semibold"
          >
            Bespoke Treatments
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 0.6, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-sm md:text-base text-[#4d463c] leading-relaxed"
          >
            Discover our meticulously designed treatments, blending advanced beauty technology with the timeless art of high-end hospitality.
          </motion.p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center mb-12">
          <div className="flex overflow-x-auto no-scrollbar gap-3 pb-3 px-2 border-b border-[#e2e2e2]/30 max-w-full">
            {categories.map((cat) => {
              const isActive = activeTab === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleTabChange(cat)}
                  className={`whitespace-nowrap px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 ${
                    isActive
                      ? "bg-[#705b3a] text-[#f9f9f8] shadow-md shadow-[#705b3a]/15"
                      : "bg-[#f9f9f8] border border-[#e2e2e2] text-[#4d463c] hover:border-[#705b3a]/50"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[350px]">
          {loading ? (
            // Skeleton Loader
            [1, 2, 3].map((s) => (
              <div key={s} className="bg-white rounded-2xl overflow-hidden border border-[#e2e2e2]/50 animate-pulse h-[450px]" />
            ))
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service) => (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="group relative flex flex-col bg-white rounded-2xl border border-[#e2e2e2]/40 shadow-[0_20px_45px_-12px_rgba(26,28,28,0.02)] overflow-hidden hover:-translate-y-2 hover:shadow-[0_30px_60px_-12px_rgba(112,91,58,0.08)] transition-all duration-500"
                >
                  {/* Photo Container */}
                  <div className="relative h-64 w-full overflow-hidden bg-[#e2e2e2]">
                    <img
                      src={service.image_url}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-md text-[10px] font-semibold text-[#1a1c1c] uppercase tracking-widest border border-white/20">
                      {service.category}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="font-serif text-xl text-[#1a1c1c] mb-3 group-hover:text-[#705b3a] transition-colors duration-300 font-medium">
                      {service.title}
                    </h3>
                    <p className="font-sans text-sm text-[#4d463c] mb-6 line-clamp-3 leading-relaxed font-light">
                      {service.description}
                    </p>

                    {/* Bottom Metadata */}
                    <div className="mt-auto pt-4 border-t border-[#e2e2e2]/30 flex justify-between items-center mb-6">
                      <div className="flex items-center gap-1.5 text-xs text-[#4d463c] font-medium tracking-wide">
                        <Clock size={15} className="text-[#705b3a]" strokeWidth={2} />
                        {service.duration_min} Min
                      </div>
                      <div className="text-sm font-semibold tracking-wide text-[#1a1c1c]">
                        ${service.price}+
                      </div>
                    </div>

                    {/* Interactive Button */}
                    <motion.a
                      whileTap={{ scale: 0.98 }}
                      href="#booking"
                      className="w-full py-3 rounded-xl border border-[#7e766a] hover:border-transparent hover:bg-[#705b3a] hover:text-[#f9f9f8] text-[#1a1c1c] text-center text-xs font-semibold uppercase tracking-widest transition-all duration-300"
                    >
                      Book Appointment
                    </motion.a>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
