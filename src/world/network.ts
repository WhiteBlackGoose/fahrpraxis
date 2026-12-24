/** Road graph built from the map: trimmed streets, lanes, turning connectors with conflicts, footpaths, parking bays. */
import { Path, bezier, clamp, quad, rng, spline, wrap, type P2 } from '../sim/path';
import { BAB_LEN, EDGES, NODES, PROFILES, babAt, type EdgeDef, type NodeDef, type RoadClass, type RoadProfile } from './map';

/** Roads without pavements. */
export const noWalk = (c: RoadClass) => c === 'land' || c === 'gleis' || c === 'bahn' || c === 'rampe';
export const isBab = (e: Edge | null | undefined) => e?.def.cls === 'bahn';
function babNear(p: P2): number { let best = 0; let d = Infinity; for (let u = 0; u < BAB_LEN; u += 1) { const q = babAt(u); const k = Math.hypot(q.x - p.x, q.z - p.z); if (k < d) { d = k; best = u; } } return best; }

export type Turn = 'left' | 'right' | 'straight';
export type ArmControl = 'signal' | 'stop' | 'yield' | 'main' | 'none' | 'circle';

export interface Lane {
  id: number; edge: Edge; dir: 1 | -1; idx: number; path: Path; from: Node; to: Node; tram: boolean;
  out: Connector[]; stop: number; crossings: { s: number; c: Crossing }[];
  works?: { s0: number; s1: number };
}
export interface Conflict { c: Connector; s0: number; s1: number; o0: number; o1: number }
export interface Connector {
  id: number; node: Node; from: Lane; to: Lane; path: Path; turn: Turn; armIn: Arm; armOut: Arm; conflicts: Conflict[]; tram: boolean;
}
export interface Arm {
  node: Node; edge: Edge; end: 0 | 1; a: number; setback: number; ctrl: ArmControl; group: 0 | 1; other: Node;
  crossing?: Crossing;
}
export interface Crossing {
  id: number; kind: 'signal' | 'zebra'; edge: Edge; s: number; arm?: Arm; path: Path; width: number;
  /** pedestrians on it (progress in m along path) and waiting at its ends */ users: Set<CrossUser>;
}
export interface CrossUser { x: number; z: number; state: 'wait' | 'cross'; wait: number }
export interface Node { id: string; def: NodeDef; x: number; z: number; arms: Arm[]; conns: Connector[]; radius: number; offset: number }
export interface Edge {
  i: number; def: EdgeDef; prof: RoadProfile; a: Node; b: Node; full: Path; center: Path; hw: number; outer: number;
  limit: number; lanes: Lane[]; crossings: Crossing[]; trimA: number; armA: Arm; armB: Arm;
}
export interface Bay { edge: Edge; side: 1 | -1; s: number; x: number; z: number; a: number; taken: boolean; seed: number }
export interface WalkLink { path: Path; a: number; b: number; crossing?: Crossing; edge?: Edge; side?: 1 | -1 }

export const ISLAND_R = 8;
export const CIRCLE_R = 11.8;
export const RING_R = 15.5;
export const PARK_W = 2.2;
const CORNER = 6;

export class Network {
  nodes: Node[] = [];
  edges: Edge[] = [];
  lanes: Lane[] = [];
  conns: Connector[] = [];
  crossings: Crossing[] = [];
  bays: Bay[] = [];
  walks: WalkLink[] = [];
  walkNodes: number[][] = [];
  byId = new Map<string, Node>();

  constructor() {
    for (const [i, def] of NODES.entries()) {
      const n: Node = { id: def.id, def, x: def.x, z: def.z, arms: [], conns: [], radius: 0, offset: (i * 7.3) % 41 };
      this.nodes.push(n);
      this.byId.set(def.id, n);
    }
    for (const def of EDGES) this.addEdge(def);
    for (const n of this.nodes) this.layoutNode(n);
    for (const e of this.edges) this.trim(e);
    for (const n of this.nodes) this.connect(n);
    this.conflicts();
    this.buildWalks();
    this.buildBays();
  }

  private addEdge(def: EdgeDef) {
    const a = this.byId.get(def.a)!;
    const b = this.byId.get(def.b)!;
    const prof = def.extra ? { ...PROFILES[def.cls], lanes: 3 } : PROFILES[def.cls];
    const shift = (n: Node, k: 0 | 1): P2 => { const o = def.off?.[k]; if (!o) return n; const p = babAt(babNear(n), -o); return n.def.kind === 'bab' ? { x: p.x, z: p.z } : n; };
    const p0 = shift(a, 0); const p1 = shift(b, 1);
    const full = new Path(spline([p0, ...(def.via ?? []), p1], def.cls === 'bahn' ? 10 : 3));
    const hw = prof.oneway ? (prof.lanes * prof.laneW) / 2 : prof.median / 2 + prof.lanes * prof.laneW;
    const e = {
      i: this.edges.length, def, prof, a, b, full, center: full, hw,
      outer: hw + prof.walk, limit: def.limit ?? prof.limit, lanes: [], crossings: [], trimA: 0,
    } as unknown as Edge;
    if (def.park?.some(Boolean)) e.outer += PARK_W;
    const angA = Math.atan2(full.at(14).z - p0.z, full.at(14).x - p0.x);
    const pB = full.at(full.length - 14);
    const angB = Math.atan2(pB.z - p1.z, pB.x - p1.x);
    e.armA = { node: a, edge: e, end: 0, a: angA, setback: 0, ctrl: 'none', group: 0, other: b };
    e.armB = { node: b, edge: e, end: 1, a: angB, setback: 0, ctrl: 'none', group: 0, other: a };
    a.arms.push(e.armA);
    b.arms.push(e.armB);
    this.edges.push(e);
  }

  private layoutNode(n: Node) {
    n.arms.sort((p, q) => p.a - q.a);
    const { kind, main, stop } = n.def;
    for (const arm of n.arms) {
      arm.group = Math.abs(Math.sin(arm.a - n.arms[0].a)) > 0.7 ? 1 : 0;
      if (kind === 'signal') arm.ctrl = 'signal';
      else if (kind === 'roundabout') arm.ctrl = 'circle';
      else if (kind === 'priority') arm.ctrl = main!.includes(arm.other.id) ? 'main' : stop?.includes(arm.other.id) ? 'stop' : 'yield';
    }
    if (kind === 'signal') { // group 0 = the avenue axis (west-east)
      const eastWest = (a: Arm) => Math.abs(Math.cos(a.a)) > 0.7;
      for (const arm of n.arms) arm.group = eastWest(arm) ? 0 : 1;
    }
    if (kind === 'end') { n.arms[0].setback = 0; return; }
    if (kind === 'plain' || kind === 'bab') { for (const arm of n.arms) arm.setback = 7; }
    else if (kind === 'roundabout') for (const arm of n.arms) arm.setback = RING_R + 5;
    else {
      for (const arm of n.arms) arm.setback = 7;
      for (let i = 0; i < n.arms.length; i++) {
        const p = n.arms[i];
        const q = n.arms[(i + 1) % n.arms.length];
        let phi = q.a - p.a;
        if (phi <= 0) phi += Math.PI * 2;
        if (phi > 2.8) continue;
        const [tp, tq] = cornerPoint(p, q, p.edge.hw, q.edge.hw);
        const T = CORNER / Math.tan(phi / 2);
        p.setback = Math.max(p.setback, tp + T);
        q.setback = Math.max(q.setback, tq + T);
      }
    }
    n.radius = Math.max(...n.arms.map((a) => a.setback)) + (kind === 'bab' ? 8 : 1);
  }

  private trim(e: Edge) {
    const { def, prof } = e;
    e.trimA = e.armA.setback;
    e.center = new Path(e.full.slice(e.armA.setback, e.full.length - e.armB.setback, 0, def.cls === 'bahn' ? 10 : 3));
    const L = e.center.length;
    const back = (ctrl: ArmControl) => (ctrl === 'signal' ? 5.6 : ctrl === 'circle' ? 1 : 0.8);
    const add = (dir: 1 | -1, idx: number, off: number, tram: boolean) => {
      const pts: P2[] = [];
      const n = Math.max(2, Math.ceil(L / (def.cls === 'bahn' ? 10 : 3)));
      const works = def.works && dir === 1 && !tram ? { s0: L / 2 - 20, s1: L / 2 + 20 } : undefined;
      for (let i = 0; i <= n; i++) {
        const s = dir === 1 ? (L * i) / n : L - (L * i) / n;
        let o = off;
        if (works) {
          const k = clamp((s - works.s0) / 14, 0, 1) * clamp((works.s1 - s) / 14, 0, 1);
          o = off - 2 * off * Math.min(1, k * 1.6);
        }
        const p = e.center.at(s, dir * o);
        pts.push({ x: p.x, z: p.z });
      }
      const path = new Path(pts);
      const to = dir === 1 ? e.b : e.a;
      const arm = dir === 1 ? e.armB : e.armA;
      const lane: Lane = { id: this.lanes.length, edge: e, dir, idx, path, from: dir === 1 ? e.a : e.b, to, tram, out: [], stop: path.length - back(arm.ctrl), crossings: [], works };
      this.lanes.push(lane);
      e.lanes.push(lane);
    };
    if (prof.oneway) for (let i = 0; i < prof.lanes; i++) add(1, i, (i - (prof.lanes - 1) / 2) * prof.laneW, false);
    else for (const dir of [1, -1] as const) for (let i = 0; i < prof.lanes; i++) add(dir, i, prof.median / 2 + prof.laneW * (i + 0.5), false);
    if (prof.tram) { add(1, 0, 1.65, true); add(-1, 0, 1.65, true); }

    const cross = (s: number, kind: 'signal' | 'zebra', arm?: Arm) => {
      const h = e.hw + (def.park?.some(Boolean) && !arm ? 0 : 0);
      const l = e.center.at(s, -h - 0.4);
      const r = e.center.at(s, h + 0.4);
      const c: Crossing = { id: this.crossings.length, kind, edge: e, s, arm, path: new Path([l, r]), width: kind === 'zebra' ? 4 : 3.4, users: new Set() };
      this.crossings.push(c);
      e.crossings.push(c);
      if (arm) arm.crossing = c;
      for (const lane of e.lanes) lane.crossings.push({ s: lane.path.project(e.center.at(s).x, e.center.at(s).z).s, c });
    };
    if (!noWalk(def.cls)) {
      for (const arm of [e.armA, e.armB]) {
        const s = (d: number) => (arm.end === 0 ? d : L - d);
        if (arm.ctrl === 'signal') cross(s(2.8), 'signal', arm);
        if (arm.ctrl === 'circle') cross(s(8), 'zebra', arm);
      }
      for (const z of def.zebra ?? []) cross(L * z, 'zebra');
    }
    e.crossings.sort((p, q) => p.s - q.s);
    for (const lane of e.lanes) lane.crossings.sort((p, q) => p.s - q.s);
  }

  private connect(n: Node) {
    const inbound = (arm: Arm) => arm.edge.lanes.filter((l) => l.to === n && (arm.end === 1) === (l.dir === 1));
    const outbound = (arm: Arm) => arm.edge.lanes.filter((l) => l.from === n && (arm.end === 0) === (l.dir === 1));
    for (const armIn of n.arms) {
      const ins = inbound(armIn);
      const cars = ins.filter((l) => !l.tram);
      const options = n.arms.filter((o) => o !== armIn).map((armOut) => ({ armOut, turn: classify(armIn, armOut), outs: outbound(armOut) }));
      const hasRight = options.some((o) => o.turn === 'right' && o.outs.some((l) => !l.tram));
      const hasStraight = options.some((o) => o.turn === 'straight' && o.outs.some((l) => !l.tram));
      for (const { armOut, turn, outs } of options) {
        for (const lane of ins) {
          if (lane.tram) {
            const to = outs.find((l) => l.tram);
            if (to && turn === 'straight') this.addConn(n, lane, to, turn, armIn, armOut);
            continue;
          }
          const targets = outs.filter((l) => !l.tram);
          if (!targets.length) continue;
          const last = cars.length - 1;
          let to: Lane | undefined;
          if (n.def.kind === 'bab') to = this.babLane(n, lane, armIn, armOut, targets);
          else if (n.def.kind === 'plain') to = targets[Math.min(lane.idx, targets.length - 1)];
          else if (cars.length === 1) to = turn === 'left' ? targets[0] : targets[targets.length - 1];
          else if (turn === 'left') to = lane.idx === 0 ? targets[0] : !hasRight && !hasStraight && lane.idx === last ? targets[targets.length - 1] : undefined;
          else if (turn === 'right') to = lane.idx === last ? targets[targets.length - 1] : undefined;
          else to = targets[lane.idx] ?? (!hasRight ? targets[targets.length - 1] : undefined);
          if (to) this.addConn(n, lane, to, turn, armIn, armOut);
          if (n.def.kind === 'bab' && armOut.edge.def.extra === 'ab' && lane.idx === 1) this.addConn(n, lane, targets[2], turn, armIn, armOut); // straight onto the leaving lane
        }
      }
    }
  }

  /** Joining traffic comes in on the rightmost lane; only the leaving lane leads to the exit. */
  private babLane(n: Node, lane: Lane, armIn: Arm, armOut: Arm, targets: Lane[]): Lane | undefined {
    const slip = armOut.edge.def.cls === 'rampe'; const exit = n.arms.some((a) => a !== armIn && a.edge.def.cls === 'rampe' && a.edge.a === n);
    if (armIn.edge.def.cls === 'rampe') return targets[targets.length - 1];
    if (exit) return slip === (lane.idx === 2) ? targets[slip ? 0 : lane.idx] : undefined;
    return targets[Math.min(lane.idx, targets.length - 1)];
  }

  private addConn(n: Node, from: Lane, to: Lane, turn: Turn, armIn: Arm, armOut: Arm) {
    const p = from.path.at(from.path.length);
    const q = to.path.at(0);
    let pts: P2[];
    if (n.def.kind === 'roundabout') {
      const ti = armIn.a - 0.62;
      let to2 = armOut.a + 0.62;
      while (to2 > ti - 0.05) to2 -= Math.PI * 2;
      if (ti - to2 > Math.PI * 2 - 0.4) to2 += Math.PI * 2;
      const ring: P2[] = [];
      const k = Math.max(1, Math.ceil((ti - to2) / 0.35));
      for (let i = 0; i <= k; i++) { const a = ti + ((to2 - ti) * i) / k; ring.push({ x: n.x + Math.cos(a) * CIRCLE_R, z: n.z + Math.sin(a) * CIRCLE_R }); }
      const f = { x: p.x + Math.cos(p.a) * 2, z: p.z + Math.sin(p.a) * 2 };
      const g = { x: q.x - Math.cos(q.a) * 2, z: q.z - Math.sin(q.a) * 2 };
      pts = spline([p, f, ...ring, g, q], 1.5);
    } else {
      const d = Math.hypot(p.x - q.x, p.z - q.z);
      const k = turn === 'straight' ? d / 3 : d * 0.42;
      pts = bezier(p, { x: p.x + Math.cos(p.a) * k, z: p.z + Math.sin(p.a) * k }, { x: q.x - Math.cos(q.a) * k, z: q.z - Math.sin(q.a) * k }, q, Math.max(4, Math.ceil(d / 1.5)));
    }
    const c: Connector = { id: this.conns.length, node: n, from, to, path: new Path(pts), turn, armIn, armOut, conflicts: [], tram: from.tram };
    this.conns.push(c);
    n.conns.push(c);
    from.out.push(c);
  }

  private conflicts() {
    for (const n of this.nodes) for (const c of n.conns) for (const o of n.conns) {
      if (c === o || c.from === o.from || (c.armIn === o.armIn && !c.tram && !o.tram && !((n.def.kind === 'plain' || n.def.kind === 'bab') && c.to === o.to))) continue;
      const lim = c.tram || o.tram ? 2.7 : 2.3;
      let s0 = Infinity; let s1 = -1; let o0 = Infinity; let o1 = -1;
      for (let s = 0; s <= c.path.length; s += 0.8) {
        const p = c.path.at(s);
        const q = o.path.project(p.x, p.z);
        if (q.d < lim) { s0 = Math.min(s0, s); s1 = Math.max(s1, s); o0 = Math.min(o0, q.s); o1 = Math.max(o1, q.s); }
      }
      if (s1 >= 0) c.conflicts.push({ c: o, s0, s1, o0, o1 });
    }
  }

  private buildWalks() {
    const ends = new Map<string, number>();
    const node = (key: string) => { let i = ends.get(key); if (i === undefined) { i = this.walkNodes.length; ends.set(key, i); this.walkNodes.push([]); } return i; };
    const link = (w: WalkLink) => { this.walkNodes[w.a].push(this.walks.length); this.walkNodes[w.b].push(this.walks.length); this.walks.push(w); };
    const walkLat = (e: Edge) => e.outer - e.prof.walk * 0.45;
    const usable = (e: Edge) => !noWalk(e.def.cls);
    for (const e of this.edges) {
      if (!usable(e)) continue;
      for (const side of [1, -1] as const) {
        const stops = [0, ...e.crossings.map((c) => c.s), e.center.length];
        const key = (i: number) => `${e.i}:${side}:${i === 0 ? 'a' : i === stops.length - 1 ? 'b' : i}`;
        for (let i = 0; i + 1 < stops.length; i++) {
          link({ path: new Path(e.center.slice(stops[i], stops[i + 1], side * walkLat(e), 4)), a: node(key(i)), b: node(key(i + 1)), edge: e, side });
        }
      }
      for (const [i, c] of e.crossings.entries()) {
        const l = e.center.at(c.s, -walkLat(e));
        const r = e.center.at(c.s, walkLat(e));
        link({ path: new Path([l, r]), a: node(`${e.i}:-1:${i + 1}`), b: node(`${e.i}:1:${i + 1}`), crossing: c, edge: e });
      }
    }
    for (const n of this.nodes) {
      for (let i = 0; i < n.arms.length; i++) {
        const p = n.arms[i];
        const q = n.arms[(i + 1) % n.arms.length];
        if (n.arms.length < 2 || !usable(p.edge) || !usable(q.edge)) continue;
        // right side of the outgoing arm p meets the left side of the next arm q (clockwise)
        const sp = p.end === 0 ? 1 : -1;
        const sq = q.end === 0 ? -1 : 1;
        const A = p.edge.center.at(p.end === 0 ? 0 : p.edge.center.length, sp * walkLat(p.edge));
        const B = q.edge.center.at(q.end === 0 ? 0 : q.edge.center.length, sq * walkLat(q.edge));
        link({ path: new Path(this.corner(n, p, q, walkLat(p.edge), walkLat(q.edge), 1, A, B)), a: node(`${p.edge.i}:${sp}:${p.end ? 'b' : 'a'}`), b: node(`${q.edge.i}:${sq}:${q.end ? 'b' : 'a'}`) });
      }
    }
  }

  /** Curve from the right edge of arm p (at lateral wp) to the left edge of arm q (at lateral wq), clockwise. */
  corner(n: Node, p: Arm, q: Arm, wp: number, wq: number, radius: number, A?: P2, B?: P2, steps = 8): P2[] {
    const ep = (arm: Arm, w: number, right: boolean) => arm.edge.center.at(arm.end === 0 ? 0 : arm.edge.center.length, (right ? 1 : -1) * (arm.end === 0 ? 1 : -1) * w);
    const a = A ?? ep(p, wp, true);
    const b = B ?? ep(q, wq, false);
    if (n.def.kind === 'roundabout') {
      const R = RING_R + (wp - p.edge.hw);
      let phi = q.a - p.a;
      if (phi <= 0) phi += Math.PI * 2;
      const da = Math.min(Math.asin(clamp((wp + 2) / R, -1, 1)), phi * 0.45);
      const db = Math.min(Math.asin(clamp((wq + 2) / R, -1, 1)), phi * 0.45);
      const pts: P2[] = [a];
      const k = steps * 2;
      for (let i = 0; i <= k; i++) { const t = p.a + da + ((phi - da - db) * i) / k; pts.push({ x: n.x + Math.cos(t) * R, z: n.z + Math.sin(t) * R }); }
      pts.push(b);
      return pts;
    }
    let phi = q.a - p.a;
    if (phi <= 0) phi += Math.PI * 2;
    if (phi > 2.8 || n.def.kind === 'plain' || n.def.kind === 'bab') {
      const k = Math.hypot(a.x - b.x, a.z - b.z) / 3;
      return bezier(a, { x: a.x - Math.cos(p.a) * k, z: a.z - Math.sin(p.a) * k }, { x: b.x - Math.cos(q.a) * k, z: b.z - Math.sin(q.a) * k }, b, steps + 2);
    }
    const [tp, tq] = cornerPoint(p, q, wp, wq);
    const T = radius / Math.tan(phi / 2);
    const right = { x: -Math.sin(p.a), z: Math.cos(p.a) };
    const c = { x: n.x + Math.cos(p.a) * tp + right.x * wp, z: n.z + Math.sin(p.a) * tp + right.z * wp };
    const s = { x: c.x + Math.cos(p.a) * T, z: c.z + Math.sin(p.a) * T };
    const e = { x: c.x + Math.cos(q.a) * T, z: c.z + Math.sin(q.a) * T };
    void tq;
    return [a, ...quad(s, c, e, steps), b];
  }

  private buildBays() {
    const r = rng(77);
    for (const e of this.edges) {
      for (const [i, side] of [[0, 1], [1, -1]] as const) {
        if (!e.def.park?.[i]) continue;
        for (let s = 14; s < e.center.length - 14; s += 6) {
          if (e.crossings.some((c) => Math.abs(c.s - s) < 9)) continue;
          const p = e.center.at(s, side * (e.hw + PARK_W / 2 - 0.05));
          this.bays.push({ edge: e, side, s, x: p.x, z: p.z, a: side === 1 ? p.a : p.a + Math.PI, taken: r() < 0.68, seed: Math.floor(r() * 1e6) });
        }
      }
    }
  }

  /** The nearest street for a point, or null when it is further than `max` m from every centre line. */
  /** Drivable place nearest to a click on the map, on the side that was clicked. */
  pickSpot(x: number, z: number, max: number): { edge: Edge; dir: 1 | -1; s: number } | null {
    let best: { e: Edge; s: number; lat: number; d: number } | null = null;
    for (const e of this.edges) { if (e.def.cls === 'gleis' || e.def.practice || e.def.remote) continue; const q = e.center.project(x, z); if (q.d < (best?.d ?? max)) best = { e, ...q }; }
    if (!best) return null;
    const { e } = best; const L = e.center.length; const dir = e.prof.oneway || best.lat >= 0 ? 1 : -1; const s = Math.min(L - 22, Math.max(12, dir === 1 ? best.s : L - best.s)); return { edge: e, dir, s: Math.max(5, s) };
  }
  locate(x: number, z: number, max = 40): { edge: Edge; s: number; lat: number; d: number } | null {
    let best: { edge: Edge; s: number; lat: number; d: number } | null = null;
    let score = max;
    for (const e of this.edges) {
      const p = e.center.project(x, z);
      const k = p.d - e.hw;
      if (k < score) { score = k; best = { edge: e, ...p }; }
    }
    return best;
  }

  nodeAt(x: number, z: number): Node | null {
    for (const n of this.nodes) if (n.arms.length > 1 && Math.hypot(n.x - x, n.z - z) < n.radius + 2) return n;
    return null;
  }
}

/** Distances along both arms at which p's right line (offset wp) and q's left line (offset wq) meet. */
export function cornerPoint(p: Arm, q: Arm, wp: number, wq: number): [number, number] {
  const phi = q.a - p.a;
  const s = Math.sin(phi);
  const c = Math.cos(phi);
  return [(wq + wp * c) / s, (wp + wq * c) / s];
}

export function classify(armIn: Arm, armOut: Arm): Turn {
  const t = wrap(armOut.a - (armIn.a + Math.PI));
  return t > 0.6 ? 'right' : t < -0.6 ? 'left' : 'straight';
}
