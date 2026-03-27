"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Zap, DollarSign, Clock, ChevronDown } from "lucide-react";
import { useState } from "react";

// ─── Objections data ──────────────────────────────────────────────────────────
const objections = [
  {
    icon: Zap,
    question: "Will it hurt?",
    answer:
      "We use modern, minimally invasive techniques and take time to ensure you're comfortable before starting. Most patients are surprised by how smooth the experience is.",
    accent: "#BE123C",
    bg: "#FFF1F2",
    border: "#FECDD3",
  },
  {
    icon: DollarSign,
    question: "How much will it cost?",
    answer:
      "We walk you through the full cost before we begin — clearly, in plain language. What we quote is what you pay. No hidden charges, no post-treatment billing surprises.",
    accent: "#0369A1",
    bg: "#F0F9FF",
    border: "#BAE6FD",
  },
  {
    icon: Clock,
    question: "Do I really need treatment now?",
    answer:
      "Small dental issues rarely fix themselves. Waiting often turns a ₹500 filling into a ₹5,000 root canal. Early treatment is almost always simpler, faster, and far cheaper.",
    accent: "#7C3AED",
    bg: "#F5F3FF",
    border: "#DDD6FE",
  },
];

// ─── Accordion card ───────────────────────────────────────────────────────────
function ObjectionCard({ item, index, isInView }) {
  const [open, setOpen] = useState(index === 0);
  const { icon: Icon, question, answer, accent, bg, border } = item;

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1], delay: index * 0.12 }}
      className="rounded-2xl border overflow-hidden transition-shadow duration-300"
      style={{ borderColor: open ? accent : border, boxShadow: open ? `0 4px 24px 0 ${accent}18` : "none" }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-4 px-6 py-5 text-left transition-colors duration-200"
        style={{ backgroundColor: open ? bg : "#fff" }}
        aria-expanded={open}
      >
        {/* Icon */}
        <span
          className="flex-shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-xl shadow-sm"
          style={{ backgroundColor: accent }}
        >
          <Icon size={18} color="#fff" strokeWidth={2} />
        </span>

        {/* Question */}
        <span
          className="flex-1 text-[1rem] font-bold text-slate-800"
          style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
        >
          {question}
        </span>

        {/* Chevron */}
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="flex-shrink-0"
        >
          <ChevronDown size={18} className="text-slate-400" strokeWidth={2.2} />
        </motion.span>
      </button>

      {/* Answer panel */}
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
        style={{ backgroundColor: bg }}
      >
        <p className="px-6 pb-5 pt-1 text-[0.92rem] text-slate-600 leading-relaxed border-t"
          style={{ borderColor: border }}>
          {answer}
        </p>
      </motion.div>
    </motion.div>
  );
}

// ─── Objections Section ───────────────────────────────────────────────────────
export function Objections() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="relative bg-[#F7F9F8] py-20 sm:py-24 overflow-hidden">
      {/* Faint radial blob */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[500px] h-[500px] opacity-[0.05] rounded-full"
        style={{ background: "radial-gradient(circle, #7C3AED 0%, transparent 70%)", transform: "translate(30%, -30%)" }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <span className="inline-block text-sm font-semibold tracking-widest text-teal-700 uppercase mb-3">
            Common Concerns
          </span>
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight"
            style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
          >
            Still unsure?{" "}
            <span className="text-teal-700">You're not alone.</span>
          </h2>
          <p className="mt-3 text-slate-500 text-[0.95rem] max-w-[48ch]">
            These are the three questions we hear most. Here's our honest answer to each.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <div className="h-[3px] w-10 rounded-full bg-teal-600" />
            <div className="h-[3px] w-4 rounded-full bg-teal-200" />
          </div>
        </motion.div>

        {/* Accordion cards */}
        <div className="flex flex-col gap-4">
          {objections.map((item, i) => (
            <ObjectionCard key={item.question} item={item} index={i} isInView={isInView} />
          ))}
        </div>

        {/* Bottom nudge */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.65, duration: 0.5 }}
          className="mt-8 text-center text-sm text-slate-400"
        >
          Have a different question?{" "}
          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-700 font-semibold underline underline-offset-2 hover:text-teal-800 transition-colors"
          >
            Ask us on WhatsApp →
          </a>
        </motion.p>
      </div>
    </section>
  );
}