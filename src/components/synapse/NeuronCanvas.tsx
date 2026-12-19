import { useEffect, useRef } from "react";
import { ORDER, useEngine } from "./engine";
import { NeuronPainter, seedFor } from "./neuronPainter";

/** The connections: light, crystal needles and ice branches from the core to every synapse dot. */
export const NeuronCanvas = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const engine = useEngine();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const painter = new NeuronPainter(ctx);
    const fired = new Map<HTMLElement, number>();
    let cw = 0, ch = 0, cd = 0;

    return engine.subscribe((f) => {
      const { W, H, t, core } = f;
      const dpr = W < 900 ? Math.min(f.dpr, 1.5) : f.dpr; // lighter on phones
      if (cw !== W || ch !== H || cd !== dpr) {
        cw = W; ch = H; cd = dpr;
        canvas.width = W * dpr; canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      for (const s of fired.keys()) if (!engine.synapses.has(s)) { fired.delete(s); painter.forget(s); }
      for (const [s, index] of engine.synapses) {
        const r = s.getBoundingClientRect();
        if (r.bottom < -80 || r.top > H + 80 || !r.width) continue;
        const tx = r.left + r.width / 2, ty = r.top + r.height / 2;
        const vis = Math.min(1, Math.max(0, 1 - Math.abs(ty - H * 0.5) / (H * 0.62)));
        if (vis > 0.35 && !fired.has(s)) { fired.set(s, t); s.classList.add("on"); }
        // reduced motion: a fired connection is simply fully grown
        const age = fired.has(s) ? (f.reduce ? 50 : t - fired.get(s)!) : 99;
        // Connections are a quiet detail below the opening, never over the wordmark.
        if (f.scrollY < H * 0.65) continue;
        painter.tendril(core, tx, ty, t * 0.35, seedFor(index), vis * (fired.has(s) ? 1 : 0.3) * (W < 900 ? 0.12 : 0.2), f.reduce ? age : Math.max(age, 3.5), s);
      }
      ctx.globalCompositeOperation = "source-over";
    }, ORDER.neurons);
  }, [engine]);

  return <canvas ref={ref} className="neurons" aria-hidden="true" />;
};
