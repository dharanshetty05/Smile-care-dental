"use client";

import { motion } from "framer-motion";
import { CalendarCheck, MessageCircle, MapPin, ShieldCheck, Clock, Smile } from "lucide-react";

// ─── Animation variants ───────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 },
  }),
};

const imageReveal = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.2 },
  },
};

// ─── Trust pills data ─────────────────────────────────────────────────────────
const trustPills = [
  { icon: Smile,       label: "500+ happy patients" },
  { icon: Clock,       label: "Same-day appointments" },
  { icon: ShieldCheck, label: "Gentle, pain-conscious care" },
];

// ─── Hero Section ─────────────────────────────────────────────────────────────
export default function Hero() {
  return (
    <>
      <section className="relative min-h-[92vh] flex items-center bg-[#F7F9F8] overflow-hidden">

        {/* Subtle background texture blob */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 w-[560px] h-[560px] rounded-full opacity-[0.07]"
          style={{
            background: "radial-gradient(circle at 60% 40%, #0D9488 0%, #134E4A 100%)",
          }}
        />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-16">

            {/* ── LEFT: Copy ───────────────────────────────────────────────── */}
            <div className="flex-1 max-w-xl">

              {/* Location badge */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 bg-teal-50 border border-teal-100 rounded-full px-3.5 py-1.5 mb-6"
              >
                <MapPin size={13} strokeWidth={2.2} />
                Rajajinagar, Bangalore
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={1}
                className="text-[2.6rem] sm:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.12] tracking-tight text-slate-900 mb-5"
                style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
              >
                Fix your dental issues<br className="hidden sm:block" />  before they{" "}
                <span className="relative inline-block text-teal-700">
                   get worse
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 200 12"
                    className="absolute -bottom-1 left-0 w-full"
                    fill="none"
                  >
                    <path
                      d="M2 8 C40 3, 100 10, 198 5"
                      stroke="#0D9488"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={2}
                className="text-[1.1rem] sm:text-lg text-slate-500 leading-relaxed mb-8 max-w-[42ch]"
              >
                Clear pricing, gentle treatment, and zero confusion 
                —{" "}
                <span className="text-slate-700 font-medium">so you can fix your dental issues without stress.</span>
              </motion.p>

              <p className="text-sm text-slate-500 mb-3">
  ✔ No hidden charges •  ✔ Trusted by 500+ patients
</p>

              {/* CTA buttons */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={3}
                className="flex flex-col sm:flex-row gap-3 mb-9"
              >
                <a
                  href="#book"
                  className="flex items-center justify-center gap-2.5 bg-teal-700 hover:bg-teal-800 active:scale-[0.98] text-white font-semibold text-base rounded-xl px-7 py-4 shadow-lg shadow-teal-700/25 transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-400"
                >
                  <CalendarCheck size={18} strokeWidth={2.2} />
                  Book Appointment in 30 Seconds
                </a>

                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 bg-white hover:bg-green-50 active:scale-[0.98] text-green-700 font-semibold text-base rounded-xl px-7 py-4 border-2 border-green-600 transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-400"
                >
                  <MessageCircle size={18} strokeWidth={2.2} />
                  Ask on WhatsApp (Quick Reply)
                </a>
              </motion.div>

              {/* Trust pills */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={4}
                className="flex flex-col sm:flex-row flex-wrap gap-3"
              >
                {trustPills.map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 text-sm text-slate-600 bg-white border border-slate-200 rounded-full px-4 py-2 shadow-sm"
                  >
                    <Icon size={14} className="text-teal-600" strokeWidth={2.2} />
                    {label}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* ── RIGHT: Image ──────────────────────────────────────────────── */}
            <motion.div
              variants={imageReveal}
              initial="hidden"
              animate="visible"
              className="hidden lg:block flex-shrink-0 w-[440px] xl:w-[480px]"
            >
              <div className="relative">
                {/* Decorative ring */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-3xl border-2 border-teal-100"
                />
                <img
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=900&q=80&auto=format&fit=crop"
                  alt="A dentist consulting with a patient in a calm, modern clinic"
                  width={480}
                  height={520}
                  className="relative z-10 w-full h-[480px] xl:h-[520px] object-cover rounded-2xl shadow-2xl shadow-slate-300/60"
                  loading="eager"
                />

                {/* Floating social-proof card */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.85, duration: 0.5, ease: "easeOut" }}
                  className="absolute -bottom-5 -left-6 z-20 bg-white rounded-2xl shadow-xl px-5 py-4 flex items-center gap-3 border border-slate-100"
                >
                  <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center flex-shrink-0">
                    <Smile size={20} className="text-teal-700" strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 leading-none mb-0.5">This month</p>
                    <p className="text-sm font-bold text-slate-800 leading-tight">
                      47 patients treated
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── STICKY FLOATING CTA BAR ──────────────────────────────────────── */}
      <StickyCTA />
    </>
  );
}

// ─── Sticky CTA Bar ───────────────────────────────────────────────────────────
function StickyCTA() {
  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 shadow-[0_-4px_24px_rgba(0,0,0,0.08)]"
    >
      <div className="flex gap-3 max-w-md mx-auto">
        <a
          href="#book"
          className="flex-1 flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-800 active:scale-[0.98] text-white font-semibold text-sm rounded-xl py-3.5 transition-all duration-150 shadow-md shadow-teal-700/20"
        >
          <CalendarCheck size={16} strokeWidth={2.3} />
          Book Appointment
        </a>
        <a
          href="https://wa.me/919999999999"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 active:scale-[0.98] text-white font-semibold text-sm rounded-xl py-3.5 transition-all duration-150 shadow-md shadow-green-600/20"
        >
          <MessageCircle size={16} strokeWidth={2.3} />
          WhatsApp Us
        </a>
      </div>
    </motion.div>
  );
}