import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { RegulationAudit } from "@/components/RegulationAudit";
import { ToleranceGraphic } from "@/components/ToleranceGraphic";
import { Link } from "react-router-dom";
import { Lock, ArrowRight, FileText, ShieldCheck } from "lucide-react";

const shieldEssays = [
  {
    title: "Discernment vs. Reaction",
    subtitle: "Why regulation—not information—is the real advantage.",
    slug: "discernment-vs-reaction",
  },
  {
    title: "The Three Lives",
    subtitle: "Why your private internal world dictates public success.",
    slug: "the-three-lives",
  },
  {
    title: "Neural Sovereignty",
    subtitle: "Owning attention in an AI-accelerated world.",
    slug: "neural-sovereignty",
  },
];

export default function Home() {
  const [auditOpen, setAuditOpen] = useState(false);
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false);

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (waitlistEmail.trim()) setWaitlistSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <RegulationAudit open={auditOpen} onOpenChange={setAuditOpen} />

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Ambient glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-primary/3 blur-3xl pointer-events-none" />

        <div className="container relative z-10 mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-10">
            <div className="space-y-6 animate-fade-up">
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-foreground">
                The Decentralized Psychological
                <br />
                Operating System.
                <br />
                <span className="text-gradient">Waking Up to Neural Sovereignty.</span>
              </h1>
              <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                A future-tech system for attention, regulation, and human coherence in the AI era.
              </p>
            </div>

            <div className="animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <Button
                size="lg"
                className="rounded-full shadow-lg text-base px-10 py-6 glow-border bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => setAuditOpen(true)}
              >
                INITIATE NEURAL SOVEREIGNTY
              </Button>
              <p className="text-xs text-muted-foreground mt-4 tracking-wide">
                Run a 60-second System Check. No noise. No extraction.
              </p>
            </div>

            <div className="animate-fade-up pt-8" style={{ animationDelay: "0.4s" }}>
              <ToleranceGraphic />
            </div>
          </div>
        </div>
      </section>

      {/* ─── SYSTEM CHECK INTRO ─── */}
      <section className="py-28 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center glass-card rounded-2xl p-12 space-y-6">
            <p className="text-xs uppercase tracking-[0.2em] text-primary/60">Stage 1 — System Check</p>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
              Most people are running on outdated internal software.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Run a System Check to see where you stand. Three high-signal questions. Sixty seconds. 
              No accounts, no noise—your data remains yours.
            </p>
            <Button
              onClick={() => setAuditOpen(true)}
              className="rounded-full px-8 glow-border"
            >
              Start the System Check
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* ─── THE GLASS VAULT ─── */}
      <section className="py-28 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="w-14 h-14 rounded-full bg-primary/10 glow-border flex items-center justify-center mx-auto">
              <Lock className="w-7 h-7 text-primary" />
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground">
              Your Data Is an Asset.
              <br />
              <span className="text-gradient">Not a Product.</span>
            </h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-xl mx-auto">
              Your psychological profile is treated as encrypted capital—not content to be sold, trained on, or extracted.
            </p>
            <p className="text-sm text-muted-foreground/70">
              Mindsphere is moving toward a Web3-aligned model.
            </p>

            <div className="glass-card rounded-xl p-6 max-w-sm mx-auto">
              <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground tracking-wide uppercase">
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-primary" /> Private</span>
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-primary" /> Encrypted</span>
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-primary" /> Permission-based</span>
              </div>
            </div>

            {!waitlistSubmitted ? (
              <form onSubmit={handleWaitlist} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-4">
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={waitlistEmail}
                  onChange={(e) => setWaitlistEmail(e.target.value)}
                  required
                  className="bg-background/50 border-border/30 flex-1"
                />
                <Button type="submit" className="rounded-full whitespace-nowrap glow-border">
                  Secure Your Sovereign Data Vault
                </Button>
              </form>
            ) : (
              <p className="text-primary font-medium text-sm">
                You've been added to the Sovereign Data Vault waitlist.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ─── THE MINDSPHERE SHIELD ─── */}
      <section className="py-28">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground">The Mindsphere Shield</h2>
              <p className="text-muted-foreground text-sm uppercase tracking-[0.15em]">
                Three cornerstone field manuals
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {shieldEssays.map((essay) => (
                <div
                  key={essay.slug}
                  className="glass-card rounded-xl p-8 group cursor-pointer transition-all duration-500 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <FileText className="w-8 h-8 text-primary/50" />
                    <h3 className="font-serif text-xl font-bold text-foreground">{essay.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {essay.subtitle}
                    </p>
                  </div>
                  <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary mt-6 group-hover:gap-3 transition-all"
                  >
                    Read Essay <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
