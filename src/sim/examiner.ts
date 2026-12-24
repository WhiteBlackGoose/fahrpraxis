/** Watches the player's driving and reports every violation of the road traffic rules. */
import { PARK_W, classify, isBab, noWalk, type Arm, type Edge, type Network, type Node } from '../world/network';
import type { Car } from './car';
import { FAULTS, type FaultId } from './catalog';
import { wrap } from './path';
import type { Traffic, Vehicle } from './traffic';

export interface DriverState { blink: -1 | 0 | 1; hazard: boolean; low: boolean; high: boolean; belt: boolean; lookL: number; lookR: number }
export interface Entry { id: FaultId; t: number; x: number; z: number; points: number; fine: number; flens: number; detail?: string }
export interface ExamOptions { shoulder: boolean; dark: number; wet: number }

interface Junction { node: Node; armIn: Arm; laneOut: Set<Arm>; t: number; blinks: Set<number>; entryBlink: number; lookL: boolean; lookR: boolean; still: number; red: boolean }
const COOL: Partial<Record<FaultId, number>> = { licht: 45, gurt: 30, gegenspur: 12, gehweg: 8, langsam: 60, blinkerAn: 30, handbremse: 15, hupe: 12, abstand: 18, fernlicht: 25, unfall: 4, rempler: 4, vorfahrt: 9, rvl: 9, linksabbieger: 9, tram: 9, abgewuergt: 3, getriebe: 20, schulterblick: 5 };

export class Examiner {
  entries: Entry[] = [];
  good = 0;
  time = 0;
  /** practice without marks */ muted = false;
  limit = 50;
  edge: Edge | null = null;
  dir: 1 | -1 = 1;
  /** distance travelled along the current street in driving direction */ along = 0;
  junction: Junction | null = null;
  onFault: (e: Entry) => void = () => {};
  onUpdate: (e: Entry) => void = () => {};
  onGood: (what: string) => void = () => {};
  private last = new Map<FaultId, number>();
  private timers = new Map<string, number>();
  private speeding: { e: Entry; max: number; limit: number } | null = null;
  private limitT = 0;
  private prevFront = -1;
  private minV = 99;
  private stopArmed = false;
  lane = -1;
  private laneT = 0;
  private blinkSeen = { l: 99, r: 99 };
  private blinkDist = 0;
  private yielded = false;
  private horns = 0;

  constructor(private net: Network, private traffic: Traffic, private car: Car, private state: DriverState, public opt: ExamOptions) {}

  get points() { return this.entries.reduce((a, e) => a + e.points, 0); }

  fault(id: FaultId, detail?: string, mult = 1): Entry | null {
    if (this.muted) return null;
    const lt = this.last.get(id);
    if (lt !== undefined && this.time - lt < (COOL[id] ?? 6)) return null;
    this.last.set(id, this.time);
    const f = FAULTS[id];
    const e: Entry = { id, t: this.time, x: this.car.x, z: this.car.z, points: f.points * mult, fine: f.fine, flens: f.flens, detail };
    this.entries.push(e);
    this.onFault(e);
    return e;
  }

  /** True once a condition has held for `s` seconds. */
  private held(key: string, on: boolean, s: number, dt: number): boolean {
    const t = on ? (this.timers.get(key) ?? 0) + dt : 0;
    this.timers.set(key, t);
    return t >= s;
  }

  horn() {
    const c = this.car;
    const danger = this.traffic.cutoffs.length > 0 || [...this.traffic.vehicles, ...this.traffic.people].some((o) => { const dx = o.x - c.x; const dz = o.z - c.z; const f = dx * Math.cos(c.a) + dz * Math.sin(c.a); return f > 0 && f < 14 && Math.abs(-dx * Math.sin(c.a) + dz * Math.cos(c.a)) < 1.6; });
    if (!danger && ++this.horns > 1) this.fault('hupe');
  }

  step(dt: number) {
    this.time += dt;
    const { car, net, state, traffic } = this;
    const v = car.v; const kmh = Math.abs(v) * 3.6; const half = car.spec.length / 2;
    this.blinkSeen.l = state.blink === -1 && !state.hazard ? 0 : this.blinkSeen.l + dt;
    this.blinkSeen.r = state.blink === 1 && !state.hazard ? 0 : this.blinkSeen.r + dt;
    state.lookL += dt; state.lookR += dt;

    const loc = net.locate(car.x, car.z, 6);
    const onEdge = loc && loc.s > 0.05 && loc.s < loc.edge.center.length - 0.05 ? loc : null;
    if (onEdge) {
      const e = onEdge.edge; const L = e.center.length;
      const dir = Math.cos(e.center.at(onEdge.s).a - car.a) >= 0 ? 1 : -1;
      const S = dir === 1 ? onEdge.s : L - onEdge.s;
      const q = onEdge.lat * dir; // right of the centre line = positive
      if (e !== this.edge || dir !== this.dir) { this.lane = -1; this.prevFront = -1; if (e.limit !== this.limit) this.limitT = 0; this.limit = e.limit; this.edge = e; this.dir = dir; this.minV = 99; this.stopArmed = false; this.blinkDist = 0; }
      this.along = S;
      if (this.junction && v > 0) { const armOut = dir === 1 ? e.armA : e.armB; if (armOut.node === this.junction.node && S > 1.5) this.leave(armOut); else if (S > 6) this.junction = null; }
      const front = S + half;
      this.roadPosition(dt, e, dir, S, q, v, onEdge.s, onEdge.lat);
      if (v > 0.1) { this.lines(e, dir, S, front, q, v); this.crossings(e, dir, front, v); }
      this.prevFront = front;
    } else if (this.junction) {
      const j = this.junction;
      if (state.blink && !state.hazard) j.blinks.add(state.blink);
      if (state.lookL < 0.3) j.lookL = true;
      if (state.lookR < 0.3) j.lookR = true;
      j.still = kmh < 1 ? j.still + dt : 0;
      if (j.node.def.kind === 'signal' && j.still > 14 && traffic.signals.state(j.armIn) === 'red') { this.fault('blockiert'); j.still = -30; }
      if (this.time - j.t > 40 || Math.hypot(car.x - j.node.x, car.z - j.node.z) > j.node.radius + 14) this.junction = null;
    }

    this.speed(dt, kmh);
    this.priority(dt);
    this.motorway(dt, v);
    this.others(dt, v, onEdge ? onEdge.edge : null);

    // equipment
    const dim = this.opt.dark > 0.33 || this.opt.wet > 0.5;
    if (this.held('licht', dim && !state.low && kmh > 8, 5, dt)) this.fault('licht');
    if (this.held('gurt', !state.belt && kmh > 9, 1, dt)) this.fault('gurt');
    if (this.held('hb', car.handbrake && car.gas > 0.25 && car.running && (car.spec.drive === 'manual' ? car.gear !== 0 && car.clutchPedal < 0.7 : car.selector === 'D' || car.selector === 'R'), 1.4, dt)) this.fault('handbremse');
    if (state.blink && !state.hazard && !this.junction) { this.blinkDist += Math.abs(v) * dt; if (this.blinkDist > (isBab(this.edge) || this.edge?.def.cls === 'rampe' ? 700 : 190)) { this.fault('blinkerAn'); this.blinkDist = 0; } } else if (!state.blink) this.blinkDist = 0;
    for (const ev of car.events) { if (ev === 'stall') this.fault('abgewuergt'); if (ev === 'grind' && car.spec.drive === 'manual' && car.clutchPedal < 0.6) this.fault('getriebe'); }
  }

  private roadPosition(dt: number, e: Edge, dir: 1 | -1, S: number, q: number, v: number, s: number, lat: number) {
    const { car, net } = this; const W = car.spec.width / 2; const p = e.prof;
    const fwd = v > 1.2;
    if (e.def.cls === 'gleis') { if (this.held('verb', fwd, 0.4, dt)) this.fault('verboten'); return; }
    const bab = isBab(e);
    if (p.oneway) { if (this.held('ein', dir === -1 && fwd, 0.8, dt)) this.fault(bab || e.def.cls === 'rampe' ? 'geister' : 'einbahn'); } else if (p.median > 0) {
      if (this.held('gleis', Math.abs(q) < p.median / 2 - 0.1 && Math.abs(v) > 1, 0.5, dt)) this.fault('gleis');
      if (this.held('geg', q < -p.median / 2 && fwd, 1.0, dt)) this.fault('gegenspur');
    } else {
      const works = e.def.works && S > e.center.length / 2 - 48 && S < e.center.length / 2 + 40;
      const reason = works || this.obstacleAhead(e, dir, S);
      if (this.held('geg', q < -0.35 && fwd && !reason, 2.2, dt)) { this.fault('gegenspur'); this.timers.set('geg', 0); }
    }
    const side = lat > 0 ? 1 : -1;
    const park = net.bays.some((b) => b.edge === e && b.side === side && Math.abs(b.s - s) < 3.6);
    if (this.held('stand', bab && lat > e.hw + 0.5 && fwd, 2, dt)) this.fault('standstreifen');
    if (!noWalk(e.def.cls) && this.held('geh', Math.abs(lat) + W * 0.9 > e.hw + (park ? PARK_W : 0) + 0.3 && Math.abs(v) > 0.6, 0.45, dt)) this.fault('gehweg');
    // changing lanes
    if (p.lanes > 1 && (p.oneway || q > p.median / 2)) {
      const x = p.oneway ? (q + e.hw) / p.laneW : (q - p.median / 2) / p.laneW; const idx = Math.max(0, Math.min(p.lanes - 1, Math.floor(x)));
      if (this.lane < 0) this.lane = idx;
      else if (idx !== this.lane && Math.abs(x - Math.max(idx, this.lane)) > 0.22) {
        const right = idx > this.lane; this.lane = idx; this.laneT = this.time;
        const arm = dir === 1 ? e.armB : e.armA;
        if (arm.ctrl === 'signal' && S > e.center.length - 23) this.fault('linie');
        else if ((right ? this.blinkSeen.r : this.blinkSeen.l) > 3) this.fault('blinker', 'Spurwechsel ohne Blinker');
        else if (this.opt.shoulder && (right ? this.state.lookR : this.state.lookL) > 7) this.fault('schulterblick', `Spurwechsel nach ${right ? 'rechts' : 'links'}`);
        else this.praise('Spurwechsel sauber');
      }
    }
  }

  private obstacleAhead(e: Edge, dir: 1 | -1, S: number): boolean {
    const L = e.center.length;
    return this.traffic.vehicles.some((o) => { const k = e.center.project(o.x, o.z); if (k.d > e.hw) return false; const ds = (dir === 1 ? k.s : L - k.s) - S; return ds > -9 && ds < 34 && k.lat * dir > 0 && (o.v < 0.6 || o.kind === 'bike'); });
  }

  /** Stop line, signal and stop sign. */
  private lines(e: Edge, dir: 1 | -1, S: number, front: number, q: number, v: number) {
    const arm = dir === 1 ? e.armB : e.armA; const node = arm.node;
    const lanes = e.lanes.filter((l) => l.dir === dir && !l.tram);
    if (!lanes.length || node.def.kind === 'end') return;
    const stop = lanes[0].path.length - (lanes[0].path.length - lanes[0].stop);
    if (front > stop - 3 && front < stop + 0.9) this.minV = Math.min(this.minV, v);
    if (this.prevFront < 0) return;
    if (this.prevFront <= stop + 0.5 && front > stop + 0.5 && this.prevFront > 0) {
      const idx = e.prof.oneway ? Math.max(0, this.lane) : e.prof.lanes > 1 ? ((q - e.prof.median / 2) / e.prof.laneW < 1 ? 0 : 1) : 0;
      const lane = lanes.find((l) => l.idx === idx) ?? lanes[0];
      let red = false;
      if (arm.ctrl === 'signal') {
        const st = this.traffic.signals.state(arm);
        if (st === 'red') { red = true; const age = this.traffic.signals.age(arm); const f = this.fault('rot', age > 1 ? 'länger als 1 Sekunde rot' : undefined); if (f && age > 1) { f.fine = 200; f.flens = 2; } } else if (st === 'redyellow') this.fault('gelbrot');
      }
      this.junction = { node, armIn: arm, laneOut: new Set(lane.out.map((c) => c.armOut)), t: this.time, blinks: new Set(), entryBlink: this.state.hazard ? 0 : this.state.blink, lookL: this.state.lookL < 7, lookR: this.state.lookR < 7, still: 0, red };
      if (this.blinkSeen.l < 1.5) this.junction.blinks.add(-1);
      if (this.blinkSeen.r < 1.5) this.junction.blinks.add(1);
      this.stopArmed = arm.ctrl === 'stop';
    }
    if (this.stopArmed && front > stop + 0.9) { this.stopArmed = false; if (this.minV > 0.45) this.fault('stopp', `${Math.round(this.minV * 3.6)} km/h statt Stillstand`); else this.praise('Am Stoppschild sauber gehalten'); }
    void S;
  }

  private leave(armOut: Arm) {
    const j = this.junction!; this.junction = null;
    const kind = j.node.def.kind;
    if (armOut === j.armIn || kind === 'plain' || kind === 'bab') return;
    const turn = classify(j.armIn, armOut); const n0 = this.entries.length;
    if (kind === 'roundabout') {
      if (j.entryBlink === -1 && this.blinkSeen.r > 2.5) this.fault('kreisBlinker', 'beim Einfahren geblinkt');
      else if (this.blinkSeen.r > 2.5) this.fault('kreisBlinker', 'beim Herausfahren nicht geblinkt');
      if (this.opt.shoulder && !j.lookR && this.state.lookR > 5) this.fault('schulterblick', 'beim Verlassen des Kreisverkehrs');
    } else {
      const need = turn === 'left' ? -1 : turn === 'right' ? 1 : 0;
      if (!j.laneOut.has(armOut) && armOut.edge.def.cls !== 'gleis' && !armOut.edge.prof.oneway) this.fault('spur');
      if (need && !j.blinks.has(need)) this.fault(j.blinks.size ? 'blinkerFalsch' : 'blinker', turn === 'left' ? 'beim Linksabbiegen' : 'beim Rechtsabbiegen');
      else if (!need && j.entryBlink && j.blinks.has(j.entryBlink) && j.node.arms.length > 2) this.fault('blinkerFalsch', 'geradeaus trotz Blinker');
      if (need && this.opt.shoulder && !(need === -1 ? j.lookL : j.lookR)) this.fault('schulterblick', turn === 'left' ? 'vor dem Linksabbiegen' : 'vor dem Rechtsabbiegen');
    }
    if (this.entries.length === n0 && !j.red && !this.timers.get('cut')) { this.good++; if (turn !== 'straight') this.praise('Richtig abgebogen'); }
  }

  private crossings(e: Edge, dir: 1 | -1, front: number, v: number) {
    const L = e.center.length; const { car } = this;
    for (const c of e.crossings) {
      const s = (dir === 1 ? c.s : L - c.s) - c.width / 2;
      let must = false;
      for (const u of c.users) {
        const p = e.center.at(c.s, e.center.project(car.x, car.z).lat);
        const rx = p.x - u.x; const rz = p.z - u.z; const d = Math.hypot(rx, rz);
        if (u.state === 'wait') { if (c.kind === 'zebra' && u.wait > 1.3 && d < 7) must = true; } else { const w = u as unknown as { dx: number; dz: number }; const toward = rx * w.dx + rz * w.dz > 0; if (d < 1.6 || (toward && d < 4.6)) must = true; }
      }
      if (must && s - front > 0 && s - front < 9 && v < 1) this.yielded = true;
      if (this.prevFront >= 0 && this.prevFront <= s && front > s && this.prevFront > s - 6) {
        if (must) this.fault(c.kind === 'zebra' ? 'zebra' : 'fussgaenger');
        else if (this.yielded) this.praise('Fußgänger durchgelassen');
        this.yielded = false;
      }
    }
  }

  private speed(dt: number, kmh: number) {
    this.limitT += dt;
    const over = kmh - this.limit;
    if (this.speeding) {
      const s = this.speeding;
      if (kmh > s.max) { s.max = kmh; this.rate(s.e, s.max, s.limit); this.onUpdate(s.e); }
      if (over < 1 || this.limit !== s.limit) this.speeding = null;
      return;
    }
    if (this.held('speed', over > 4 && this.limitT > 2.5, 1.2, dt)) {
      const e = this.fault('tempo');
      if (e) { this.speeding = { e, max: kmh, limit: this.limit }; this.rate(e, kmh, this.limit); this.onUpdate(e); }
      this.timers.set('speed', 0);
    }
  }
  private rate(e: Entry, kmh: number, limit: number) {
    const o = Math.max(1, Math.round(kmh - 3 - limit)); const town = limit < 100 && this.edge?.def.cls !== 'land' && this.edge?.def.cls !== 'rampe';
    const t: [number, number, number, number][] = town ? [[10, 30, 0, 3], [15, 50, 0, 5], [20, 70, 0, 7], [25, 115, 1, 10], [30, 180, 1, 12], [40, 260, 2, 20], [50, 400, 2, 30], [60, 560, 2, 40], [999, 700, 2, 50]] : [[10, 20, 0, 3], [15, 40, 0, 4], [20, 60, 0, 6], [25, 100, 1, 8], [30, 150, 1, 10], [40, 200, 1, 14], [50, 320, 2, 25], [999, 480, 2, 40]];
    const r = t.find((x) => o <= x[0])!; e.fine = r[1]; e.flens = r[2]; e.points = r[3]; e.detail = `${Math.round(kmh)} km/h bei erlaubten ${limit}`;
  }

  private priority(dt: number) {
    const { traffic, car } = this;
    const pc = traffic.playerConn;
    let hit: { id: FaultId } | null = null;
    for (const c of traffic.cutoffs) {
      const w = c.who;
      if (w.siren) continue;
      const near = this.junction ?? null;
      if (this.edge?.def.works && this.dir === 1 && w.lane?.edge === this.edge && w.lane.dir === -1) hit = { id: 'engstelle' };
      else if (pc && pc.inside && c.conn && c.conn.node === pc.conn.node && c.conn !== pc.conn) {
        const k = c.conn.node.def.kind;
        if (k === 'signal' && traffic.signals.state(c.conn.armIn) === 'red') continue;
        if (k === 'roundabout') { if (w.conn && near && this.time - near.t < 3.5) hit = { id: 'vorfahrt' }; } else if (traffic.mustYield(pc.conn, c.conn)) hit = { id: w.kind === 'tram' ? 'tram' : k === 'rvl' && !(pc.conn.turn === 'left' && Math.abs(wrap(c.conn.armIn.a - pc.conn.armIn.a)) > 2.3) ? 'rvl' : pc.conn.armIn.ctrl === c.conn.armIn.ctrl ? 'linksabbieger' : 'vorfahrt' };
      } else if (w.lane && w.lane.edge === this.edge && w.lane.dir === this.dir && car.v > 0) {
        if (this.time - this.laneT < 3.5) hit = { id: 'vorfahrt' };
      } else if (w.kind === 'tram' && w.lane?.edge !== this.edge) hit = { id: 'tram' };
    }
    if (this.held('cut', !!hit, 0.12, dt) && hit) this.fault(hit.id);
  }

  private others(dt: number, v: number, e: Edge | null) {
    const { car, traffic } = this; const ca = Math.cos(car.a); const sa = Math.sin(car.a);
    let close = false; let oncoming = false; let behind = false; let ahead = false; let amb: Vehicle | null = null;
    for (const o of traffic.vehicles) {
      const dx = o.x - car.x; const dz = o.z - car.z; const f = dx * ca + dz * sa;
      if (Math.abs(f) > 110) continue;
      const r = -dx * sa + dz * ca; const same = Math.cos(o.a - car.a);
      const gap = Math.abs(f) - (o.length + car.spec.length) / 2;
      if (same > 0.9 && Math.abs(r) < 1.5) { if (f > 0) { if (gap < 45) ahead = true; if (v > 8 && gap > 0 && gap / v < (this.limit > 70 ? 1.1 : 0.7) && o.v < v + 1.5) close = true; } else if (gap < 22) behind = true; }
      if (same < -0.7 && f > 5 && f < 95 && Math.abs(r) < 12) oncoming = true;
      if (o.kind === 'bike' && same > 0.5 && Math.abs(f) < 2.2 && v > o.v + 0.8) { const space = Math.abs(r) - car.spec.width / 2 - 0.3; if (space < (this.limit > 50 ? 1.75 : 1.25) && space > -0.5) this.fault('radabstand', `nur ${Math.max(0, space).toFixed(1).replace('.', ',')} m Abstand`); }
      if (o.siren && f < 0 && f > -45 && o.hit && 'player' in o.hit) amb = o;
    }
    if (this.held('abst', close, 2.6, dt)) this.fault('abstand');
    if (this.held('fern', this.state.high && this.opt.dark > 0.4 && oncoming, 2.5, dt)) this.fault('fernlicht');
    if (this.held('sonder', !!amb, 7, dt)) this.fault('sonder');
    if (e) { const L = e.center.length; const arm = this.dir === 1 ? e.armB : e.armA; if (this.held('lang', car.running && !ahead && behind && Math.abs(v) * 3.6 < this.limit * 0.5 && this.along < L - (arm.ctrl === 'main' ? 20 : 65) && this.along > 30 && !this.obstacleAhead(e, this.dir, this.along), 12, dt)) this.fault('langsam'); }
  }

  /** the lane to the right has been free for a while */ rightFree = false;
  private side = new WeakMap<Vehicle, number>();
  /** Keep right, no overtaking on the right, no stopping. */
  private motorway(dt: number, v: number) {
    const e = this.edge; const on = isBab(e) && !this.junction && this.dir === 1 && this.lane >= 0; this.rightFree = false;
    if (!on) { this.timers.set('rechts', 0); this.timers.set('halt', 0); return; }
    const { car, traffic } = this; const ca = Math.cos(car.a); const sa = Math.sin(car.a); const joining = e!.def.extra === 'auf' && this.lane === 2; const W = e!.prof.laneW;
    let right = false; let jam = false; const myLat = e!.center.project(car.x, car.z).lat;
    for (const o of traffic.vehicles) {
      const dx = o.x - car.x; const dz = o.z - car.z; if (Math.abs(dx) + Math.abs(dz) > 220) { this.side.delete(o); continue; }
      if (Math.cos(o.a - car.a) < 0.9) continue;
      const f = dx * ca + dz * sa; const k = e!.center.project(o.x, o.z); const r = k.s > 0.1 && k.s < e!.center.length - 0.1 ? k.lat - myLat : -dx * sa + dz * ca;
      if (r > W * 0.5 && r < W * 1.6 && f > -25 && f < 130) right = true;
      if (Math.abs(r) < 2 && f > 0 && f < 45 && o.v < 4) jam = true;
      const was = this.side.get(o); this.side.set(o, f);
      if (was !== undefined && was > 0 && f <= 0 && r < -W * 0.5 && r > -W * 1.6 && o.v > 60 / 3.6 && v > o.v + 5.6 && !joining) this.fault('rechtsUeber');
    }
    this.rightFree = this.lane === 0 && !right && e!.def.extra !== 'auf' && this.time - this.laneT > 3;
    if (this.held('rechts', this.rightFree && v > 15, 9, dt)) { this.fault('rechtsfahren'); this.timers.set('rechts', 0); }
    if (this.held('halt', Math.abs(v) < 1.2 && !jam && !(joining && this.along > e!.center.length - 70), 4, dt)) this.fault('haltBab');
  }

  private lastPraise = -99;
  private praise(what: string) { if (this.muted) return; this.good++; if (this.time - this.lastPraise > 14) { this.lastPraise = this.time; this.onGood(what); } }
}
