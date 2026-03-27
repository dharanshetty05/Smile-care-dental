"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageSquare, Tag, Heart, Timer } from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────
const reasons = [
  {
    icon: MessageSquare,
    title: "Clear Communication",
    body: "We explain every step in simple language before starting — no medical jargon, no surprises.",
    accent: "#0D9488", // teal
    bg: "#F0FDFA",
    border: "#99F6E4",
    number: "01",
  },
  {
    icon: Tag,
    title: "No Surprise Pricing",
    body: "You'll know the full cost upfront. What we quote is what you pay — nothing more.",
    accent: "#0369A1", // sky
    bg: "#F0F9FF",
    border: "#BAE6FD",
    number: "02",
  },
  {
    icon: Heart,
    title: "Comfort-First Approach",
    body: "Every treatment is designed to be as gentle as possible. Your comfort isn't an afterthought.",
    accent: "#BE123C", // rose
    bg: "#FFF1F2",
    border: "#FECDD3",
    number: "03",
  },
  {
    icon: Timer,
    title: "On-Time, Every Time",
    body: "We respect your schedule. No long waits, no double-booking. Your appointment slot is yours.",
    accent: "#7C3AED", // violet
    bg: "#F5F3FF",
    border: "#DDD6FE",
    number: "04",
  },
];

// ─── Animation variants ───────────────────────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

// ─── Card Component ───────────────────────────────────────────────────────────
function ReasonCard({ icon: Icon, title, body, accent, bg, border, number }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -4, transition: { duration: 0.22, ease: "easeOut" } }}
      className="relative flex flex-col rounded-2xl p-6 sm:p-7 border transition-shadow duration-300 hover:shadow-xl"
      style={{
        backgroundColor: bg,
        borderColor: border,
      }}
    >
      {/* Ghost number — decorative */}
      <span
        className="absolute top-4 right-5 text-6xl font-black leading-none select-none pointer-events-none"
        style={{ color: accent, opacity: 0.07 }}
        aria-hidden="true"
      >
        {number}
      </span>

      {/* Icon pill */}
      <div
        className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-5 shadow-sm"
        style={{ backgroundColor: accent }}
      >
        <Icon size={22} color="#fff" strokeWidth={2} />
      </div>

      {/* Title */}
      <h3
        className="text-[1.1rem] font-bold text-slate-900 mb-2 leading-snug"
        style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
      >
        {title}
      </h3>

      {/* Body */}
      <p className="text-[0.93rem] text-slate-500 leading-relaxed">
        {body}
      </p>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-6 right-6 h-[3px] rounded-full opacity-40"
        style={{ backgroundColor: accent }}
      />
    </motion.div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────
export default function WhyChoose() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      className="relative bg-white py-20 sm:py-24 overflow-hidden"
    >
      {/* Subtle background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, #e2e8f0 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          opacity: 0.35,
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* ── Section header ─────────────────────────────────────────────── */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-xl mb-14"
        >
          {/* Eyebrow */}
          <span className="inline-block text-sm font-semibold tracking-widest text-teal-700 uppercase mb-3">
            Why choose us
          </span>

          <h2
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight"
            style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
          >
            Why patients trust us{" "}
            <span className="text-teal-700">with their smile</span>
          </h2>

          {/* Divider */}
          <div className="mt-5 flex items-center gap-3">
            <div className="h-[3px] w-10 rounded-full bg-teal-600" />
            <div className="h-[3px] w-4 rounded-full bg-teal-200" />
          </div>
        </motion.div>

        {/* ── Cards grid ─────────────────────────────────────────────────── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6"
        >
          {reasons.map((reason) => (
            <ReasonCard key={reason.number} {...reason} />
          ))}
        </motion.div>

        {/* ── Bottom reassurance strip ────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.5, ease: "easeOut" }}
          className="mt-12 rounded-2xl bg-teal-700 px-7 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <p className="text-white text-[0.97rem] font-medium leading-snug max-w-[38ch]">
            Still unsure? Chat with us on WhatsApp — no pressure, no commitment.
          </p>
          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-white text-teal-800 font-semibold text-sm rounded-xl px-5 py-3 hover:bg-teal-50 active:scale-[0.97] transition-all duration-150 shadow-md"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-4 h-4 text-green-600"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.528 5.845L.057 23.168a.5.5 0 0 0 .61.61l5.323-1.471A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.804 9.804 0 0 1-4.99-1.364l-.357-.213-3.707 1.024 1.025-3.707-.213-.357A9.804 9.804 0 0 1 2.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
            </svg>
            Ask Us Anything
          </a>
        </motion.div>

      </div>
    </section>
  );
}