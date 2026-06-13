"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";
import { User, Menu, X } from "lucide-react";
import Link from "next/link";
import AuthModal from "./AuthModal";

export default function Navbar() {
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [user, setUser] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== "undefined") {
        if (window.scrollY < 80) {
          setVisible(true);
        } else if (window.scrollY > lastScrollY) {
          setVisible(false);
          setIsOpen(false);
          setIsDropdownOpen(false);
        } else {
          setVisible(true);
        }
        setLastScrollY(window.scrollY);
      }
    };

    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Authentication State synchronization
  useEffect(() => {
    const checkUser = () => {
      if (typeof window !== "undefined") {
        const savedUser = localStorage.getItem("luxe_user");
        if (savedUser) {
          try {
            setUser(JSON.parse(savedUser));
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

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isDropdownOpen]);

  const handleLogout = () => {
    localStorage.removeItem("luxe_token");
    localStorage.removeItem("luxe_user");
    setUser(null);
    setIsDropdownOpen(false);
    window.dispatchEvent(new Event("luxe-auth-state-change"));
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Booking", href: "/booking" },
    { name: "About", href: "/about" },
    { name: "Journal", href: "/journal" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
        className="fixed top-0 left-0 w-full z-50 bg-[#f9f9f8]/95 backdrop-blur-md border-b border-[#e2e2e2]/40 shadow-sm transition-all duration-300"
      >
        <div className="flex justify-between items-center h-20 px-6 md:px-16 max-w-7xl mx-auto">
          {/* Brand Logo */}
          <Link 
            href="/" 
            onClick={() => setIsOpen(false)}
            className="font-serif text-xl md:text-2xl font-semibold tracking-tight text-[#1a1c1c] z-50"
          >
            LUXE SALON
          </Link>

          {/* Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative text-sm font-medium tracking-wide transition-colors duration-300 py-1 group ${
                    isActive ? "text-[#705b3a]" : "text-[#4d463c] hover:text-[#705b3a]"
                  }`}
                >
                  {link.name}
                  {isActive ? (
                    <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#705b3a]" />
                  ) : (
                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#705b3a] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-4 sm:gap-6 relative">
            {/* Desktop User Profile / Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  if (user) {
                    setIsDropdownOpen(!isDropdownOpen);
                  } else {
                    setAuthMode("login");
                    setIsAuthOpen(true);
                  }
                }}
                className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full border border-[#e2e2e2]/60 text-[#1a1c1c] hover:text-[#705b3a] hover:bg-[#e2e2e2]/30 transition-all cursor-pointer"
              >
                <User size={18} strokeWidth={1.8} />
              </motion.button>

              <AnimatePresence>
                {isDropdownOpen && user && (
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.95 }}
                    transition={{ type: "spring", damping: 20, stiffness: 250 }}
                    className="absolute right-0 top-12 w-64 bg-[#f9f9f8]/98 border border-[#e2e2e2]/80 rounded-2xl shadow-xl p-5 z-50 flex flex-col gap-4 backdrop-blur-md"
                  >
                    <div className="border-b border-[#e2e2e2]/55 pb-3">
                      <span className="text-[8px] uppercase tracking-[0.2em] text-[#705b3a] font-bold block mb-1">
                        Member Sanctuary
                      </span>
                      <p className="text-xs font-semibold text-[#1a1c1c] truncate">
                        {user.full_name || "Luxe Guest"}
                      </p>
                      <p className="text-[10px] text-[#4d463c]/60 truncate mt-0.5">
                        {user.email}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      {user.email === "saptarshimasid@gmail.com" && (
                        <Link
                          href="/admin"
                          onClick={() => setIsDropdownOpen(false)}
                          className="text-[10px] uppercase tracking-wider text-[#4d463c] hover:text-[#705b3a] font-semibold transition-colors block"
                        >
                          Admin Dashboard
                        </Link>
                      )}
                      <Link
                        href="/booking"
                        onClick={() => setIsDropdownOpen(false)}
                        className="text-[10px] uppercase tracking-wider text-[#4d463c] hover:text-[#705b3a] font-semibold transition-colors block"
                      >
                        Reserve Session
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="text-left text-[10px] uppercase tracking-wider text-[#705b3a] hover:underline font-bold transition-all cursor-pointer"
                      >
                        Sign Out Sanctuary
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            {/* Book Now (With Auth Gate check) */}
            <button
              onClick={() => {
                if (user) {
                  window.location.href = "/booking";
                } else {
                  setAuthMode("signup");
                  setIsAuthOpen(true);
                }
              }}
              className="bg-[#705b3a] text-[#f9f9f8] px-4 py-2 sm:px-6 sm:py-2.5 rounded-full text-[10px] sm:text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-md shadow-[#705b3a]/15 hover:brightness-105 cursor-pointer"
            >
              Book Now
            </button>

            {/* Morphing Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex flex-col justify-center items-center w-10 h-10 md:hidden relative z-50 focus:outline-none rounded-full hover:bg-[#e2e2e2]/30 transition-colors"
              aria-label="Toggle Mobile Menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-[#1a1c1c]">
                <motion.path
                  strokeWidth="2"
                  strokeLinecap="round"
                  animate={isOpen ? { d: "M 5 19 L 19 5" } : { d: "M 4 6 L 20 6" }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                />
                <motion.path
                  strokeWidth="2"
                  strokeLinecap="round"
                  animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                  d="M 4 12 L 20 12"
                />
                <motion.path
                  strokeWidth="2"
                  strokeLinecap="round"
                  animate={isOpen ? { d: "M 5 5 L 19 19" } : { d: "M 4 18 L 20 18" }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                />
              </svg>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Glassmorphic Side Drawer Menu for Mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 w-[85%] max-w-[340px] h-full bg-[#f9f9f8]/98 shadow-2xl border-l border-[#e2e2e2]/60 p-8 pt-24 flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col gap-8">
                <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#705b3a]/75 font-semibold block mb-2">
                  Navigation
                </span>
                <nav className="flex flex-col gap-6">
                  {navLinks.map((link, idx) => {
                    const isActive = pathname === link.href;
                    return (
                      <motion.div
                        key={link.name}
                        initial={{ opacity: 0, x: 25 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.06 + 0.1, duration: 0.4 }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setIsOpen(false)}
                          className={`font-serif text-2xl tracking-wide transition-colors duration-300 block py-1.5 relative ${
                            isActive ? "text-[#705b3a]" : "text-[#4d463c] hover:text-[#705b3a]"
                          }`}
                        >
                          {link.name}
                          {isActive && (
                            <motion.span
                              layoutId="activeMobileIndicator"
                              className="absolute left-[-16px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#705b3a]"
                            />
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>

              {/* Mobile Drawer Footer with Auth actions */}
              <div className="border-t border-[#e2e2e2]/60 pt-8 flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#f3f4f3] flex items-center justify-center text-[#705b3a]">
                    <User size={16} />
                  </div>
                  <div>
                    {user ? (
                      <>
                        <p className="text-xs font-semibold text-[#1a1c1c] truncate max-w-[190px]">
                          {user.full_name || "Luxe Guest"}
                        </p>
                        <p className="text-[10px] text-[#4d463c]/60">Luxe Member Active</p>
                      </>
                    ) : (
                      <>
                        <p className="text-xs font-semibold text-[#1a1c1c]">Luxe Member Portal</p>
                        <p className="text-[10px] text-[#4d463c]/60">Sign in for premium concierge benefits</p>
                      </>
                    )}
                  </div>
                </div>

                {user ? (
                  <div className="flex flex-col gap-3">
                    <Link
                      href="/booking"
                      onClick={() => setIsOpen(false)}
                      className="w-full bg-[#705b3a] text-center text-[#f9f9f8] py-3 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 hover:brightness-105 shadow-md shadow-[#705b3a]/15"
                    >
                      Schedule Session
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsOpen(false);
                      }}
                      className="w-full bg-[#dadad9] text-center text-[#4d463c] py-3 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 hover:bg-[#dadad9]/80 cursor-pointer"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setAuthMode("signup");
                      setIsAuthOpen(true);
                      setIsOpen(false);
                    }}
                    className="w-full bg-[#705b3a] text-center text-[#f9f9f8] py-3 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 hover:brightness-105 shadow-md shadow-[#705b3a]/15 cursor-pointer"
                  >
                    Join / Sign In
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Auth Modal portal */}
      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        defaultMode={authMode} 
      />
    </>
  );
}
