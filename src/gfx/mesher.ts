/** Collects quads, boxes, lathes and grids per material into indexed buffers. Everything static in the town goes through this. */
import * as THREE from 'three';

class Buf {
  data = new Float32Array(4096 * 11);
  idx: number[] = [];
  n = 0;
  push(x: number, y: number, z: number, nx: number, ny: number, nz: number, u: number, v: number, r: number, g: number, b: number): number {
    if ((this.n + 1) * 11 > this.data.length) { const d = new Float32Array(this.data.length * 2); d.set(this.data); this.data = d; }
    const o = this.n * 11;
    const d = this.data;
    d[o] = x; d[o + 1] = y; d[o + 2] = z; d[o + 3] = nx; d[o + 4] = ny; d[o + 5] = nz; d[o + 6] = u; d[o + 7] = v; d[o + 8] = r; d[o + 9] = g; d[o + 10] = b;
    return this.n++;
  }
  geometry(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    const pick = (off: number, size: number) => {
      const a = new Float32Array(this.n * size);
      for (let i = 0; i < this.n; i++) for (let k = 0; k < size; k++) a[i * size + k] = this.data[i * 11 + off + k];
      return new THREE.BufferAttribute(a, size);
    };
    g.setAttribute('position', pick(0, 3));
    g.setAttribute('normal', pick(3, 3));
    g.setAttribute('uv', pick(6, 2));
    g.setAttribute('color', pick(8, 3));
    g.setIndex(this.n > 65535 ? new THREE.BufferAttribute(new Uint32Array(this.idx), 1) : new THREE.BufferAttribute(new Uint16Array(this.idx), 1));
    return g;
  }
}

export type V3 = [number, number, number];
const cA = new THREE.Vector3();
const cB = new THREE.Vector3();
const cC = new THREE.Vector3();
const nn = new THREE.Vector3();
const col = new THREE.Color();

export class Mesher {
  bufs = new Map<string, Buf>();
  m = new THREE.Matrix4();
  private nm = new THREE.Matrix3();
  private stack: THREE.Matrix4[] = [];
  private r = 1; private g = 1; private b = 1;
  prefix = '';

  buf(mat: string): Buf { const k = this.prefix + mat; let b = this.bufs.get(k); if (!b) this.bufs.set(k, (b = new Buf())); return b; }
  color(c: THREE.ColorRepresentation): this { col.set(c); this.r = col.r; this.g = col.g; this.b = col.b; return this; }
  set(m: THREE.Matrix4): this { this.m.copy(m); this.nm.getNormalMatrix(this.m); return this; }
  push(): this { this.stack.push(this.m.clone()); return this; }
  pop(): this { return this.set(this.stack.pop()!); }
  translate(x: number, y: number, z: number): this { return this.mul(new THREE.Matrix4().makeTranslation(x, y, z)); }
  rotY(a: number): this { return this.mul(new THREE.Matrix4().makeRotationY(a)); }
  rotX(a: number): this { return this.mul(new THREE.Matrix4().makeRotationX(a)); }
  rotZ(a: number): this { return this.mul(new THREE.Matrix4().makeRotationZ(a)); }
  mul(m: THREE.Matrix4): this { this.m.multiply(m); this.nm.getNormalMatrix(this.m); return this; }

  vert(b: Buf, p: V3, n: V3, u: number, v: number): number {
    cA.set(p[0], p[1], p[2]).applyMatrix4(this.m);
    nn.set(n[0], n[1], n[2]).applyMatrix3(this.nm).normalize();
    return b.push(cA.x, cA.y, cA.z, nn.x, nn.y, nn.z, u, v, this.r, this.g, this.b);
  }

  /** Counter-clockwise quad a,b,c,d seen from the front; uv rectangle [u0,v0,u1,v1] with a = (u0,v0), c = (u1,v1). */
  quad(mat: string, a: V3, b: V3, c: V3, d: V3, uv: [number, number, number, number] = [0, 0, 1, 1]): this {
    cA.set(...a); cB.set(...b); cC.set(...c);
    let n = cB.clone().sub(cA).cross(cC.clone().sub(cA));
    if (n.lengthSq() < 1e-12) n = new THREE.Vector3(...c).sub(new THREE.Vector3(...a)).cross(new THREE.Vector3(...d).sub(new THREE.Vector3(...a)));
    n.normalize();
    const N: V3 = [n.x, n.y, n.z];
    const f = this.buf(mat);
    const i = this.vert(f, a, N, uv[0], uv[1]);
    this.vert(f, b, N, uv[2], uv[1]);
    this.vert(f, c, N, uv[2], uv[3]);
    this.vert(f, d, N, uv[0], uv[3]);
    f.idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
    return this;
  }

  tri(mat: string, a: V3, b: V3, c: V3, uv: [number, number][] = [[0, 0], [1, 0], [0.5, 1]]): this {
    cA.set(...a); cB.set(...b); cC.set(...c);
    const n = cB.clone().sub(cA).cross(cC.clone().sub(cA)).normalize();
    const N: V3 = [n.x, n.y, n.z];
    const f = this.buf(mat);
    const i = this.vert(f, a, N, ...uv[0]);
    this.vert(f, b, N, ...uv[1]);
    this.vert(f, c, N, ...uv[2]);
    f.idx.push(i, i + 1, i + 2);
    return this;
  }

  /** Axis-aligned box from (x0,y0,z0) to (x1,y1,z1); uvs in metres times `s`. skip: letters of omitted faces among "xXyYzZ". */
  box(mat: string, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, skip = '', s = 1): this {
    const w = (x1 - x0) * s; const h = (y1 - y0) * s; const d = (z1 - z0) * s;
    if (!skip.includes('Z')) this.quad(mat, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, w, h]);
    if (!skip.includes('z')) this.quad(mat, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, w, h]);
    if (!skip.includes('X')) this.quad(mat, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [0, 0, d, h]);
    if (!skip.includes('x')) this.quad(mat, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [0, 0, d, h]);
    if (!skip.includes('Y')) this.quad(mat, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 0, w, d]);
    if (!skip.includes('y')) this.quad(mat, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, 0, w, d]);
    return this;
  }

  /** Smooth surface through a grid of points [row][column]; faces look to the side of (column × row) direction. */
  grid(mat: string, pts: V3[][], flip = false, uv?: (i: number, j: number) => [number, number], skip?: (i: number, j: number) => boolean): this {
    const R = pts.length; const C = pts[0].length;
    const acc = new Float32Array(R * C * 3);
    const add = (k: number, n: THREE.Vector3) => { acc[k * 3] += n.x; acc[k * 3 + 1] += n.y; acc[k * 3 + 2] += n.z; };
    for (let i = 0; i + 1 < R; i++) for (let j = 0; j + 1 < C; j++) {
      const a = pts[i][j]; const b = pts[i][j + 1]; const c = pts[i + 1][j + 1]; const d = pts[i + 1][j];
      nn.set(c[0] - a[0], c[1] - a[1], c[2] - a[2]).cross(cB.set(d[0] - b[0], d[1] - b[1], d[2] - b[2]));
      if (flip) nn.negate();
      const n = nn.clone();
      add(i * C + j, n); add(i * C + j + 1, n); add((i + 1) * C + j + 1, n); add((i + 1) * C + j, n);
    }
    const f = this.buf(mat);
    const base = f.n;
    for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) {
      const k = (i * C + j) * 3;
      const t = uv ? uv(i, j) : ([j / (C - 1), i / (R - 1)] as [number, number]);
      this.vert(f, pts[i][j], [acc[k], acc[k + 1], acc[k + 2]], t[0], t[1]);
    }
    for (let i = 0; i + 1 < R; i++) for (let j = 0; j + 1 < C; j++) {
      if (skip?.(i, j)) continue;
      const a = base + i * C + j; const b = a + 1; const c = b + C; const d = a + C;
      if (flip) f.idx.push(a, c, b, a, d, c); else f.idx.push(a, b, c, a, c, d);
    }
    return this;
  }

  /** Surface of revolution about the Y axis; profile = [radius, y] from bottom to top. */
  lathe(mat: string, profile: [number, number][], seg = 12, a0 = 0, a1 = Math.PI * 2): this {
    const pts: V3[][] = profile.map(([r, y]) => Array.from({ length: seg + 1 }, (_, j) => { const a = a0 + ((a1 - a0) * j) / seg; return [Math.sin(a) * r, y, Math.cos(a) * r] as V3; }));
    return this.grid(mat, pts);
  }
  cyl(mat: string, r: number, y0: number, y1: number, seg = 10, r1 = r, caps = true): this {
    this.lathe(mat, [[r, y0], [r1, y1]], seg);
    if (caps) { this.lathe(mat, [[r1, y1], [0.0001, y1]], seg); }
    return this;
  }

  /** Tube along a polyline with circular section. */
  tube(mat: string, path: V3[], r: number, seg = 8, closed = false): this {
    const P = path.map((p) => new THREE.Vector3(...p));
    const n = P.length;
    const rows: V3[][] = [];
    let ref = closed ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < n + (closed ? 1 : 0); i++) {
      const p = P[i % n];
      const t = P[closed ? (i + 1) % n : Math.min(i + 1, n - 1)].clone().sub(P[closed ? (i - 1 + n) % n : Math.max(i - 1, 0)]).normalize();
      if (!closed && i === 0 && Math.abs(t.dot(ref)) > 0.9) ref = new THREE.Vector3(1, 0, 0);
      const s = t.clone().cross(ref).normalize();
      const u = s.clone().cross(t).normalize();
      if (!closed) ref = u;
      rows.push(Array.from({ length: seg + 1 }, (_, j) => { const a = (j / seg) * Math.PI * 2; const q = p.clone().addScaledVector(s, Math.cos(a) * r).addScaledVector(u, Math.sin(a) * r); return [q.x, q.y, q.z] as V3; }));
    }
    return this.grid(mat, rows, true);
  }

  /** Copies an existing geometry (no groups) with the current matrix and colour. */
  geom(mat: string, g: THREE.BufferGeometry): this {
    const f = this.buf(mat);
    const p = g.attributes.position; const n = g.attributes.normal; const t = g.attributes.uv;
    const base = f.n;
    for (let i = 0; i < p.count; i++) this.vert(f, [p.getX(i), p.getY(i), p.getZ(i)], [n.getX(i), n.getY(i), n.getZ(i)], t ? t.getX(i) : 0, t ? t.getY(i) : 0);
    if (g.index) for (let i = 0; i < g.index.count; i++) f.idx.push(base + g.index.getX(i));
    else for (let i = 0; i < p.count; i++) f.idx.push(base + i);
    return this;
  }

  geometries(): Map<string, THREE.BufferGeometry> { return new Map([...this.bufs].map(([k, b]) => [k, b.geometry()])); }
  geometry(mat: string): THREE.BufferGeometry { return this.buf(mat).geometry(); }
}
