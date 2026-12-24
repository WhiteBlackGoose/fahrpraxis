/** Turns the road network into the visible town: roads, markings, signs, signals, houses, greenery - plus static colliders. */
import * as THREE from 'three';
import { Mesher, type V3 } from '../gfx/mesher';
import { SIGN_SIZE, nameAtlas, nameUV, signAtlas, signUV, type SignId } from '../gfx/signs';
import { asphalt, canvas, grass, leaves, paving, plaster, roofTiles, shops, texture, windows } from '../gfx/textures';
import { clamp, rng, wrap, type P2 } from '../sim/path';
import type { Signals } from '../sim/signals';
import { LANDMARK_LABELS, LANDMARK_SIZE, building, landmark, type Landmark, type Style } from './buildings';
import { BAB_LEN, babAt } from './map';
import { ISLAND_R, PARK_W, RING_R, noWalk, type Arm, type Crossing, type Edge, type Network } from './network';
import { lampPost, prop, type PropKind } from './props';

export interface Box2 { x: number; z: number; a: number; hl: number; hw: number }
export interface Disc { x: number; z: number; r: number; soft?: boolean }
const CHUNK = 170;
export const KERB = 0.12;
/** three.js rotation.y that turns a model's +Z towards heading f. */
export const faceY = (f: number) => Math.PI / 2 - f;

export class Town {
  group = new THREE.Group();
  boxes: Box2[] = [];
  discs: Disc[] = [];
  lamps: THREE.Vector3[] = [];
  mats: Record<string, THREE.MeshStandardMaterial> = {};
  landmarks = new Map<Landmark, P2>();
  private M = new Mesher();
  private lenses!: THREE.InstancedMesh;
  private lensOf: { arm?: Arm; crossing?: Crossing; col: 'red' | 'yellow' | 'green' }[] = [];
  private lensPos: THREE.Matrix4[] = [];
  private pools!: THREE.Mesh;
  private streetNames: string[] = [];
  private boxGrid = new Map<number, Box2[]>();
  private discGrid = new Map<number, Disc[]>();

  constructor(public net: Network) {}

  async build(progress: (k: number, what: string) => Promise<void>) {
    await progress(0.05, 'Asphalt anrühren');
    this.materials();
    await progress(0.25, 'Straßen bauen');
    this.streetNames = [...new Set(this.net.edges.map((e) => e.def.name))];
    for (const e of this.net.edges) { this.at(e.center.at(e.center.length / 2)); this.street(e); }
    for (const n of this.net.nodes) { this.at(n); this.junction(n); }
    await progress(0.4, 'Schilder aufstellen');
    this.signs();
    this.signalHeads();
    await progress(0.5, 'Häuser hochziehen');
    this.houses();
    await progress(0.75, 'Bäume pflanzen');
    this.greenery();
    this.ground();
    await progress(0.85, 'Laternen anschließen');
    this.finish();
  }

  private at(p: P2) { this.M.prefix = `${Math.floor(p.x / CHUNK)},${Math.floor(p.z / CHUNK)}|`; }
  private place(x: number, y: number, z: number, face: number) { this.M.set(new THREE.Matrix4().makeRotationY(faceY(face)).setPosition(x, y, z)); }

  private materials() {
    const std = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, ...o });
    const a = asphalt(); const slab = paving(6, 6, 61, [196, 192, 184], 0.12, 0.5); const cob = paving(14, 14, 62, [128, 126, 124], 0.4, 0.5); const pl = plaster(); const rt = roofTiles(); const w = windows(); const sh = shops();
    const m = this.mats;
    m.asphalt = std({ map: a.map, normalMap: a.normal, roughness: 0.93 });
    m.slab = std({ map: slab.map, normalMap: slab.normal });
    m.cobble = std({ map: cob.map, normalMap: cob.normal });
    m.kerb = std({ roughness: 0.85 });
    m.mark = std({ roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    m.plaster = std({ map: pl.map, normalMap: pl.normal });
    m.roof = std({ map: rt.map, normalMap: rt.normal, side: THREE.DoubleSide });
    m.plain = std({ roughness: 0.75 });
    m.metal = std({ roughness: 0.45, metalness: 0.4 });
    m.cloth = std({ side: THREE.DoubleSide, roughness: 1 });
    m.grass = std({ map: grass(), roughness: 1 });
    m.hedge = std({ map: grass(), roughness: 1, color: 0xb8d09a });
    m.glass = std({ transparent: true, opacity: 0.28, roughness: 0.05, metalness: 0.2 });
    m.water = std({ roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.8 });
    const win = { map: w.map, roughnessMap: w.rough, roughness: 1, metalness: 0.15 };
    m.win = std(win);
    m.winLit = std({ ...win, emissiveMap: w.glow, emissive: 0xffffff, emissiveIntensity: 0 });
    m.shop = std({ map: sh.map, emissiveMap: sh.glow, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.35 });
    m.sign = std({ map: signAtlas(), alphaTest: 0.5, roughness: 0.4, emissive: 0xffffff, emissiveIntensity: 0.05 });
    m.sign.emissiveMap = m.sign.map;
    m.signBack = std({ map: m.sign.map, alphaTest: 0.5, color: 0x000000, emissive: 0x7c8387, emissiveIntensity: 0.3 });
    m.name = std({ map: nameAtlas([...new Set(this.net.edges.map((e) => e.def.name))]), roughness: 0.4 });
    m.lamp = std({ emissive: 0xffd9a0, emissiveIntensity: 0 });
    m.lampAmber = std({ emissive: 0xff8a10, emissiveIntensity: 1.6 });
    m.label = std({ transparent: true, alphaTest: 0.4, map: texture(canvas(1024, 1024, (c) => {
      LANDMARK_LABELS.forEach((t, i) => { c.fillStyle = i === 4 ? '#1f7a3f' : i === 5 ? '#123f7c' : '#2b2622'; if (i >= 4) { c.fillRect(0, i * 128, 1024, 128); c.fillStyle = '#fff'; } c.font = '700 92px Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, 512, i * 128 + 68, 980); });
    }), true, false), emissive: 0xffffff, emissiveIntensity: 0 });
    m.label.emissiveMap = m.label.map;
  }

  // ---------------------------------------------------------------- streets
  /** Flat strip between two lateral offsets, world-space uv. */
  private strip(mat: string, e: Edge, s0: number, s1: number, l0: number, l1: number, y0: number, y1 = y0, scale = 1 / 6, along = false) {
    const n = Math.max(1, Math.ceil((s1 - s0) / 4));
    const M = this.M;
    M.set(new THREE.Matrix4());
    const pts: V3[][] = [];
    const uvs: [number, number][][] = [];
    for (let i = 0; i <= n; i++) {
      const s = s0 + ((s1 - s0) * i) / n;
      const a = e.center.at(s, l0); const b = e.center.at(s, l1);
      pts.push([[a.x, y0, a.z], [b.x, y1, b.z]]);
      uvs.push(along ? [[s * scale, 0], [s * scale, (l1 - l0) * scale]] : [[a.x * scale, a.z * scale], [b.x * scale, b.z * scale]]);
    }
    M.grid(mat, pts, false, (i, j) => uvs[i][j]);
  }
  /** Vertical kerb face; facing the street. */
  /** Does something of the other motorway parts or roads lie here? */
  private taken(e: Edge, p: P2, r: number) { return this.net.edges.some((o) => o !== e && noWalk(o.def.cls) && o.center.project(p.x, p.z).d < o.hw + r); }
  /** Two or three lanes, hard shoulder, guard rails; also the slip roads. */
  private motorway(e: Edge) {
    const { hw, center, prof, def } = e; const L = center.length; const bab = def.cls === 'bahn'; const M = this.M; const sh = bab ? 2.75 : 0.9; const li = 0.8;
    M.color('#b4b4b4'); this.strip('asphalt', e, 0, L, -hw - li, hw + sh, 0);
    for (let s = 0; s < L - 0.1; s += 8) { const t = Math.min(L, s + 8); const m = (s + t) / 2;
      if (!this.taken(e, center.at(m, -hw - li - 1.5), 1.5)) { M.color('#ffffff'); this.strip('grass', e, s, t, -hw - li - 3, -hw - li, -0.06, 0, 1 / 7); }
      if (!this.taken(e, center.at(m, hw + sh + 1.5), bab ? 1.5 : 3.5)) { M.color('#ffffff'); this.strip('grass', e, s, t, hw + sh, hw + sh + 3, 0, -0.06, 1 / 7); }
      if (bab) for (const [lat, clear] of [[-hw - li - 0.9, 2], [hw + sh + 0.7, 5.5]] as const) { // guard rails
        if (this.taken(e, center.at(m, lat), clear)) continue; const side = Math.sign(lat); const p = center.at(s, lat); const q = center.at(t, lat); const c = center.at(m, lat); this.at(c);
        this.place(p.x, 0, p.z, p.a); M.color('#8f979b').box('metal', -0.05, 0, -0.05, 0.05, 0.72, 0.05); M.set(new THREE.Matrix4()).color('#b9c0c4');
        const a: V3[] = [[p.x, 0.42, p.z], [q.x, 0.42, q.z], [q.x, 0.75, q.z], [p.x, 0.75, p.z]]; M.quad('metal', a[0], a[1], a[2], a[3]); M.quad('metal', a[1], a[0], a[3], a[2]); void side;
        this.boxes.push({ x: c.x, z: c.z, a: c.a, hl: (t - s) / 2, hw: 0.12 });
      }
    }
    this.mark(e, 0, L, -hw + 0.05, 0.2); if (!def.extra) this.mark(e, 0, L, hw - 0.05, 0.3); else this.mark(e, 0, L, hw - 0.05, 0.2);
    if (bab) { this.dashed(e, 3, L, -hw + prof.laneW, 6, 12, 0.15); if (def.extra) this.dashed(e, 0, L, hw - prof.laneW, 6, 6, 0.3); }
    if (def.extra === 'ab') for (const s of [60, 150]) this.exitArrow(e, s, hw - prof.laneW / 2);
    for (let s = 20; s < L; s += 50) { const p = center.at(s, hw + sh + 0.35); if (this.taken(e, p, 1)) continue; this.at(p); this.place(p.x, 0, p.z, p.a); M.color('#f4f4f0').box('plain', -0.06, 0, -0.04, 0.06, 1, 0.04, 'y').color('#151515').box('plain', -0.065, 0.72, -0.045, 0.065, 0.9, 0.045); }
    // signs
    const face = (s: number) => center.at(s).a + Math.PI; const P = (s: number, d = sh + 1.8) => center.at(s, hw + d);
    if (!bab) {
      if (e.b.def.kind === 'bab') { this.sign('autobahn', P(14, 1.7), face(14), 1.7); this.sign('t60', P(40, 1.6), face(40)); } else {
        this.sign('t60', P(12, 1.7), face(12)); this.sign('t60', P(12, -2 * hw - 1.7), face(12)); this.sign('autobahnEnde', P(L - 90, 1.7), face(L - 90), 1.7); this.sign('vorfahrtGewaehren', P(L - 2, 0.9), face(L - 2)); this.markYield(e, L);
        for (const l of [-hw - 0.9, hw + 0.9]) this.sign('einfahrtVerboten', center.at(L - 2.5, l), face(L - 2.5) + Math.PI);
      }
      return;
    }
    if (def.a[0] === 'E') { const n = def.b === 'KN' ? 'N' : 'S'; this.sign('t130', P(40), face(40), 2.2); this.big(`vor${n}1` as SignId, P(L - 715), face(L - 715)); this.big(`vor${n}5` as SignId, P(L - 215), face(L - 215)); for (const k of [3, 2, 1]) this.beacon(P(L - 100 * k, sh + 0.4), face(L - 100 * k), k); }
    if (def.extra === 'ab') { this.big(def.b === 'XN' ? 'abN' : 'abS', P(20), face(20)); }
    if (def.a[0] === 'X') { const p = center.at(16, hw + 5.2); this.sign('ausfahrt', p, face(16), 1.6); }
    if (def.remote) for (let s = 300; s < L; s += 700) this.sign('t130', P(s), face(s), 2.2);
  }
  private markYield(e: Edge, L: number) { const w = e.hw - 0.2; this.M.color('#e9e9e4'); for (let k = 0; k < 4; k++) this.strip('mark', e, L - 1.2, L - 0.8, -w + (k * 2 * w) / 4 + 0.12, -w + ((k + 1) * 2 * w) / 4 - 0.12, 0.013); }
  private big(id: SignId, p: P2, face: number) { const [w] = SIGN_SIZE[id]!; const q = { x: p.x + Math.sin(face) * 1.6, z: p.z - Math.cos(face) * 1.6 }; this.sign(id, q, face, 1.9, false); for (const k of [-0.36, 0.36]) { const t = { x: q.x - Math.sin(face) * w * k, z: q.z + Math.cos(face) * w * k }; this.place(t.x, 0, t.z, face); this.M.color('#8f979b').cyl('plain', 0.07, 0, 4.6, 8, 0.07, false); this.discs.push({ ...t, r: 0.15 }); } }
  private beacon(p: P2, face: number, n: number) { this.at(p); this.place(p.x, 0, p.z, face); const M = this.M; M.color('#f4f4f2').box('plain', -0.18, 0.25, -0.03, 0.18, 1.5, 0.03, 'y').color('#8f979b').box('plain', -0.04, 0, -0.03, 0.04, 0.25, 0.03); M.color('#154889'); for (let i = 0; i < n; i++) { const y = 0.45 + i * 0.32; M.quad('plain', [-0.18, y + 0.18, 0.035], [0.18, y, 0.035], [0.18, y + 0.16, 0.035], [-0.18, y + 0.34, 0.035]); } }
  private exitArrow(e: Edge, s: number, lat: number) { this.onLane(e, s, lat, 1); this.M.color('#e9e9e4'); this.flat([[-0.1, -3], [0.1, -3], [0.1, 1], [-0.1, 1]]); this.flat([[-0.1, 1], [0.1, 1.2], [-0.9, 2.6], [-1.05, 2.4]]); this.flat([[-0.6, 2.0], [-1.4, 3.4], [-1.45, 1.9]]); }

  private kerb(e: Edge, s0: number, s1: number, lat: number, side: number) {
    const n = Math.max(1, Math.ceil((s1 - s0) / 4));
    const pts: V3[][] = [[], []];
    for (let i = 0; i <= n; i++) { const p = e.center.at(s0 + ((s1 - s0) * i) / n, lat); pts[0].push([p.x, 0, p.z]); pts[1].push([p.x, KERB, p.z]); }
    this.M.set(new THREE.Matrix4()).color('#a9a69e').grid('kerb', pts, side > 0);
    this.M.color('#bdbab2');
    this.strip('kerb', e, s0, s1, side > 0 ? lat : lat - 0.14, side > 0 ? lat + 0.14 : lat, KERB + 0.002);
  }
  mark(e: Edge, s0: number, s1: number, lat: number, w = 0.12) { this.M.color('#e9e9e4'); this.strip('mark', e, s0, s1, lat - w / 2, lat + w / 2, 0.012); }
  dashed(e: Edge, s0: number, s1: number, lat: number, on: number, off: number, w = 0.12) { for (let s = s0; s + on * 0.6 < s1; s += on + off) this.mark(e, s, Math.min(s + on, s1), lat, w); }

  private street(e: Edge) {
    const { def, prof, center, hw } = e;
    const L = center.length;
    const M = this.M;
    M.color(def.cls === 'tramstr' ? '#c9c4bb' : def.cls === 'wohn' || def.cls === 'einbahn' ? '#d2d0cc' : '#bcbbba');
    if (def.cls === 'bahn' || def.cls === 'rampe') { this.motorway(e); return; }
    if (def.cls === 'tramstr' || def.cls === 'einbahn') this.strip('cobble', e, 0, L, -hw, hw, 0, 0, 1 / 3);
    else if (def.cls !== 'gleis') this.strip('asphalt', e, 0, L, -hw, hw, 0);
    if (prof.tram) this.tracks(e);

    // sides: pavement, parking bays, verge
    const bays = this.net.bays.filter((b) => b.edge === e);
    for (const side of [1, -1] as const) {
      const lat = (v: number) => side * v;
      const st = (mat: string, s0: number, s1: number, a: number, b: number, y0: number, y1 = y0, sc?: number) => (side > 0 ? this.strip(mat, e, s0, s1, a, b, y0, y1, sc) : this.strip(mat, e, s0, s1, -b, -a, y1, y0, sc));
      if (def.cls === 'land' || def.cls === 'gleis') { M.color('#ffffff'); st('grass', 0, L, hw, hw + 1.6, 0.0, 0.03, 1 / 7); continue; }
      const mine = bays.filter((b) => b.side === side).map((b) => b.s);
      const segs: [number, number, boolean][] = [];
      let cur = 0;
      for (let i = 0; i < mine.length;) {
        let j = i;
        while (j + 1 < mine.length && mine[j + 1] - mine[j] < 7) j++;
        const a = mine[i] - 3; const b = mine[j] + 3;
        if (a > cur) segs.push([cur, a, false]);
        segs.push([a, b, true]);
        cur = b; i = j + 1;
      }
      if (cur < L) segs.push([cur, L, false]);
      for (const [a, b, park] of segs) {
        const k = park ? hw + PARK_W : hw;
        if (park) {
          M.color('#c4beb4'); st('cobble', a, b, hw, k, 0.004, 0.004, 1 / 3);
          M.color('#e9e9e4');
          for (let s = a; s <= b + 0.1; s += 6) st('mark', Math.min(s, b - 0.06) - 0.05, Math.min(s, b - 0.06) + 0.05, hw + 0.05, k - 0.1, 0.014);
          for (const [s, dir] of [[a, 1], [b, -1]] as const) { // little kerb faces at the ends of the bay
            const p = center.at(s, lat(hw)); const q = center.at(s, lat(k)); M.set(new THREE.Matrix4()).color('#a9a69e');
            const front = side * dir > 0;
            M.quad('kerb', ...(front ? [[p.x, 0, p.z], [q.x, 0, q.z], [q.x, KERB, q.z], [p.x, KERB, p.z]] : [[q.x, 0, q.z], [p.x, 0, p.z], [p.x, KERB, p.z], [q.x, KERB, q.z]]) as [V3, V3, V3, V3]);
          }
        }
        this.kerb(e, a, b, lat(k), side);
        M.color(def.use === 'markt' ? '#d8c7a8' : '#c9c7c2');
        st('slab', a, b, k + 0.14, e.outer, KERB, KERB, 1 / 3);
      }
      M.color(def.use === 'stadt' || def.use === 'markt' ? '#c0bcb2' : '#ffffff');
      st(def.use === 'stadt' || def.use === 'markt' ? 'slab' : 'grass', 0, L, e.outer, e.outer + 2, KERB, -0.06, def.use === 'stadt' || def.use === 'markt' ? 1 / 3 : 1 / 7);
    }

    // markings
    if (def.cls === 'haupt') this.centreLine(e);
    if (def.cls === 'ring') {
      this.mark(e, 0, L, 0.1); this.mark(e, 0, L, -0.1);
      for (const d of [1, -1]) this.laneLine(e, d as 1 | -1, prof.laneW);
    }
    if (def.cls === 'allee') for (const d of [1, -1]) this.laneLine(e, d as 1 | -1, prof.median / 2 + prof.laneW);
    if (def.cls === 'tramstr') this.dashed(e, 8, L - 8, 0, 3, 6);
    if (def.cls === 'land') { this.dashed(e, 0, L, 0, 4, 8); for (const s of [1, -1]) this.mark(e, 0, L, s * (hw - 0.2)); }
    if (def.works) this.roadworks(e);
    if (def.cls === 'land' && L > 200) for (let s = 10; s < L; s += 40) for (const side of [1, -1]) { // delineator posts
      const p = center.at(s, side * (hw + 0.6)); this.at(p); this.place(p.x, 0, p.z, p.a); this.M.color('#f4f4f0').box('plain', -0.06, 0, -0.04, 0.06, 1, 0.04, 'y').color('#151515').box('plain', -0.065, 0.72, -0.045, 0.065, 0.9, 0.045).color('#ff9a2a').box('lampAmber', -0.02, 0.76, -0.05, 0.02, 0.86, 0.05);
    }

    for (const lane of e.lanes) if (!lane.tram) {
      const arm = lane.dir === 1 ? e.armB : e.armA;
      const c = lane.dir * (prof.oneway ? 0 : prof.median / 2 + prof.laneW * (lane.idx + 0.5));
      const S = (d: number) => (lane.dir === 1 ? d : L - d); // position measured in driving direction
      const w = prof.laneW / 2 - 0.08;
      const bar = (a: number, b: number, l0: number, l1: number) => { M.color('#e9e9e4'); this.strip('mark', e, Math.min(S(a), S(b)), Math.max(S(a), S(b)), l0, l1, 0.013); };
      const half = lane.stop + 0.1;
      if (arm.ctrl === 'signal' || arm.ctrl === 'stop') bar(half, half + 0.5, c - w, c + w);
      else if (arm.ctrl === 'yield' || arm.ctrl === 'circle') for (let k = 0; k < 4; k++) bar(half, half + 0.4, c - w + (k * 2 * w) / 4 + 0.12, c - w + ((k + 1) * 2 * w) / 4 - 0.12);
      if (prof.lanes > 1 && lane.out.length) for (const back of [9, 34]) this.laneArrow(e, lane.stop - back, c, lane.dir, new Set(lane.out.map((o) => o.turn)));
      if (def.cls === 'wohn' && L > 60 && lane.dir === 1) { /* zone number on the road */ this.number30(e, 20, c, 1); }
    }
    for (const c of e.crossings) this.crossing(c);
  }

  private centreLine(e: Edge) {
    const L = e.center.length;
    const solid = (arm: Arm) => (arm.ctrl === 'signal' ? 24 : arm.ctrl === 'circle' ? 14 : arm.ctrl === 'stop' || arm.ctrl === 'yield' ? 16 : 0);
    const a = solid(e.armA); const b = solid(e.armB);
    if (a) this.mark(e, 1, a, 0);
    if (b) this.mark(e, L - b, L - 1, 0);
    this.dashed(e, a + 3, L - b - 1, 0, 3, 6);
  }
  private laneLine(e: Edge, d: 1 | -1, lat: number) {
    const L = e.center.length; const arm = d === 1 ? e.armB : e.armA;
    const n = arm.ctrl === 'signal' ? 24 : 0;
    if (d === 1) { this.dashed(e, 2, L - n - 1, lat, 3, 6); if (n) this.mark(e, L - n, L - 5, lat); } else { this.dashed(e, n + 3, L - 1, -lat, 3, 6); if (n) this.mark(e, 5, n, -lat); }
  }
  private onLane(e: Edge, s: number, lat: number, dir: 1 | -1, y = 0.013) { // local +Z = driving direction, +X = left
    const L = e.center.length; const p = e.center.at(dir === 1 ? s : L - s, lat);
    this.place(p.x, y, p.z, p.a + (dir === 1 ? 0 : Math.PI));
  }
  private flat(p: [number, number][]) { // polygon in lane coordinates [left+, forward+]
    const pts = p.map(([x, z]) => new THREE.Vector2(x, z));
    if (THREE.ShapeUtils.isClockWise(pts)) pts.reverse();
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(pts, [])) this.M.tri('mark', [pts[a].x, 0, pts[a].y], [pts[c].x, 0, pts[c].y], [pts[b].x, 0, pts[b].y]);
  }
  private laneArrow(e: Edge, s: number, lat: number, dir: 1 | -1, turns: Set<string>) {
    if (s < 10) return;
    this.onLane(e, s, lat, dir);
    this.M.color('#e9e9e4');
    this.flat([[-0.08, -2.5], [0.08, -2.5], [0.08, turns.has('straight') ? 1.2 : 0.6], [-0.08, turns.has('straight') ? 1.2 : 0.6]]);
    if (turns.has('straight')) this.flat([[-0.3, 1.2], [0.3, 1.2], [0, 2.6]]);
    for (const [t, k] of [['left', 1], ['right', -1]] as const) if (turns.has(t)) { this.flat([[0.08 * k, 0.0], [0.62 * k, 0.75], [0.62 * k, 1.0], [0.08 * k, 0.45]]); this.flat([[0.6 * k, 0.35], [0.6 * k, 1.45], [1.15 * k, 0.9]]); }
  }
  private number30(e: Edge, s: number, lat: number, dir: 1 | -1) {
    this.onLane(e, s, lat, dir); this.M.color('#dededa');
    const seg = (x0: number, y0: number, x1: number, y1: number) => this.flat([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
    for (const [ox, three] of [[0.55, true], [-0.55, false]] as const) { const l = ox + 0.35; const r = ox - 0.35; seg(r, 1.15, l, 1.4); seg(r, -1.4, l, -1.15); seg(r, -1.4, r + 0.16, 1.4); if (three) seg(r, -0.13, l, 0.13); else seg(l - 0.16, -1.4, l, 1.4); }
  }

  private crossing(c: Crossing) {
    const e = c.edge; const h = e.hw;
    if (c.kind === 'zebra') { this.M.color('#eeeeea'); for (let l = -h + 0.25; l < h - 0.2; l += 1) this.strip('mark', e, c.s - 2, c.s + 2, l, Math.min(l + 0.5, h), 0.013); } else for (const d of [-1.7, 1.7]) for (let l = -h; l < h; l += 0.7) this.strip('mark', e, c.s + d - 0.06, c.s + d + 0.06, l, Math.min(l + 0.45, h), 0.013);
  }

  private tracks(e: Edge) {
    const { def, prof, center } = e; const L = center.length; const M = this.M;
    const own = def.cls !== 'tramstr';
    if (own) {
      const w = prof.median / 2 - 0.15;
      M.color('#e4f0d8'); this.strip('grass', e, 0, L, -w, w, 0.06, 0.06, 1 / 7);
      for (const s of [1, -1]) { const pts: V3[][] = [[], []]; const n = Math.ceil(L / 4); for (let i = 0; i <= n; i++) { const p = center.at((L * i) / n, s * (w + 0.12)); pts[0].push([p.x, 0, p.z]); pts[1].push([p.x, 0.1, p.z]); } M.set(new THREE.Matrix4()).color('#a9a69e').grid('kerb', pts, s > 0); this.strip('kerb', e, 0, L, s > 0 ? w - 0.06 : -w - 0.12, s > 0 ? w + 0.12 : -w + 0.06, 0.1); }
    }
    for (const t of [1.65, -1.65]) for (const g of [-0.72, 0.72]) { M.color('#5b5450'); if (!own) this.strip('kerb', e, 0, L, t + g - 0.09, t + g + 0.09, 0.006); M.color('#b8b4ae'); this.strip('metal', e, 0, L, t + g - 0.035, t + g + 0.035, own ? 0.13 : 0.011); }
    // overhead wire and masts
    for (let s = 12; s < L; s += 32) for (const side of own ? [0] : [1, -1]) {
      const p = center.at(s, side * (e.outer - 0.6)); this.at(p); this.place(p.x, 0, p.z, p.a + Math.PI / 2);
      M.color('#5d666b').cyl('plain', 0.1, 0, 7, 8, 0.07);
      if (own) M.box('plain', -0.03, 6.2, -2.4, 0.03, 6.28, 2.4); else M.box('plain', -0.012, 6.6, side > 0 ? -e.outer : 0, 0.012, 6.62, side > 0 ? 0 : e.outer);
      this.discs.push({ x: p.x, z: p.z, r: 0.12 });
    }
    M.color('#333333'); for (const t of [1.65, -1.65]) { const pts: V3[] = []; for (let s = 0; s <= L; s += 8) { const p = center.at(s, t); pts.push([p.x, 5.9, p.z]); } this.at(center.at(L / 2)); M.set(new THREE.Matrix4()).tube('plain', pts, 0.012, 3); }
    if (def.tramstop) {
      const f = def.tramstop * L;
      for (const side of own ? [1, -1] : [1, -1]) {
        const lat = own ? side * (prof.median / 2 - 0.35) : side * (e.outer - 1.2);
        const p = center.at(f - side * 0, lat); this.at(p);
        if (own) { M.color('#bdb9b0'); this.strip('slab', e, f - 15, f + 15, side > 0 ? 3.0 : -3.5, side > 0 ? 3.5 : -3.0, 0.2, 0.2, 1 / 3); } else { this.place(p.x, KERB, p.z, p.a + (side > 0 ? -Math.PI / 2 : Math.PI / 2)); prop(M, 'shelter', 6); this.boxes.push({ x: p.x, z: p.z, a: p.a, hl: 3.1, hw: 0.3 }); }
        this.sign('haltestelle', center.at(f + side * 11, own ? side * (e.hw + 0.7) : side * (e.hw + 0.7)), p.a + (side > 0 ? Math.PI : 0), 2.6);
      }
    }
    if (def.cls === 'gleis') { // tunnel portal
      const end = e.a.def.kind === 'end' ? 6 : L - 6; const p = center.at(end); this.at(p); this.place(p.x, 0, p.z, p.a + (end < L / 2 ? 0 : Math.PI));
      M.color('#a9a194').box('plaster', -6, 0, -14, -3.7, 6.8, 0).box('plaster', 3.7, 0, -14, 6, 6.8, 0).box('plaster', -6, 5.6, -14, 6, 7.4, 0).color('#0a0b0c').quad('plain', [-3.7, 0, -9], [3.7, 0, -9], [3.7, 5.6, -9], [-3.7, 5.6, -9]);
      M.color('#ffffff').quad('grass', [-20, 0, -14.5], [20, 0, -14.5], [12, 9, -30], [-12, 9, -30]).quad('grass', [-20, 0, -1], [-6, 7.2, -1], [-6, 7.2, -14], [-20, 0, -14.5]).quad('grass', [6, 7.2, -1], [20, 0, -1], [20, 0, -14.5], [6, 7.2, -14]);
      this.boxes.push({ x: p.x, z: p.z, a: p.a + Math.PI / 2, hl: 14, hw: 1 });
    }
  }

  private roadworks(e: Edge) {
    const mid = e.center.length / 2; const lat = e.prof.laneW / 2; const M = this.M;
    M.color('#6b5642'); this.strip('grass', e, mid - 9, mid + 9, 0.5, e.hw - 0.2, 0.02);
    const put = (s: number, l: number, k: PropKind, turn = 0) => { const p = e.center.at(s, l); this.place(p.x, 0, p.z, p.a + Math.PI + turn); prop(M, k); if (k === 'barrier') this.boxes.push({ x: p.x, z: p.z, a: p.a + Math.PI / 2, hl: 1, hw: 0.2 }); else if (k === 'cone') this.discs.push({ x: p.x, z: p.z, r: 0.2, soft: true }); };
    put(mid - 12.5, lat, 'barrier'); put(mid + 12.5, lat, 'barrier', Math.PI);
    for (let s = -10; s <= 10; s += 4) put(mid + s, 0.35, 'cone');
    put(mid + 2, lat, 'excavator', Math.PI / 2 - 0.2); const p = e.center.at(mid + 1, lat); this.boxes.push({ x: p.x, z: p.z, a: p.a, hl: 4, hw: 1.2 });
    this.sign('baustelle', e.center.at(mid - 62, e.hw + 0.7), e.center.at(mid - 62).a + Math.PI);
    this.sign('gegenverkehrVorrang', e.center.at(mid - 34, e.hw + 0.7), e.center.at(mid - 34).a + Math.PI);
    this.sign('baustelle', e.center.at(mid + 62, -e.hw - 0.7), e.center.at(mid + 62).a);
    this.sign('vorrang', e.center.at(mid + 34, -e.hw - 0.7), e.center.at(mid + 34).a);
  }

  private junction(n: Network['nodes'][0]) {
    if (n.arms.length < 2) return;
    const M = this.M.set(new THREE.Matrix4());
    const poly: P2[] = [];
    const walk = 1;
    for (let i = 0; i < n.arms.length; i++) {
      const p = n.arms[i]; const q = n.arms[(i + 1) % n.arms.length];
      const e = p.edge; const s = p.end === 0 ? 0 : e.center.length; const k = p.end === 0 ? 1 : -1;
      const l = e.center.at(s, -k * e.hw);
      poly.push(l);
      const inner = this.net.corner(n, p, q, p.edge.hw, q.edge.hw, 6);
      poly.push(...inner);
      const soft = (x: Edge) => noWalk(x.def.cls);
      const outer = this.net.corner(n, p, q, p.edge.outer, q.edge.outer, 1.2);
      const verge = this.net.corner(n, p, q, p.edge.outer + 2, q.edge.outer + 2, 0.6);
      const row = (a: P2[], y: number) => a.map((c) => [c.x, y, c.z] as V3);
      const uv = (rows: P2[][], sc: number) => (a: number, b: number): [number, number] => [rows[a][b].x * sc, rows[a][b].z * sc];
      const green = soft(p.edge) && soft(q.edge);
      M.set(new THREE.Matrix4()).color('#a9a69e');
      if (!green) M.grid('kerb', [row(inner, 0), row(inner, KERB)], true);
      M.color(green ? '#ffffff' : '#c9c7c2').grid(green ? 'grass' : 'slab', [row(inner, green ? 0 : KERB), row(outer, green ? 0.03 : KERB)], false, uv([inner, outer], green ? 1 / 7 : 1 / 3));
      M.color('#ffffff').grid('grass', [row(outer, green ? 0.03 : KERB), row(verge, -0.06)], false, uv([outer, verge], 1 / 7));
    }
    void walk;
    const cobble = n.arms.every((a) => a.edge.def.cls === 'tramstr' || a.edge.def.cls === 'einbahn');
    M.color(n.arms.some((a) => a.edge.prof.limit > 30) ? '#bcbbba' : '#d2d0cc');
    const pts = poly.map((p) => new THREE.Vector2(p.x, p.z));
    if (THREE.ShapeUtils.isClockWise(pts)) pts.reverse();
    const sc = 1 / 6;
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(pts, [])) M.tri(cobble ? 'cobble' : 'asphalt', [pts[a].x, 0, pts[a].y], [pts[c].x, 0, pts[c].y], [pts[b].x, 0, pts[b].y], [[pts[a].x * sc, pts[a].y * sc], [pts[c].x * sc, pts[c].y * sc], [pts[b].x * sc, pts[b].y * sc]]);
    if (n.def.kind === 'bab') { // shoulders and lines run on; the gore between motorway and slip road is paved, too
      M.set(new THREE.Matrix4()); const line = (c: Network['conns'][0], lat: number, w: number, on = 99) => { M.color('#e9e9e4'); for (let s = 0; s < Math.min(on, c.path.length); s += 2) { const t = Math.min(s + 2, c.path.length); const q = [c.path.at(s, lat - w / 2), c.path.at(s, lat + w / 2), c.path.at(t, lat + w / 2), c.path.at(t, lat - w / 2)].map((p) => [p.x, 0.012, p.z] as V3); M.quad('mark', q[0], q[1], q[2], q[3]); } };
      const pave = (c: Network['conns'][0], a: number, b: number) => { M.color('#b4b4b4'); for (let s = 0; s < c.path.length; s += 2) { const t = Math.min(s + 2, c.path.length); const q = [c.path.at(s, a), c.path.at(s, b), c.path.at(t, b), c.path.at(t, a)]; M.quad('asphalt', ...(q.map((p) => [p.x, 0, p.z]) as [V3, V3, V3, V3]), [q[0].x * 1 / 6, q[0].z * 1 / 6, q[2].x * 1 / 6, q[2].z * 1 / 6]); } };
      const joins = n.arms.some((x) => x.edge.def.cls === 'rampe');
      for (const c of n.conns) { const w = c.from.edge.prof.laneW / 2; const slip = c.from.edge.def.cls === 'rampe' || c.to.edge.def.cls === 'rampe';
        if (slip) { pave(c, -w, w + 1.8); line(c, w - 0.1, 0.2); line(c, -w + 0.05, 0.3, 99); continue; }
        if (c.from.idx === 0) { pave(c, -w - 0.8, w); line(c, -w + 0.05, 0.2); }
        if (c.from.idx === 1 && c.to.idx === 1) { pave(c, -w, w + (joins ? 0 : 2.75)); if (!joins) line(c, w - 0.05, 0.3); }
      }
      return;
    }
    if (n.def.kind === 'plain') { // lines run on through bends
      for (const c of n.conns) if (c.from.idx === 0 && c.armIn === n.arms[0]) { const w = c.from.edge.prof.laneW / 2; for (let s = 0; s < c.path.length; s += 1) { const a = c.path.at(s, -w - 0.06); const b = c.path.at(s, -w + 0.06); const d = c.path.at(s + 1, -w + 0.06); const f = c.path.at(s + 1, -w - 0.06); M.color('#e9e9e4').quad('mark', [a.x, 0.012, a.z], [b.x, 0.012, b.z], [d.x, 0.012, d.z], [f.x, 0.012, f.z]); } }
    }
    // rails across the junction
    for (const c of n.conns) if (c.tram) for (const g of [-0.72, 0.72]) for (let s = 0; s < c.path.length - 0.01; s += 3) {
      const t = Math.min(s + 3, c.path.length); const w = 0.04; const a = c.path.at(s, g - w); const b = c.path.at(s, g + w); const d = c.path.at(t, g + w); const f = c.path.at(t, g - w);
      M.color('#8d8984').quad('metal', [a.x, 0.012, a.z], [b.x, 0.012, b.z], [d.x, 0.012, d.z], [f.x, 0.012, f.z]);
    }
    if (n.def.kind === 'roundabout') {
      M.set(new THREE.Matrix4().makeTranslation(n.x, 0, n.z));
      M.color('#b9b1a4').lathe('cobble', [[ISLAND_R + 1.4, 0.015], [ISLAND_R, 0.05]], 40);
      M.color('#a9a69e').lathe('kerb', [[ISLAND_R, 0], [ISLAND_R, 0.2], [ISLAND_R - 0.25, 0.2]], 40);
      M.color('#ffffff').lathe('grass', [[ISLAND_R - 0.25, 0.2], [4, 0.75], [0.001, 1]], 32);
      if (n.id === 'D3') { M.translate(0, 0.55, 0); prop(M, 'fountain'); } else { M.color('#d9cdb2').cyl('plain', 0.7, 0.8, 1.6, 8, 0.6).color('#5b6f7c').lathe('metal', [[0.5, 1.6], [1.1, 2.6], [0.8, 3.6], [0.2, 4.2], [0.001, 5.6]], 6); for (let i = 0; i < 26; i++) { const a = i * 0.2417; M.color(['#d4364a', '#e8b13a', '#c65fa8', '#f3f0e6'][i % 4]).box('plain', Math.cos(a) * 5 - 0.35, 0.5, Math.sin(a) * 5 - 0.35, Math.cos(a) * 5 + 0.35, 0.95, Math.sin(a) * 5 + 0.35, 'y'); } }
      this.discs.push({ x: n.x, z: n.z, r: ISLAND_R - 0.4 });
      for (const arm of n.arms) { const a = arm.a - 0.0; const x = n.x + Math.cos(a) * (ISLAND_R - 0.8); const z = n.z + Math.sin(a) * (ISLAND_R - 0.8); this.sign('kreisel', { x, z }, a, 1.2); }
    }
    void RING_R;
  }

  // ---------------------------------------------------------------- signs and signals
  /** Sign on a pole; `face` = heading the front looks to. Stack several by raising h. */
  private sign(id: SignId, p: P2, face: number, h = 2.2, pole = true) {
    const [w, hh] = SIGN_SIZE[id] ?? [0.66, 0.66];
    this.at(p); this.place(p.x, 0, p.z, face);
    const M = this.M;
    if (pole) { M.color('#8f979b').cyl('plain', 0.035, 0, h + hh, 6, 0.035, false); this.discs.push({ x: p.x, z: p.z, r: 0.1 }); }
    M.color('#ffffff').quad('sign', [-w / 2, h, 0.05], [w / 2, h, 0.05], [w / 2, h + hh, 0.05], [-w / 2, h + hh, 0.05], signUV(id));
    const [u0, v0, u1, v1] = signUV(id);
    M.color('#ffffff').quad('signBack', [w / 2, h, 0.04], [-w / 2, h, 0.04], [-w / 2, h + hh, 0.04], [w / 2, h + hh, 0.04], [u1, v0, u0, v1]);
  }

  private signs() {
    for (const e of this.net.edges) {
      const L = e.center.length;
      for (const dir of [1, -1] as const) {
        if (e.def.cls === 'bahn' || e.def.cls === 'rampe') continue;
        if (e.def.cls === 'gleis') { const to = dir === 1 ? e.b : e.a; if (to.def.kind === 'end') { const p = e.center.at(dir === 1 ? 5 : L - 5, dir * 3.9); this.sign('einfahrtVerboten', p, e.center.at(5).a + (dir === 1 ? Math.PI : 0)); } continue; }
        const P = (s: number, extra = 0.55) => e.center.at(dir === 1 ? s : L - s, dir * (e.hw + extra));
        const face = (s: number) => e.center.at(dir === 1 ? s : L - s).a + (dir === 1 ? Math.PI : 0);
        const from = dir === 1 ? e.armA : e.armB; const to = dir === 1 ? e.armB : e.armA;
        if (e.prof.oneway) {
          if (dir === 1) { this.sign('einbahn', P(3), face(3) + 0.5, 2.3); this.sign('t30', P(12), face(12)); } else { this.sign('einfahrtVerboten', P(2.5), face(2.5)); this.sign('einfahrtVerboten', e.center.at(L - 2.5, e.hw + 0.55), face(2.5)); }
          if (dir === -1) continue;
        }
        // end of the street
        const s = L - (to.ctrl === 'signal' ? 13 : 4);
        if (to.ctrl === 'stop') this.sign('stop', P(L - 2), face(L - 2));
        else if (to.ctrl === 'yield') this.sign('vorfahrtGewaehren', P(L - 2), face(L - 2));
        else if (to.ctrl === 'main') this.sign('vorfahrtstrasse', P(s), face(s));
        else if (to.ctrl === 'circle') { this.sign('vorfahrtGewaehren', P(L - 2.5), face(L - 2.5), 2.75); this.sign('kreisel', P(L - 2.5), face(L - 2.5), 2.05, false); }
        else if (to.node.def.kind === 'rvl' && L > 60 && (e.i + (dir > 0 ? 1 : 0)) % 3 === 0) this.sign('rvl', P(L - 26), face(L - 26));
        // start of the street
        const wohn = e.def.cls === 'wohn';
        const others = from.node.arms.filter((a) => a !== from).map((a) => a.edge);
        if (wohn && others.some((o) => o.def.cls !== 'wohn')) this.sign('zone30', P(9), face(9), 2.1);
        if (!wohn && e.limit === 50 && others.some((o) => o.def.cls === 'wohn') && from.ctrl !== 'main') this.sign('t50', P(9), face(9));
        if (e.def.cls === 'ring') this.sign('t70', P(10), face(10));
        if (e.def.cls === 'tramstr') { this.sign('t30', P(10), face(10), 2.2); }
        if (e.def.cls === 'haupt' && others.some((o) => o.def.cls === 'ring')) this.sign('t50', P(10), face(10));
        if (e.def.cls === 'land') {
          if (e.limit === 100 && from.node.def.kind === 'plain') { this.sign('ortEnde', P(4, 1.4), face(4), 1.6); this.sign('t100', P(18, 1), face(18)); this.sign('kurve', P(L * 0.28, 1), face(L * 0.28)); } else if (from.node.def.kind === 'plain') { this.sign('ort', P(5, 1.4), face(5), 1.6); }
          if (e.limit === 100 && to.node.def.kind === 'plain') this.sign('t70', P(L - 60, 1), face(L - 60));
        }
        if (e.def.school) { this.sign('kinder', P(26), face(26)); this.sign('kinder', P(L * 0.8), face(L * 0.8)); }
        if (e.def.park && e.def.park[dir === 1 ? 0 : 1]) this.sign('parken', P(13.4, 0.5), face(13.4) + 0.3, 2.3);
        for (const c of e.crossings) if (c.kind === 'zebra') { const q = (dir === 1 ? c.s : L - c.s) - 2.6; this.sign('zebra', P(q), face(q), 2.25); }
      }
    }
    // street names at one corner of every junction
    for (const n of this.net.nodes) {
      if (n.arms.length < 3 || n.def.kind === 'bab') continue;
      for (const i of n.def.kind === 'signal' ? [0, 2] : [0]) {
        const p = n.arms[i % n.arms.length]; const q = n.arms[(i + 1) % n.arms.length]; if (!q || p.edge.def.cls === 'gleis' || q.edge.def.cls === 'gleis') continue;
        const c = this.net.corner(n, p, q, p.edge.outer - 0.5, q.edge.outer - 0.5, 1); const m = c[Math.floor(c.length / 2)];
        this.at(m); this.M.set(new THREE.Matrix4().makeTranslation(m.x, 0, m.z)).color('#8f979b').cyl('plain', 0.035, 0, 3.1, 6, 0.035, false); this.discs.push({ x: m.x, z: m.z, r: 0.1 });
        for (const [k, arm] of [p, q].entries()) for (const s of [0, Math.PI]) {
          this.place(m.x, 0, m.z, arm.a + Math.PI / 2 + s); const y = 2.75 - k * 0.28; const w = 1.25;
          const side = s ? -1 : 1; void side;
          this.M.color('#ffffff').quad('name', [-w / 2, y, 0.045], [w / 2, y, 0.045], [w / 2, y + 0.235, 0.045], [-w / 2, y + 0.235, 0.045], nameUV(this.streetNames.indexOf(arm.edge.def.name)));
        }
      }
    }
  }

  private signalHeads() {
    const M = this.M;
    const lens = (x: number, y: number, z: number, ref: (typeof this.lensOf)[0], r: number) => { this.lensOf.push(ref); this.lensPos.push(M.m.clone().multiply(new THREE.Matrix4().makeTranslation(x, y, z)).multiply(new THREE.Matrix4().makeScale(r, r, 1))); };
    const head = (x: number, y: number, arm: Arm) => {
      M.color('#15181a').box('plain', x - 0.17, y - 0.5, -0.12, x + 0.17, y + 0.5, 0.1); M.color('#0c0e0f').box('plain', x - 0.3, y - 0.62, -0.03, x + 0.3, y + 0.62, 0);
      for (const [i, col] of (['red', 'yellow', 'green'] as const).entries()) { const ly = y + 0.31 - i * 0.31; lens(x, ly, 0.115, { arm, col }, 0.115); M.color('#0c0e0f'); M.push().translate(x, ly, 0.1).rotX(Math.PI / 2).lathe('plain', [[0.135, 0], [0.14, 0.16]], 10, Math.PI / 2, Math.PI * 1.5).pop(); }
    };
    for (const n of this.net.nodes) for (const arm of n.arms) {
      if (arm.ctrl !== 'signal') continue;
      const e = arm.edge; const L = e.center.length; const k = arm.end === 1 ? 1 : -1; const S = (d: number) => (arm.end === 1 ? L - d : d);
      const face = e.center.at(S(0)).a + (arm.end === 1 ? Math.PI : 0);
      if (e.lanes.some((l) => !l.tram && l.to === n)) {
        const p = e.center.at(S(0.5), k * (e.hw + 0.55)); this.at(p); this.place(p.x, 0, p.z, face); // local -X = driver's right
        M.color('#5d666b').cyl('plain', 0.07, 0, e.prof.lanes > 1 ? 5.9 : 3.4, 8, 0.06);
        head(0, 2.75, arm); this.discs.push({ x: p.x, z: p.z, r: 0.12 });
        const reach = e.prof.lanes > 1 ? 4.4 : 0;
        if (reach) { M.color('#5d666b').box('plain', -reach - 0.1, 5.72, -0.04, 0, 5.8, 0.04); head(-reach, 5.3, arm); }
        if (e.prof.median > 0) { const q = e.center.at(S(0.5), k * 2.95); this.place(q.x, 0, q.z, face); M.color('#5d666b').cyl('plain', 0.06, 0, 3.4, 8); head(0, 2.75, arm); }
      }
      if (arm.crossing) for (const side of [1, -1]) {
        const p = e.center.at(arm.crossing.s - 1.95 * (arm.end === 1 ? -1 : 1) * -1, side * (e.hw + 0.5)); this.at(p); this.place(p.x, 0, p.z, e.center.at(arm.crossing.s).a - (side * Math.PI) / 2);
        M.color('#5d666b').cyl('plain', 0.05, 0, 2.6, 8); M.color('#15181a').box('plain', -0.15, 2.0, 0, 0.15, 2.65, 0.14);
        lens(0, 2.48, 0.15, { crossing: arm.crossing, col: 'red' }, 0.1); lens(0, 2.17, 0.15, { crossing: arm.crossing, col: 'green' }, 0.1);
        M.color('#e8b400').box('plain', -0.08, 1.0, 0.05, 0.08, 1.2, 0.14);
      }
    }
    this.lenses = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 16), new THREE.MeshBasicMaterial({ toneMapped: false }), this.lensPos.length);
    this.lensPos.forEach((m, i) => this.lenses.setMatrixAt(i, m));
    this.lenses.frustumCulled = false;
  }

  private static ON = { red: new THREE.Color(1.6, 0.08, 0.05), yellow: new THREE.Color(1.7, 0.85, 0.05), green: new THREE.Color(0.05, 1.5, 0.65) };
  private static OFF = { red: new THREE.Color(0.07, 0.012, 0.01), yellow: new THREE.Color(0.07, 0.045, 0.008), green: new THREE.Color(0.008, 0.055, 0.03) };
  updateSignals(sig: Signals) {
    for (let i = 0; i < this.lensOf.length; i++) {
      const l = this.lensOf[i];
      let on: boolean;
      if (l.arm) { const s = sig.state(l.arm); on = l.col === 'red' ? s === 'red' || s === 'redyellow' : l.col === 'yellow' ? s === 'yellow' || s === 'redyellow' : s === 'green'; } else on = sig.walk(l.crossing!) === (l.col === 'green');
      this.lenses.setColorAt(i, on ? Town.ON[l.col] : Town.OFF[l.col]);
    }
    this.lenses.instanceColor!.needsUpdate = true;
  }

  // ---------------------------------------------------------------- houses
  private free(x: number, z: number, a: number, hl: number, hw: number, own: Edge | null, slack = 0): boolean {
    const c = Math.cos(a); const s = Math.sin(a);
    const pts: P2[] = [];
    for (const u of [-1, -0.33, 0.33, 1]) for (const v of [-1, 0, 1]) pts.push({ x: x + c * hl * u - s * hw * v, z: z + s * hl * u + c * hw * v });
    for (const e of this.net.edges) {
      if (Math.hypot(e.center.at(e.center.length / 2).x - x, e.center.at(e.center.length / 2).z - z) > e.full.length / 2 + 70) continue;
      for (const p of pts) if (e.full.project(p.x, p.z).d < e.outer + (e === own ? 0.12 : e.def.cls === 'gleis' ? 3 : 0.8) - slack) return false;
    }
    for (const n of this.net.nodes) if (n.def.kind === 'roundabout') for (const p of pts) if (Math.hypot(n.x - p.x, n.z - p.z) < RING_R + 5) return false;
    for (const b of this.boxes) {
      const d = Math.hypot(b.x - x, b.z - z);
      if (d > hl + hw + b.hl + b.hw) continue;
      if (overlap({ x, z, a, hl: hl - 0.25, hw: hw - 0.25 }, b)) return false;
    }
    return true;
  }

  private houses() {
    const M = this.M;
    const saved = this.boxes.splice(0); // small obstacles must not block houses
    const lm: [Landmark, string, string, number, 1 | -1, number][] = [['kirche', 'D3', 'D4', 0.72, 1, 4], ['rathaus', 'C3', 'C4', 0.42, 1, 13], ['bahnhof', 'C6', 'D6', 0.45, -1, 5], ['schule', 'B3', 'B4', 0.5, -1, 9], ['krankenhaus', 'A5', 'B5', 0.5, -1, 8], ['supermarkt', 'E3', 'E4', 0.5, 1, 14], ['fahrschule', 'B2', 'M2', 0.5, 1, 1]];
    for (const [kind, a, b, f, side, back] of lm) {
      const e = this.net.edges.find((q) => q.def.a === a && q.def.b === b)!; const [w, d] = LANDMARK_SIZE[kind];
      const s = e.center.length * f; const lat = side * (e.outer + back); const p = e.center.at(s, lat); const face = p.a - (side * Math.PI) / 2;
      this.at(p); this.place(p.x, 0, p.z, face); landmark(M, kind);
      const m = e.center.at(s, side * (e.outer + back + d / 2)); this.boxes.push({ x: m.x, z: m.z, a: m.a, hl: w / 2, hw: d / 2 });
      this.landmarks.set(kind, e.center.at(s));
      if (back > 3) { M.color(kind === 'rathaus' ? '#d8c7a8' : kind === 'supermarkt' ? '#9a9a9a' : '#c9c7c2'); const hw = w / 2 + 2; const st = side > 0 ? [e.outer, e.outer + back + 1] : [-e.outer - back - 1, -e.outer]; this.strip(kind === 'supermarkt' ? 'asphalt' : 'slab', e, s - hw, s + hw, st[0], st[1], KERB + 0.01, KERB + 0.01, 1 / 3);
        if (kind === 'rathaus') { const q = e.center.at(s + 12, side * (e.outer + 6)); this.place(q.x, KERB, q.z, face); prop(M, 'fountain'); this.discs.push({ x: q.x, z: q.z, r: 4 }); for (const o of [-8, -3]) { const t = e.center.at(s + o, side * (e.outer + 6)); this.place(t.x, KERB, t.z, face); prop(M, 'bench'); } }
        // keep other houses off the forecourt
        const q = e.center.at(s, side * (e.outer + back / 2)); this.boxes.push({ x: q.x, z: q.z, a: q.a, hl: w / 2 + 2, hw: back / 2 }); saved.push();
      }
    }
    const courts = this.boxes.filter((_, i) => i < 0); void courts;
    for (const e of this.net.edges) {
      const use = e.def.use ?? 'wohnen';
      if (use === 'feld') continue;
      const r = rng(1000 + e.i * 17);
      for (const side of [1, -1] as const) {
        const outerRim = ['A', 'E'].includes(e.def.a[0]) && e.def.a[0] === e.def.b[0];
        const gap = use === 'villen' ? 5 : use === 'wohnen' ? (e.i % 2 ? 2.5 : 0.4) : use === 'gewerbe' ? 6 : 0.4;
        let s = -30; let last = false;
        while (s < e.center.length + 30) {
          let style: Style; let w: number; let d: number; let fl: number; let shop = false;
          const q = r();
          if (use === 'villen') { style = 'villa'; w = 10 + r() * 3; d = 9; fl = 2; } else if (use === 'gewerbe') { style = q < 0.5 ? 'buero' : q < 0.8 ? 'halle' : 'modern'; w = 20 + r() * 12; d = 15; fl = style === 'halle' ? 1 : 3 + Math.floor(r() * 3); } else if (use === 'markt') { style = q < 0.45 ? 'fachwerk' : 'altbau'; w = 9 + r() * 5; d = 11; fl = 3 + Math.floor(r() * 1.6); shop = true; } else if (use === 'stadt') { style = q < 0.38 ? 'gruenderzeit' : q < 0.72 ? 'altbau' : q < 0.88 ? 'modern' : 'nachkrieg'; w = 12 + r() * 8; d = 12; fl = 4 + Math.floor(r() * 1.8); shop = r() < 0.55; } else { style = q < 0.4 ? 'nachkrieg' : q < 0.6 ? 'altbau' : q < 0.8 ? 'villa' : 'modern'; w = 11 + r() * 6; d = 10; fl = style === 'villa' ? 2 : 3; }
          const m = e.center.at(s + w / 2, side * (e.outer + gap + d / 2));
          // follow the kerb between the two front corners
          const c0 = e.center.at(s, side * (e.outer + gap)); const c1 = e.center.at(s + w, side * (e.outer + gap)); const a = Math.atan2(c1.z - c0.z, c1.x - c0.x);
          if (!this.free(m.x, m.z, a, w / 2, d / 2, e, outerRim ? 0 : 0)) { s += 1.5; last = false; continue; }
          const next = use === 'villen' || (use === 'wohnen' && style === 'villa') || use === 'gewerbe';
          this.at(m); const front = e.center.at(s + w / 2, side * (e.outer + gap));
          this.place((c0.x + c1.x) / 2, 0, (c0.z + c1.z) / 2, a - (side * Math.PI) / 2); void front;
          M.translate(0, KERB - 0.05, 0);
          building(M, { width: w, depth: d, floors: fl, style, shop, seed: Math.floor(r() * 1e9), openLeft: true, openRight: true });
          M.color('#8f8a80').box('plain', -w / 2, -0.3, -d, w / 2, 0.02, 0.02, 'yY');
          this.boxes.push({ x: m.x, z: m.z, a, hl: w / 2, hw: d / 2 });
          if (gap > 2 && use !== 'gewerbe') { const h = e.center.at(s + w / 2 - 1.4, side * (e.outer + 0.45)); this.place(h.x, 0, h.z, h.a - (side * Math.PI) / 2); prop(M, 'hedge', w - 3); }
          last = true;
          s += w + (next ? 4 + r() * 4 : r() < 0.06 ? 4 : 0.02);
        }
        void last;
      }
    }
    this.boxes.push(...saved);
  }

  // ---------------------------------------------------------------- trees, lamps, furniture
  private greenery() {
    const r = rng(9); const M = this.M;
    const trees: { x: number; z: number; k: number; s: number; y: number }[] = [];
    for (const e of this.net.edges) {
      if (e.def.cls === 'gleis' || e.def.cls === 'bahn' || e.def.cls === 'rampe') continue;
      const L = e.center.length;
      const near = (s: number, d: number) => e.crossings.some((c) => Math.abs(c.s - s) < d);
      if (e.def.cls === 'land') {
        for (let s = 14; s < L; s += 13) for (const side of [1, -1]) if (r() < 0.75) { const p = e.center.at(s + r() * 4, side * (e.hw + 3.6 + r())); if (this.net.edges.some((o) => o.def.cls === 'rampe' && o.center.project(p.x, p.z).d < 6)) continue; trees.push({ ...p, k: 1, s: 0.95 + r() * 0.4, y: -0.05 }); this.discs.push({ x: p.x, z: p.z, r: 0.35 }); }
        if (e.def.practice) for (let i = 0; i < 260; i++) { const side = r() < 0.5 ? 1 : -1; const p = e.center.at(r() * L, side * (e.hw + 14 + r() * 90)); trees.push({ ...p, k: Math.floor(r() * 3), s: 0.7 + r() * 0.8, y: -0.05 }); }
        continue;
      }
      const old = e.def.use === 'markt' || e.def.cls === 'einbahn';
      const wide = e.hw > 6;
      const step = old ? 22 : 30;
      for (const side of [1, -1] as const) {
        const mine = this.net.bays.some((b) => b.edge === e && b.side === side);
        const kerbLat = e.hw + (mine ? PARK_W : 0) + 0.55;
        for (let s = side > 0 ? 9 : 9 + (wide ? 0 : step / 2); s < L - 6; s += step) {
          if (near(s, 3)) continue;
          const p = e.center.at(s, side * kerbLat); this.at(p); this.place(p.x, KERB, p.z, p.a - (side * Math.PI) / 2);
          const h = lampPost(M, old); const w = new THREE.Vector3(...h).applyMatrix4(M.m); this.lamps.push(w); this.discs.push({ x: p.x, z: p.z, r: 0.13 });
        }
        if (e.def.trees) for (let s = 15; s < L - 12; s += 10) {
          const phase = (s - (side > 0 ? 9 : 9 + (wide ? 0 : step / 2))) % step;
          if (near(s, 5) || Math.min(phase, step - phase) < 2.6 || s > L - 26) continue;
          const p = e.center.at(s, side * (kerbLat + 0.35)); trees.push({ ...p, k: e.def.cls === 'allee' ? 0 : e.i % 3, s: 0.8 + r() * 0.3, y: KERB }); this.discs.push({ x: p.x, z: p.z, r: 0.22 });
          this.at(p); this.place(p.x, KERB + 0.006, p.z, p.a); M.color('#6d5a45').quad('grass', [-0.7, 0, 0.7], [0.7, 0, 0.7], [0.7, 0, -0.7], [-0.7, 0, -0.7]);
        }
        if (e.def.use === 'stadt' || e.def.use === 'markt') for (let s = 20; s < L - 16; s += 17 + r() * 12) {
          if (near(s, 4)) continue;
          const k = (['bench', 'bin', 'planter', 'bikerack', 'postbox', 'litfass', 'planter', 'charger'] as PropKind[])[Math.floor(r() * 8)];
          const p = e.center.at(s + 4, side * (kerbLat + 0.2)); if (this.discs.some((q) => Math.hypot(q.x - p.x, q.z - p.z) < 2)) continue;
          this.at(p); this.place(p.x, KERB, p.z, p.a + (k === 'bench' ? (side * Math.PI) / 2 : -(side * Math.PI) / 2)); prop(M, k); this.discs.push({ x: p.x, z: p.z, r: k === 'litfass' ? 0.8 : 0.4 });
        }
      }
    }
    // courtyards, gardens, the surrounding countryside
    for (let i = 0; i < 1500; i++) {
      const x = -700 + r() * 1400; const z = -520 + r() * 1200;
      const inTown = x > -440 && x < 440 && z > -320 && z < 290;
      if (!inTown && r() < 0.35) continue;
      if (inTown && r() < 0.45) continue;
      if (this.net.edges.some((e) => { const q = e.full.project(x, z); return q.d < e.outer + 4; })) continue;
      if (this.boxes.some((b) => Math.hypot(b.x - x, b.z - z) < Math.hypot(b.hl, b.hw) * 0.8 + 2.5)) continue;
      trees.push({ x, z, k: Math.floor(r() * 3), s: 0.7 + r() * 0.7, y: -0.05 });
      if (inTown) this.discs.push({ x, z, r: 0.3 });
    }
    // woods along the motorway
    for (let i = 0; i < 1100; i++) {
      const q = babAt(r() * BAB_LEN, r() < 0.5 ? 40 + r() * 70 : -28 - r() * 70); if (Math.sin(q.x * 0.011) + Math.cos(q.z * 0.013) + r() * 0.8 < 0.2) continue;
      if (this.net.edges.some((e) => e.full.project(q.x, q.z).d < e.outer + 8)) continue;
      trees.push({ x: q.x, z: q.z, k: Math.floor(r() * 3), s: 0.8 + r() * 0.7, y: -0.05 });
    }
    const hues: [number, number, number][] = [[112, 142, 58], [92, 128, 56], [138, 152, 74]];
    const bark = new THREE.MeshStandardMaterial({ color: 0x5d4c3c, roughness: 1 });
    hues.forEach((hue, k) => {
      const list = trees.filter((t) => t.k === k);
      const tex = leaves(k + 1, hue);
      const g = treeGeometry(k);
      const lm = new THREE.MeshStandardMaterial({ map: tex, alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.95 });
      const cells = new Map<string, typeof list>();
      for (const t of list) { const c = `${Math.floor(t.x / 260)},${Math.floor(t.z / 260)}`; const l = cells.get(c); if (l) l.push(t); else cells.set(c, [t]); }
      for (const l of cells.values()) for (const [geo, mat] of [[g.trunk, bark], [g.crown, lm]] as const) {
        const m = new THREE.InstancedMesh(geo, mat, l.length);
        l.forEach((t, i) => m.setMatrixAt(i, new THREE.Matrix4().makeRotationY(t.x * 7 + t.z).scale(new THREE.Vector3(t.s, t.s, t.s)).setPosition(t.x, t.y, t.z)));
        m.castShadow = true; m.receiveShadow = true; m.computeBoundingSphere(); this.group.add(m);
      }
    });
  }

  private ground() {
    const M = this.M.set(new THREE.Matrix4()); M.color('#ffffff');
    for (let x = -2000; x < 2000; x += 200) for (let z = -1800; z < 1600; z += 200) {
      M.prefix = 'ground|'; const field = x < -480 || x > 460 || z < -400 || z > 380;
      M.color(field ? ['#f2e2a0', '#e0eec4', '#ffffff', '#d9cf9a'][Math.abs((x / 200) * 3 + z / 200) % 4 | 0] : '#ffffff');
      const u = 1 / 7; M.quad('grass', [x, -0.07, z + 200], [x + 200, -0.07, z + 200], [x + 200, -0.07, z], [x, -0.07, z], [x * u, (z + 200) * u, (x + 200) * u, z * u]);
    }
  }

  private finish() {
    const shadowless = new Set(['mark', 'asphalt', 'slab', 'cobble', 'kerb', 'grass', 'win', 'winLit', 'shop', 'lamp', 'label', 'glass', 'water']);
    for (const [k, g] of this.M.geometries()) {
      const mat = k.slice(k.indexOf('|') + 1);
      const m = new THREE.Mesh(g, this.mats[mat]);
      if (!this.mats[mat]) throw new Error('no material ' + mat);
      m.castShadow = !shadowless.has(mat); m.receiveShadow = true; m.matrixAutoUpdate = false; m.name = mat;
      this.group.add(m);
    }
    this.M = new Mesher();
    this.group.add(this.lenses);
    // light pools under the street lamps (night only)
    const P = new Mesher(); P.color('#ffffff');
    for (const l of this.lamps) P.quad('p', [l.x - 9, 0.17, l.z + 9], [l.x + 9, 0.17, l.z + 9], [l.x + 9, 0.17, l.z - 9], [l.x - 9, 0.17, l.z - 9]);
    const glow = texture(canvas(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,214,150,1)'); g.addColorStop(0.35, 'rgba(255,196,120,.45)'); g.addColorStop(1, 'rgba(255,180,90,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }), true, false);
    this.pools = new THREE.Mesh(P.geometry('p'), new THREE.MeshBasicMaterial({ map: glow, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.4, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
    this.pools.visible = false; this.pools.renderOrder = 2;
    this.group.add(this.pools);
    const put = <T extends P2>(g: Map<number, T[]>, o: T, r: number) => { for (let x = Math.floor((o.x - r) / 16); x <= Math.floor((o.x + r) / 16); x++) for (let z = Math.floor((o.z - r) / 16); z <= Math.floor((o.z + r) / 16); z++) { const k = x * 4096 + z; const l = g.get(k); if (l) l.push(o); else g.set(k, [o]); } };
    for (const b of this.boxes) put(this.boxGrid, b, Math.hypot(b.hl, b.hw));
    for (const d of this.discs) put(this.discGrid, d, d.r);
  }

  near(x: number, z: number): { boxes: Box2[]; discs: Disc[] } {
    const k = Math.floor(x / 16) * 4096 + Math.floor(z / 16);
    const discs = new Set<Disc>(); const boxes = new Set<Box2>();
    for (const d of [0, 1, -1, 4096, -4096, 4097, -4097, 4095, -4095]) { this.discGrid.get(k + d)?.forEach((q) => discs.add(q)); this.boxGrid.get(k + d)?.forEach((q) => boxes.add(q)); }
    return { boxes: [...boxes], discs: [...discs] };
  }

  /** dark 0 (day) .. 1 (night); wet 0..1 */
  setLight(dark: number, wet: number) {
    const m = this.mats; const on = clamp((dark - 0.3) / 0.4, 0, 1);
    m.winLit.emissiveIntensity = on * 0.85; m.shop.emissiveIntensity = on * 0.9; m.lamp.emissiveIntensity = on * 6; m.label.emissiveIntensity = on * 0.35;
    m.sign.emissiveIntensity = 0.05 + on * 0.12; m.signBack.emissiveIntensity = 0.3 - 0.27 * dark;
    this.pools.visible = on > 0; (this.pools.material as THREE.MeshBasicMaterial).opacity = on * 0.75;
    for (const [k, base] of [['asphalt', 0.93], ['cobble', 0.9], ['slab', 0.9], ['mark', 0.7]] as const) { m[k].roughness = base - wet * (k === 'asphalt' ? 0.68 : 0.5); m[k].color.setScalar(1 - wet * (k === 'mark' ? 0.15 : 0.42)); m[k].normalScale?.setScalar(1 - wet * 0.6); m[k].envMapIntensity = 1 + wet; }
  }
}

export function overlap(p: Box2, q: Box2): boolean {
  const corners = (b: Box2) => { const c = Math.cos(b.a); const s = Math.sin(b.a); return [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([u, v]) => [b.x + c * b.hl * u - s * b.hw * v, b.z + s * b.hl * u + c * b.hw * v]); };
  const A = corners(p); const B = corners(q);
  for (const a of [p.a, p.a + Math.PI / 2, q.a, q.a + Math.PI / 2]) {
    const c = Math.cos(a); const s = Math.sin(a); let a0 = Infinity; let a1 = -Infinity; let b0 = Infinity; let b1 = -Infinity;
    for (const [x, z] of A) { const t = x * c + z * s; a0 = Math.min(a0, t); a1 = Math.max(a1, t); }
    for (const [x, z] of B) { const t = x * c + z * s; b0 = Math.min(b0, t); b1 = Math.max(b1, t); }
    if (a1 < b0 || b1 < a0) return false;
  }
  return true;
}
void wrap;

function treeGeometry(kind: number): { trunk: THREE.BufferGeometry; crown: THREE.BufferGeometry } {
  const r = rng(70 + kind); const M = new Mesher(); M.color('#ffffff');
  const h = [3.2, 3.0, 2.6][kind]; const R = [2.7, 2.4, 1.9][kind]; const H = [6.2, 5.4, 6.0][kind];
  M.lathe('t', [[0.24, 0], [0.17, 0.5], [0.13, h], [0.05, h + 2.5]], 7);
  for (let i = 0; i < 5; i++) { const a = i * 1.26 + r(); M.tube('t', [[0, h - 0.3, 0], [Math.cos(a) * 0.7, h + 0.8, Math.sin(a) * 0.7], [Math.cos(a) * 1.6, h + 1.9, Math.sin(a) * 1.6]], 0.05, 4); }
  const cy = h + H * 0.42;
  const n = 46; const pos: number[] = []; const nor: number[] = []; const uv: number[] = []; const idx: number[] = [];
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * (i + 0.5)) / n; const a = i * 2.39996; const q = Math.sqrt(1 - y * y); const k = 0.62 + r() * 0.3;
    const c = new THREE.Vector3(Math.cos(a) * q * R * k, cy + y * H * 0.5 * k, Math.sin(a) * q * R * k);
    const s = 1.15 + r() * 0.55;
    const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler((r() - 0.5) * 1.6, r() * 6.28, (r() - 0.5) * 1.6));
    const u = new THREE.Vector3(1, 0, 0).applyMatrix4(m).multiplyScalar(s); const v = new THREE.Vector3(0, 1, 0).applyMatrix4(m).multiplyScalar(s);
    const base = pos.length / 3;
    for (const [du, dv] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const p = c.clone().addScaledVector(u, du).addScaledVector(v, dv); pos.push(p.x, p.y, p.z);
      const d = p.clone().sub(new THREE.Vector3(0, cy - 0.6, 0)).normalize(); nor.push(d.x, d.y + 0.25, d.z); uv.push((du + 1) / 2, (dv + 1) / 2);
    }
    idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  return { trunk: M.geometry('t'), crown: g };
}
