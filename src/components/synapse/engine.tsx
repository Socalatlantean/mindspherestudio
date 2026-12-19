import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";

export type Core = { x: number; y: number; r: number; dock: number };
export type Frame = {
  t: number;
  W: number;
  H: number;
  dpr: number;
  /** resolution scale of the WebGL field (lower on phones) */
  fieldScale: number;
  scrollY: number;
  core: Core;
  /** 0..1, raised by the neuron layer whenever a synapse has just fired */
  charge: number;
  reduce: boolean;
};
type Sub = { fn: (f: Frame) => void; order: number };

/** One requestAnimationFrame loop shared by every living layer of the page. */
export class SynapseEngine {
  /** synapse dot -> stable index (document order) */
  synapses = new Map<HTMLElement, number>();
  private nextIndex = 0;
  private subs: Sub[] = [];
  private raf = 0;
  private mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
  frame: Frame = { t: 0, W: 0, H: 0, dpr: 1, fieldScale: 0.6, scrollY: 0, core: { x: 0, y: 0, r: 0, dock: 0 }, charge: 0, reduce: false };

  addSynapse(el: HTMLElement) {
    this.synapses.set(el, this.nextIndex++);
    return () => { this.synapses.delete(el); };
  }

  subscribe(fn: (f: Frame) => void, order: number) {
    const s = { fn, order };
    this.subs.push(s);
    this.subs.sort((a, b) => a.order - b.order);
    return () => { this.subs = this.subs.filter((x) => x !== s); };
  }

  private measure = () => {
    const f = this.frame;
    f.W = window.innerWidth;
    f.H = window.innerHeight;
    f.dpr = Math.min(window.devicePixelRatio || 1, 2);
    f.fieldScale = f.W < 900 ? 0.42 : 0.6;
    if (f.reduce) this.tick();
  };

  private onPointer = (e: PointerEvent) => {
    this.mouse.tx = e.clientX / this.frame.W;
    this.mouse.ty = e.clientY / this.frame.H;
  };

  private corePos(): Core {
    const { W, H, scrollY } = this.frame;
    const m = this.mouse;
    const k = Math.min(1, Math.max(0, scrollY / (H * 0.9)));
    const e = k * k * (3 - 2 * k);
    const mobile = W < 900;
    let x = W * 0.5 + (m.x - 0.5) * 18 * (1 - e);
    let cy = H * (mobile ? 0.2 : 0.26) + (m.y - 0.5) * 14 * (1 - e);
    let r = Math.min(W, H) * (mobile ? 0.42 : 0.33);
    const dockX = mobile ? W * 0.9 : W * 0.06, dockY = mobile ? H * 0.3 : H * 0.5, dockR = Math.min(W, H) * (mobile ? 0.14 : 0.17);
    x += (dockX - x) * e; cy += (dockY - cy) * e; r += (dockR - r) * e;
    let ec = 0;
    const closeEl = document.getElementById("close");
    if (closeEl) {
      const close = closeEl.getBoundingClientRect();
      const kc = Math.min(1, Math.max(0, 1 - (close.top + close.height * 0.5 - H * 0.5) / (H * 0.9)));
      ec = kc * kc * (3 - 2 * kc);
    }
    x += (W * 0.5 - x) * ec; cy += (H * 0.78 - cy) * ec; r += (Math.min(W, H) * 0.24 - r) * ec;
    return { x, y: cy, r, dock: e * (1 - ec) };
  }

  tick = () => {
    const f = this.frame;
    if (!f.W) return;
    // reduced motion: time stands still, so every layer paints one static frame
    f.t = f.reduce ? 8 : performance.now() / 1000;
    f.scrollY = window.scrollY;
    const m = this.mouse;
    if (!f.reduce) { m.x += (m.tx - m.x) * 0.05; m.y += (m.ty - m.y) * 0.05; }
    f.core = this.corePos();
    f.charge = 0;
    for (const s of this.subs) s.fn(f);
  };

  private loop = () => {
    this.raf = requestAnimationFrame(this.loop);
    this.tick();
  };

  private onVisibility = () => {
    cancelAnimationFrame(this.raf);
    if (!document.hidden && !this.frame.reduce) this.loop();
  };

  start() {
    this.frame.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.addEventListener("resize", this.measure);
    if (this.frame.reduce) {
      window.addEventListener("scroll", this.tick, { passive: true });
      this.measure();
    } else {
      this.measure();
      window.addEventListener("pointermove", this.onPointer);
      document.addEventListener("visibilitychange", this.onVisibility);
      if (!document.hidden) this.loop();
    }
  }

  stop() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener("resize", this.measure);
    window.removeEventListener("scroll", this.tick);
    window.removeEventListener("pointermove", this.onPointer);
    document.removeEventListener("visibilitychange", this.onVisibility);
  }
}

const EngineContext = createContext<SynapseEngine | null>(null);

export const SynapseProvider = ({ children }: { children: ReactNode }) => {
  const engine = useMemo(() => new SynapseEngine(), []);
  // children subscribe in their own effects first; the loop starts after them
  useEffect(() => { engine.start(); return () => engine.stop(); }, [engine]);
  return <EngineContext.Provider value={engine}>{children}</EngineContext.Provider>;
};

export const useEngine = () => {
  const e = useContext(EngineContext);
  if (!e) throw new Error("useEngine must be used within SynapseProvider");
  return e;
};

/** Draw order inside one frame. */
export const ORDER = { neurons: 0, field: 1, spectrum: 2, mesh: 3, progress: 4 } as const;
