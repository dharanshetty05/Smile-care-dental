import Services from "@/components/Service";
import Hero from "../components/Hero"
import WhyChoose from "../components/WhyChoose"
import About from "@/components/About";
import { Objections } from "@/components/Objections";
import { Testimonials } from "@/components/Testimonials";
import { Urgency } from "@/components/Urgency";
import { FinalCTA } from "@/components/FinalCTA";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import Navbar from "@/components/Navbar";
import FloatingWhatsapp from "@/components/FloatingWhatsapp";

export default function Home() {
  return (
        <main className="antialiased">
        <Navbar />
      {/* 1 — Hero */}
      <Hero />
 
      {/* 2 — Why choose us */}
      <section id="why">
        <WhyChoose />
      </section>
 
      {/* 3 — Services */}
      <section id="services">
        <Services />
      </section>
 
      {/* 4 — About / Doctor */}
      <section id="about">
        <About />
      </section>
 
      {/* 5 — Objection handling */}
      <Objections />
 
      {/* 6 — Social proof */}
      <section id="faq">
        <Testimonials />
      </section>
 
      {/* 7 — Urgency */}
      <Urgency />
 
      {/* 8 — Final CTA (id="book" is inside FinalCTA) */}
      <FinalCTA />
 
      {/* 9 — Contact */}
      <section id="contact">
        <Contact />
      </section>
 
      {/* 10 — Footer */}
      <Footer />

      <FloatingWhatsapp />
    </main>
  );
}
