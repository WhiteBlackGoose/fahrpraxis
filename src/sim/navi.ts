/** Route search over streets (with driving direction) and turn-by-turn guidance. */
import { classify, type Arm, type Connector, type Edge, type Network, type Node, type Turn } from '../world/network';
import { Path, wrap, type P2 } from './path';

export interface Spot { edge: Edge; dir: 1 | -1; s: number /** along driving direction */ }
export interface Leg { edge: Edge; dir: 1 | -1; node: Node; armIn: Arm; armOut: Arm; turn: Turn; exit: number }
export interface Guide { turn: Turn | 'exit' | 'arrive'; exit: number; dist: number; street: string; then?: Turn | 'exit' | 'arrive' }

export function spotPose(s: Spot): { x: number; z: number; a: number } {
  const lane = s.edge.lanes.filter((l) => l.dir === s.dir && !l.tram).pop()!;
  return lane.path.at(s.s);
}

export class Navi {
  target: Spot | null = null;
  legs: Leg[] = [];
  line: P2[] = [];
  length = 0;
  remaining = 0;
  guide: Guide | null = null;
  onSay: (key: string) => void = () => {};
  private said = '';
  private lost = 0;
  private i = 0;
  constructor(private net: Network) {}

  /** false when no road leads there */ reachable = true;
  clear() { this.target = null; this.legs = []; this.line = []; this.guide = null; this.remaining = this.length = 0; }
  setTarget(t: Spot, from: { edge: Edge; dir: 1 | -1; along: number }) { this.target = t; this.said = ''; this.reachable = this.route(from.edge, from.dir, from.along); this.length = this.remaining; }

  /** Dijkstra on directed streets. */
  private route(edge: Edge, dir: 1 | -1, along: number): boolean {
    const t = this.target!; const id = (e: Edge, d: number) => e.i * 2 + (d === 1 ? 1 : 0);
    const dist = new Map<number, number>(); const prev = new Map<number, { from: number; c: Connector }>(); const start = id(edge, dir); const goal = id(t.edge, t.dir);
    this.legs = []; this.i = 0;
    const same = start === goal && t.s > along - 4;
    if (!same) {
      const open: [number, number][] = [];
      const relax = (e: Edge, d: 1 | -1, base: number, from: number) => {
        const seen = new Set<Arm>();
        for (const l of e.lanes) if (l.dir === d && !l.tram) for (const c of l.out) {
          if (seen.has(c.armOut)) continue; seen.add(c.armOut);
          const e2 = c.to.edge; const k = id(e2, c.to.dir); const cost = base + e2.full.length * (50 / Math.max(30, Math.min(e2.limit, 60))) + (c.turn === 'left' ? 35 : c.turn === 'right' ? 15 : 5) + (e2.def.cls === 'land' && t.edge.def.cls !== 'land' ? 500 : 0);
          if (cost < (dist.get(k) ?? Infinity)) { dist.set(k, cost); prev.set(k, { from, c }); open.push([cost, k]); }
        }
      };
      relax(edge, dir, 0, start);
      while (open.length) { open.sort((a, b) => a[0] - b[0]); const [d, k] = open.shift()!; if (d > dist.get(k)!) continue; if (k === goal) break; relax(this.net.edges[k >> 1], k & 1 ? 1 : -1, d, k); }
      if (!prev.has(goal)) return false;
      let k = goal; let guard = 0;
      do { const p = prev.get(k)!; const c = p.c; this.legs.unshift({ edge: c.from.edge, dir: c.from.dir, node: c.node, armIn: c.armIn, armOut: c.armOut, turn: classify(c.armIn, c.armOut), exit: exits(c.armIn, c.armOut) }); k = p.from; } while (k !== start && guard++ < 200);
    }
    // polyline for the map
    this.line = [];
    const add = (e: Edge, d: 1 | -1, s0: number, s1: number) => { const L = e.center.length; const a = d === 1 ? s0 : L - s0; const b = d === 1 ? s1 : L - s1; this.line.push(...e.center.slice(a, b, 0, 6)); };
    this.legs.forEach((l, i) => { add(l.edge, l.dir, i ? 0 : Math.min(along, l.edge.center.length - 0.1), l.edge.center.length); const c = l.node.conns.find((q) => q.armIn === l.armIn && q.armOut === l.armOut && !q.tram); if (c) this.line.push(...c.path.slice(0, c.path.length, 0, 3)); });
    add(t.edge, t.dir, this.legs.length ? 0 : Math.min(along, t.s - 0.1), t.s);
    this.remaining = new Path(this.line).length;
    return true;
  }

  step(dt: number, edge: Edge | null, dir: 1 | -1, along: number, inJunction: boolean) {
    const t = this.target; if (!t) { this.guide = null; return; }
    if (edge && !inJunction) {
      const at = this.legs.findIndex((l, i) => i >= this.i && i <= this.i + 2 && l.edge === edge && l.dir === dir);
      const final = t.edge === edge && t.dir === dir;
      if (at >= 0) { this.i = at; this.lost = 0; } else if (final && this.i >= this.legs.length - 1 && along < t.s + 25) { this.i = this.legs.length; this.lost = 0; } else {
        this.lost += dt;
        if (this.lost > 1.2) { this.lost = 0; this.route(edge, dir, along); this.said = ''; this.onSay('neu'); }
      }
    }
    const L = (i: number) => this.legs[i];
    const cur = L(this.i);
    const here = edge && !inJunction ? along : 0;
    let rem = 0;
    if (cur) {
      const d = (inJunction ? 0 : cur.edge.center.length - here); rem = d;
      for (let i = this.i + 1; i < this.legs.length; i++) rem += L(i).edge.full.length;
      rem += t.s;
      if (cur.edge.def.cls === 'rampe' && cur.armOut.edge.def.cls === 'bahn' && !inJunction && d < 150 && this.said !== 'auffahrt') { this.said = 'auffahrt'; this.onSay('auffahrt'); }
      // merge "straight on" legs until something happens
      let j = this.i; let dist = d;
      while (j < this.legs.length && passes(L(j))) { j++; dist += j < this.legs.length ? L(j).edge.full.length : t.s; }
      const nx = L(j);
      if (nx) {
        const kind = (l?: Leg): Guide['turn'] => (!l ? 'arrive' : l.node.def.kind === 'bab' ? 'right' : l.node.def.kind === 'roundabout' ? 'exit' : l.turn);
        const k = kind(nx); const after = L(j + 1); this.guide = { turn: k, exit: nx.exit, dist, street: nx.armOut.edge.def.name, then: after && after.edge.center.length < 90 ? kind(after) : undefined };
        const key = `${j}:${nx.node.id}`; const word = k === 'exit' ? 'kreis' + Math.min(4, nx.exit) : k === 'left' ? 'links' : 'rechts';
        const say = (stage: string, line: string) => { const tag = key + stage; if (this.said !== tag && !this.said.startsWith(key + (stage === '200' ? '80' : 'x')) && this.order(key, stage)) { this.said = tag; this.onSay(line); } };
        if (nx.node.def.kind === 'bab') { if (dist < 275) say('0', 'ausfahrt0'); else if (dist < 560) say('80', 'ausfahrt80'); else if (dist < 1060 && dist > 900) say('200', 'ausfahrt200'); } else if (k === 'exit') { if (dist < 95) say('80', word); } else if (dist < 28) say('0', word + '0'); else if (dist < 100) say('80', word + '80'); else if (dist < 215 && dist > 150) say('200', word + '200');
      } else this.guide = { turn: 'arrive', exit: 0, dist, street: t.edge.def.name };
    } else { rem = Math.max(0, t.s - here); this.guide = { turn: 'arrive', exit: 0, dist: rem, street: t.edge.def.name }; if (rem < 105 && rem > 40 && t.edge.def.cls !== 'bahn' && this.said !== 'ziel') { this.said = 'ziel'; this.onSay('zielnah'); } }
    this.remaining = rem;
  }
  /** The turn being approached or driven right now. */
  get current(): Leg | undefined { return this.legs[this.i]; }
  /** Which side to move to when the current lane does not lead to the next turn. */
  laneHint(edge: Edge | null, dir: 1 | -1, lane: number): string {
    const l = this.legs[this.i]; if (!l || !edge || edge !== l.edge || dir !== l.dir || lane < 0) return '';
    const ok = edge.lanes.filter((q) => q.dir === dir && !q.tram && q.out.some((c) => c.armOut === l.armOut)).map((q) => q.idx);
    return !ok.length || ok.includes(lane) ? '' : ok[0] > lane ? 'rechts einordnen' : 'links einordnen';
  }
  private order(key: string, stage: string) { // never repeat an earlier stage of the same turn
    if (!this.said.startsWith(key)) return true;
    const rank = (s: string) => (s === '200' ? 0 : s === '80' ? 1 : 2);
    return rank(stage) > rank(this.said.slice(key.length));
  }
}
/** Nothing to do for the driver here: the road simply goes on. */
const passes = (l: Leg) => { const k = l.node.def.kind; return k === 'plain' || (k === 'bab' ? l.armOut.edge.def.cls !== 'rampe' : l.turn === 'straight' && k !== 'roundabout'); };
/** Which exit of the roundabout, counted in driving direction. */
function exits(a: Arm, b: Arm): number {
  const n = a.node; const drivable = n.arms.filter((q) => q.edge.def.cls !== 'gleis');
  const rank = (q: Arm) => { let d = wrap(a.a - q.a); if (d <= 1e-3) d += Math.PI * 2; return d; };
  return drivable.filter((q) => q !== a && rank(q) <= rank(b) + 1e-6).length;
}
