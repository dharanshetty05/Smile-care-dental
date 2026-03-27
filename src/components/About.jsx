"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Award, Users, CalendarCheck, MessageCircle, Quote } from "lucide-react";

// ─── Credential pills ─────────────────────────────────────────────────────────
const credentials = [
  { icon: GraduationCap, label: "BDS — Rajiv Gandhi University" },
  { icon: Award,         label: "8+ years clinical experience" },
  { icon: Users,         label: "500+ patients treated" },
];

// ─── Stat counters ────────────────────────────────────────────────────────────
const stats = [
  { value: "8+",   label: "Years\nExperience" },
  { value: "500+", label: "Happy\nPatients" },
  { value: "6",    label: "Services\nOffered" },
  { value: "4.9★", label: "Patient\nRating" },
];

// ─── Animation variants ───────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 },
  }),
};

// ─── Main Section ─────────────────────────────────────────────────────────────
export default function About() {
  const sectionRef = useRef(null);
  const isInView   = useInView(sectionRef, { once: true, margin: "-70px" });

  return (
    <section
      ref={sectionRef}
      className="relative bg-white py-20 sm:py-24 overflow-hidden"
    >
      {/* ── Decorative background elements ─────────────────────────────── */}
      {/* Right-side teal arch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-full w-[45%] hidden lg:block"
        style={{
          background:
            "linear-gradient(160deg, #F0FDFA 0%, #CCFBF1 50%, #F0FDFA 100%)",
          clipPath: "ellipse(90% 85% at 95% 50%)",
        }}
      />
      {/* Dot texture on arch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-full w-[45%] hidden lg:block opacity-40"
        style={{
          backgroundImage: "radial-gradient(circle, #99F6E4 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          clipPath: "ellipse(90% 85% at 95% 50%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-center gap-14 lg:gap-20">

          {/* ── LEFT: Doctor image column ──────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex-shrink-0 flex flex-col items-center lg:items-start"
          >
            <div className="relative">
              {/* Offset frame */}
              <div
                className="absolute -top-3 -left-3 w-full h-full rounded-2xl border-2 border-teal-200"
                aria-hidden="true"
              />

              {/* Doctor photo */}
              <div className="relative z-10 w-[280px] sm:w-[300px] lg:w-[320px] h-[360px] sm:h-[380px] lg:h-[400px] rounded-2xl overflow-hidden shadow-2xl shadow-slate-200/80">
                <img
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=640&q=80&auto=format&fit=crop&crop=face"
                  alt="Dr. Arjun Mehta — General & Cosmetic Dentist at SmileCare"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
                {/* Subtle vignette overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(13,148,136,0.18) 0%, transparent 45%)",
                  }}
                  aria-hidden="true"
                />
              </div>

              {/* Floating name card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.7, duration: 0.45, ease: "easeOut" }}
                className="absolute -bottom-5 -right-4 z-20 bg-teal-700 text-white rounded-xl px-5 py-3.5 shadow-xl"
              >
                <p className="text-xs font-semibold text-teal-200 tracking-wider uppercase leading-none mb-1">
                  General & Cosmetic
                </p>
                <p
                  className="text-base font-bold leading-tight"
                  style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
                >
                  Dr. Arjun Mehta
                </p>
              </motion.div>
            </div>

            {/* Stats row — below image, mobile only */}
            <div className="mt-12 grid grid-cols-4 gap-3 w-full lg:hidden">
              {stats.map(({ value, label }) => (
                <div key={value} className="flex flex-col items-center text-center">
                  <span className="text-lg font-extrabold text-teal-700 leading-none">{value}</span>
                  <span className="text-[0.65rem] text-slate-400 leading-tight mt-1 whitespace-pre-line">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT: Copy column ─────────────────────────────────────────── */}
          <div className="flex-1 min-w-0">

            {/* Eyebrow */}
            <motion.span
              variants={fadeUp}
              custom={0}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="inline-block text-sm font-semibold tracking-widest text-teal-700 uppercase mb-4"
            >
              Meet your dentist
            </motion.span>

            {/* Heading */}
            <motion.h2
              variants={fadeUp}
              custom={1}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight mb-6"
              style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
            >
              Practical, honest care —{" "}
              <span className="text-teal-700">from someone who listens</span>
            </motion.h2>

            {/* Pull quote */}
            <motion.div
              variants={fadeUp}
              custom={2}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="relative bg-teal-50 border-l-4 border-teal-500 rounded-r-xl px-5 py-4 mb-7"
            >
              <Quote
                size={18}
                className="text-teal-400 absolute top-3 right-4 opacity-50"
                aria-hidden="true"
              />
              <p className="text-[0.97rem] text-slate-700 leading-relaxed italic">
                "Every treatment is explained clearly — so you always know what's
                being done and why. No guesswork, no surprises."
              </p>
            </motion.div>

            {/* Body copy */}
            <motion.p
              variants={fadeUp}
              custom={3}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="text-[0.95rem] text-slate-500 leading-relaxed mb-8"
            >
              With over 8 years of experience in general and cosmetic dentistry,
              Dr. Mehta's approach is rooted in one belief: a well-informed
              patient is a comfortable patient. He takes time to understand your
              concerns before recommending any treatment.
            </motion.p>

            {/* Credentials */}
            <motion.ul
              variants={fadeUp}
              custom={4}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="flex flex-col gap-3 mb-9"
            >
              {credentials.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3">
                  <span className="flex-shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-teal-100">
                    <Icon size={15} className="text-teal-700" strokeWidth={2.2} />
                  </span>
                  <span className="text-sm text-slate-600 font-medium">{label}</span>
                </li>
              ))}
            </motion.ul>

            {/* Stats row — desktop */}
            <motion.div
              variants={fadeUp}
              custom={5}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="hidden lg:grid grid-cols-4 gap-4 mb-9 p-5 bg-slate-50 rounded-2xl border border-slate-100"
            >
              {stats.map(({ value, label }) => (
                <div key={value} className="flex flex-col items-center text-center">
                  <span
                    className="text-2xl font-extrabold text-teal-700 leading-none"
                    style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
                  >
                    {value}
                  </span>
                  <span className="text-[0.72rem] text-slate-400 leading-tight mt-1.5 whitespace-pre-line">
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              variants={fadeUp}
              custom={6}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="flex flex-col sm:flex-row gap-3"
            >
              <a
                href="#book"
                className="inline-flex items-center justify-center gap-2.5 bg-teal-700 hover:bg-teal-800 active:scale-[0.98] text-white font-semibold text-sm rounded-xl px-6 py-3.5 shadow-lg shadow-teal-700/20 transition-all duration-200"
              >
                <CalendarCheck size={16} strokeWidth={2.2} />
                Book with Dr. Mehta
              </a>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-green-50 active:scale-[0.98] text-green-700 font-semibold text-sm rounded-xl px-6 py-3.5 border-2 border-green-600 transition-all duration-200"
              >
                <MessageCircle size={16} strokeWidth={2.2} />
                Ask a Question First
              </a>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}