import type { Core } from "./engine";

/* NEURONS — Canvas2D: microscopic crystal connections from the core to every synapse */
export type Seed = { a: number; b: number };
type RGB = [number, number, number];

export const seedFor = (i: number): Seed => ({ a: (Math.sin(i * 12.9898) * 43758.5453) % 1, b: (Math.sin(i * 78.233) * 12543.32) % 1 });

// Predominantly silver glass; blue refraction and sparse champagne edge reflections.
const PAL: RGB[] = [[242, 248, 255], [205, 225, 248], [155, 193, 240], [126, 161, 222], [184, 214, 242], [215, 225, 244], [237, 219, 177], [211, 231, 242]];
const PER = 340;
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

  constructor(private ctx: CanvasRenderingContext2D) {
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

  private shard(x: number, y: number, angle: number, length: number, width: number, variant: number, a: number) {
    const ctx = this.ctx, fx = Math.cos(angle), fy = Math.sin(angle);
    // Unequal broken edges: slivers, chipped plates and pointed mineral fragments.
    const shapes = [
      [[-0.55, -0.12], [0.56, -0.08], [0.17, 0.48], [-0.34, 0.23]],
      [[-0.48, -0.32], [0.13, -0.49], [0.57, -0.03], [0.23, 0.38], [-0.37, 0.19]],
      [[-0.57, -0.16], [0.44, -0.32], [0.61, 0.04], [-0.19, 0.46]],
      [[-0.43, -0.38], [0.38, -0.21], [0.55, 0.15], [-0.02, 0.43], [-0.51, 0.05]],
    ];
    const points = shapes[variant % shapes.length];
    const point = (u: number, v: number) => [x + fx * u * length - fy * v * width, y + fy * u * length + fx * v * width];
    ctx.beginPath();
    points.forEach(([u, v], i) => { const [px, py] = point(u, v); if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); });
    ctx.closePath();
    ctx.fillStyle = rgba([117, 143, 181], a * 0.12); ctx.fill();
    ctx.lineWidth = 0.35; ctx.lineCap = "butt";
    const [edgeX, edgeY] = point(-0.55, 0);
    const [tipX, tipY] = point(0.6, 0);
    const edge = ctx.createLinearGradient(edgeX, edgeY, tipX, tipY);
    edge.addColorStop(0, rgba([119, 158, 219], a * 0.55));
    edge.addColorStop(0.44, rgba([195, 224, 251], a * 0.8));
    edge.addColorStop(0.7, rgba(variant % 5 === 0 ? [237, 219, 177] : [238, 246, 255], a * 0.95));
    edge.addColorStop(1, rgba([139, 183, 236], a * 0.5));
    ctx.strokeStyle = edge; ctx.stroke();
    // One offset triangular facet, not crossing axes or glittering highlights.
    const [sx, sy] = point(-0.07, -0.04);
    const [ax, ay] = point(...points[1] as [number, number]);
    const [bx, by] = point(...points[2] as [number, number]);
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ax, ay); ctx.lineTo(bx, by); ctx.closePath();
    ctx.fillStyle = rgba(PAL[variant % PAL.length], a * 0.18); ctx.fill();
    ctx.strokeStyle = rgba([214, 234, 255], a * 0.34); ctx.stroke();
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
      ctx.strokeStyle = rgba([158, 191, 234], al * strength); ctx.lineWidth = w; ctx.lineCap = "round"; ctx.stroke();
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
    // Varied faceted shards drift outward along the same living connection.
    ctx.lineWidth = 0.3; ctx.lineCap = "butt";
    const N = 24;
    for (let i = 1; i < N; i++) {
      const o = i * 6;
      const k = ((P[o] + t * P[o + 1] * 0.42) % 1) * grow;
      const g0 = fireAge < 99 ? Math.min(1, Math.max(0, (fireAge - k * 1.4 - 0.15) / 2.2)) : 0.5;
      const gr = 1 - Math.pow(1 - g0, 3); if (gr <= 0.01) continue;
      const [x, y, ux, uy] = bez(core, c1x, c1y, c2x, c2y, tx, ty, k);
      const tl = Math.hypot(ux, uy) || 1, fx = ux / tl, fy = uy / tl;
      const env = Math.sin(Math.PI * k);
      const wv = Math.sin(k * 14 - t * 1.6 + seed.b * 6) * 7 * env;
      const offset = wv + P[o + 2] * (3 + 8 * env);
      const bx = x - fy * offset, by = y + fx * offset;
      const vary = 0.55 + 0.45 * Math.abs(Math.sin(i * 2.31 + seed.a * 9)); // every crystal its own size
      const len = (3 + 11 * env) * vary * gr * (0.92 + 0.08 * Math.sin(t * 0.3 + i * 1.7));
      const fade = Math.sin(Math.PI * k);
      this.shard(bx, by, Math.atan2(fy, fx) + (P[o + 5] - 0.5) * 1.1,
        len * (1.15 + P[o + 5]), len * (0.35 + P[o + 5] * 0.65), i,
        (0.3 + 0.15 * vary) * strength * fade);
    }
    const g = ctx.createRadialGradient(tx, ty, 0, tx, ty, 26); // the synapse glow
    g.addColorStop(0, rgba([240, 246, 252], 0.3 * strength)); g.addColorStop(1, "rgba(207,224,238,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(tx, ty, 26, 0, Math.PI * 2); ctx.fill();
    if (fireAge < 3.4) { // a few asymmetrical facets settle into the reference point
      const fr = fireAge / 3.4, gr = 1 - Math.pow(1 - Math.min(1, fr * 1.6), 3), fadeOut = Math.pow(1 - fr, 1.5);
      const R = 9 + 21 * gr, rot = seed.a * 3;
      for (let i = 0; i < 5; i++) {
        const ang = rot + i * 2.399, rr = 7 + (1 - gr) * R;
        this.shard(tx + Math.cos(ang) * rr, ty + Math.sin(ang) * rr,
          ang + 0.4, 5 + (i % 3) * 3, 3 + (i % 2) * 2, i, fadeOut * 0.45);
      }
    }
  }
}
