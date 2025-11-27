import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Collection", href: "#products" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-pastrify-cream/95 backdrop-blur-md shadow-sm py-4 border-b border-pastrify-brown/5"
            : "bg-transparent py-8"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a
            href="#"
            className="font-serif text-3xl font-bold tracking-tight text-pastrify-red"
          >
            {/* <img src={logo} /> */}
            Pastrify<span className="text-pastrify-brown">.</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-bold text-pastrify-brown hover:text-pastrify-red transition-colors tracking-[0.2em] uppercase"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#catalogue"
              className="border border-pastrify-red text-pastrify-red px-6 py-2 rounded-none text-xs font-bold uppercase tracking-[0.2em] hover:bg-pastrify-red hover:text-white transition-all duration-300"
            >
              Catalogue
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-pastrify-brown"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X size={28} strokeWidth={1} />
            ) : (
              <Menu size={28} strokeWidth={1} />
            )}
          </button>
        </div>
      </motion.header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-pastrify-cream flex flex-col items-center justify-center space-y-8 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-serif text-4xl text-pastrify-brown hover:text-pastrify-red"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#catalogue"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-8 text-pastrify-red text-lg font-serif italic underline underline-offset-4"
            >
              Download Catalogue
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
