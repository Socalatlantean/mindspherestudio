import type { FormEvent } from "react";
import { Glass } from "./Glass";
import { Instrument } from "./Instrument";
import { MeshSphere } from "./MeshSphere";
import { NodeSphere } from "./NodeSphere";
import { Reveal } from "./Reveal";
import { SpectrumSignal } from "./SpectrumSignal";
import { Synapse } from "./Synapse";

type Actions = { onSystemCheck: () => void; onWaitlist: () => void };
const Arrow = () => <span className="arr" aria-hidden="true">→</span>;

export const HeroSection = ({ onSystemCheck, onWaitlist }: Actions) => (
  <section className="hero">
    <Instrument on className="hero-geo" />
    <div className="word" aria-hidden="true">Mind<i>sphere</i></div>
    <div className="wrap hero-foot">
      <Glass>
        <div className="eyebrow mono" style={{ marginBottom: 18 }}><Synapse />Mindsphere · 00</div>
        <Reveal as="h1">A future-facing system for human clarity, coherence, and intelligence.</Reveal>
        <p className="lede fade">Mindsphere integrates psychology, technology, and design to help people regain clarity, regulate attention, and live with intention in an accelerated world.</p>
        <div className="cta fade">
          <button type="button" className="btn prime" onClick={onSystemCheck}>Run the 60-Second System Check <Arrow /></button>
          <button type="button" className="btn ghost" onClick={onWaitlist}>Join the Sovereign Waitlist</button>
        </div>
      </Glass>
      <div className="coord mono fade">
        <div>Regulation spectrum · live</div>
        <div className="scrollcue">Scroll to connect <span /></div>
      </div>
    </div>
  </section>
);

export const SpectrumSection = () => (
  <section id="spectrum">
    <div className="wrap offset">
      <div className="eyebrow mono"><Synapse />Regulation Spectrum</div>
      <Glass className="spectrum fade"><SpectrumSignal /></Glass>
    </div>
  </section>
);

const glossary = [
  { n: "i.", term: "Neural Sovereignty", bridge: "Owning your attention in systems designed to fragment it." },
  { n: "ii.", term: "Relational Intelligence", bridge: "Understanding how humans actually connect." },
  { n: "iii.", term: "Discernment vs Reaction", bridge: "Choosing response over impulse." },
  { n: "iv.", term: "Window of Tolerance", bridge: "The zone where clarity and effectiveness live." },
];

export const OverviewSection = () => (
  <section id="what">
    <div className="wrap offset">
      <div className="eyebrow mono"><Synapse />01 — Overview</div>
      <Reveal as="h2" style={{ margin: "26px 0 28px" }}>What is Mindsphere?</Reveal>
      <p className="lede fade">A human-centered intelligence system. A living research platform. A future ecosystem spanning app, retreats, summits, and writing.</p>
      <div className="concepts">
        {glossary.map((g) => (
          <Glass key={g.term} className="concept">
            <div className="n mono"><Synapse />{g.n}</div>
            <Reveal as="h3">{g.term}</Reveal>
            <p className="fade">{g.bridge}</p>
          </Glass>
        ))}
      </div>
    </div>
  </section>
);

export const SystemCheckSection = ({ onSystemCheck }: Pick<Actions, "onSystemCheck">) => (
  <section id="check">
    <div className="wrap">
      <div className="check">
        <Instrument grid />
        <div className="eyebrow mono stage"><Synapse />Stage 1 — System Check</div>
        <Reveal as="h2">Most people are running on outdated internal systems.</Reveal>
        <p className="lede fade">Run a System Check to see how yours is operating. Three high-signal questions. Sixty seconds. No accounts, no noise—your data remains yours.</p>
        <button type="button" className="btn prime fade" onClick={onSystemCheck}>Start the System Check <Arrow /></button>
      </div>
    </div>
  </section>
);

type WaitlistProps = { email: string; onEmail: (v: string) => void; submitted: boolean; onSubmit: (e: FormEvent) => void };

export const SovereigntySection = ({ email, onEmail, submitted, onSubmit }: WaitlistProps) => (
  <section id="waitlist" className="sov">
    <div className="wrap">
      <div className="eyebrow mono" style={{ justifyContent: "center" }}><Synapse />Data Sovereignty</div>
      <Reveal as="h2">Your data is not a product. <em>It's an asset you own.</em></Reveal>
      <p className="lede fade">Mindsphere is moving toward a Web3-compatible architecture where psychological profiles remain private, encrypted, and user-controlled.</p>
      <div className="trio mono fade">
        <div className="t"><MeshSphere index={0} />Private</div>
        <div className="t"><MeshSphere index={1} />Encrypted</div>
        <div className="t"><MeshSphere index={2} />User-owned</div>
      </div>
      {!submitted ? (
        <form className="waitlist fade" onSubmit={onSubmit}>
          <input className="wl-input" type="email" placeholder="your@email.com" aria-label="Email address" value={email} onChange={(e) => onEmail(e.target.value)} required />
          <button type="submit" className="btn ghost">Join the Sovereign Waitlist <Arrow /></button>
        </form>
      ) : (
        <p className="wl-done" role="status">You've been added to the Sovereign Waitlist. Early access + private vault incoming.</p>
      )}
    </div>
  </section>
);

const nodes = [
  { title: "The App", desc: "A living system for regulation, clarity, and sovereign intelligence.", core: 14, delay: 0 },
  { title: "Immersive Retreats", desc: "Architecturally designed environments for deep coherence work.", core: 10, delay: -2 },
  { title: "Cultural Summits", desc: "Curated gatherings at the intersection of mind, design, and technology.", core: 18, delay: -4 },
  { title: "Research & Writing", desc: "Field manuals and long-form inquiry into human operating systems.", core: 12, delay: -6 },
];

export const EcosystemSection = () => (
  <section id="ecosystem">
    <div className="wrap">
      <div className="split">
        <div>
          <div className="eyebrow mono"><Synapse />02 — The Ecosystem</div>
          <Reveal as="h2" style={{ marginTop: 26 }}>The Ecosystem</Reveal>
        </div>
        <p className="lede fade" style={{ alignSelf: "end" }}>A living architecture spanning technology, space, community, and inquiry.</p>
      </div>
      <div className="eco">
        {nodes.map((n, i) => (
          <article key={n.title} className="orb">
            <span className="idx mono">Node 0{i + 1}</span>
            <NodeSphere core={n.core} delay={n.delay} />
            <Reveal as="h3"><Synapse /><span>{n.title}</span></Reveal>
            <p className="fade">{n.desc}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const ClosingSection = ({ onSystemCheck, onWaitlist }: Actions) => (
  <section id="close" className="close">
    <div className="eyebrow mono"><Synapse />Coherence</div>
    <Glass>
      <Reveal as="h2">The future doesn't need more noise. <em>It needs better systems for being human.</em></Reveal>
      <div className="cta fade">
        <button type="button" className="btn prime" onClick={onSystemCheck}>Run the 60-Second System Check <Arrow /></button>
        <button type="button" className="btn ghost" onClick={onWaitlist}>Join the Sovereign Waitlist</button>
      </div>
    </Glass>
  </section>
);
