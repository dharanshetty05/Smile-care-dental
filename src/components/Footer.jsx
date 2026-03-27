"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, MessageCircle, CalendarCheck, Heart } from "lucide-react";

// ─── Quick links ──────────────────────────────────────────────────────────────
const navLinks = [
  { label: "Services",     href: "#services" },
  { label: "About",        href: "#about" },
  { label: "Why Us",       href: "#why" },
  { label: "Patient FAQs", href: "#faq" },
  { label: "Contact",      href: "#contact" },
];

const serviceLinks = [
  "Teeth Cleaning",
  "Cavity Fillings",
  "Root Canal",
  "Teeth Whitening",
  "Braces & Aligners",
  "Dental Implants",
];

// ─── Footer ───────────────────────────────────────────────────────────────────
export function Footer() {
  return (
    <footer className="relative bg-slate-900 text-slate-300 overflow-hidden">

      {/* Subtle teal glow — top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #0D9488 50%, transparent)" }}
      />

      {/* Faint radial blob */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[500px] h-[500px] opacity-[0.04] rounded-full"
        style={{ background: "radial-gradient(circle, #0D9488 0%, transparent 70%)", transform: "translate(30%, 30%)" }}
      />

      {/* ── Main footer body ─────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">

          {/* ── Col 1: Brand ─────────────────────────────────────────────── */}
          <div className="sm:col-span-2 lg:col-span-1">
            {/* Wordmark */}
            <div className="flex items-center gap-2.5 mb-4">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-teal-600 shadow-lg shadow-teal-900/40">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
                  <path
                    d="M12 3C9.5 3 7.5 4.5 7 7C6.5 4.5 4.5 3 3 3C1 3 0 5 0 7C0 12 6 17 7 21H17C18 17 24 12 24 7C24 5 23 3 21 3C19.5 3 17.5 4.5 17 7C16.5 4.5 14.5 3 12 3Z"
                    fill="white"
                    opacity="0.9"
                  />
                </svg>
              </span>
              <span
                className="text-xl font-extrabold text-white"
                style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
              >
                SmileCare
              </span>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-[28ch]">
              Modern, patient-first dental care in the heart of Rajajinagar, Bangalore.
            </p>

            {/* Contact mini-stack */}
            <ul className="flex flex-col gap-2.5">
              {[
                { icon: MapPin,        text: "Rajajinagar, Bangalore" },
                { icon: Phone,        text: "+91 98765 43210", href: "tel:+919876543210" },
                { icon: MessageCircle, text: "WhatsApp Available", href: "https://wa.me/919876543210" },
              ].map(({ icon: Icon, text, href }) =>
                href ? (
                  <li key={text}>
                    <a
                      href={href}
                      className="inline-flex items-center gap-2.5 text-sm text-slate-400 hover:text-teal-400 transition-colors duration-150 group"
                    >
                      <Icon size={14} strokeWidth={2} className="text-teal-600 flex-shrink-0 group-hover:text-teal-400" />
                      {text}
                    </a>
                  </li>
                ) : (
                  <li key={text} className="flex items-center gap-2.5 text-sm text-slate-400">
                    <Icon size={14} strokeWidth={2} className="text-teal-600 flex-shrink-0" />
                    {text}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* ── Col 2: Quick links ───────────────────────────────────────── */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-5">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm text-slate-400 hover:text-teal-400 transition-colors duration-150"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Services ──────────────────────────────────────────── */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-5">
              Treatments
            </h3>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm text-slate-400 hover:text-teal-400 transition-colors duration-150"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 4: CTA block ─────────────────────────────────────────── */}
          <div className="flex flex-col">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-5">
              Book an Appointment
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              Same-day slots available. Walk-ins welcome.
            </p>
            <div className="flex flex-col gap-3 mt-auto">
              <a
                href="#book"
                className="inline-flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-600 active:scale-[0.97] text-white font-semibold text-sm rounded-xl px-5 py-3 transition-all duration-200 shadow-lg shadow-teal-900/30"
              >
                <CalendarCheck size={15} strokeWidth={2.2} />
                Book Appointment
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-green-900/20 active:scale-[0.97] text-green-400 font-semibold text-sm rounded-xl px-5 py-3 border border-green-700/50 hover:border-green-600 transition-all duration-200"
              >
                <MessageCircle size={15} strokeWidth={2.2} />
                WhatsApp Us
              </a>
            </div>
          </div>

        </div>

        {/* ── Divider ──────────────────────────────────────────────────────── */}
        <div className="h-px bg-slate-800 mb-7" />

        {/* ── Bottom bar ───────────────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} SmileCare Dental Clinic · Rajajinagar, Bangalore.
            All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Made with{" "}
            <Heart size={11} className="text-rose-500 fill-rose-500" />
            {" "}for stress-free dental care
          </p>
        </div>
      </div>
    </footer>
  );
}