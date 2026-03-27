"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sparkles, Zap, Activity, Sun, AlignCenter, Anchor, CalendarCheck, ArrowRight } from "lucide-react";

// ─── Services data ────────────────────────────────────────────────────────────
const services = [
  {
    icon: Sparkles,
    name: "Teeth Cleaning & Polishing",
    tagline: "Brighter teeth in one visit",
    desc: "Professional scaling and polishing to remove plaque, tartar, and surface stains.",
    duration: "45–60 min",
    popular: false,
    color: "#0D9488",
    lightBg: "#F0FDFA",
  },
  {
    icon: Zap,
    name: "Cavity Fillings",
    tagline: "Painless. Tooth-coloured.",
    desc: "Natural-looking composite fillings that blend seamlessly with your teeth.",
    duration: "30–45 min",
    popular: true,
    color: "#0369A1",
    lightBg: "#F0F9FF",
  },
  {
    icon: Activity,
    name: "Root Canal Treatment",
    tagline: "Save your tooth. End the pain.",
    desc: "Modern RCT techniques that are far more comfortable than their reputation suggests.",
    duration: "1–2 sessions",
    popular: false,
    color: "#BE123C",
    lightBg: "#FFF1F2",
  },
  {
    icon: Sun,
    name: "Teeth Whitening",
    tagline: "Noticeably whiter in an hour",
    desc: "Safe, clinic-grade whitening for a confident, natural-looking result.",
    duration: "60–90 min",
    popular: false,
    color: "#B45309",
    lightBg: "#FFFBEB",
  },
  {
    icon: AlignCenter,
    name: "Braces & Clear Aligners",
    tagline: "Straight teeth, your way",
    desc: "Traditional braces or near-invisible aligners — we'll help you pick the right fit.",
    duration: "Ongoing treatment",
    popular: false,
    color: "#7C3AED",
    lightBg: "#F5F3FF",
  },
  {
    icon: Anchor,
    name: "Dental Implants",
    tagline: "Permanent. Natural-looking.",
    desc: "Replace missing teeth with implants that look, feel, and function like your own.",
    duration: "Multi-stage",
    popular: false,
    color: "#065F46",
    lightBg: "#ECFDF5",
  },
];

// ─── Animation variants ───────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1], delay: i * 0.09 },
  }),
};

// ─── Service Card ─────────────────────────────────────────────────────────────
function ServiceCard({ service, index, isInView }) {
  const { icon: Icon, name, tagline, desc, duration, popular, color, lightBg } = service;

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      whileHover={{ y: -5, transition: { duration: 0.2, ease: "easeOut" } }}
      className="group relative flex flex-col bg-white rounded-2xl border border-slate-200/80 p-6 hover:border-transparent hover:shadow-2xl hover:shadow-slate-200/80 transition-all duration-300 overflow-hidden"
    >
      {/* Popular badge */}
      {popular && (
        <span
          className="absolute top-4 right-4 text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full text-white"
          style={{ backgroundColor: color }}
        >
          Most Popular
        </span>
      )}

      {/* Hover background wash */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
        style={{ backgroundColor: lightBg }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col h-full">
        {/* Icon */}
        <div
          className="inline-flex items-center justify-center w-11 h-11 rounded-xl mb-4 shadow-sm transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundColor: color }}
        >
          <Icon size={20} color="#fff" strokeWidth={1.8} />
        </div>

        {/* Name + tagline */}
        <h3
          className="text-[1.05rem] font-bold text-slate-900 leading-snug mb-1"
          style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
        >
          {name}
        </h3>
        <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color }}>
          {tagline}
        </p>

        {/* Description */}
        <p className="text-[0.88rem] text-slate-500 leading-relaxed flex-1 mb-4">
          {desc}
        </p>

        {/* Footer: duration + arrow */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <span className="text-[0.78rem] text-slate-400 font-medium">
            ⏱ {duration}
          </span>
          <span
            className="inline-flex items-center gap-1 text-[0.8rem] font-semibold opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-1 group-hover:translate-x-0"
            style={{ color }}
          >
            Book this <ArrowRight size={13} strokeWidth={2.5} />
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────
export default function Services() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#F7F9F8] py-20 sm:py-24 overflow-hidden"
    >
      {/* Decorative top-left blob */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 w-[420px] h-[420px] rounded-full opacity-[0.06]"
        style={{
          background: "radial-gradient(circle, #0D9488 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* ── Section header ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12"
        >
          <div className="max-w-lg">
            <span className="inline-block text-sm font-semibold tracking-widest text-teal-700 uppercase mb-3">
              Our Services
            </span>
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight"
              style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
            >
              Complete dental care,{" "}
              <span className="text-teal-700">all in one place</span>
            </h2>
            <div className="mt-5 flex items-center gap-3">
              <div className="h-[3px] w-10 rounded-full bg-teal-600" />
              <div className="h-[3px] w-4 rounded-full bg-teal-200" />
            </div>
          </div>

          {/* Desktop CTA — top right */}
          <a
            href="#book"
            className="hidden lg:inline-flex items-center gap-2.5 bg-teal-700 hover:bg-teal-800 active:scale-[0.98] text-white font-semibold text-sm rounded-xl px-6 py-3.5 shadow-lg shadow-teal-700/20 transition-all duration-200 self-end"
          >
            <CalendarCheck size={16} strokeWidth={2.2} />
            Book a Consultation
          </a>
        </motion.div>

        {/* ── Services grid ───────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <ServiceCard
              key={service.name}
              service={service}
              index={i}
              isInView={isInView}
            />
          ))}
        </div>

        {/* ── Bottom CTA strip — the "not sure" nudge ─────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.65, duration: 0.5, ease: "easeOut" }}
          className="mt-10 relative rounded-2xl overflow-hidden"
        >
          {/* Gradient background */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(120deg, #134E4A 0%, #0D9488 60%, #0E7490 100%)",
            }}
            aria-hidden="true"
          />

          {/* Subtle pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(circle, #ffffff 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 px-7 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <p
                className="text-white text-lg font-bold leading-snug mb-1"
                style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
              >
                Not sure what you need?
              </p>
              <p className="text-teal-100 text-sm leading-relaxed max-w-[42ch]">
                Book a quick consultation and our dentist will guide you — no pressure, no commitment.
              </p>
            </div>
            <a
              href="#book"
              className="flex-shrink-0 inline-flex items-center gap-2.5 bg-white text-teal-800 font-bold text-sm rounded-xl px-6 py-3.5 hover:bg-teal-50 active:scale-[0.97] transition-all duration-150 shadow-xl"
            >
              <CalendarCheck size={16} strokeWidth={2.3} />
              Book a Consultation
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}