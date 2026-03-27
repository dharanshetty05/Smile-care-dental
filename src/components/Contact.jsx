"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, MessageCircle, Clock, Navigation, ChevronRight } from "lucide-react";

// ─── Contact details ──────────────────────────────────────────────────────────
const contactItems = [
  {
    icon: MapPin,
    label: "Find us",
    value: "Rajajinagar, Bangalore",
    sub: "Near Circle, Karnataka 560010",
    href: "https://maps.google.com/?q=Rajajinagar+Bangalore",
    cta: "Get Directions",
    ctaIcon: Navigation,
    color: "#0D9488",
    bg: "#F0FDFA",
    border: "#99F6E4",
    external: true,
  },
  {
    icon: Phone,
    label: "Call us",
    value: "+91 98765 43210",
    sub: "Mon – Sat, 10 AM – 7 PM",
    href: "tel:+919876543210",
    cta: "Call Now",
    ctaIcon: ChevronRight,
    color: "#0369A1",
    bg: "#F0F9FF",
    border: "#BAE6FD",
    external: false,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat Instantly",
    sub: "We reply within minutes",
    href: "https://wa.me/919876543210",
    cta: "Open WhatsApp",
    ctaIcon: ChevronRight,
    color: "#16A34A",
    bg: "#F0FDF4",
    border: "#86EFAC",
    external: true,
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon – Sat",
    sub: "10:00 AM – 7:00 PM",
    href: null,
    cta: null,
    color: "#7C3AED",
    bg: "#F5F3FF",
    border: "#DDD6FE",
    external: false,
  },
];

// ─── Contact card ─────────────────────────────────────────────────────────────
function ContactCard({ item, index, isInView }) {
  const { icon: Icon, label, value, sub, href, cta, ctaIcon: CtaIcon, color, bg, border, external } = item;

  const inner = (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1], delay: index * 0.1 }}
      className={`relative flex flex-col rounded-2xl border-2 p-5 sm:p-6 h-full transition-all duration-300 ${href ? "hover:shadow-xl hover:-translate-y-1 cursor-pointer" : ""}`}
      style={{ backgroundColor: bg, borderColor: border }}
    >
      {/* Icon */}
      <div
        className="inline-flex items-center justify-center w-11 h-11 rounded-xl mb-4 shadow-sm"
        style={{ backgroundColor: color }}
      >
        <Icon size={20} color="#fff" strokeWidth={1.9} />
      </div>

      {/* Label */}
      <p className="text-[0.72rem] font-bold uppercase tracking-widest text-slate-400 mb-1">
        {label}
      </p>

      {/* Value */}
      <p
        className="text-[1.05rem] font-extrabold text-slate-900 leading-snug mb-1"
        style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
      >
        {value}
      </p>

      {/* Sub */}
      <p className="text-[0.82rem] text-slate-500 mb-4 flex-1">{sub}</p>

      {/* CTA inline link */}
      {cta && CtaIcon && (
        <span
          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider"
          style={{ color }}
        >
          {cta}
          <CtaIcon size={12} strokeWidth={2.5} />
        </span>
      )}
    </motion.div>
  );

  if (!href) return <div className="flex flex-col">{inner}</div>;

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex flex-col"
    >
      {inner}
    </a>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────────
export function Contact() {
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

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-lg mb-12"
        >
          <span className="inline-block text-sm font-semibold tracking-widest text-teal-700 uppercase mb-3">
            Visit Us
          </span>
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight"
            style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}
          >
            We're easy to{" "}
            <span className="text-teal-700">reach and ready to help</span>
          </h2>
          <div className="mt-5 flex items-center gap-3">
            <div className="h-[3px] w-10 rounded-full bg-teal-600" />
            <div className="h-[3px] w-4 rounded-full bg-teal-200" />
          </div>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {contactItems.map((item, i) => (
            <ContactCard key={item.label} item={item} index={i} isInView={isInView} />
          ))}
        </div>

        {/* Map embed placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.48, duration: 0.5 }}
          className="relative w-full h-52 sm:h-64 rounded-2xl overflow-hidden border border-slate-200 shadow-md"
        >
          <iframe
            title="SmileCare Dental Clinic Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.3785!2d77.5530!3d13.0052!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3d6d!2sRajajinagar%2C+Bengaluru!5e0!3m2!1sen!2sin!4v1"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(15%) contrast(1.05)" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          {/* Map overlay badge */}
          <div className="absolute bottom-3 left-3 bg-white rounded-xl shadow-lg px-4 py-2.5 flex items-center gap-2 border border-slate-100">
            <div className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-pulse" />
            <span className="text-xs font-semibold text-slate-700">SmileCare Dental · Rajajinagar</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}