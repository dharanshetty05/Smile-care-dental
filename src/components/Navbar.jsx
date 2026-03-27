"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* LOGO */}
          <div className="font-semibold text-lg text-gray-800">
            SmileCare Dental
            <div className="text-xs text-gray-500">
              Rajajinagar, Bangalore
            </div>
          </div>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
            <a href="#services" className="hover:text-teal-600">
              Services
            </a>
            <a href="#about" className="hover:text-teal-600">
              About
            </a>
            <a href="#reviews" className="hover:text-teal-600">
              Reviews
            </a>
            <a href="#contact" className="hover:text-teal-600">
              Contact
            </a>
          </nav>

          {/* DESKTOP CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 text-sm px-4 py-2 border rounded-lg hover:bg-gray-50"
            >
              <Phone size={16} />
              Call
            </a>

            <a
              href="#booking"
              className="flex items-center gap-2 text-sm px-5 py-2.5 bg-teal-600 text-white rounded-lg shadow-sm hover:bg-teal-700"
            >
              <Calendar size={16} />
              Book Now
            </a>
          </div>

          {/* MOBILE RIGHT */}
          <div className="flex items-center gap-3 md:hidden">
            <a
              href="tel:+919876543210"
              className="p-2 rounded-lg border"
            >
              <Phone size={18} />
            </a>

            <button onClick={() => setIsOpen(true)}>
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 bg-white z-50 flex flex-col"
          >
            {/* TOP */}
            <div className="flex justify-between items-center px-4 py-4 border-b">
              <div className="font-semibold text-lg">
                SmileCare Dental
              </div>
              <button onClick={() => setIsOpen(false)}>
                <X size={24} />
              </button>
            </div>

            {/* LINKS */}
            <div className="flex flex-col gap-6 px-6 py-8 text-lg">
              <a href="#services">Services</a>
              <a href="#about">About</a>
              <a href="#reviews">Reviews</a>
              <a href="#contact">Contact</a>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}