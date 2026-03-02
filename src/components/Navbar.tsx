"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";
// Tema escuro sempre ativo; toggle removido
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "A Mazal", href: "#about" },
  { name: "Serviços", href: "#services" },
  { name: "Portfólio", href: "#portfolio" },
  { name: "Contato", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Força classe 'dark' na raiz
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-white shadow-none border-none"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between h-24 md:h-28">
          {/* Logo */}
          <div className="flex items-center justify-center w-full">
            <Image
              src="/logo-mazal.png"
              alt="Mazal Logo"
              width={300}
              height={300}
              className="object-contain mt-2"
            />
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10 w-full">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`px-4 py-2 text-sm font-semibold text-gray-700 hover:text-mazal-blue hover:bg-mazal-blue/5 rounded-lg transition-all duration-300 relative group${link.name === "A Mazal" ? " whitespace-nowrap" : ""}`}
              >
                {link.name}
                <span className="absolute -bottom-0.5 left-3 right-3 h-0.5 bg-gradient-to-r from-mazal-blue to-mazal-sky scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full" />
              </Link>
            ))}

            <div className="flex-1" />
            <Link
              href="#contact"
              className="px-6 py-3 bg-gradient-to-r from-mazal-orange to-orange-500 text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-mazal-orange/30 hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap"
            >
              Fale Conosco
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl bg-mazal-blue/5 hover:bg-mazal-blue/10 text-mazal-blue transition-all duration-300"
              aria-label="Toggle menu"
            >
              {isOpen ? <HiX className="w-6 h-6" /> : <HiMenuAlt3 className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-t border-mazal-blue/10 rounded-b-2xl"
          >
            <div className="px-6 py-8 space-y-2">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    href={link.href}
                    onClick={handleLinkClick}
                    className="block py-3 px-4 text-base font-medium text-mazal-blue hover:text-mazal-blue hover:bg-mazal-blue/5 rounded-xl transition-all duration-300"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.08 }}
                className="pt-4"
              >
                <Link
                  href="#contact"
                  onClick={handleLinkClick}
                  className="block w-full text-center py-4 bg-gradient-to-r from-mazal-orange to-orange-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-mazal-orange/30 transition-all duration-300"
                >
                  Fale Conosco
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
