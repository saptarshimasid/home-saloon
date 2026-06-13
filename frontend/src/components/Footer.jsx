"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const footerLinks = [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms of Service", href: "/terms-of-service" },
    { name: "Service Areas", href: "/service-areas" },
    { name: "Contact Us", href: "/contact" },
    { name: "Careers", href: "/careers" },
  ];

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.06 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 0.8,
      y: 0,
      transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] },
    },
  };

  return (
    <footer className="bg-[#f3f4f3]/80 border-t border-[#e2e2e2]/30 w-full relative overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-[#cdb38b]/5 rounded-full blur-[60px] pointer-events-none" />

      <div className="flex flex-col md:flex-row justify-between items-center py-14 px-8 md:px-16 max-w-7xl mx-auto gap-8 relative">
        
        {/* Brand Logo & Copyright */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
          className="flex flex-col items-center md:items-start gap-3"
        >
          <span className="font-serif text-xl font-semibold tracking-tight text-[#705b3a]">
            LUXE SALON
          </span>
          <span className="font-sans text-[11px] text-[#4d463c]/60 uppercase tracking-widest">
            © 2026 LUXE SALON. ALL RIGHTS RESERVED.
          </span>
        </motion.div>

        {/* Animated Navigation Footer Links */}
        <motion.nav
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-x-8 gap-y-3"
        >
          {footerLinks.map((link) => (
            <motion.div key={link.name} variants={itemVariants}>
              <Link
                href={link.href}
                className={`relative text-xs font-semibold uppercase tracking-widest transition-all duration-300 py-1 ${
                  pathname === link.href ? "text-[#705b3a]" : "text-[#4d463c] hover:text-[#705b3a] opacity-80 hover:opacity-100 underline-draw"
                }`}
              >
                {link.name}
                {pathname === link.href && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#705b3a]" />
                )}
              </Link>
            </motion.div>
          ))}
        </motion.nav>
      </div>
    </footer>
  );
}
