"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CalendarCheck, MessageCircle, Phone, MapPin, Clock } from "lucide-react";

// ─── Contact options ──────────────────────────────────────────────────────────
const contactOptions = [
  {
    icon: CalendarCheck,
    label: "Book Online",
    sub: "Pick a slot instantly",
    href: "#book",
    style: "primary",
  },
  {
    icon: MessageCircle,
    label: "Chat on WhatsApp",
    sub: "We reply within minutes",
    href: "https://wa.me/919999999999",
    style: "whatsapp",
    external: true,
  },
  {
    icon: Phone,
    label: "Call Us",
    sub: "+91 99999 99999",
    href: "tel:+919999999999",
    style: "outline",
  },
];

// ─── Quick info pills ─────────────────────────────────────────────────────────
const infoPills = [
  { icon: MapPin,  text: "Rajajinagar, Bangalore" },
  { icon: Clock,   text: "Mon – Sat, 10 AM – 7 PM" },
  { icon: CalendarCheck, text: "Same-day slots available" },
];

// ─── FinalCTA Section ─────────────────────────────────────────────────────────
export function FinalCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section
      ref={ref}
      id="book"
      className="relative overflow-hidden py-20 sm:py-28"
    >
      {/* ── Rich gradient background ─────────────────────────────────────── */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background: "linear-gradient(135deg, #134E4A 0%, #0D9488 45%, #0E7490 100%)",
        }}
      />

      {/* Dot overlay */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        aria-hidden="true"
        style={{
          backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Large faint circle — depth element */}
      <div
        className="pointer-events-none absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full opacity-10 border-2 border-white"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-20 -left-20 w-[340px] h-[340px] rounded-full opacity-[0.07] border border-white"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 text-center">

        {/* ── Eyebrow ──────────────────────────────────────────────────────── */}
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="inline-block text-sm font-semibold tracking-widest text-teal-200 uppercase mb-5"
        >
          Ready to book?
        </motion.span>

        {/* ── Headline ─────────────────────────────────────────────────────── */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-4"
          style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
        >
          Book your visit{" "}
          <span className="relative inline-block">
            in minutes
            <svg
              aria-hidden="true"
              viewBox="0 0 200 12"
              className="absolute -bottom-1 left-0 w-full"
              fill="none"
            >
              <path
                d="M2 8 C40 3, 100 10, 198 5"
                stroke="rgba(255,255,255,0.4)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </motion.h2>

        {/* ── Subheadline ───────────────────────────────────────────────────── */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.18, duration: 0.5 }}
          className="text-teal-100 text-[1.05rem] leading-relaxed max-w-[42ch] mx-auto mb-10"
        >
          Call, WhatsApp, or book online — whatever's easiest for you.
          No forms, no friction.
        </motion.p>

        {/* ── CTA buttons ───────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.28, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          {contactOptions.map(({ icon: Icon, label, sub, href, style, external }) => {
            const base =
              "inline-flex flex-col items-center justify-center gap-0.5 w-full sm:w-auto min-w-[160px] rounded-2xl px-7 py-4 font-semibold transition-all duration-200 active:scale-[0.97] shadow-lg focus:outline-none focus-visible:ring-4";

            const styles = {
              primary:
                "bg-white text-teal-800 hover:bg-teal-50 shadow-white/20 focus-visible:ring-white/50",
              whatsapp:
                "bg-green-500 hover:bg-green-400 text-white shadow-green-900/30 focus-visible:ring-green-300",
              outline:
                "bg-transparent border-2 border-white/50 hover:border-white hover:bg-white/10 text-white focus-visible:ring-white/50",
            };

            return (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`${base} ${styles[style]}`}
              >
                <span className="flex items-center gap-2 text-[1rem]">
                  <Icon size={18} strokeWidth={2.2} />
                  {label}
                </span>
                <span className={`text-xs font-normal ${style === "primary" ? "text-teal-500" : "opacity-70"}`}>
                  {sub}
                </span>
              </a>
            );
          })}
        </motion.div>

        {/* ── Divider ───────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ delay: 0.42, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="h-px bg-white/15 max-w-xs mx-auto mb-8 origin-center"
        />

        {/* ── Info pills ────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 flex-wrap"
        >
          {infoPills.map(({ icon: Icon, text }) => (
            <span
              key={text}
              className="inline-flex items-center gap-2 text-sm text-teal-100/80 bg-white/10 border border-white/15 rounded-full px-4 py-2"
            >
              <Icon size={13} strokeWidth={2} className="text-teal-300 flex-shrink-0" />
              {text}
            </span>
          ))}
        </motion.div>

      </div>
    </section>
  );
}