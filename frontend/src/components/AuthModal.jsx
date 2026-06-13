"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User, AlertCircle, ArrowRight } from "lucide-react";

export default function AuthModal({ isOpen, onClose, defaultMode = "login", onSuccess }) {
  const [mode, setMode] = useState(defaultMode); // "login" | "signup"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMode(defaultMode);
      setError("");
      setEmail("");
      setPassword("");
      setFullName("");
    }
  }, [isOpen, defaultMode]);

  // Prevent background scrolling when modal is open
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (mode === "signup") {
        // 1. Call Register Endpoint
        const regRes = await fetch("http://127.0.0.1:8000/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password, full_name: fullName }),
        });

        if (!regRes.ok) {
          const errData = await regRes.json();
          throw new Error(errData.detail || "Registration failed. Try a different email.");
        }
      }

      // 2. Call Login Endpoint
      const loginRes = await fetch("http://127.0.0.1:8000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!loginRes.ok) {
        const errData = await loginRes.json();
        throw new Error(errData.detail || "Authentication failed. Check your credentials.");
      }

      const data = await loginRes.json();
      localStorage.setItem("luxe_token", data.access_token);

      // 3. Fetch User profile to save details
      const userRes = await fetch("http://127.0.0.1:8000/api/auth/me", {
        headers: { Authorization: `Bearer ${data.access_token}` },
      });

      if (userRes.ok) {
        const userData = await userRes.json();
        localStorage.setItem("luxe_user", JSON.stringify(userData));
      } else {
        localStorage.setItem("luxe_user", JSON.stringify({ email, full_name: fullName || email.split("@")[0] }));
      }

      // Dispatch global auth change event
      window.dispatchEvent(new Event("luxe-auth-state-change"));
      
      if (onSuccess) onSuccess();
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleOAuth = (provider) => {
    setLoading(true);
    // Simulate single-sign-on loading and success
    setTimeout(() => {
      const mockUser = {
        email: `${provider.toLowerCase()}user@gmail.com`,
        full_name: `${provider} Guest`,
        is_active: true,
        is_admin: false
      };
      localStorage.setItem("luxe_token", `mock_${provider.toLowerCase()}_token_2026`);
      localStorage.setItem("luxe_user", JSON.stringify(mockUser));
      
      window.dispatchEvent(new Event("luxe-auth-state-change"));
      setLoading(false);
      if (onSuccess) onSuccess();
      onClose();
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: 15, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 15, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="w-full max-w-[440px] bg-[#f9f9f8]/98 border border-[#e2e2e2]/70 shadow-2xl rounded-[36px] p-8 md:p-10 relative overflow-hidden flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Ambient gold glow decoration */}
            <div className="absolute top-[-40%] left-[-40%] w-[180%] h-[180%] bg-[radial-gradient(circle_at_center,#705b3a/2%,transparent_70%)] pointer-events-none opacity-40" />

            <div>
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-6 right-6 w-8 h-8 rounded-full border border-[#e2e2e2] flex items-center justify-center text-[#4d463c] hover:bg-[#e2e2e2]/40 transition-colors cursor-pointer"
                aria-label="Close Authentication Panel"
              >
                <X size={15} />
              </button>

              {/* Title Header */}
              <div className="text-center mb-8">
                <span className="font-sans text-[9px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-2">
                  Luxe Sanctuary Portal
                </span>
                <h2 className="font-serif text-2xl md:text-3xl text-[#1a1c1c] font-semibold">
                  {mode === "login" ? "Welcome Back" : "Create Sanctuary Vow"}
                </h2>
                <p className="font-sans text-xs text-[#4d463c]/70 font-light mt-2 leading-relaxed">
                  {mode === "login" 
                    ? "Access your luxury profile & reservation concierge" 
                    : "Register to schedule treatments and unlock elite member perks"}
                </p>
              </div>

              {/* Error Alert */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -10 }}
                    className="bg-red-50 border border-red-100 rounded-2xl p-4 mb-6 flex items-start gap-3 text-red-700 text-xs font-sans leading-relaxed"
                  >
                    <AlertCircle size={16} className="text-red-500 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Main Auth Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {mode === "signup" && (
                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] uppercase tracking-wider text-[#4d463c]/60 font-semibold px-1">Full Name</span>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Eleanor Vance"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                        className="w-full bg-white/50 border border-[#e2e2e2] rounded-full pl-11 pr-5 py-3 text-xs font-sans text-[#1a1c1c] placeholder-[#4d463c]/45 focus:outline-none focus:border-[#705b3a] transition-all"
                      />
                      <User size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#705b3a]/70" />
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-1">
                  <span className="text-[9px] uppercase tracking-wider text-[#4d463c]/60 font-semibold px-1">Email Address</span>
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="concierge@luxesalon.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full bg-white/50 border border-[#e2e2e2] rounded-full pl-11 pr-5 py-3 text-xs font-sans text-[#1a1c1c] placeholder-[#4d463c]/45 focus:outline-none focus:border-[#705b3a] transition-all"
                    />
                    <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#705b3a]/70" />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[9px] uppercase tracking-wider text-[#4d463c]/60 font-semibold px-1">Secret Password</span>
                  <div className="relative">
                    <input
                      type="password"
                      placeholder="••••••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full bg-white/50 border border-[#e2e2e2] rounded-full pl-11 pr-5 py-3 text-xs font-sans text-[#1a1c1c] placeholder-[#4d463c]/45 focus:outline-none focus:border-[#705b3a] transition-all"
                    />
                    <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#705b3a]/70" />
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#705b3a] text-white py-3.5 rounded-full text-[10px] font-semibold uppercase tracking-widest transition-all shadow-md shadow-[#705b3a]/15 hover:brightness-105 mt-2 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? "Authenticating..." : mode === "login" ? "Access Portal" : "Join Luxe Circle"}
                  <ArrowRight size={13} />
                </motion.button>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-3 py-6">
                <div className="flex-grow h-[1px] bg-[#e2e2e2]/60" />
                <span className="text-[8px] uppercase tracking-[0.2em] text-[#4d463c]/40 font-medium">Or continue with</span>
                <div className="flex-grow h-[1px] bg-[#e2e2e2]/60" />
              </div>

              {/* Social Logins */}
              <div className="grid grid-cols-2 gap-4">
                {/* Google Login */}
                <motion.button
                  whileHover={{ scale: 1.02, backgroundColor: "#f9f9f8" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleOAuth("Google")}
                  disabled={loading}
                  className="bg-white border border-[#e2e2e2] rounded-full py-2.5 px-4 flex items-center justify-center gap-2 text-[10px] font-sans font-semibold text-[#4d463c] transition-colors cursor-pointer"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                  </svg>
                  <span>Google</span>
                </motion.button>

                {/* Facebook Login */}
                <motion.button
                  whileHover={{ scale: 1.02, backgroundColor: "#f9f9f8" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleOAuth("Facebook")}
                  disabled={loading}
                  className="bg-white border border-[#e2e2e2] rounded-full py-2.5 px-4 flex items-center justify-center gap-2 text-[10px] font-sans font-semibold text-[#4d463c] transition-colors cursor-pointer"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[#1877F2]">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="currentColor"/>
                  </svg>
                  <span>Facebook</span>
                </motion.button>
              </div>
            </div>

            {/* Mode Switch Footer */}
            <div className="text-center mt-8 border-t border-[#e2e2e2]/60 pt-6">
              <span className="text-[10px] font-sans text-[#4d463c]/70 font-light">
                {mode === "login" 
                  ? "Don't have a sanctuary profile yet?" 
                  : "Already pledged your sanctuary vow?"}
              </span>
              <button
                onClick={() => setMode(mode === "login" ? "signup" : "login")}
                className="text-[10px] font-sans font-bold text-[#705b3a] hover:underline ml-1.5 focus:outline-none cursor-pointer"
              >
                {mode === "login" ? "Sign Up Now" : "Login Portal"}
              </button>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
