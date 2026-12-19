import type { Core } from "./engine";

/* NEURONS — Canvas2D: microscopic crystal connections from the core to every synapse */
export type Seed = { a: number; b: number };
type RGB = [number, number, number];

export const seedFor = (i: number): Seed => ({ a: (Math.sin(i * 12.9898) * 43758.5453) % 1, b: (Math.sin(i * 78.233) * 12543.32) % 1 });

const PAL: RGB[] = [[255, 255, 255], [244, 247, 250], [226, 236, 246], [207, 224, 238], [190, 204, 222], [220, 222, 236]];
const PER = 340;
const EMB = 320;
const rgba = (c: RGB, a: number) => "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")";

function bez(core: Core, c1x: number, c1y: number, c2x: number, c2y: number, tx: number, ty: number, k: number) {
  const it = 1 - k;
  return [
    it * it * it * core.x + 3 * it * it * k * c1x + 3 * it * k * k * c2x + k * k * k * tx,
    it * it * it * core.y + 3 * it * it * k * c1y + 3 * it * k * k * c2y + k * k * k * ty,
    3 * it * it * (c1x - core.x) + 6 * it * k * (c2x - c1x) + 3 * k * k * (tx - c2x),
    3 * it * it * (c1y - core.y) + 6 * it * k * (c2y - c1y) + 3 * k * k * (ty - c2y),
  ];
}

export class NeuronPainter {
  private particles = new Map<unknown, Float32Array>();
  private emb: Float32Array;

  constructor(private ctx: CanvasRenderingContext2D) {
    this.emb = this.partsFor("__core", EMB);
  }

  forget(key: unknown) { this.particles.delete(key); }

  private partsFor(key: unknown, n: number) {
    const hit = this.particles.get(key);
    if (hit) return hit;
    const a = new Float32Array(n * 6);
    let s = (this.particles.size + 1) * 9301;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < n; i++) {
      a[i * 6] = r(); a[i * 6 + 1] = 0.05 + r() * 0.12; a[i * 6 + 2] = r() + r() + r() - 1.5;
      a[i * 6 + 3] = r() * 6.283; a[i * 6 + 4] = Math.floor(r() * PAL.length); a[i * 6 + 5] = r();
    }
    this.particles.set(key, a);
    return a;
  }

  private spark(x: number, y: number, sz: number, c: RGB, a: number) {
    const ctx = this.ctx;
    ctx.fillStyle = rgba(c, a);
    if (sz > 1.4) { ctx.beginPath(); ctx.arc(x, y, sz * 0.55, 0, 6.2832); ctx.fill(); }
    else ctx.fillRect(x - sz / 2, y - sz / 2, sz, sz);
  }

  tendril(core: Core, tx: number, ty: number, t: number, seed: Seed, strength: number, fireAge: number, key: unknown) {
    const ctx = this.ctx;
    const dx = tx - core.x, dy = ty - core.y, dist = Math.hypot(dx, dy) || 1, nx = -dy / dist, ny = dx / dist;
    const bend = (seed.a - 0.5) * dist * 0.55;
    const c1x = core.x + dx * 0.3 + nx * bend, c1y = core.y + dy * 0.3 + ny * bend, c2x = core.x + dx * 0.72 - nx * bend * 0.55, c2y = core.y + dy * 0.72 - ny * bend * 0.55;
    const grow = fireAge < 99 ? Math.min(1, fireAge / 1.4) : 0.35;
    for (const [w, al] of [[22, 0.014], [6, 0.03]]) { // faded light, no hard line
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const k = (i / 40) * grow;
        const [x, y, ux, uy] = bez(core, c1x, c1y, c2x, c2y, tx, ty, k);
        const tl = Math.hypot(ux, uy) || 1;
        const env = Math.sin(Math.PI * Math.min(1, k * 1.05));
        const wv = Math.sin(k * 14 - t * 1.6 + seed.b * 6) * 7 * env;
        const px = x - (uy / tl) * wv, py = y + (ux / tl) * wv;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = rgba([207, 224, 238], al * strength); ctx.lineWidth = w; ctx.lineCap = "round"; ctx.stroke();
    }
    // --- frost under a microscope: finer, quieter, and it grows ---
    const P = this.partsFor(key, PER); // hair-fine needles set on the crystal lattice (0° / ±60° to the flow), and dust-sized specks
    for (let i = 0; i < PER; i++) {
      const o = i * 6;
      let k = (P[o] + t * P[o + 1] * 0.7) % 1; k = Math.pow(k, 0.75) * grow;
      const [x, y, ux, uy] = bez(core, c1x, c1y, c2x, c2y, tx, ty, k);
      const tl = Math.hypot(ux, uy) || 1, fx = ux / tl, fy = uy / tl;
      const env = Math.sin(Math.PI * Math.min(1, k * 1.04));
      const sheet = P[o + 2] * (3 + 15 * env);
      const wv = Math.sin(k * 14 - t * 1.6 + seed.b * 6) * 7 * env + Math.sin(k * 30 - t * 2.6 + P[o + 3]) * 2.5 * env;
      const px = x - fy * (sheet + wv), py = y + fx * (sheet + wv);
      const tw = 0.5 + 0.5 * Math.sin(t * (0.35 + P[o + 5] * 0.8) + P[o + 3]); // a slow breath of light, never a twinkle
      const fade = Math.min(1, k * 8) * (1 - Math.max(0, (k - 0.92) / 0.08) * 0.5);
      const a = (0.5 + 0.5 * tw) * fade * Math.min(1, strength * 1.6) * (0.55 + 0.45 * (1 - Math.abs(P[o + 2]) / 1.5));
      if (a < 0.02) continue;
      if (P[o + 5] < 0.62) {
        const L = 1.2 + P[o + 5] * 9, lat = (i % 3) - 1; // lattice direction: -60°, 0°, +60°
        const ca = lat === 0 ? 1 : 0.5, sa = 0.866 * lat;
        const nxx = fx * ca - fy * sa, nyy = fy * ca + fx * sa;
        ctx.strokeStyle = rgba(PAL[P[o + 4]], a * 0.6); ctx.lineWidth = 0.32;
        ctx.beginPath(); ctx.moveTo(px - nxx * L, py - nyy * L); ctx.lineTo(px, py); ctx.stroke();
      } else this.spark(px, py, 0.35 + P[o + 5] * 0.5, PAL[P[o + 4]], a * 0.6);
    }
    // six-fold dendrites: the path is one axis, four arms complete the hexagon; each arm carries tapering side needles.
    // They grow outward a moment after the connection has passed, like frost spreading on glass.
    ctx.lineWidth = 0.3; ctx.lineCap = "butt";
    const N = 24;
    for (let i = 1; i < N; i++) {
      const k = i / N; if (k > grow) break;
      const g0 = fireAge < 99 ? Math.min(1, Math.max(0, (fireAge - k * 1.4 - 0.15) / 2.2)) : 0.5;
      const gr = 1 - Math.pow(1 - g0, 3); if (gr <= 0.01) continue;
      const [x, y, ux, uy] = bez(core, c1x, c1y, c2x, c2y, tx, ty, k);
      const tl = Math.hypot(ux, uy) || 1, fx = ux / tl, fy = uy / tl;
      const env = Math.sin(Math.PI * k);
      const wv = Math.sin(k * 14 - t * 1.6 + seed.b * 6) * 7 * env;
      const bx = x - fy * wv, by = y + fx * wv;
      const vary = 0.55 + 0.45 * Math.abs(Math.sin(i * 2.31 + seed.a * 9)); // every crystal its own size
      const len = (3 + 11 * env) * vary * gr * (0.92 + 0.08 * Math.sin(t * 0.3 + i * 1.7));
      ctx.strokeStyle = rgba([226, 236, 246], (0.2 + 0.1 * vary) * strength); ctx.beginPath();
      for (let arm = 0; arm < 4; arm++) {
        const fwd = arm < 2, side = arm % 2 ? 1 : -1;
        const ca = fwd ? 0.5 : -0.5, sa = 0.866 * side, al = fwd ? len : len * 0.62;
        const ax = fx * ca - fy * sa, ay = fy * ca + fx * sa;
        ctx.moveTo(bx, by); ctx.lineTo(bx + ax * al, by + ay * al);
        for (let j = 1; j <= 3; j++) { // side needles at 60° to the arm, shorter toward the tip
          const mx = bx + (ax * al * j) / 4, my = by + (ay * al * j) / 4, l2 = al * 0.34 * (1 - j / 5);
          const d1x = fwd ? fx : -fx, d1y = fwd ? fy : -fy;                       // parallel to the path axis
          const d2x = ax - d1x, d2y = ay - d1y;                                    // the third lattice direction (unit length)
          ctx.moveTo(mx, my); ctx.lineTo(mx + d1x * l2, my + d1y * l2);
          ctx.moveTo(mx, my); ctx.lineTo(mx + d2x * l2, my + d2y * l2);
          if (j === 1 && al > 7) { const ex = mx + d1x * l2 * 0.6, ey = my + d1y * l2 * 0.6; ctx.moveTo(ex, ey); ctx.lineTo(ex + ax * l2 * 0.35, ey + ay * l2 * 0.35); }
        }
      }
      ctx.stroke();
    }
    const g = ctx.createRadialGradient(tx, ty, 0, tx, ty, 26); // the synapse glow
    g.addColorStop(0, rgba([240, 246, 252], 0.3 * strength)); g.addColorStop(1, "rgba(207,224,238,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(tx, ty, 26, 0, Math.PI * 2); ctx.fill();
    if (fireAge < 3.4) { // when it fires, a single hexagonal frost crystal blooms around the dot and melts away
      const fr = fireAge / 3.4, gr = 1 - Math.pow(1 - Math.min(1, fr * 1.6), 3), fadeOut = Math.pow(1 - fr, 1.5);
      const R = 9 + 21 * gr, rot = seed.a * 3;
      ctx.lineWidth = 0.35; ctx.strokeStyle = rgba([232, 240, 248], 0.5 * fadeOut); ctx.beginPath();
      for (let arm = 0; arm < 6; arm++) {
        const an = rot + (arm * Math.PI) / 3, cx = Math.cos(an), sy = Math.sin(an);
        ctx.moveTo(tx + cx * 7, ty + sy * 7); ctx.lineTo(tx + cx * R, ty + sy * R);
        for (let j = 1; j <= 3; j++) {
          const rr = 7 + ((R - 7) * j) / 4, l2 = (R - 7) * 0.3 * (1 - j / 5);
          for (const sd of [-1, 1]) {
            const a2 = an + (sd * Math.PI) / 3;
            ctx.moveTo(tx + cx * rr, ty + sy * rr); ctx.lineTo(tx + cx * rr + Math.cos(a2) * l2, ty + sy * rr + Math.sin(a2) * l2);
          }
        }
      }
      ctx.stroke();
      for (let i = 0; i < 18; i++) { // a little crystal dust carried outward
        const ang = i * 2.399 + seed.a * 6, rr = 10 + gr * (26 + (i % 5) * 7);
        this.spark(tx + Math.cos(ang) * rr, ty + Math.sin(ang) * rr, 0.4 + (i % 3) * 0.15, PAL[i % PAL.length], fadeOut * 0.35);
      }
    }
  }

  dust(core: Core, t: number) {
    const emb = this.emb;
    for (let i = 0; i < EMB; i++) {
      const o = i * 6; const life = (emb[o] + t * emb[o + 1] * 0.6) % 1;
      const ang = emb[o + 3] + life * (1.2 + emb[o + 2] * 0.4) + t * 0.03; const r = core.r * (0.12 + life * (0.75 + Math.abs(emb[o + 2]) * 0.3));
      const tw = Math.pow(0.5 + 0.5 * Math.sin(t * (1.5 + emb[o + 5] * 4) + emb[o + 3] * 3), 4);
      const a = Math.sin(Math.PI * life) * (0.15 + 0.85 * tw) * (1 - core.dock * 0.4); if (a < 0.03) continue;
      this.spark(core.x + Math.cos(ang) * r, core.y + Math.sin(ang) * r * 0.92, 0.5 + emb[o + 5] * 0.8, PAL[emb[o + 4]], a * 0.6);
    }
  }
}
