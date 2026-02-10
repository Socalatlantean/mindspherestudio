import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { RegulationAudit } from "@/components/RegulationAudit";
import { ToleranceGraphic } from "@/components/ToleranceGraphic";
import { Link } from "react-router-dom";
import { Shield, Lock, ArrowRight, FileText } from "lucide-react";

const shieldEssays = [
  {
    title: "Discernment vs. Reaction",
    subtitle: "Why regulation—not information—is the real advantage.",
    slug: "discernment-vs-reaction",
  },
  {
    title: "The Three Lives",
    subtitle: "Why your private, internal life dictates your public outcomes.",
    slug: "the-three-lives",
  },
  {
    title: "Neural Sovereignty",
    subtitle: "Owning attention and agency in the AI acceleration era.",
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
    <div className="min-h-screen">
      <Navigation />
      <RegulationAudit open={auditOpen} onOpenChange={setAuditOpen} />

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-secondary/20" />
        
        <div className="container relative z-10 mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-10">
            <div className="space-y-6 animate-fade-up">
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                The Decentralized Psychological
                <br />
                Operating System.
                <br />
                <span className="text-gradient">Waking up to Neural Sovereignty.</span>
              </h1>
              <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                A lifestyle architecture for human coherence—integrating psychology, regulation, and AI-era discernment.
              </p>
            </div>

            <div className="animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <Button
                size="lg"
                className="rounded-full shadow-lg text-base px-8"
                onClick={() => setAuditOpen(true)}
              >
                Start the 60-Second Regulation Audit
              </Button>
              <p className="text-xs text-muted-foreground mt-4 tracking-wide">
                No accounts. No noise. Your data remains yours.
              </p>
            </div>

            <div className="animate-fade-up pt-8" style={{ animationDelay: "0.4s" }}>
              <ToleranceGraphic />
            </div>
          </div>
        </div>
      </section>

      {/* ─── DATA SOVEREIGNTY ("THE VAULT") ─── */}
      <section className="py-28 bg-gradient-to-b from-secondary/20 to-background">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
              <Lock className="w-7 h-7 text-primary" />
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold">
              Your Data Is an Asset.
              <br />
              <span className="text-gradient">Not a Product.</span>
            </h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-xl mx-auto">
              Your psychological profile is treated as encrypted capital—not content to be sold, trained on, or extracted.
            </p>

            {!waitlistSubmitted ? (
              <form onSubmit={handleWaitlist} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-4">
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={waitlistEmail}
                  onChange={(e) => setWaitlistEmail(e.target.value)}
                  required
                  className="bg-background flex-1"
                />
                <Button type="submit" className="rounded-full whitespace-nowrap">
                  <Shield className="w-4 h-4 mr-2" />
                  Join the Sovereign Data Vault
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
      <section className="py-28 bg-gradient-to-b from-background to-secondary/20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="font-serif text-3xl md:text-5xl font-bold">The Mindsphere Shield</h2>
              <p className="text-muted-foreground text-sm uppercase tracking-[0.15em]">
                Three cornerstone essays
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {shieldEssays.map((essay) => (
                <Card
                  key={essay.slug}
                  className="glass-effect p-8 group hover:shadow-xl transition-all duration-500 cursor-pointer flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <FileText className="w-8 h-8 text-primary/60" />
                    <h3 className="font-serif text-xl font-bold">{essay.title}</h3>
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
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <Footer />
    </div>
  );
}
