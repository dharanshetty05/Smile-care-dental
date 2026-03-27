"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingUp, CalendarCheck, MessageCircle, AlertTriangle } from "lucide-react";

// ─── Pain escalation data ─────────────────────────────────────────────────────
const stages = [
  {
    stage: "Now",
    issue: "Small cavity",
    cost: "~₹800",
    pain: "None",
    time: "30 min",
    severity: 1,
    color: "#16A34A",
    bg: "#F0FDF4",
    border: "#86EFAC",
  },
  {
    stage: "3 months",
    issue: "Deeper cavity",
    cost: "~₹2,500",
    pain: "Mild",
    time: "1 session",
    severity: 2,
    color: "#D97706",
    bg: "#FFFBEB",
    border: "#FCD34D",
  },
  {
    stage: "6 months+",
    issue: "Root canal needed",
    cost: "~₹8,000",
    pain: "Significant",
    time: "2–3 sessions",
    severity: 3,
    color: "#BE123C",
    bg: "#FFF1F2",
    border: "#FECDD3",
  },
];

// ─── Severity dots ────────────────────────────────────────────────────────────
function SeverityDots({ level, color }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3].map((i) => (
        <span
          key={i}
          className="w-2.5 h-2.5 rounded-full transition-colors"
          style={{ backgroundColor: i <= level ? color : "#E2E8F0" }}
        />
      ))}
    </div>
  );
}

// ─── Stage card ───────────────────────────────────────────────────────────────
function StageCard({ item, index, isInView }) {
  const isLast = index === stages.length - 1;

  return (
    <div className="relative flex-1">
      {/* Connector arrow between cards (desktop) */}
      {!isLast && (
        <div className="hidden lg:flex absolute top-1/2 -right-3 z-20 -translate-y-1/2 items-center">
          <div className="w-6 h-[2px] bg-slate-300" />
          <svg width="8" height="12" viewBox="0 0 8 12" fill="none" className="text-slate-300">
            <path d="M1 1L7 6L1 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1], delay: 0.15 + index * 0.14 }}
        className="relative rounded-2xl border-2 p-5 sm:p-6 h-full flex flex-col transition-shadow duration-200 hover:shadow-lg"
        style={{ backgroundColor: item.bg, borderColor: item.border }}
      >
        {/* Stage label */}
        <div className="flex items-center justify-between mb-4">
          <span
            className="text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-full text-white"
            style={{ backgroundColor: item.color }}
          >
            {item.stage}
          </span>
          <SeverityDots level={item.severity} color={item.color} />
        </div>

        {/* Issue */}
        <p
          className="text-lg font-extrabold text-slate-900 mb-4 leading-snug"
          style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
        >
          {item.issue}
        </p>

        {/* Stats grid */}
        <div className="mt-auto grid grid-cols-3 gap-2">
          {[
            { label: "Cost", value: item.cost },
            { label: "Pain", value: item.pain },
            { label: "Time", value: item.time },
          ].map(({ label, value }) => (
            <div key={label} className="bg-white/70 rounded-xl px-2 py-2.5 text-center">
              <p className="text-[0.7rem] text-slate-400 font-medium uppercase tracking-wider leading-none mb-1">
                {label}
              </p>
              <p className="text-[0.88rem] font-bold text-slate-800 leading-tight">{value}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

// ─── Urgency Section ──────────────────────────────────────────────────────────
export function Urgency() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="relative bg-[#F7F9F8] py-20 sm:py-24 overflow-hidden">
      {/* Background blob */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full opacity-[0.06]"
        style={{ background: "radial-gradient(circle, #BE123C 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* ── Header ──────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-10"
        >
          {/* Eyebrow with warning icon */}
          <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-widest text-rose-600 uppercase mb-4">
            <AlertTriangle size={14} strokeWidth={2.5} />
            Don't Wait
          </span>

          <h2
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight mb-3"
            style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
          >
            Don't wait until{" "}
            <span className="text-rose-600">it becomes painful</span>
          </h2>
          <p className="text-[0.97rem] text-slate-500 leading-relaxed max-w-[52ch]">
            Most dental problems are silent at first. By the time it hurts, the
            treatment is already more complex — and more expensive. See what
            waiting actually costs.
          </p>

          <div className="mt-5 flex items-center gap-3">
            <div className="h-[3px] w-10 rounded-full bg-rose-400" />
            <div className="h-[3px] w-4 rounded-full bg-rose-200" />
          </div>
        </motion.div>

        {/* ── Escalation cards ────────────────────────────────────────────── */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 mb-10">
          {stages.map((item, i) => (
            <StageCard key={item.stage} item={item} index={i} isInView={isInView} />
          ))}
        </div>

        {/* ── Cost trend bar ────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.55, duration: 0.5 }}
          className="bg-white border border-slate-200 rounded-2xl px-6 py-5 mb-8"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <TrendingUp size={13} className="text-rose-500" />
              Cost goes up. Comfort goes down.
            </span>
            <span className="text-xs text-slate-400">The longer you wait →</span>
          </div>
          <div className="flex items-end gap-2 h-10">
            {[18, 42, 100].map((pct, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-t-lg"
                initial={{ height: 0, opacity: 0 }}
                animate={isInView ? { height: `${pct}%`, opacity: 1 } : {}}
                transition={{ delay: 0.65 + i * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  backgroundColor: stages[i].color,
                  opacity: 0.85,
                  height: `${pct}%`,
                }}
              />
            ))}
          </div>
          <div className="flex gap-2 mt-2">
            {stages.map((s) => (
              <p key={s.stage} className="flex-1 text-center text-[0.7rem] text-slate-400">
                {s.stage}
              </p>
            ))}
          </div>
        </motion.div>

        {/* ── Inline CTA nudge ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.72, duration: 0.45 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-rose-50 border border-rose-100 rounded-2xl px-6 py-5"
        >
          <p className="text-sm text-rose-800 font-medium leading-snug max-w-[44ch]">
            Early treatment is faster, less invasive, and costs a fraction of the price. Book today.
          </p>
          <a
            href="#book"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-700 active:scale-[0.97] text-white font-bold text-sm rounded-xl px-6 py-3.5 shadow-lg shadow-rose-600/20 transition-all duration-200"
          >
            <CalendarCheck size={15} strokeWidth={2.3} />
            Book Early, Save More
          </a>
        </motion.div>

      </div>
    </section>
  );
}