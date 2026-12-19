import { useEffect, useRef, useState, type FormEvent } from "react";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/manrope/latin-300.css";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import { RegulationAudit } from "@/components/RegulationAudit";
import { SynapseProvider } from "@/components/synapse/engine";
import { FieldCanvas } from "@/components/synapse/FieldCanvas";
import { NeuronCanvas } from "@/components/synapse/NeuronCanvas";
import { ScrollProgress } from "@/components/synapse/ScrollProgress";
import { SynapseFooter, SynapseHeader } from "@/components/synapse/SynapseChrome";
import {
  ClosingSection, EcosystemSection, HeroSection, OverviewSection, SovereigntySection, SpectrumSection, SystemCheckSection,
} from "@/components/synapse/sections";

export default function Home() {
  const [auditOpen, setAuditOpen] = useState(false);
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  const handleWaitlist = (e: FormEvent) => {
    e.preventDefault();
    if (waitlistEmail.trim()) setWaitlistSubmitted(true);
  };
  const openAudit = () => setAuditOpen(true);
  const toWaitlist = () => document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    document.documentElement.classList.add("synapse-page");
    const raf = requestAnimationFrame(() => el.classList.add("ready"));
    // scroll reveals: anything that enters the viewport switches `.on`
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add("on"); }),
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
    );
    el.querySelectorAll("section, .reveal, .fade, .concept, .orb, .eyebrow, .geo").forEach((n) => io.observe(n));
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.documentElement.classList.remove("synapse-page");
    };
  }, []);

  return (
    <SynapseProvider>
      <div ref={root} className="synapse">
        <FieldCanvas />
        <NeuronCanvas />
        <div className="grain" aria-hidden="true" />
        <div className="cols" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
        <ScrollProgress />
        <SynapseHeader />
        <RegulationAudit open={auditOpen} onOpenChange={setAuditOpen} />
        <main id="top">
          <HeroSection onSystemCheck={openAudit} onWaitlist={toWaitlist} />
          <SpectrumSection />
          <OverviewSection />
          <SystemCheckSection onSystemCheck={openAudit} />
          <SovereigntySection email={waitlistEmail} onEmail={setWaitlistEmail} submitted={waitlistSubmitted} onSubmit={handleWaitlist} />
          <EcosystemSection />
          <ClosingSection onSystemCheck={openAudit} onWaitlist={toWaitlist} />
        </main>
        <SynapseFooter />
      </div>
    </SynapseProvider>
  );
}
