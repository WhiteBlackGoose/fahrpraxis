/** Autonomous road users: cars, lorries, cyclists, trams and pedestrians that obey the German right-of-way rules. */
import { isBab, type CrossUser, type Connector, type Crossing, type Edge, type Lane, type Network, type Node, type WalkLink } from '../world/network';
import { clamp, rng, wrap, type Pose } from './path';
import { Signals } from './signals';

export type VehKind = 'kiebitz' | 'falke' | 'reiher' | 'bussard' | 'kolibri' | 'albatros' | 'van' | 'bus' | 'truck' | 'ambulance' | 'bike' | 'tram';
export const SIZES: Record<VehKind, [number, number]> = {
  kiebitz: [4.25, 1.74], falke: [4.32, 1.68], reiher: [4.48, 1.73], bussard: [4.88, 1.85], kolibri: [2.7, 1.56], albatros: [4.69, 1.85],
  van: [5.6, 2.0], bus: [11.5, 2.5], truck: [8, 2.4], ambulance: [6, 2.1], bike: [1.8, 0.6], tram: [30, 2.4],
};

export interface Vehicle {
  id: number; kind: VehKind; color: number; length: number; width: number;
  lane: Lane | null; conn: Connector | null; s: number; lat: number; latT: number; v: number; acc: number;
  next: Connector[]; x: number; z: number; a: number; blink: -1 | 0 | 1; blinkT: number; braking: boolean;
  wait: number; commit: Connector | null; stopped: boolean; pass: number; temper: number;
  hit: Vehicle | PlayerBody | Person | null; doors: number; dwell: number; served: Lane | null; dist: number; siren: boolean; honk: number; stuck: number; squeeze?: { who: Vehicle; t: number }; /** countdown to the next lane decision on a motorway */ think?: number;
}
export interface PlayerBody { player: true; x: number; z: number; a: number; v: number; length: number; width: number; blink: -1 | 0 | 1; wait: number }
export interface Person extends CrossUser {
  person: true; id: number; seed: number; kind: 'adult' | 'child' | 'senior'; link: WalkLink; s: number; dir: 1 | -1; speed: number; v: number;
  a: number; phase: number; lat: number; runner: boolean; dx: number; dz: number; fled: number; /** seconds held up by a standing car */ held?: number; turned?: boolean;
}
interface Agent { conn: Connector; prog: number; dist: number; v: number; len: number; wait: number; who: Vehicle | PlayerBody; inside: boolean }
interface Circle { x: number; z: number; r: number; who: Vehicle | PlayerBody | Person; vx: number; vz: number }

/** Someone with right of way had to brake for the player. */
export interface CutOff { who: Vehicle; decel: number; conn: Connector | null }

/** One-lane passage; s0..s1 along the closed lane. turn = the closed side may go. */
export interface Gate { s0: number; s1: number; inside: boolean; oncoming: boolean; turn: boolean; wait: number; t: number }
const CELL = 12;
const key = (x: number, z: number) => Math.floor(x / CELL) * 4096 + Math.floor(z / CELL);
const tmp: Pose = { x: 0, z: 0, a: 0 };

export class Traffic {
  vehicles: Vehicle[] = [];
  people: Person[] = [];
  signals = new Signals();
  cutoffs: CutOff[] = [];
  agents = new Map<Node, Agent[]>();
  player: PlayerBody;
  playerConn: { conn: Connector; dist: number; inside: boolean } | null = null;
  /** zebra crossings where cars are waiting, for how long, and how long pedestrians now let them pass */
  private queued = new Set<Crossing>(); private patience = new Map<Crossing, { wait: number; pause: number }>();
  private gates = new Map<Edge, Gate>();
  private grid = new Map<number, Circle[]>();
  private rand: () => number;
  private nextId = 1;
  private vmax = new Map<Connector, number>();
  /** extra fixed obstacles (e.g. a rolling ball) */ extra: Circle[] = [];

  constructor(public net: Network, public cfg: { cars: number; bikes: number; people: number; trams: number; seed: number }, player: PlayerBody) {
    this.rand = rng(cfg.seed);
    this.player = player;
    // the street network outlives a drive: without this, people of the previous drive stay on the crossings as ghosts
    for (const e of net.edges) for (const c of e.crossings) c.users.clear();
    this.signals.time = this.rand() * 40;
    for (const l of net.lanes) if (l.works) this.gates.set(l.edge, { s0: l.works.s0, s1: l.works.s1, inside: false, oncoming: false, turn: false, wait: 0, t: 0 });
    for (const c of net.conns) this.vmax.set(c, c.node.def.kind === 'bab' ? (c.to.edge.def.cls === 'rampe' ? c.to.edge.limit / 3.6 : 50) : curveSpeed(c));
    for (let i = 0; i < cfg.cars; i++) this.spawn(this.pickKind(), 22);
    for (let i = 0; i < cfg.bikes; i++) this.spawn('bike', 22);
    const ends = net.lanes.filter((l) => l.tram && l.from.def.kind === 'end');
    for (let i = 0; i < cfg.trams; i++) {
      const v = this.make('tram');
      this.placeTram(v, ends[i % ends.length], i);
      this.vehicles.push(v);
    }
    for (let i = 0; i < cfg.people; i++) this.spawnPerson(6);
  }

  private pickKind(): VehKind {
    const r = this.rand();
    const cars: VehKind[] = ['kiebitz', 'falke', 'reiher', 'bussard', 'kolibri', 'albatros', 'reiher', 'kiebitz'];
    return r < 0.1 ? 'van' : r < 0.14 ? 'truck' : r < 0.18 ? 'bus' : cars[Math.floor(this.rand() * cars.length)];
  }

  private make(kind: VehKind): Vehicle {
    const colors = [0xf2f2f0, 0x1a1c20, 0x8d9298, 0x55595f, 0x274b86, 0xa3231f, 0x2f5d46, 0xb9b3a4, 0x6a87a8, 0xd9a520, 0x3b3f46, 0xe4e6e8];
    return {
      id: this.nextId++, kind, color: kind === 'bus' ? 0xd8b21c : kind === 'ambulance' ? 0xf4f4f0 : colors[Math.floor(this.rand() * colors.length)],
      length: SIZES[kind][0], width: SIZES[kind][1], lane: null, conn: null, s: 0, lat: 0, latT: 0, v: 0, acc: 0, next: [], x: 0, z: 0, a: 0, blink: 0, blinkT: 0,
      braking: false, wait: 0, commit: null, stopped: false, pass: 0, temper: 0.88 + this.rand() * 0.2, hit: null, doors: 0, dwell: 0, served: null, dist: 0,
      siren: kind === 'ambulance', honk: 0, stuck: 0,
    };
  }

  private placeTram(v: Vehicle, lane: Lane, i: number) {
    v.lane = lane; v.conn = null; v.s = 20; v.v = 0; v.next = []; v.dwell = i * 38 + 1; v.served = null; v.commit = null;
    this.plan(v);
    this.pose(v);
  }

  /** Put a vehicle on a random lane out of the player's sight; `min` metres away at least. */
  private spawn(kind: VehKind, min: number, reuse?: Vehicle): boolean {
    const v = reuse ?? this.make(kind); const start = !reuse;
    const onBab = isBab(this.net.locate(this.player.x, this.player.z, 3)?.edge); if (onBab) min = Math.max(min, start ? 60 : 330);
    for (let tries = 0; tries < 60; tries++) {
      const lane = this.net.lanes[Math.floor(this.rand() * this.net.lanes.length)];
      if (lane.tram || lane.edge.def.cls === 'gleis' || lane.edge.def.practice || lane.path.length < 45) continue;
      const bab = isBab(lane.edge); if (onBab ? !bab : bab && this.rand() < 0.5) continue; if (bab && (lane.idx === 2 || kind === 'bike' || (lane.idx === 0 && (kind === 'truck' || kind === 'bus' || v.id % 3 === 0)))) continue;
      if (kind === 'bike' && (lane.edge.limit > 50 || lane.edge.prof.tram)) continue;
      if ((kind === 'bus' || kind === 'truck') && lane.edge.limit < 50) continue;
      if (this.rand() > lane.path.length / 160) continue;
      let s = 12 + this.rand() * (lane.stop - 24); if (bab && lane.path.length > 500) { s = lane.path.project(this.player.x, this.player.z).s + (this.rand() * 2 - 1) * 520; if (s < 12 || s > lane.stop - 12) continue; }
      const p = lane.path.at(s, 0, tmp);
      const d = Math.hypot(p.x - this.player.x, p.z - this.player.z);
      if (d < (bab ? Math.max(min, start ? 60 : 200) : min) || d > (onBab ? 520 : 340)) continue;
      if (lane.works && s > lane.works.s0 - 14 && s < lane.works.s1 + 5) continue;
      if (this.vehicles.some((o) => o !== v && Math.hypot(o.x - p.x, o.z - p.z) < 9 + (o.length + v.length) / 2)) continue;
      v.lane = lane; v.conn = null; v.s = s; v.next = []; v.commit = null; v.wait = 0; v.stopped = false; v.hit = null; v.blink = 0; v.stuck = 0;
      v.latT = v.lat = kind === 'bike' ? lane.edge.prof.laneW / 2 - 0.75 : 0;
      v.v = bab ? 27 : Math.min(lane.edge.limit / 3.6, 9) * (kind === 'bike' ? 0.4 : 0.8);
      this.plan(v);
      this.pose(v);
      if (!reuse) this.vehicles.push(v);
      return true;
    }
    return false;
  }

  /** Ambulance on the street behind the player. */
  callAmbulance(): boolean {
    const here = this.playerLane();
    if (!here || here.s < 45) return false;
    if (this.vehicles.some((v) => v.kind === 'ambulance')) return false;
    const v = this.make('ambulance');
    v.lane = here.lane; v.s = here.s - 40; v.v = 9;
    this.plan(v);
    this.pose(v);
    this.vehicles.push(v);
    return true;
  }

  private spawnPerson(min: number, reuse?: Person): void {
    for (let tries = 0; tries < 40; tries++) {
      const link = this.net.walks[Math.floor(this.rand() * this.net.walks.length)];
      if (link.crossing || link.path.length < 8) continue;
      const s = this.rand() * link.path.length;
      const p = link.path.at(s, 0, tmp);
      const d = Math.hypot(p.x - this.player.x, p.z - this.player.z);
      if (d < min || d > 190) continue;
      const r = this.rand();
      const kind = r < 0.14 ? 'child' : r < 0.3 ? 'senior' : 'adult';
      const q: Person = reuse ?? { person: true, id: this.nextId++, seed: Math.floor(this.rand() * 1e6), kind, link, s, dir: 1, speed: 0, v: 0, x: 0, z: 0, a: 0, phase: 0, lat: 0, runner: false, state: 'cross', wait: 0, dx: 0, dz: 0, fled: 0 };
      q.link = link; q.s = s; q.dir = this.rand() < 0.5 ? 1 : -1;
      q.speed = q.kind === 'senior' ? 0.95 : q.kind === 'child' ? 1.35 : 1.25 + this.rand() * 0.35;
      q.lat = (this.rand() - 0.5) * 1.3;
      q.wait = 0; q.runner = false;
      if (!reuse) this.people.push(q);
      return;
    }
  }

  /** A child dashes across the street from the kerb. */
  addRunner(path: import('./path').Path): Person {
    const p: Person = { person: true, id: this.nextId++, seed: 4711, kind: 'child', link: { path, a: -1, b: -1 }, s: 0, dir: 1, speed: 3.1, v: 3.1, x: 0, z: 0, a: 0, phase: 0, lat: 0, runner: true, state: 'cross', wait: 0, dx: 0, dz: 0, fled: 0 };
    this.people.push(p);
    return p;
  }

  private plan(v: Vehicle) {
    const lane = v.next.length ? v.next[v.next.length - 1].to : v.conn ? v.conn.to : v.lane!;
    let from = lane;
    while (v.next.length < 2) {
      let opts = from.out.filter((c) => c.armOut !== c.armIn);
      if (v.kind === 'bike') { const o = opts.filter((c) => c.to.edge.limit <= 50 && !c.to.edge.prof.tram); if (o.length) opts = o; }
      if ((v.kind === 'bus' || v.kind === 'truck') && opts.length > 1) { const o = opts.filter((c) => c.to.edge.limit >= 50 || c.to.edge.prof.tram); if (o.length) opts = o; }
      if (!opts.length) break;
      const w = opts.map((c) => (c.turn === 'straight' ? 2 : 1) * (c.to.edge.def.cls === 'land' || c.to.edge.def.cls === 'rampe' ? 0.45 : 1) * (c.to.edge.def.extra === 'ab' && c.to.idx === 2 ? 0.4 : 1));
      let r = this.rand() * w.reduce((a, b) => a + b, 0);
      let i = 0;
      while (i < w.length - 1 && (r -= w[i]) > 0) i++;
      v.next.push(opts[i]);
      from = opts[i].to;
    }
  }

  /** Pose d metres ahead of the vehicle's centre along its planned route. */
  ahead(v: Vehicle, d: number, lat: number, out: Pose): Pose {
    let s = v.s + d;
    const cur = v.conn ?? v.lane!;
    if (s < 0) {
      const prev = v.conn ? v.conn.from.path : lastConn.get(v)?.to === v.lane ? lastConn.get(v)!.path : null;
      return prev ? prev.at(prev.length + s, lat, out) : cur.path.at(s, lat, out);
    }
    if (s <= cur.path.length) return cur.path.at(s, lat, out);
    s -= cur.path.length;
    let last = cur.path;
    if (v.conn) {
      last = v.conn.to.path;
      if (s <= last.length) return last.at(s, lat, out);
      s -= last.length;
    }
    for (const c of v.next) {
      last = c.path;
      if (s <= last.length) return last.at(s, lat, out);
      s -= last.length;
      last = c.to.path;
      if (s <= last.length) return last.at(s, lat, out);
      s -= last.length;
    }
    return last.at(last.length + s, lat, out);
  }

  private pose(v: Vehicle) {
    const p = (v.conn ?? v.lane!).path;
    // rear-axle trailing gives a natural heading in tight turns
    const f = p.at(v.s, v.lat, tmp);
    v.x = f.x; v.z = f.z; v.a = f.a;
    if (v.kind !== 'tram' && v.length > 3) {
      const b = v.length * 0.3;
      const h = this.ahead(v, b, v.lat, { x: 0, z: 0, a: 0 });
      const r = this.ahead(v, -b, v.lat, { x: 0, z: 0, a: 0 });
      v.a = Math.atan2(h.z - r.z, h.x - r.x);
    }
  }

  playerLane(): { lane: Lane; s: number; lat: number } | null {
    const pl = this.player;
    const loc = this.net.locate(pl.x, pl.z, 1.5);
    if (!loc || loc.s <= 0.1 || loc.s >= loc.edge.center.length - 0.1) return null;
    const dir = Math.cos(loc.edge.center.at(loc.s, 0, tmp).a - pl.a) >= 0 ? 1 : -1;
    let best: { lane: Lane; s: number; lat: number } | null = null;
    for (const lane of loc.edge.lanes) {
      if (lane.tram || lane.dir !== dir) continue;
      const q = lane.path.project(pl.x, pl.z);
      if (!best || Math.abs(q.lat) < Math.abs(best.lat)) best = { lane, s: q.s, lat: q.lat };
    }
    return best && Math.abs(best.lat) < 3 ? best : null;
  }

  /** Which connector other road users expect the player to take: his indicator decides. */
  private guessPlayer() {
    const pl = this.player;
    const front = pl.length / 2;
    const here = this.playerLane();
    if (here) {
      const out = here.lane.out;
      this.playerConn = null;
      if (!out.length) return;
      const want = pl.blink === -1 ? 'left' : pl.blink === 1 ? 'right' : 'straight';
      const sib = here.lane.edge.lanes.filter((l) => l.dir === here.lane.dir && !l.tram).flatMap((l) => l.out);
      const conn = out.find((c) => c.turn === want) ?? sib.find((c) => c.turn === want) ?? out[0];
      this.playerConn = { conn, dist: here.lane.stop - here.s - front, inside: here.s + front > here.lane.stop };
      return;
    }
    const n = this.net.nodeAt(pl.x, pl.z);
    if (!n || !this.playerConn || this.playerConn.conn.node !== n) { this.playerConn = null; return; }
    let best = this.playerConn.conn;
    let bd = Infinity;
    for (const c of n.conns) {
      if (c.armIn !== this.playerConn.conn.armIn || c.tram) continue;
      const q = c.path.project(pl.x, pl.z);
      const e = q.d + Math.abs(wrap(c.path.at(q.s, 0, tmp).a - pl.a)) * 3 + (c === this.playerConn.conn ? -0.5 : 0);
      if (e < bd) { bd = e; best = c; }
    }
    this.playerConn = { conn: best, dist: -1, inside: true };
  }

  private index() {
    this.grid.clear();
    const add = (c: Circle) => { const k = key(c.x, c.z); const l = this.grid.get(k); if (l) l.push(c); else this.grid.set(k, [c]); };
    const body = (o: Vehicle | PlayerBody, r: number) => {
      const n = Math.max(1, Math.ceil(o.length / o.width / 1.1));
      const cx = Math.cos(o.a); const cz = Math.sin(o.a);
      for (let i = 0; i < n; i++) {
        const d = n === 1 ? 0 : ((i / (n - 1)) * 2 - 1) * (o.length / 2 - r);
        add({ x: o.x + cx * d, z: o.z + cz * d, r, who: o, vx: cx * o.v, vz: cz * o.v });
      }
    };
    for (const v of this.vehicles) {
      if (v.kind === 'tram') {
        for (let d = -14; d <= 14; d += 2.8) { const p = this.ahead(v, d, 0, tmp); add({ x: p.x, z: p.z, r: 1.2, who: v, vx: Math.cos(p.a) * v.v, vz: Math.sin(p.a) * v.v }); }
      } else body(v, v.width / 2);
    }
    body(this.player, this.player.width / 2);
    for (const p of this.people) if (p.state === 'cross' && (p.link.crossing || p.runner)) add({ x: p.x, z: p.z, r: 0.35, who: p, vx: p.dx, vz: p.dz });
    for (const c of this.extra) add(c);

    this.agents.clear();
    const agent = (n: Node, a: Agent) => { const l = this.agents.get(n); if (l) l.push(a); else this.agents.set(n, [a]); };
    for (const v of this.vehicles) {
      const base = { v: v.v, len: v.length, wait: v.wait, who: v };
      if (v.conn) agent(v.conn.node, { ...base, conn: v.conn, prog: v.s, dist: -1, inside: true });
      else if (v.next[0]) {
        const l = v.lane!;
        const dist = l.stop - v.s - v.length / 2;
        if (dist < (isBab(l.edge) ? 170 : 90)) agent(v.next[0].node, { ...base, conn: v.next[0], prog: v.s - l.path.length, dist, inside: dist < -0.5 && v.commit === v.next[0] });
      }
      if (v.lane && v.s < v.length + 4 && v.dist > v.length) { // tail still inside the junction
        const c = v.lane; for (const o of c.from.conns) if (o.to === c && o === lastConn.get(v)) agent(o.node, { ...base, conn: o, prog: o.path.length + v.s, dist: -1, inside: true });
      }
    }
    this.guessPlayer();
    if (this.playerConn) {
      const { conn, dist, inside } = this.playerConn;
      const pr = conn.path.project(this.player.x, this.player.z);
      const here = this.playerLane();
      const prog = here && here.lane.to === conn.node ? here.s - here.lane.path.length : pr.s;
      agent(conn.node, { conn, dist, prog, inside, v: this.player.v, len: this.player.length, wait: this.player.wait, who: this.player });
    }
  }

  /** a has to yield to b under German rules (ignoring who is already inside). */
  mustYield(a: Connector, b: Connector): boolean {
    const k = a.node.def.kind;
    if (k === 'bab') return a.to === b.to && a.from.idx > b.from.idx; // whoever joins gives way
    if (k === 'plain') return a.armIn === b.armIn && a.from.idx < b.from.idx; // merging: the left lane gives way
    if (k === 'roundabout') return false;
    const d = wrap(b.armIn.a - a.armIn.a);
    const oncoming = Math.abs(d) > 2.3;
    const leftVsOncoming = a.turn === 'left' && oncoming && b.turn !== 'left';
    if (k === 'signal') return a.armIn.group === b.armIn.group && (leftVsOncoming || (b.tram && !a.tram));
    const ra = a.armIn.ctrl === 'main' ? 1 : 0;
    const rb = b.armIn.ctrl === 'main' ? 1 : 0;
    if (ra !== rb) return ra < rb;
    if (leftVsOncoming) return true;
    return d < -0.5 && d > -2.6; // b comes from the right
  }

  canEnter(v: Vehicle, conn: Connector, dist: number): boolean {
    const n = conn.node;
    if (n.def.kind === 'signal' && !v.siren) {
      const st = this.signals.state(conn.armIn);
      if (st === 'red' || st === 'redyellow') return false;
      if (st === 'yellow' && dist > 1 && (v.v * v.v) / (2 * Math.max(dist, 0.5)) < 3.6) return false;
    }
    if (conn.armIn.ctrl === 'stop' && !v.stopped) return false;
    const myV = v.v < 2 ? 3.1 : Math.max(v.v, 4);
    for (const cf of conn.conflicts) {
      for (const ag of this.agents.get(n) ?? []) {
        if (ag.conn !== cf.c || ag.who === v) continue;
        if (ag.prog - ag.len / 2 > cf.o1 + 0.6) continue;
        if (ag.inside) {
          if (n.def.kind === 'roundabout' && ag.prog < 3 && ag.v < 0.5) continue;
          const clear = (cf.o1 + ag.len / 2 - ag.prog) / Math.max(ag.v, 1.2);
          const mine = (Math.max(dist, 0) + cf.s0) / myV;
          const reach = (cf.o0 - ag.len / 2 - ag.prog) / Math.max(ag.v, 3);
          const gone = (Math.max(dist, 0) + cf.s1 + v.length) / myV;
          if (!this.mustYield(conn, cf.c) && this.mustYield(cf.c, conn) && ag.v < 0.4 && ag.prog < cf.o0) continue;
          if (mine < clear + 0.6 && reach < gone + 1) return false;
          continue;
        }
        if (!this.mustYield(conn, cf.c)) continue;
        if (n.def.kind === 'signal') { const st = this.signals.state(cf.c.armIn); if (st === 'red' || st === 'redyellow') continue; }
        if (ag.v < 0.3 && ag.wait > 2.5 && (v.wait > ag.wait + 0.5 || (ag.wait > 5 && 'id' in ag.who && (v.wait > ag.wait || (v.wait === ag.wait && v.id < ag.who.id))))) continue; // the other one is letting us go
        const eta = (cf.o0 - ag.prog - ag.len / 2) / Math.max(ag.v, 3.5);
        const gone = (Math.max(dist, 0) + cf.s1 + v.length) / myV;
        if (eta < gone + (conn.turn === 'left' ? 1.5 : 1.1)) return false;
      }
    }
    // keep the junction clear
    if (n.def.kind !== 'plain' && n.def.kind !== 'bab') for (const o of this.vehicles) {
      if (o !== v && o.lane === conn.to && o.v < 1.5 && o.s - o.length / 2 < v.length + 2.5) return false;
    }
    return true;
  }

  private crossingBlocked(c: Crossing, x: number, z: number): boolean {
    for (const u of c.users) {
      const rx = x - u.x; const rz = z - u.z;
      const d = Math.hypot(rx, rz);
      if (u.state === 'wait') { if (c.kind === 'zebra' && u.wait > 0.3 && d < 7.5) return true; continue; }
      const p = u as Person;
      const toward = rx * p.dx + rz * p.dz > 0;
      if (d < 1.9 || (toward && d < 6.5)) return true;
    }
    return false;
  }

  step(dt: number) {
    this.signals.time += dt;
    this.stepGates(dt);
    const pl = this.playerLane();
    if (pl && Math.abs(this.player.v) < 20) { const arm = pl.lane.dir === 1 ? pl.lane.edge.armB : pl.lane.edge.armA; const d = pl.lane.stop - pl.s - this.player.length / 2; if (arm.ctrl === 'signal' && d > -1.5 && (d < 36 || (d < 60 && Math.abs(this.player.v) < 2))) this.signals.request(arm, Math.abs(this.player.v) < 1); }
    this.cutoffs.length = 0; this.playerJoining = pl?.lane.edge.def.extra === 'auf' && pl.lane.idx === 2 ? pl : null;
    this.player.wait = Math.abs(this.player.v) < 0.3 ? this.player.wait + dt : 0;
    this.index();
    for (let i = this.vehicles.length - 1; i >= 0; i--) {
      const v = this.vehicles[i];
      if (v.kind === 'tram') this.stepTram(v, dt);
      else this.drive(v, dt);
      const d = Math.hypot(v.x - this.player.x, v.z - this.player.z);
      if (v.kind === 'ambulance') { if (d > 260) this.vehicles.splice(i, 1); } else if (v.kind !== 'tram') {
        if (v.v < 0.2 && !(v.lane && v.next[0]?.armIn.ctrl === 'signal')) v.stuck += dt; else v.stuck = 0;
        if (d > (isBab(v.lane?.edge) ? 560 : 360) || (v.stuck > 40 && d > 90) || (v.stuck > 90 && d > 45)) this.spawn(v.kind, 130, v);
      }
    }
    this.stepPeople(dt);
  }

  private stepTram(v: Vehicle, dt: number) {
    if (v.dwell > 0) {
      v.dwell -= dt;
      v.doors = clamp(v.doors + (v.dwell > 2 && v.served ? dt : -dt) / 1.5, 0, 1);
      v.v = 0;
      if (v.dwell <= 0) v.doors = 0;
      return;
    }
    const l = v.lane;
    if (l && l.edge.def.tramstop && v.served !== l) {
      const f = l.edge.def.tramstop * l.edge.center.length;
      const at = (l.dir === 1 ? f : l.edge.center.length - f) + 10;
      if (v.s > at - 0.6 && v.v < 0.6) { v.served = l; v.dwell = 13; return; }
      this.tramStop = at - v.s;
    } else this.tramStop = Infinity;
    this.drive(v, dt);
    if (v.lane && v.lane.to.def.kind === 'end' && v.s > v.lane.path.length - 20) {
      const start = this.net.lanes.find((q) => q.tram && q.from === v.lane!.to)!;
      this.placeTram(v, start, 0);
      v.dwell = 15 + this.rand() * 30;
      v.served = null;
    }
  }
  private tramStop = Infinity;

  private drive(v: Vehicle, dt: number) {
    const tram = v.kind === 'tram';
    const bike = v.kind === 'bike';
    const half = v.length / 2;
    const comfort = tram ? 1.3 : 2.4;
    const aMax = tram ? 1.0 : bike ? 0.9 : v.kind === 'bus' || v.kind === 'truck' ? 1.2 : 1.9;
    const lane = v.lane;
    const road = lane ?? v.conn!.to;
    const limit = (road.edge.limit / 3.6) * (tram ? 0.9 : v.siren ? 1.15 : v.temper);
    let want = bike ? 4.9 * v.temper : limit; const bab = isBab(road.edge);
    if (bab) want = v.kind === 'truck' || v.kind === 'bus' ? 23.5 : want * [0.82, 0.92, 1][v.id % 3];
    if (lane?.works && v.s > lane.works.s0 - 20 && v.s < lane.works.s1) want = Math.min(want, 7.5);
    if (v.conn) want = Math.min(want, this.vmax.get(v.conn)! * (tram ? 0.8 : 1));
    // slow down for the next bend / turn
    const toEnd = lane ? lane.path.length - v.s : Infinity;
    const nx = lane ? v.next[0] : undefined;
    if (nx) { const vt = this.vmax.get(nx)!; want = Math.min(want, Math.sqrt(vt * vt + 2 * comfort * 0.7 * Math.max(0, toEnd - half))); }

    // indicator
    v.blinkT -= dt;
    const upcoming = v.conn ?? (nx && toEnd < 38 ? nx : null);
    if (upcoming && upcoming.node.def.kind !== 'plain' && upcoming.node.def.kind !== 'bab') {
      if (upcoming.node.def.kind === 'roundabout') v.blink = v.conn && v.s > v.conn.path.length - 15 ? 1 : 0;
      else v.blink = upcoming.turn === 'left' ? -1 : upcoming.turn === 'right' ? 1 : 0;
    } else if (v.blinkT <= 0) v.blink = 0;

    let gap = Infinity;
    let lead = 0;
    const obstacle = (g: number, speed: number) => { if (g < gap) { gap = g; lead = speed; } };
    if (tram && this.tramStop < Infinity) obstacle(this.tramStop + 1.2, 0);

    // stop line
    if (lane && nx) {
      const dist = lane.stop - v.s - half;
      const need = (v.v * v.v) / (2 * comfort) + 5;
      if (dist < 2.2 && v.v < 0.35) v.stopped = true;
      if (dist < need && dist > -1.5) {
        if (v.commit !== nx || ((dist > 1.5 || (dist > -0.8 && v.v < 0.5 && nx.node.def.kind === 'signal')) && (nx.node.def.kind !== 'signal' || (!v.siren && this.signals.state(nx.armIn) !== 'green')))) v.commit = this.canEnter(v, nx, dist) ? nx : null;
        if (v.commit !== nx) obstacle(dist + 0.8, 0);
      }
      // narrow passage at the roadworks: oncoming traffic goes first, but never into someone who is already in it
      const gate = this.gates.get(lane.edge);
      if (gate) {
        const L = lane.path.length; const from = lane.works ? gate.s0 - 1 : L - gate.s1 - 5; const d = from - v.s - half;
        if (d > -1 && d < need && (lane.works ? gate.oncoming : gate.inside || gate.turn)) obstacle(d + 0.8, 0);
      }
    }
    // pedestrian crossings on the current and next lane
    const look = (l: Lane, base: number) => {
      for (const { s, c } of l.crossings) {
        const d = base + s - c.width / 2 - 0.8 - half;
        if (d < -0.8 || d > 45) continue;
        const p = l.path.at(s, 0, tmp);
        if (this.crossingBlocked(c, p.x, p.z) && (d > 0.5 || v.v < 2)) { obstacle(d + 0.6, 0); if (v.v < 0.3 && d < 6) this.queued.add(c); }
      }
    };
    if (lane) look(lane, -v.s);
    if (v.conn) look(v.conn.to, v.conn.path.length - v.s);
    else if (nx && toEnd < 20) look(nx.to, toEnd + nx.path.length);

    // everything physically in the way
    const reach = clamp(v.v * 3 + 9, 11, bab ? 110 : 55);
    v.hit = null;
    let hx = 0; let hz = 0;
    outer: for (let d = 0.6; d < reach && d < gap; d += 1.1) {
      const p = this.ahead(v, half + d, v.latT, tmp);
      const cx = Math.floor(p.x / CELL); const cz = Math.floor(p.z / CELL);
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
        const cell = this.grid.get((cx + i) * 4096 + cz + j);
        if (!cell) continue;
        for (const c of cell) {
          if (c.who === v) continue;
          const rr = c.r + v.width / 2 + 0.12;
          const ex = c.x - p.x; const ez = c.z - p.z;
          if (ex * ex + ez * ez > rr * rr) continue;
          const o = c.who;
          if ('lane' in o) {
            if (tram && o.kind === 'tram' && Math.cos(o.a - v.a) < 0) continue;
            if (v.squeeze && v.squeeze.t > 0 && v.squeeze.who === o) continue;
            if (o.hit === v && v.wait > 1 && (v.wait > o.wait || (v.wait === o.wait && v.id < o.id)) && d > 1.2) continue; // mutual block: first come, first serve
            if (v.conn && v.wait > 5 && o.v < 0.2 && (o.hit === v ? v.id < o.id : v.wait > 12)) { v.squeeze = { who: o, t: 5 }; continue; } // knot inside a junction: one of them edges past
            // vehicles next to or behind us are their problem
            const fx = Math.cos(v.a) * (o.x - v.x) + Math.sin(v.a) * (o.z - v.z);
            if (fx < 0 && o.lane !== v.lane) continue;
          }
          v.hit = o; hx = c.x; hz = c.z;
          obstacle(Math.max(0, d - 0.9), Math.max(0, c.vx * Math.cos(p.a) + c.vz * Math.sin(p.a)));
          break outer;
        }
      }
    }
    void hx; void hz;

    // overtaking cyclists / giving way to an ambulance: shift sideways when the road ahead is free
    if (!tram && !bike) {
      let side = 0;
      const o = v.hit;
      if (lane && !lane.edge.prof.oneway && o && 'kind' in o && ((o as Vehicle).kind === 'bike' || v.siren) && v.s > 6 && toEnd > (v.siren ? 14 : 38) && (v.siren || !this.gates.has(lane.edge))) {
        if (this.oncomingFree(v, lane, v.siren ? 25 : 45)) v.pass = 1.2;
      }
      if (v.siren && o && 'player' in o && lane && this.oncomingFree(v, lane, 25)) v.pass = 1.2;
      if (v.pass > 0) { v.pass -= dt; side = v.siren ? -2.9 : -2.1; if (toEnd < 14) side = 0; }
      if (!v.siren) for (const q of this.vehicles) if (q.siren && lane && q.lane?.edge === lane.edge && q.lane.dir === lane.dir && q.s < v.s && v.s - q.s < 60) { side = 0.9; want = Math.min(want, 2.5); }
      v.latT = side;
    }
    v.lat += clamp(v.latT - v.lat, -1.5 * dt, 1.5 * dt) * Math.min(1, v.v / 2.5);

    if (bab && lane && !v.siren) this.motorwayLane(v, lane, want, dt);
    if (lane?.edge.def.extra === 'auf' && lane.idx === 1) { // zip merge: make a gap for somebody in the joining lane, let him in when he had to stop
      const p = this.player; const q = this.playerJoining; if (q && q.lane.edge === lane.edge) { const d = q.s - v.s; if (d > 12 && d < 110 && (p.blink === -1 || p.wait > 1)) { if (p.wait > 2.5 && d > 20 + (v.v * v.v) / 6) obstacle(d - 16 - half, 0); else want = Math.min(want, Math.max(p.v + (d < 30 ? 1 : 4), 9)); } }
    }
    // changing lanes now and then on multi-lane streets
    if (lane && !bab && lane.edge.prof.lanes > 1 && !tram && !bike && v.blinkT <= 0 && toEnd > 70 && v.s > 25 && this.rand() < dt * 0.05 && Math.abs(v.lat) < 0.1) {
      const other = lane.edge.lanes.find((l) => l.dir === lane.dir && !l.tram && l.idx !== lane.idx)!;
      const near = (o: { x: number; z: number }) => { const q = other.path.project(o.x, o.z); return Math.abs(q.lat) < 1.8 && Math.abs(q.s - v.s) < 14; };
      if (!near(this.player) && !this.vehicles.some((o) => o !== v && near(o))) {
        this.moveOver(v, lane, other);
      }
    }

    // intelligent driver model
    const vv = v.v;
    let acc = aMax * (1 - Math.pow(vv / Math.max(want, 0.5), vv > want ? 2 : 4));
    acc = Math.max(acc, -2.5);
    if (gap < Infinity) {
      const s0 = 1.6;
      const star = s0 + Math.max(0, vv * 1.25 + (vv * (vv - lead)) / (2 * Math.sqrt(aMax * comfort)));
      const g = Math.max(gap, 0.1);
      acc = Math.min(acc, aMax * (1 - Math.pow(vv / Math.max(want, 0.5), 4) - (star / g) * (star / g)));
      if (gap < 0.9 && lead < 0.5) acc = -7;
      acc = Math.max(acc, -8);
      const o = v.hit;
      if (o && 'player' in o && vv > lead + 1) {
        const decel = ((vv - lead) * (vv - lead)) / (2 * Math.max(gap - 1, 0.4));
        if (decel > 2.3) this.cutoffs.push({ who: v, decel, conn: v.conn ?? (nx && toEnd < 35 ? nx : null) });
        if (decel > 4 && v.honk <= 0) v.honk = 1;
      }
    }
    v.honk = Math.max(0, v.honk - dt * 0.7);
    v.acc += clamp(acc - v.acc, -14 * dt, 5 * dt);
    if (acc < v.acc) v.acc = acc;
    v.v = Math.max(0, vv + v.acc * dt);
    if (v.v < 0.05 && acc <= 0) v.v = 0;
    v.braking = v.acc < -0.6 || v.v < 0.1;
    v.wait = v.v < 0.2 ? v.wait + dt : 0; if (v.squeeze) v.squeeze.t -= dt;
    const ds = v.v * dt;
    v.s += ds;
    v.dist += ds;
    const cur = (v.conn ?? v.lane!).path;
    if (v.s > cur.length) {
      v.s -= cur.length;
      if (v.conn) { lastConn.set(v, v.conn); v.lane = v.conn.to; v.conn = null; v.stopped = false; v.commit = null; if (bike) v.latT = v.lane.edge.prof.laneW / 2 - 0.75; } else if (v.next.length) {
        v.conn = v.next.shift()!; v.lane = null; v.dist = 0; if (bike) v.latT = 0.4;
      } else v.s = cur.length;
      this.plan(v);
    }
    this.pose(v);
  }

  private moveOver(v: Vehicle, lane: Lane, other: Lane) {
    const w = lane.edge.prof.laneW * (other.idx > lane.idx ? 1 : -1);
    v.s = other.path.project(v.x, v.z).s; v.lane = other; v.lat = v.lat - w; v.next = []; v.commit = null; this.plan(v);
    v.blink = w > 0 ? 1 : -1; v.blinkT = 2.6;
  }

  /** Cars (and the player) on a motorway lane as [metres ahead of s, speed, half length], also a little beyond both ends of the lane. */
  onLane(lane: Lane, s: number, skip: Vehicle | PlayerBody | null): [number, number, number][] {
    const out: [number, number, number][] = []; const p = lane.path; const me = p.at(s, 0, { x: 0, z: 0, a: 0 });
    for (const o of [...this.vehicles, this.player]) {
      if (o === skip || Math.abs(o.x - me.x) + Math.abs(o.z - me.z) > 260) continue;
      const q = p.project(o.x, o.z); let f = q.s; let r = q.lat;
      if (q.s <= 0.01 || q.s >= p.length - 0.01) { const e = p.at(q.s, 0, tmp); f += (o.x - e.x) * Math.cos(e.a) + (o.z - e.z) * Math.sin(e.a); r = -(o.x - e.x) * Math.sin(e.a) + (o.z - e.z) * Math.cos(e.a); }
      if (Math.abs(r) < 2.1) out.push([f - s, o.v, o.length / 2]);
    }
    return out;
  }
  /** Is there room to move over, for somebody at s with speed v? */
  gapFree(list: [number, number, number][], v: number, half: number, tight = false): boolean {
    const k = tight ? 0.6 : 1;
    return !list.some(([d, ov, h]) => { const g = Math.abs(d) - h - half; return d < 0 ? g < 4 + k * (ov * 0.35 + Math.max(0, ov - v) * 3.2) : g < 4 + k * (v * 0.35 + Math.max(0, v - ov) * 2.6); });
  }

  /** Motorway: keep right, overtake on the left, join from the slip road, make room for others joining. */
  private playerJoining: { lane: Lane; s: number } | null = null;
  private motorwayLane(v: Vehicle, lane: Lane, want: number, dt: number) {
    v.think = (v.think ?? this.rand()) - dt; if (v.think > 0 || Math.abs(v.lat) > 0.3 || v.s < 4 || lane.path.length - v.s < 14) return;
    v.think = 0.3; const get = (i: number) => lane.edge.lanes.find((l) => l.idx === i)!; const x = lane.edge.def.extra; const half = v.length / 2;
    const slow = (list: [number, number, number][], reach: number, by: number) => list.some(([d, ov]) => d > 0 && d < reach && ov < want - by);
    let to = -1; let list: [number, number, number][] = [];
    if (lane.idx === 2) { if (x === 'auf') { to = 1; if (v.v < 15 && lane.path.length - v.s > 90) return; } } else if (lane.idx === 1) {
      if (v.next[0]?.to.edge.def.extra === 'ab' && v.next[0].to.idx === 2 && lane.path.length - v.s < 300) return; // about to leave
      const ahead = this.onLane(lane, v.s, v);
      const joining = x === 'auf' && this.onLane(get(2), v.s, v).some(([d]) => d > -12 && d < 70);
      if (v.kind !== 'truck' && v.kind !== 'bus' && (joining || slow(ahead, 30 + v.v * 1.6, 2.6))) to = 0;
    } else if (lane.idx === 0 && x !== 'auf' && v.blinkT <= -2.5) { list = this.onLane(get(1), v.s, v); if (!slow(list, 25 + v.v * 1.8, 1.8)) to = 1; }
    if (to < 0) return;
    const other = get(to); if (!list.length) list = this.onLane(other, v.s, v);
    if (this.gapFree(list, v.v, half, lane.idx === 2)) this.moveOver(v, lane, other);
  }

  private oncomingFree(v: Vehicle, lane: Lane, need: number): boolean {
    if (lane.edge.prof.lanes > 1) return true;
    const L = lane.edge.center.length;
    const s = lane.dir === 1 ? v.s : L - v.s;
    const test = (x: number, z: number, a: number) => {
      const q = lane.edge.center.project(x, z);
      if (q.d > lane.edge.hw + 1) return false;
      const ahead = (q.s - s) * lane.dir;
      return ahead > -4 && ahead < need && Math.cos(a - v.a) < 0;
    };
    if (test(this.player.x, this.player.z, this.player.a)) return false;
    return !this.vehicles.some((o) => o !== v && test(o.x, o.z, o.a));
  }

  /** Who may pass the roadworks. After a while the oncoming side lets the waiting queue through. */
  private stepGates(dt: number) {
    for (const [edge, g] of this.gates) {
      const L = edge.center.length; let waiting = false; g.inside = g.oncoming = false;
      for (const o of [this.player, ...this.vehicles]) {
        if (!('player' in o) && o.lane?.edge !== edge) continue;
        const q = edge.center.project(o.x, o.z); if (q.d > edge.hw || q.s <= 0 || q.s >= L) continue; const h = o.length / 2;
        if (Math.cos(edge.center.at(q.s, 0, tmp).a - o.a) > 0) { if (q.s + h > g.s0 - 0.6 && q.s - h < g.s1) g.inside = true; else if (q.s + h > g.s0 - 14 && q.s < g.s0 && o.v < 0.8) waiting = true; } else {
          const inIt = q.s - h < g.s1 + 4 && q.s + h > g.s0 - 1; const coming = q.s - h >= g.s1 + 4 && q.s - h < g.s1 + 4 + Math.max(4, o.v * 3.5);
          if (inIt || (coming && !(g.turn && o.v < 5))) g.oncoming = true;
        }
      }
      g.wait = waiting ? g.wait + dt : 0; g.t += dt;
      if (!g.turn && g.wait > 7) { g.turn = true; g.t = 0; } else if (g.turn && (g.t > 14 || (g.t > 3 && !waiting && !g.inside))) { g.turn = false; g.wait = 0; }
    }
  }
  /** Roadworks ahead of the player: may he go? */
  gateFor(edge: Edge): Gate | undefined { return this.gates.get(edge); }

  private danger(c: Crossing, p: Person): boolean {
    for (const o of [...this.vehicles, this.player]) {
      const vx = Math.cos(o.a); const vz = Math.sin(o.a);
      const m = c.path.at(c.path.length / 2, 0, tmp);
      const dx = m.x - o.x; const dz = m.z - o.z;
      const along = dx * vx + dz * vz;
      const side = Math.abs(dx * vz - dz * vx);
      if (along < -o.length / 2 - 1.5 || along > 45 || side > c.edge.hw + 2) continue;
      const d = along - o.length / 2 - c.width / 2;
      if (d < 0.2 ? Math.abs(o.v) > 0.4 || d < -c.width : o.v > 1.5 && d < o.v * 0.9 + (o.v * o.v) / 6 && (o.v * o.v) / (2 * Math.max(d, 0.3)) > 1.6) return true;
    }
    void p;
    return false;
  }

  /** Even at a busy zebra crossing people let the cars go now and then. */
  private stepPatience(dt: number) {
    const pl = this.player; const e = this.net.locate(pl.x, pl.z, 4)?.edge;
    if (e && Math.abs(pl.v) < 0.5) for (const c of e.crossings) if (c.kind === 'zebra' && c.users.size && Math.abs(e.center.project(pl.x, pl.z).s - c.s) < c.width / 2 + pl.length / 2 + 7) this.queued.add(c);
    for (const c of this.queued) if (c.kind === 'zebra' && !this.patience.has(c)) this.patience.set(c, { wait: 0, pause: 0 });
    for (const [c, q] of this.patience) {
      if (q.pause > 0) { if (![...c.users].some((u) => u.state === 'cross')) q.pause -= dt; if (q.pause <= 0) this.patience.delete(c); continue; }
      if (this.queued.has(c)) { q.wait += dt; if (q.wait > 7) q.pause = 6; } else if ((q.wait -= dt) < 0) this.patience.delete(c);
    }
    this.queued.clear();
  }

  private stepPeople(dt: number) {
    this.stepPatience(dt);
    for (let i = this.people.length - 1; i >= 0; i--) {
      const p = this.people[i];
      const L = p.link.path.length;
      const c = p.link.crossing;
      if (c && p.state === 'wait') {
        p.v = 0;
        p.wait += dt; if ((this.patience.get(c)?.pause ?? 0) > 0) p.wait = 0;
        const ok = c.kind === 'signal' ? this.signals.walk(c) : p.wait > 0.7 && !this.danger(c, p);
        if (ok) p.state = 'cross';
        else if (c.kind === 'zebra' && p.wait > 6) { p.state = 'cross'; p.s = p.dir === 1 ? -0.01 : L + 0.01; } // somebody parks on the crossing: walk on along the street
      } else {
        p.v = p.speed * (c?.kind === 'signal' && !this.signals.walk(c) ? 1.25 : 1);
        const e = c && Math.min(p.s, L - p.s) > 0 ? c : undefined;
        if (!p.runner && e) { // stop on the crossing when a car is about to hit us
          const nx = p.x + Math.cos(p.a) * p.v * 0.9; const nz = p.z + Math.sin(p.a) * p.v * 0.9; let standing = false;
          for (const o of [this.player, ...this.vehicles]) {
            if (Math.hypot(o.x - nx, o.z - nz) > 9) continue;
            const f = (nx - o.x) * Math.cos(o.a) + (nz - o.z) * Math.sin(o.a);
            const r = Math.abs((nx - o.x) * Math.sin(o.a) - (nz - o.z) * Math.cos(o.a));
            const here = Math.abs((p.x - o.x) * Math.sin(o.a) - (p.z - o.z) * Math.cos(o.a));
            if (r < o.width / 2 + 0.6 && here > o.width / 2 + 0.3 && f > -o.length / 2 - 0.4 && f < o.length / 2 + Math.max(0.5, o.v * 0.8)) {
              const still = Math.abs(o.v) < 0.4;
              if (still && (p.held ?? 0) > 1.5 && (p.turned || f > o.length / 2 - 0.5)) continue; // squeeze past the bumper
              p.v = 0; standing = still; if (!still) break;
            }
          }
          if (p.v === 0 && standing) { p.held = (p.held ?? 0) + dt; if (p.held > 2 && !p.turned) { p.turned = true; p.dir = p.dir === 1 ? -1 : 1; p.lat = -p.lat; p.held = 0; } }
        }
        p.s += p.v * dt * p.dir;
      }
      if (p.s > L || p.s < 0) {
        if (p.runner) { this.people.splice(i, 1); continue; }
        const at = p.s > L ? p.link.b : p.link.a;
        c?.users.delete(p);
        const opts = this.net.walkNodes[at].map((k) => this.net.walks[k]).filter((w) => w !== p.link);
        const cross = opts.filter((w) => w.crossing);
        const rest = opts.filter((w) => !w.crossing);
        const pickCross = cross.length && (!rest.length || this.rand() < (cross[0].crossing!.kind === 'zebra' ? 0.35 : 0.3)) && !c;
        const pool = pickCross ? cross : rest.length ? rest : opts;
        const link = pool[Math.floor(this.rand() * pool.length)] ?? p.link;
        p.dir = link.a === at ? 1 : -1;
        p.link = link; p.held = 0; p.turned = false;
        p.s = p.dir === 1 ? 0 : link.path.length;
        p.wait = 0;
        p.state = 'cross';
        if (link.crossing) { p.state = 'wait'; link.crossing.users.add(p); }
      }
      const q = p.link.path.at(p.s, p.runner ? 0 : p.lat * p.dir * (p.link.crossing ? 1 : Math.min(1, Math.min(p.s, p.link.path.length - p.s) / 2)), tmp);
      const ox = p.x; const oz = p.z;
      p.x = q.x; p.z = q.z;
      const jump = Math.hypot(p.x - ox, p.z - oz) > 2.5;
      if (p.link.crossing && !jump) { const m = p.link.path; const g = Math.min(p.s, m.length - p.s); if (g < 1) { p.x = ox + (q.x - ox) * Math.min(1, dt * 6); p.z = oz + (q.z - oz) * Math.min(1, dt * 6); } }
      const face = q.a + (p.dir === 1 ? 0 : Math.PI);
      p.a += wrap(face - p.a) * Math.min(1, dt * 7);
      p.dx = Math.cos(face) * p.v; p.dz = Math.sin(face) * p.v;
      p.phase += p.v * dt * (p.kind === 'child' ? 5.2 : 4.2);
      if (!p.runner && Math.hypot(p.x - this.player.x, p.z - this.player.z) > 215) { c?.users.delete(p); p.link.crossing?.users.delete(p); this.spawnPerson(90, p); }
    }
  }
}

const lastConn = new WeakMap<Vehicle, Connector>();

function curveSpeed(c: Connector): number {
  let k = 0;
  const w = 4;
  for (let s = 0; s + w <= c.path.length; s += 1.5) k = Math.max(k, Math.abs(wrap(c.path.at(s + w).a - c.path.at(s).a)) / w);
  return clamp(Math.sqrt(2.6 / Math.max(k, 1e-3)), 4.2, 28);
}
