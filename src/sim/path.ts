/** Small deterministic helpers and arc-length parametrised polylines on the ground plane (x east, z south). */
export interface P2 { x: number; z: number }

export const TAU = Math.PI * 2;
export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => { const k = clamp(t, 0, 1); return k * k * (3 - 2 * k); };
export const wrap = (a: number) => { let r = (a + Math.PI) % TAU; if (r < 0) r += TAU; return r - Math.PI; };
export const approach = (v: number, target: number, step: number) => (v < target ? Math.min(target, v + step) : Math.max(target, v - step));

export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface Pose { x: number; z: number; a: number }

/** Heading a: forward = (cos a, sin a) in (x, z); growing a turns right. Right-hand normal = (-sin a, cos a). */
export class Path {
  readonly xs: Float64Array;
  readonly zs: Float64Array;
  readonly ss: Float64Array;
  readonly length: number;

  constructor(pts: P2[]) {
    const clean: P2[] = [];
    for (const p of pts) {
      const l = clean[clean.length - 1];
      if (!l || Math.hypot(l.x - p.x, l.z - p.z) > 1e-3) clean.push(p);
    }
    if (clean.length === 1) clean.push({ x: clean[0].x + 0.01, z: clean[0].z });
    const n = clean.length;
    this.xs = new Float64Array(n);
    this.zs = new Float64Array(n);
    this.ss = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      this.xs[i] = clean[i].x;
      this.zs[i] = clean[i].z;
      if (i) this.ss[i] = this.ss[i - 1] + Math.hypot(clean[i].x - clean[i - 1].x, clean[i].z - clean[i - 1].z);
    }
    this.length = this.ss[n - 1];
  }

  private seg(s: number): number {
    const { ss } = this;
    let lo = 0;
    let hi = ss.length - 2;
    while (lo < hi) {
      const m = (lo + hi + 1) >> 1;
      if (ss[m] <= s) lo = m;
      else hi = m - 1;
    }
    return lo;
  }

  /** Position at arc length s, extrapolated straight beyond the ends; lat shifts to the right. */
  at(s: number, lat = 0, out: Pose = { x: 0, z: 0, a: 0 }): Pose {
    const { xs, zs, ss } = this;
    const i = this.seg(s);
    const l = ss[i + 1] - ss[i];
    const t = (s - ss[i]) / l;
    const dx = xs[i + 1] - xs[i];
    const dz = zs[i + 1] - zs[i];
    // Smooth the heading between neighbouring segments so vehicles do not jerk on the polyline's corners.
    let a = Math.atan2(dz, dx);
    if (t > 0.5 && i + 2 < xs.length) {
      const b = Math.atan2(zs[i + 2] - zs[i + 1], xs[i + 2] - xs[i + 1]);
      a += wrap(b - a) * (Math.min(t, 1) - 0.5);
    } else if (t < 0.5 && i > 0) {
      const b = Math.atan2(zs[i] - zs[i - 1], xs[i] - xs[i - 1]);
      a += wrap(b - a) * (0.5 - Math.max(t, 0));
    }
    out.x = xs[i] + dx * t - Math.sin(a) * lat;
    out.z = zs[i] + dz * t + Math.cos(a) * lat;
    out.a = a;
    return out;
  }

  /** Nearest point: s, signed lateral offset (right positive) and distance. */
  project(x: number, z: number): { s: number; lat: number; d: number } {
    const { xs, zs, ss } = this;
    let best = Infinity;
    let bs = 0;
    let bl = 0;
    for (let i = 0; i + 1 < xs.length; i++) {
      const dx = xs[i + 1] - xs[i];
      const dz = zs[i + 1] - zs[i];
      const l2 = dx * dx + dz * dz;
      const t = clamp(((x - xs[i]) * dx + (z - zs[i]) * dz) / l2, 0, 1);
      const ex = x - xs[i] - dx * t;
      const ez = z - zs[i] - dz * t;
      const d = ex * ex + ez * ez;
      if (d < best) {
        best = d;
        const l = Math.sqrt(l2);
        bs = ss[i] + l * t;
        bl = (dx * ez - dz * ex) / l;
      }
    }
    const d = Math.sqrt(best);
    return { s: bs, lat: Math.abs(bl) < d - 1e-6 ? Math.sign(bl || 1) * d : bl, d };
  }

  slice(s0: number, s1: number, lat = 0, step = 2): P2[] {
    const n = Math.max(1, Math.ceil(Math.abs(s1 - s0) / step));
    const r: P2[] = [];
    for (let i = 0; i <= n; i++) {
      const p = this.at(s0 + ((s1 - s0) * i) / n, lat);
      r.push({ x: p.x, z: p.z });
    }
    return r;
  }
}

export function bezier(p0: P2, p1: P2, p2: P2, p3: P2, n: number): P2[] {
  const r: P2[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const u = 1 - t;
    const a = u * u * u;
    const b = 3 * u * u * t;
    const c = 3 * u * t * t;
    const d = t * t * t;
    r.push({ x: a * p0.x + b * p1.x + c * p2.x + d * p3.x, z: a * p0.z + b * p1.z + c * p2.z + d * p3.z });
  }
  return r;
}

export const quad = (p0: P2, c: P2, p1: P2, n: number): P2[] =>
  bezier(p0, { x: lerp(p0.x, c.x, 2 / 3), z: lerp(p0.z, c.z, 2 / 3) }, { x: lerp(p1.x, c.x, 2 / 3), z: lerp(p1.z, c.z, 2 / 3) }, p1, n);

/** Centripetal-ish Catmull-Rom through all points. */
export function spline(pts: P2[], step = 3): P2[] {
  if (pts.length === 2) return new Path(pts).slice(0, Math.hypot(pts[0].x - pts[1].x, pts[0].z - pts[1].z), 0, step);
  const r: P2[] = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    const p = pts[i - 1] ?? { x: 2 * a.x - b.x, z: 2 * a.z - b.z };
    const q = pts[i + 2] ?? { x: 2 * b.x - a.x, z: 2 * b.z - a.z };
    const l = Math.hypot(b.x - a.x, b.z - a.z);
    const la = Math.hypot(b.x - p.x, b.z - p.z) || 1;
    const lb = Math.hypot(q.x - a.x, q.z - a.z) || 1;
    const k = l / 3;
    const seg = bezier(a, { x: a.x + ((b.x - p.x) / la) * k, z: a.z + ((b.z - p.z) / la) * k },
      { x: b.x - ((q.x - a.x) / lb) * k, z: b.z - ((q.z - a.z) / lb) * k }, b, Math.max(2, Math.ceil(l / step)));
    if (i) seg.shift();
    r.push(...seg);
  }
  return r;
}
