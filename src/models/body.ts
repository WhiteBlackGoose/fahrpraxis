/** Lofted car bodies: one parameter set per model gives exterior, silhouette for traffic and the frame of the cockpit. */
import type * as THREE from 'three';
import type { V3 } from '../gfx/mesher';
import { Mesher } from '../gfx/mesher';
import type { CarId } from '../sim/cars';
import { clamp, lerp, smooth } from '../sim/path';

export interface BodyDef {
  L: number; W: number; H: number; wb: number; front: number; R: number; sill: number;
  /** z of windscreen foot, roof front, roof rear, rear window foot */ cowl: number; roofF: number; roofR: number; deck: number;
  hoodY: number; cowlY: number; deckY: number; tailY: number; roofW: number; nose: number; doors: 2 | 4; grille: 'bar' | 'mesh' | 'wide' | 'big' | 'none' | 'smile';
  light: 'round' | 'slim' | 'box' | 'bar'; clad: boolean; spokes: number; rim: string; twoTone?: string; spoiler?: boolean; rails?: boolean;
}
export const BODIES: Record<CarId, BodyDef> = {
  kiebitz: { L: 3.75, W: 1.7, H: 1.49, wb: 2.45, front: 0.72, R: 0.3, sill: 0.2, cowl: -0.82, roofF: -0.2, roofR: 1.42, deck: 1.78, hoodY: 0.76, cowlY: 0.96, deckY: 0.98, tailY: 0.94, roofW: 0.57, nose: 0.14, doors: 4, grille: 'bar', light: 'round', clad: false, spokes: 7, rim: '#b9bec2' },
  falke: { L: 4.35, W: 1.82, H: 1.36, wb: 2.6, front: 0.86, R: 0.325, sill: 0.15, cowl: -0.72, roofF: 0.02, roofR: 0.95, deck: 1.92, hoodY: 0.7, cowlY: 0.9, deckY: 0.98, tailY: 0.93, roofW: 0.55, nose: 0.2, doors: 2, grille: 'mesh', light: 'slim', clad: false, spokes: 10, rim: '#2b2d30', spoiler: true },
  reiher: { L: 4.75, W: 1.84, H: 1.48, wb: 2.85, front: 0.9, R: 0.325, sill: 0.18, cowl: -0.92, roofF: -0.22, roofR: 1.95, deck: 2.28, hoodY: 0.76, cowlY: 0.95, deckY: 1.0, tailY: 0.96, roofW: 0.59, nose: 0.16, doors: 4, grille: 'wide', light: 'box', clad: false, spokes: 5, rim: '#aeb4b8', rails: true },
  bussard: { L: 4.8, W: 1.92, H: 1.7, wb: 2.86, front: 0.9, R: 0.365, sill: 0.26, cowl: -0.88, roofF: -0.22, roofR: 1.75, deck: 2.2, hoodY: 0.98, cowlY: 1.14, deckY: 1.18, tailY: 1.1, roofW: 0.63, nose: 0.12, doors: 4, grille: 'big', light: 'box', clad: true, spokes: 6, rim: '#8f959a', rails: true },
  kolibri: { L: 3.6, W: 1.65, H: 1.53, wb: 2.5, front: 0.56, R: 0.3, sill: 0.2, cowl: -0.98, roofF: -0.3, roofR: 1.3, deck: 1.66, hoodY: 0.82, cowlY: 0.98, deckY: 1.0, tailY: 0.95, roofW: 0.57, nose: 0.17, doors: 4, grille: 'smile', light: 'round', clad: true, spokes: 4, rim: '#e8ebec', twoTone: '#f3f1ea' },
  albatros: { L: 4.95, W: 1.9, H: 1.44, wb: 2.95, front: 0.88, R: 0.345, sill: 0.16, cowl: -1.06, roofF: -0.2, roofR: 1.05, deck: 2.18, hoodY: 0.7, cowlY: 0.9, deckY: 1.02, tailY: 0.98, roofW: 0.57, nose: 0.22, doors: 4, grille: 'none', light: 'bar', clad: false, spokes: 5, rim: '#5b6166' },
};

const interp = (pts: [number, number][], x: number) => {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) return lerp(pts[i - 1][1], pts[i][1], smoothish((x - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0])));
  return pts[pts.length - 1][1];
};
const smoothish = (t: number) => lerp(t, smooth(t), 0.4);

export class Body {
  zF: number; zR: number; axF: number; axR: number;
  constructor(public d: BodyDef) {
    this.axF = -d.wb / 2; this.axR = d.wb / 2; this.zF = this.axF - d.front; this.zR = this.zF + d.L;
  }
  /** half width at z */
  w(z: number): number {
    const { d } = this;
    const f = clamp((z - this.zF) / 1.1, 0, 1); const r = clamp((this.zR - z) / 1.0, 0, 1);
    return (d.W / 2) * (1 - 0.14 * (1 - f) ** 2.2) * (1 - 0.11 * (1 - r) ** 2.2);
  }
  /** upper edge of the lower body */
  top(z: number): number {
    const { d } = this;
    return interp([[this.zF + 0.1, d.hoodY - 0.1], [this.zF + 0.32, d.hoodY], [d.cowl, d.cowlY], [d.cowl + 0.7, (d.cowlY + d.deckY) / 2], [d.deck, d.deckY], [this.zR - 0.08, d.tailY]], z);
  }
  bottom(z: number): number {
    const { d } = this; const Ra = d.R + 0.055;
    let y = d.sill + 0.1 * smooth(1 - (z - this.zF) / 0.5) + 0.12 * smooth(1 - (this.zR - z) / 0.5);
    for (const a of [this.axF, this.axR]) { const t = Math.abs(z - a); if (t < Ra) y = Math.max(y, d.R + Math.sqrt(Ra * Ra - t * t)); }
    return y;
  }
  private bulge(v: number) { return 0.945 + 0.055 * Math.sin(clamp(v * 1.15 + 0.12, 0, 1) * Math.PI) ** 0.8 - 0.025 * (v > 0.9 ? (v - 0.9) * 10 : 0) - (v < 0.12 ? (0.12 - v) * 0.25 : 0); }
  /** front (end = -1) or rear (+1) face: height fraction v, lateral t -1..1 */
  face(end: -1 | 1, v: number, t: number, out = 0): V3 {
    const { d } = this;
    const z0 = end < 0 ? this.zF : this.zR; const yb = this.bottom(z0); const yt = this.top(z0 - end * 0.08);
    const y = lerp(yb, yt, v);
    const lean = end < 0 ? 0.1 * v ** 3 + 0.07 * (1 - v) ** 2 : 0.07 * v ** 2 + 0.1 * (1 - v) ** 2;
    const bow = (end < 0 ? d.nose : 0.1) * Math.abs(t) ** 2.4;
    return [t * this.w(z0) * 0.955, y, z0 - end * (lean + bow) + end * out];
  }
  /** side surface: z along, height fraction v; s = side */
  side(z: number, v: number, s: -1 | 1, out = 0): V3 {
    const c = clamp((z - this.zF) / 0.55, 0, 1); const e = clamp((this.zR - z) / 0.45, 0, 1);
    const yb = this.bottom(z); const yt = this.top(z); const y = lerp(yb, yt, v);
    const k = lerp(0.955, this.bulge(v), Math.min(smooth(c), smooth(e)));
    let zz = z;
    if (c < 1) { const f = this.face(-1, v, 1); zz += (f[2] - this.zF) * (1 - c) ** 1.5; }
    if (e < 1) { const f = this.face(1, v, 1); zz += (f[2] - this.zR) * (1 - e) ** 1.5; }
    return [s * (this.w(z) * k + out), y, zz];
  }
  /** bonnet / deck surface */
  upper(z: number, t: number): V3 {
    const p = this.side(z, 1, 1); const crown = 0.05 * (1 - t * t);
    const f = clamp((z - this.zF) / 0.55, 0, 1); const e = clamp((this.zR - z) / 0.45, 0, 1);
    const cF = this.face(-1, 1, t)[2] - this.zF; const cR = this.face(1, 1, t)[2] - this.zR;
    return [p[0] * t, p[1] + crown * Math.min(1, f * 3, e * 3), z + cF * (1 - f) ** 1.5 + cR * (1 - e) ** 1.5];
  }
  belt(z: number) { return this.side(z, 1, 1)[0] - 0.015; }
  /** greenhouse corner points for one side (x > 0) */
  house() {
    const { d } = this;
    const y = d.H - 0.045;
    return { fb: [this.belt(d.cowl), this.top(d.cowl) - 0.01, d.cowl] as V3, ft: [d.roofW, y - 0.03, d.roofF] as V3, rt: [d.roofW * 0.97, y - 0.05, d.roofR] as V3, rb: [this.belt(d.deck) - 0.03, this.top(d.deck) - 0.01, d.deck] as V3 };
  }
}

const mix = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
/** Bilinear patch with outward bulge. */
export function patch(a: V3, b: V3, c: V3, d: V3, n: V3, bulge: number): (u: number, v: number, out?: number) => V3 {
  return (u, v, out = 0) => { const p = mix(mix(a, b, u), mix(d, c, u), v); const k = bulge * 4 * u * (1 - u) * 0.6 + bulge * 1.6 * v * (1 - v) + out; return [p[0] + n[0] * k, p[1] + n[1] * k, p[2] + n[2] * k]; };
}
export function sheet(M: Mesher, mat: string, f: (u: number, v: number, o?: number) => V3, u0: number, u1: number, v0: number, v1: number, nu: number, nv: number, out: number, flip = false) {
  const pts: V3[][] = [];
  for (let i = 0; i <= nv; i++) { const row: V3[] = []; for (let j = 0; j <= nu; j++) row.push(f(lerp(u0, u1, j / nu), lerp(v0, v1, i / nv), out)); pts.push(row); }
  M.grid(mat, pts, flip);
}

/** Emits the whole car. Materials: paint, roofPaint, glass, trim, chrome, tyre, rim, head, tail, left, right, rev, plate. */
export function buildBody(M: Mesher, id: CarId, high: boolean, part: 'all' | 'lower' | 'upper' = 'all') {
  const d = BODIES[id]; const B = new Body(d);
  const white = () => M.color('#ffffff');
  if (part !== 'upper') {
    // columns, denser around the wheel arches
    const zs = new Set<number>(); const n = high ? 44 : 14;
    for (let i = 0; i <= n; i++) zs.add(lerp(B.zF, B.zR, i / n));
    if (high) for (const e of [0.03, 0.07, 0.13]) { zs.add(B.zF + e); zs.add(B.zR - e); }
    const Ra = d.R + 0.055; const k = high ? 18 : 7;
    for (const a of [B.axF, B.axR]) for (let i = 0; i <= k; i++) zs.add(a - Math.cos((i / k) * Math.PI) * Ra);
    const Z = [...zs].sort((a, b) => a - b); const rows = high ? 12 : 4;
    white();
    for (const s of [1, -1] as const) {
      const pts: V3[][] = []; for (let i = 0; i <= rows; i++) pts.push(Z.map((z) => B.side(z, i / rows, s)));
      M.grid('paint', pts, s > 0);
      // arch lining and lip
      for (const a of [B.axF, B.axR]) {
        const lip: V3[][] = [[], [], []]; const m = high ? 20 : 8;
        for (let i = 0; i <= m; i++) { const z = a - Math.cos((i / m) * Math.PI) * Ra * 0.999; const p = B.side(z, 0, s); lip[0].push([p[0] - s * 0.3, p[1], z]); lip[1].push([p[0] + s * 0.004, p[1], z]); lip[2].push([p[0] + s * 0.008, p[1] + (d.clad ? 0.06 : 0.018), z + (z - a) * (d.clad ? 0.1 : 0.03)]); }
        M.color('#0b0c0d').grid('trim', [lip[0], lip[1]], s > 0); if (d.clad) M.color('#1b1d1f').grid('trim', [lip[1], lip[2]], s > 0); white();
      }
      // sill trim
      M.color(d.clad ? '#1b1d1f' : '#141516'); const q: V3[][] = [[], []]; for (let i = 0; i <= 8; i++) { const z = lerp(B.axF + Ra, B.axR - Ra, i / 8); q[0].push(B.side(z, 0, s, 0.006)); q[1].push(B.side(z, d.clad ? 0.2 : 0.07, s, 0.006)); } M.grid('trim', q, s > 0); white();
    }
    const cols = high ? 14 : 4;
    const strip = (z0: number, z1: number, m: number) => { const pts: V3[][] = []; for (let i = 0; i <= m; i++) { const z = lerp(z0, z1, i / m); pts.push(Array.from({ length: cols + 1 }, (_, j) => B.upper(z, (j / cols) * 2 - 1))); } M.grid('paint', pts, true); };
    strip(B.zF, d.cowl + 0.02, high ? 16 : 5); strip(d.deck - 0.02, B.zR, high ? 6 : 2);
    for (const end of [-1, 1] as const) { const pts: V3[][] = []; const m = high ? 10 : 3; for (let i = 0; i <= m; i++) pts.push(Array.from({ length: cols + 1 }, (_, j) => B.face(end, i / m, (j / cols) * 2 - 1))); M.grid('paint', pts, end < 0); }
    M.color('#0d0e0f').box('trim', -d.W * 0.4, d.sill + 0.02, B.zF + 0.3, d.W * 0.4, d.sill + 0.1, B.zR - 0.3); white();

    const F = (end: -1 | 1) => (u: number, v: number, o = 0) => B.face(end, v, u, o);
    const on = (mat: string, end: -1 | 1, t0: number, t1: number, v0: number, v1: number, out = 0.006, nu = 6) => sheet(M, mat, F(end), t0, t1, v0, v1, high ? nu : 2, 1, out, end < 0);
    // front: grille, intake, lamps, plate
    M.color('#0c0d0e');
    on('trim', -1, -0.72, 0.72, 0.03, 0.26, 0.004, 10);
    if (d.grille === 'bar') on('trim', -1, -0.46, 0.46, 0.6, 0.7, 0.006, 8);
    if (d.grille === 'mesh') { on('trim', -1, -0.55, 0.55, 0.34, 0.7, 0.006, 8); M.color('#3c4043'); if (high) for (let i = 0; i < 5; i++) on('trim', -1, -0.53, 0.53, 0.38 + i * 0.065, 0.395 + i * 0.065, 0.012, 8); }
    if (d.grille === 'wide') { on('trim', -1, -0.5, 0.5, 0.5, 0.78, 0.006, 8); M.color('#c9ced1'); for (let i = 0; i < 3; i++) on('chrome', -1, -0.5, 0.5, 0.54 + i * 0.08, 0.56 + i * 0.08, 0.014, 8); }
    if (d.grille === 'big') { for (const s of [-1, 1]) on('trim', -1, s * 0.05, s * 0.42, 0.42, 0.84, 0.008, 5); M.color('#c9ced1'); if (high) for (let i = -8; i <= 8; i++) if (Math.abs(i) > 0) on('chrome', -1, i * 0.05 - 0.007, i * 0.05 + 0.007, 0.44, 0.82, 0.018, 1); }
    if (d.grille === 'smile') { M.color('#1b1d1f'); on('trim', -1, -0.78, 0.78, 0.58, 0.8, 0.014, 14); }
    for (const s of [-1, 1] as const) {
      const lamp = (mat: string, end: -1 | 1, a: number, b: number, v0: number, v1: number, o: number) => on(mat, end, Math.min(s * a, s * b), Math.max(s * a, s * b), v0, v1, o, 4);
      M.color('#16181a');
      const sideLamp = (mat: string, end: -1 | 1, len: number, v0: number, v1: number, o: number) => { const z0 = end < 0 ? B.zF : B.zR; sheet(M, mat, (u, v, q = 0) => { const p = B.side(z0 - end * u * len, v, s, q); return p; }, 0, 1, v0, v1, high ? 4 : 1, 1, o, end < 0 ? s > 0 : s < 0); };
      const turn = s < 0 ? 'left' : 'right';
      if (d.light === 'bar') { lamp('trim', -1, 0.0, 1, 0.72, 0.9, 0.006); sideLamp('trim', -1, 0.18, 0.72, 0.9, 0.006); white(); lamp('head', -1, 0.0, 0.62, 0.83, 0.87, 0.012); lamp('head', -1, 0.64, 0.98, 0.75, 0.87, 0.012); M.color('#ffffff'); sideLamp(turn, -1, 0.16, 0.76, 0.8, 0.012); }
      else if (d.light === 'slim') { lamp('trim', -1, 0.55, 1, 0.72, 0.9, 0.006); sideLamp('trim', -1, 0.24, 0.76, 0.9, 0.006); white(); lamp('head', -1, 0.6, 0.97, 0.79, 0.88, 0.012); lamp(turn, -1, 0.6, 0.97, 0.735, 0.765, 0.012); sideLamp(turn, -1, 0.2, 0.8, 0.84, 0.012); }
      else if (d.light === 'round') {
        const c = B.face(-1, 0.76, s * 0.76, 0.0); M.push().translate(c[0], c[1], c[2]).rotY(-s * 0.42).rotX(-Math.PI / 2 - 0.1); M.color('#c9ced1').cyl('chrome', 0.115, -0.09, 0.012, high ? 24 : 10); white().cyl('head', 0.095, -0.02, 0.02, high ? 24 : 10); M.pop(); lamp(turn, -1, 0.62, 0.92, 0.48, 0.53, 0.01);
      } else { lamp('trim', -1, 0.56, 1, 0.62, 0.86, 0.006); sideLamp('trim', -1, 0.26, 0.68, 0.86, 0.006); white(); lamp('head', -1, 0.6, 0.76, 0.67, 0.82, 0.012); lamp('head', -1, 0.79, 0.97, 0.67, 0.82, 0.012); lamp(turn, -1, 0.6, 0.97, 0.635, 0.655, 0.012); sideLamp(turn, -1, 0.2, 0.72, 0.76, 0.012); }
      // rear lamps
      white();
      if (d.light === 'bar') { lamp('tail', 1, 0, 1, 0.76, 0.84, 0.008); sideLamp('tail', 1, 0.2, 0.76, 0.84, 0.008); lamp(turn, 1, 0.66, 0.96, 0.7, 0.745, 0.008); lamp('rev', 1, 0.5, 0.62, 0.7, 0.745, 0.008); } else if (d.light === 'slim') { lamp('tail', 1, 0.42, 1, 0.76, 0.88, 0.008); sideLamp('tail', 1, 0.22, 0.76, 0.88, 0.008); lamp(turn, 1, 0.6, 0.97, 0.69, 0.75, 0.008); lamp('rev', 1, 0.44, 0.57, 0.69, 0.75, 0.008); } else { lamp('tail', 1, 0.74, 1, 0.62, 0.95, 0.008); sideLamp('tail', 1, 0.13, 0.62, 0.95, 0.008); lamp(turn, 1, 0.74, 0.99, 0.52, 0.61, 0.008); lamp('rev', 1, 0.74, 0.99, 0.45, 0.51, 0.008); }
      // mirrors, handles, seams
      if (high) {
        const seam = (z: number, lean = 0) => { const a: V3[] = []; const b: V3[] = []; for (let i = 0; i <= 10; i++) { const v = i / 10; const zz = z + lean * (1 - v); if (B.bottom(zz) > d.sill + 0.12 && v < 0.05) continue; a.push(B.side(zz - 0.004, v, s, 0.0015)); b.push(B.side(zz + 0.004, v, s, 0.0015)); } M.color('#08090a').grid('trim', [a, b], s < 0); };
        const mid = d.doors === 4 ? lerp(d.cowl, d.deck, 0.46) : d.deck - 1.25;
        seam(d.cowl + 0.12); seam(mid); if (d.doors === 4) seam(Math.min(B.axR - 0.12, mid + 1.0), 0.0);
        for (const z of d.doors === 4 ? [mid - 0.13, Math.min(B.axR - 0.22, mid + 0.88)] : [mid - 0.14]) { white(); sheet(M, 'paint', (u, v, o = 0) => B.side(z - 0.16 * u, v, s, o + 0.022), 0, 1, 0.8, 0.85, 3, 1, 0, s < 0); M.color('#08090a'); sheet(M, 'trim', (u, v, o = 0) => B.side(z - 0.17 * u, v, s, o), 0, 1, 0.75, 0.8, 3, 1, 0.003, s < 0); }
      }
    }
    // plates
    for (const end of [-1, 1] as const) {
      const p = B.face(end, end < 0 ? 0.33 : d.light === 'box' ? 0.66 : 0.5, 0, 0.012); M.push().translate(p[0], p[1], p[2]); if (end < 0) M.rotY(Math.PI);
      white().quad('plate', [-0.26, -0.055, 0], [0.26, -0.055, 0], [0.26, 0.055, 0], [-0.26, 0.055, 0]); M.pop();
    }
    M.color('#101112'); on('trim', 1, -0.8, 0.8, 0.02, 0.2, 0.004, 8);
    if (id !== 'kolibri' && id !== 'albatros') { M.color('#c5cacd'); for (const s of id === 'falke' ? [-0.62, 0.62] : [0.6]) { const p = B.face(1, 0.06, s); M.push().translate(p[0], p[1] - 0.02, p[2] - 0.08).rotX(Math.PI / 2).cyl('chrome', 0.04, 0, 0.13, 10).pop(); } }
    if (id === 'reiher' || id === 'kiebitz') { M.color('#c9ced1'); const p = B.face(-1, 0.65, 0, 0.012); M.push().translate(p[0], p[1], p[2]).rotX(-Math.PI / 2).cyl('chrome', 0.045, -0.01, 0.012, 14).pop(); }
  }
  if (part !== 'lower') {
    const { fb, ft, rt, rb } = B.house(); const m = (p: V3, s: number): V3 => [p[0] * s, p[1], p[2]];
    const nu = high ? 12 : 3; const nv = high ? 6 : 2; const roofMat = d.twoTone ? 'roofPaint' : 'paint'; const tone = () => M.color(d.twoTone ?? '#ffffff');
    for (const s of [1, -1] as const) {
      const f = patch(m(fb, s), m(rb, s), m(rt, s), m(ft, s), [s, 0, 0], 0.028);
      tone(); sheet(M, roofMat, f, 0, 1, 0, 1, nu, nv, 0, s > 0);
      const mid = d.doors === 4 ? 0.47 : 0.56; const cols: [number, number][] = d.doors === 4 ? [[0.085, mid - 0.012], [mid + 0.012, 0.76], [0.785, 0.93]] : [[0.1, mid], [mid + 0.02, 0.86]];
      M.color('#08090a'); sheet(M, 'trim', f, 0.06, 0.95, 0.03, 0.93, nu, nv, 0.004, s > 0);
      white(); for (const [a, b] of cols) sheet(M, 'glass', f, a, b, 0.07, 0.89, high ? 6 : 2, high ? 4 : 1, 0.008, s > 0);
      if (d.rails) { M.color('#9da3a7'); const p: V3[] = []; for (let i = 0; i <= 8; i++) { const q = mix(m(ft, s), m(rt, s), 0.06 + (i / 8) * 0.88); p.push([q[0] - s * 0.02, q[1] + 0.075 - (i === 0 || i === 8 ? 0.05 : 0), q[2]]); } M.tube('chrome', p, 0.014, high ? 6 : 3); }
    }
    for (const s of [-1, 1] as const) {
      const h = B.house(); const mz = lerp(h.fb[2], h.ft[2], 0.28); const mx = lerp(h.fb[0], h.ft[0], 0.2);
      M.push().translate(s * (mx + 0.14), d.cowlY + 0.1, mz); white().geom('paint', mirrorShell()); M.pop(); M.color('#111213').box('trim', s > 0 ? mx - 0.02 : -mx - 0.1, d.cowlY + 0.02, mz - 0.03, s > 0 ? mx + 0.1 : -mx + 0.02, d.cowlY + 0.06, mz + 0.03);
    }
    const roof = patch(m(ft, -1), m(ft, 1), m(rt, 1), m(rt, -1), [0, 1, 0], 0.034);
    tone(); sheet(M, roofMat, roof, 0, 1, 0, 1, high ? 12 : 4, high ? 10 : 3, 0, true);
    const ws = patch(m(fb, -1), m(fb, 1), m(ft, 1), m(ft, -1), [0, 0.5, -0.86], 0.05); M.color('#08090a'); sheet(M, 'trim', ws, 0, 1, 0, 1, high ? 12 : 4, high ? 6 : 1, 0, true); white(); sheet(M, 'glass', ws, 0.05, 0.95, 0.04, 0.95, high ? 12 : 4, high ? 6 : 1, 0.006, true);
    const rw = patch(m(rb, -1), m(rb, 1), m(rt, 1), m(rt, -1), [0, 0.5, 0.86], 0.035); tone(); sheet(M, roofMat, rw, 0, 1, 0, 1, high ? 12 : 4, high ? 6 : 1, 0); white(); sheet(M, 'glass', rw, 0.09, 0.91, 0.14, 0.86, high ? 12 : 4, high ? 6 : 1, 0.008);
    sheet(M, 'tail', rw, 0.4, 0.6, 0.95, 0.985, 2, 1, 0.012);
    if (d.spoiler) { white(); const pts: V3[][] = []; for (const [dz, dy] of [[-0.12, 0.012], [0.12, 0.05], [0.13, 0.03], [-0.1, 0.0]]) pts.push(Array.from({ length: 11 }, (_, j) => { const t = (j / 10) * 2 - 1; return [t * rb[0] * 0.93, rb[1] + dy + 0.04 * (1 - t * t), rb[2] + dz - 0.05 * t * t] as V3; })); M.grid('paint', pts, true); }
  }
}

let shell: THREE.BufferGeometry | null = null;
export function mirrorShell() {
  if (shell) return shell;
  const M = new Mesher(); const pts: V3[][] = [];
  for (let i = 0; i <= 6; i++) { const a = (i / 6) * Math.PI / 2; const r = Math.cos(a); pts.push(Array.from({ length: 17 }, (_, j) => { const b = (j / 16) * Math.PI * 2; const c = Math.cos(b); const s = Math.sin(b); return [Math.sign(c) * Math.abs(c) ** 0.6 * 0.115 * (0.35 + 0.65 * r), Math.sign(s) * Math.abs(s) ** 0.6 * 0.072 * (0.35 + 0.65 * r), 0.05 - Math.sin(a) * 0.12] as V3; })); }
  M.grid('m', pts, false);
  shell = M.geometry('m');
  return shell;
}

export function wheel(M: Mesher, R: number, spokes: number, rim: string, high: boolean, w = 0.2) { // axis = X, outer face +X, centred
  M.push().rotZ(-Math.PI / 2);
  const h = w / 2; const r = R * 0.7; const seg = high ? 32 : 12;
  M.color('#131415').lathe('tyre', [[r, -h * 0.9], [R * 0.93, -h], [R, -h * 0.7], [R, h * 0.7], [R * 0.93, h], [r, h * 0.92]], seg);
  M.color('#0b0c0d').lathe('tyre', [[r * 0.98, h * 0.2], [0.001, h * 0.2]], high ? 20 : 8);
  M.color(rim).lathe('rim', [[r, h * 0.92], [r * 0.93, h * 0.86], [r * 0.9, h * 0.2]], seg);
  for (let i = 0; i < spokes; i++) { M.push().rotY((i / spokes) * Math.PI * 2); const a = spokes > 7 ? 0.016 : spokes > 5 ? 0.024 : 0.034; const y = h * 0.8; M.quad('rim', [-a * 1.3, y, 0.02], [a * 1.3, y, 0.02], [a * 0.9, y - 0.004, r * 0.95], [-a * 0.9, y - 0.004, r * 0.95]); if (high) { M.quad('rim', [a * 1.3, y, 0.02], [a * 1.3, y - 0.045, 0.02], [a * 0.9, y - 0.045, r * 0.95], [a * 0.9, y, r * 0.95]).quad('rim', [-a * 1.3, y - 0.045, 0.02], [-a * 1.3, y, 0.02], [-a * 0.9, y, r * 0.95], [-a * 0.9, y - 0.045, r * 0.95]); } M.pop(); }
  M.lathe('rim', [[R * 0.2, h * 0.7], [R * 0.17, h * 0.88], [0.001, h * 0.9]], high ? 16 : 6);
  if (high) M.color('#8d9296').lathe('chrome', [[r * 0.8, h * 0.25], [r * 0.2, h * 0.25]], 24);
  M.pop();
}
