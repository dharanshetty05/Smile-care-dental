"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, CalendarCheck, MessageCircle } from "lucide-react";

// ─── Testimonials data ────────────────────────────────────────────────────────
const testimonials = [
  {
    quote: "Very smooth experience. No pain at all and zero waiting time. Didn't expect a dental visit to be this stress-free.",
    name: "Priya S.",
    location: "Rajajinagar",
    treatment: "Teeth Cleaning",
    avatar: "PS",
    avatarBg: "#0D9488",
    stars: 5,
  },
  {
    quote: "Doctor explained everything clearly before starting. I actually understood what was happening — that made a huge difference.",
    name: "Rahul M.",
    location: "Vijayanagar",
    treatment: "Cavity Filling",
    avatar: "RM",
    avatarBg: "#0369A1",
    stars: 5,
  },
  {
    quote: "Finally found a clinic I can trust. No upselling, no pressure. Just honest advice and good treatment.",
    name: "Anitha K.",
    location: "Basaveshwara Nagar",
    treatment: "Root Canal",
    avatar: "AK",
    avatarBg: "#7C3AED",
    stars: 5,
  },
];

// ─── Star row ─────────────────────────────────────────────────────────────────
function Stars({ count = 5 }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="text-amber-400 fill-amber-400" strokeWidth={0} />
      ))}
    </div>
  );
}

// ─── Testimonial card ─────────────────────────────────────────────────────────
function TestimonialCard({ t, index, isInView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: index * 0.13 }}
      className="relative flex flex-col bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-sm hover:shadow-xl hover:border-teal-100 transition-all duration-300 group"
    >
      {/* Large quote mark — decorative */}
      <span
        aria-hidden="true"
        className="absolute top-4 right-5 text-7xl font-black text-teal-50 leading-none select-none pointer-events-none group-hover:text-teal-100 transition-colors duration-300"
        style={{ fontFamily: "Georgia, serif", lineHeight: 1 }}
      >
        "
      </span>

      {/* Stars */}
      <div className="mb-4">
        <Stars count={t.stars} />
      </div>

      {/* Quote */}
      <p className="relative z-10 text-[0.93rem] text-slate-700 leading-relaxed flex-1 mb-6">
        "{t.quote}"
      </p>

      {/* Divider */}
      <div className="h-px bg-slate-100 mb-5" />

      {/* Author row */}
      <div className="flex items-center gap-3">
        {/* Avatar initials */}
        <div
          className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-sm"
          style={{ backgroundColor: t.avatarBg }}
        >
          {t.avatar}
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-slate-800 leading-none mb-1">{t.name}</p>
          <p className="text-xs text-slate-400 truncate">{t.location}</p>
        </div>

        {/* Treatment tag */}
        <span className="flex-shrink-0 text-[0.72rem] font-semibold text-teal-700 bg-teal-50 border border-teal-100 rounded-full px-2.5 py-1">
          {t.treatment}
        </span>
      </div>
    </motion.div>
  );
}

// ─── Testimonials Section ─────────────────────────────────────────────────────
export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="relative bg-white py-20 sm:py-24 overflow-hidden">
      {/* Background dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(circle, #e2e8f0 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          opacity: 0.3,
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* ── Header ──────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-12"
        >
          <div>
            <span className="inline-block text-sm font-semibold tracking-widest text-teal-700 uppercase mb-3">
              Patient Stories
            </span>
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight"
              style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
            >
              What our patients{" "}
              <span className="text-teal-700">say about us</span>
            </h2>
            <div className="mt-5 flex items-center gap-3">
              <div className="h-[3px] w-10 rounded-full bg-teal-600" />
              <div className="h-[3px] w-4 rounded-full bg-teal-200" />
            </div>
          </div>

          {/* Aggregate rating — desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.45 }}
            className="hidden lg:flex items-center gap-4 bg-amber-50 border border-amber-100 rounded-2xl px-6 py-4"
          >
            <div className="text-center">
              <p
                className="text-4xl font-extrabold text-amber-500 leading-none"
                style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
              >
                4.9
              </p>
              <Stars count={5} />
              <p className="text-xs text-slate-400 mt-1">avg. rating</p>
            </div>
            <div className="w-px h-12 bg-amber-200" />
            <div className="text-center">
              <p className="text-2xl font-extrabold text-slate-800 leading-none">500+</p>
              <p className="text-xs text-slate-400 mt-1">happy patients</p>
            </div>
          </motion.div>
        </motion.div>

        {/* ── Cards ───────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} isInView={isInView} />
          ))}
        </div>

        {/* ── CTA strip ───────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.5, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 bg-slate-50 border border-slate-200 rounded-2xl px-7 py-6 text-center sm:text-left"
        >
          <p className="text-slate-700 font-medium text-[0.97rem]">
            Join 500+ patients who've made the switch to stress-free dental care.
          </p>
          <div className="flex gap-3 flex-shrink-0">
            <a
              href="#book"
              className="inline-flex items-center gap-2 bg-teal-700 hover:bg-teal-800 active:scale-[0.97] text-white font-semibold text-sm rounded-xl px-5 py-3 shadow-lg shadow-teal-700/20 transition-all duration-200"
            >
              <CalendarCheck size={15} strokeWidth={2.2} />
              Book Now
            </a>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white hover:bg-green-50 active:scale-[0.97] text-green-700 font-semibold text-sm rounded-xl px-5 py-3 border-2 border-green-600 transition-all duration-200"
            >
              <MessageCircle size={15} strokeWidth={2.2} />
              WhatsApp
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}