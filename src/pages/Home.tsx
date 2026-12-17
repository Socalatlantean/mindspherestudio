import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { RegulationAudit } from "@/components/RegulationAudit";
import { ToleranceGraphic } from "@/components/ToleranceGraphic";
import { WavyBackground } from "@/components/WavyBackground";
import { ArrowRight, Smartphone, Mountain, Users, BookOpen, ShieldCheck } from "lucide-react";

const ecosystemTiles = [
  { icon: Smartphone, title: "The App", desc: "A living system for regulation, clarity, and sovereign intelligence." },
  { icon: Mountain, title: "Immersive Retreats", desc: "Architecturally designed environments for deep coherence work." },
  { icon: Users, title: "Cultural Summits", desc: "Curated gatherings at the intersection of mind, design, and technology." },
  { icon: BookOpen, title: "Research & Writing", desc: "Field manuals and long-form inquiry into human operating systems." },
];

const glossary = [
  { term: "Neural Sovereignty", bridge: "Owning your attention in systems designed to fragment it." },
  { term: "Relational Intelligence", bridge: "Understanding how humans actually connect." },
  { term: "Discernment vs Reaction", bridge: "Choosing response over impulse." },
  { term: "Window of Tolerance", bridge: "The zone where clarity and effectiveness live." },
];


function OpticalSphere() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const colors = ["255,48,68","67,64,255","30,220,255","255,190,65","175,66,255"];
    const draw = (ms: number) => {
      const t = motion.matches ? 1.8 : ms * .00045;
      const size = Math.min(900, Math.max(320, Math.round(el.clientWidth * Math.min(devicePixelRatio, 2))));
      if (el.width !== size || el.height !== size) { el.width = size; el.height = size; }
      ctx.setTransform(size/600,0,0,size/600,0,0);
      ctx.clearRect(0,0,600,600);
      const x=300,y=300,r=205;
      const halo=ctx.createRadialGradient(x,y,145,x,y,285);
      halo.addColorStop(0,"rgba(40,45,180,.12)"); halo.addColorStop(.42,"rgba(70,50,220,.17)"); halo.addColorStop(1,"rgba(0,0,0,0)");
      ctx.fillStyle=halo;ctx.fillRect(0,0,600,600);
      ctx.save();
      ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.clip();
      const body=ctx.createRadialGradient(260,220,10,x,y,r);
      body.addColorStop(0,"#171529");body.addColorStop(.7,"#101025");body.addColorStop(1,"#08091b");
      ctx.fillStyle=body;ctx.fillRect(80,80,440,440);
      ctx.globalCompositeOperation="lighter";
      colors.forEach((color,i)=>{
        const phase=t*(.7+i*.12)+i*1.24;
        const wave=(u:number)=> y+Math.sin(u*2.7+phase)*(65+i*5)*Math.sqrt(Math.max(0,1-u*u)) + Math.sin(phase*.6)*28;
        const path=()=>{ctx.beginPath();for(let j=0;j<=160;j++){const u=j/80-1;const px=x+u*r;const py=wave(u);if(j===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);}};
        // Broad luminous sheets fading away from the moving wave crest.
        for(let k=22;k>=1;k--){
          ctx.beginPath();
          for(let j=0;j<=120;j++){const u=j/60-1;const px=x+u*r;const py=wave(u)+k*3*Math.sqrt(Math.max(0,1-u*u));if(j===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);}
          ctx.strokeStyle="rgba("+color+","+(0.045*(1-k/24))+")";ctx.lineWidth=7;ctx.stroke();
        }
        path();ctx.strokeStyle="rgba("+color+",.20)";ctx.lineWidth=34;ctx.shadowColor="rgb("+color+")";ctx.shadowBlur=24*size/600;ctx.stroke();
        path();ctx.strokeStyle="rgba("+color+",.55)";ctx.lineWidth=12;ctx.stroke();
        path();ctx.strokeStyle="rgba("+color+",.85)";ctx.lineWidth=3;ctx.stroke();
        ctx.shadowBlur=0;
      });
      ctx.restore();
      ctx.save();ctx.globalCompositeOperation="lighter";
      colors.forEach((color,i)=>{
        const a=t*.32+i*1.26;
        ctx.beginPath();ctx.arc(x,y,r-2+i*.65,a,a+2.35);
        ctx.strokeStyle="rgba("+color+",.34)";ctx.lineWidth=5;ctx.shadowColor="rgb("+color+")";ctx.shadowBlur=15*size/600;ctx.stroke();
      });
      ctx.restore();
      frame=requestAnimationFrame(draw);
    };
    frame=requestAnimationFrame(draw);
    return ()=>cancelAnimationFrame(frame);
  },[]);
  return <canvas ref={canvas} className="optical-sphere-canvas" aria-hidden="true" style={{width:"100%",maxWidth:600,aspectRatio:"1",display:"block"}} />;
}

export default function Home() {
  const [auditOpen, setAuditOpen] = useState(false);
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false);

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (waitlistEmail.trim()) setWaitlistSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background relative spectral-home">
      <WavyBackground />
      <Navigation />
      <RegulationAudit open={auditOpen} onOpenChange={setAuditOpen} />

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden spectral-hero">
        {/* Ambient organic orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-gold/5 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full bg-teal/4 blur-3xl pointer-events-none" />

        <div className="container relative z-10 mx-auto px-6">
          <div className="max-w-6xl mx-auto spectral-hero-layout">
            <div className="space-y-6 animate-fade-up spectral-copy">
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-foreground">
                Humanity, reimagined.
              </h1>
              <p className="font-serif text-xl sm:text-2xl md:text-3xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
                A future-facing system for human clarity, coherence, and intelligence.
              </p>
              <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Mindsphere integrates psychology, technology, and design to help people regain clarity, regulate attention, and live with intention in an accelerated world.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <Button
                size="lg"
                className="rounded-full text-base px-10 py-6 shadow-md bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => setAuditOpen(true)}
              >
                Run the 60-Second System Check
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full text-base px-8 py-6 border-primary/20 text-primary hover:bg-primary/5"
                onClick={() => document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" })}
              >
                Join the Sovereign Waitlist
              </Button>
            </div>

            <div className="spectral-art optical-stage" aria-hidden="true" style={{background:"radial-gradient(ellipse at center, #151322 0%, #08080e 65%, #050508 100%)",borderRadius:40,overflow:"hidden",isolation:"isolate"}}><OpticalSphere /></div>
            <div className="animate-fade-up pt-8 spectral-instrument" style={{ animationDelay: "0.4s" }}>
              <ToleranceGraphic />
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHAT MINDSPHERE IS ─── */}
      <section className="py-28 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                What is Mindsphere?
              </h2>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
                A human-centered intelligence system. A living research platform. A future ecosystem spanning app, retreats, summits, and writing.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {glossary.map((item) => (
                <div key={item.term} className="glass-card rounded-xl p-6 space-y-2">
                  <h3 className="font-serif text-lg font-semibold text-foreground">{item.term}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.bridge}</p>
                </div>
              ))}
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
              Most people are running on outdated internal systems.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Run a System Check to see how yours is operating. Three high-signal questions. Sixty seconds.
              No accounts, no noise—your data remains yours.
            </p>
            <Button
              onClick={() => setAuditOpen(true)}
              className="rounded-full px-8"
            >
              Start the System Check
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* ─── DATA SOVEREIGNTY ─── */}
      <section id="waitlist" className="py-28 relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
              Your data is not a product.
              <br />
              <span className="text-gradient">It's an asset you own.</span>
            </h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-xl mx-auto">
              Mindsphere is moving toward a Web3-compatible architecture where psychological profiles remain private, encrypted, and user-controlled.
            </p>

            <div className="glass-card rounded-xl p-6 max-w-sm mx-auto">
              <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground tracking-wide uppercase">
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-primary" /> Private</span>
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-primary" /> Encrypted</span>
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-primary" /> User-owned</span>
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
                  className="bg-background/80 border-border flex-1"
                />
                <Button type="submit" className="rounded-full whitespace-nowrap">
                  Join the Sovereign Waitlist
                </Button>
              </form>
            ) : (
              <p className="text-primary font-medium text-sm">
                You've been added to the Sovereign Waitlist. Early access + private vault incoming.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ─── THE ECOSYSTEM ─── */}
      <section className="py-28">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">The Ecosystem</h2>
              <p className="text-muted-foreground text-sm max-w-lg mx-auto">
                A living architecture spanning technology, space, community, and inquiry.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {ecosystemTiles.map((tile) => (
                <div
                  key={tile.title}
                  className="glass-card rounded-xl p-8 group cursor-default transition-all duration-500 space-y-4"
                >
                  <tile.icon className="w-8 h-8 text-primary/60" />
                  <h3 className="font-serif text-xl font-bold text-foreground">{tile.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{tile.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CLOSING CTA ─── */}
      <section className="py-28">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground leading-tight">
              The future doesn't need more noise.
              <br />
              <span className="text-gradient">It needs better systems for being human.</span>
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="rounded-full text-base px-10 py-6 shadow-md"
                onClick={() => setAuditOpen(true)}
              >
                Run the 60-Second System Check
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full text-base px-8 py-6 border-primary/20 text-primary hover:bg-primary/5"
                onClick={() => document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" })}
              >
                Join the Sovereign Waitlist
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
