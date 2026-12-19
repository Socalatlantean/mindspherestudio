import { useEffect, useRef } from "react";
import { ORDER, useEngine } from "./engine";

/* SPECTRUM — a live signal settling into the window of tolerance */
export const SpectrumSignal = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const engine = useEngine();

  useEffect(() => {
    const wave = ref.current;
    const wctx = wave?.getContext("2d");
    if (!wave || !wctx) return;
    let WW = 0, WH = 0, D = 0;
    return engine.subscribe(({ t, H, dpr }) => {
      const r = wave.getBoundingClientRect();
      if (!r.width || r.bottom < 0 || r.top > H) return;
      if (r.width !== WW || r.height !== WH || dpr !== D) {
        WW = r.width; WH = r.height; D = dpr;
        wave.width = WW * dpr; wave.height = WH * dpr; wctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      wctx.clearRect(0, 0, WW, WH);
      const mid = WH / 2, band = WH * 0.155;
      for (let layer = 0; layer < 4; layer++) {
        wctx.beginPath();
        for (let x = 0; x <= WW; x += 2) {
          const k = x / WW, calm = Math.min(1, Math.max(0, (k - 0.15) / 0.55)), chaos = 1 - calm;
          const amp = band * (0.55 + 0.25 * Math.sin(t * 0.62)) * (1 + chaos * 1.9);
          const jag = chaos * (Math.sin(x * 0.21 + t * 6 + layer) * 0.5 + Math.sin(x * 0.053 - t * 2.3) * 0.6);
          const y = mid + Math.sin(x * 0.018 - t * 1.4 + layer * 0.35) * amp * (0.65 + 0.35 * calm) + jag * band * 1.2 + (layer - 1.5) * 3;
          if (x === 0) wctx.moveTo(x, y); else wctx.lineTo(x, y);
        }
        const g = wctx.createLinearGradient(0, 0, WW, 0);
        g.addColorStop(0, "rgba(236,235,231,.55)"); g.addColorStop(0.5, "rgba(207,224,238,.9)"); g.addColorStop(1, "rgba(236,235,231,.95)");
        wctx.strokeStyle = g; wctx.globalAlpha = layer === 0 ? 1 : 0.32; wctx.lineWidth = layer === 0 ? 1.4 : 0.7; wctx.stroke();
      }
      wctx.globalAlpha = 1;
    }, ORDER.spectrum);
  }, [engine]);

  return (
    <>
      <canvas ref={ref} role="img" aria-label="A live signal moving between hyperarousal and hypoarousal, settling inside the window of tolerance" />
      <div className="bands mono" aria-hidden="true"><div>Hyperarousal</div><div>Window of Tolerance</div><div>Hypoarousal</div></div>
    </>
  );
};
