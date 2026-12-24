/** A careful robot drives the lessons with the real car physics, route guidance, traffic and examiner. Usage: mission-test.ts [id…] */
import { Car } from '../src/sim/car';
import { CARS } from '../src/sim/cars';
import { Examiner, type DriverState } from '../src/sim/examiner';
import { MISSIONS, parseSpot, type Mission } from '../src/sim/missions';
import { Navi, spotPose } from '../src/sim/navi';
import { Path, clamp, wrap } from '../src/sim/path';
import { Traffic, type PlayerBody } from '../src/sim/traffic';
import { Network, type Connector, type Lane } from '../src/world/network';

const net = new Network(); const ids = process.argv.slice(2);
function drive(m: Mission, spec = CARS[2]) {
  const car = new Car(spec); const st: DriverState = { blink: 0, hazard: false, low: true, high: false, belt: true, lookL: 0, lookR: 0 }; const from = parseSpot(net, m.from); const p0 = spotPose(from); car.x = p0.x; car.z = p0.z; car.a = p0.a;
  const body: PlayerBody = { player: true, x: car.x, z: car.z, a: car.a, v: 0, length: spec.length, width: spec.width, blink: 0, wait: 0 };
  const tr = new Traffic(net, { cars: m.cars, bikes: m.bikes, people: m.people, trams: m.trams, seed: Number(process.env.SEED ?? 7) }, body); const ex = new Examiner(net, tr, car, st, { shoulder: true, dark: m.dark, wet: m.wet }); const navi = new Navi(net); const said: string[] = []; navi.onSay = (k) => said.push(k);
  const log: string[] = []; ex.onFault = (e) => log.push(`${e.id}(${e.detail ?? ''}) t${e.t.toFixed(0)} x${car.x.toFixed(0)} z${car.z.toFixed(0)} ${ex.edge?.def.name} q${ex.edge ? (ex.edge.center.project(car.x, car.z).lat * ex.dir).toFixed(1) : ""} v${(car.v * 3.6).toFixed(0)} lane${lanes[at]?.p.project(car.x, car.z).lat.toFixed(1)}`);
  let stage = 0; let lanes: { p: Path; lane?: Lane; conn?: Connector; end: number }[] = []; let at = 0; let stopped = 0; let hold = 0; let t = 0;
  const targets = m.to.filter((q) => q !== 'BAY').map((c) => parseSpot(net, c));
  const plan = () => { // chain of lanes and connectors along the route
    navi.setTarget(targets[stage], ex.edge ? { edge: ex.edge, dir: ex.dir, along: ex.along } : { edge: from.edge, dir: from.dir, along: from.s }); lanes = []; at = 0; const L = navi.legs;
    const pick = (i: number): Connector => { const l = L[i]; const c = l.node.conns.filter((q) => q.armIn === l.armIn && q.armOut === l.armOut && !q.tram && !q.from.tram && !q.to.tram); const nx = L[i + 1]; const good = nx ? c.filter((q) => q.to.out.some((o) => o.armOut === nx.armOut)) : c.filter((q) => q.to.idx === Math.max(...c.map((k) => k.to.idx))); return (good.length ? good : c)[0]; };
    let last: Lane | null = null; L.forEach((l, i) => { let c = pick(i); if (l.node.def.kind === 'bab' && last && c.from !== last) { const same = l.node.conns.filter((q) => q.from === last && q.armOut === l.armOut); const nx = L[i + 1]; c = same.find((q) => nx && q.to.out.some((o) => o.armOut === nx.armOut)) ?? same[0] ?? c; } last = c.to; lanes.push({ p: c.from.path, lane: c.from, end: c.from.stop }, { p: c.path, conn: c, end: c.path.length }); }); const tl = targets[stage].edge.lanes.filter((l) => l.dir === targets[stage].dir && !l.tram).pop()!; lanes.push({ p: tl.path, lane: tl, end: targets[stage].s });
  };
  plan(); car.toggleEngine(); const dt = 0.05; const half = spec.length / 2; let stuck = 0; let why = ""; let why2 = "";
  for (; t < 700 && stage < targets.length; t += dt) {
    while (at < lanes.length - 1) { const k = lanes[at].p.project(car.x, car.z); if (k.s >= lanes[at].p.length - 0.3) at++; else break; }
    const cur = lanes[at]; const k = cur.p.project(car.x, car.z); const look = 3.2 + Math.abs(car.v) * 0.55; let i = at; let s = k.s + look; while (s > lanes[i].p.length && i < lanes.length - 1) { s -= lanes[i].p.length; i++; }
    const tp = lanes[i].p.at(Math.min(s, lanes[i].p.length)); const al = wrap(Math.atan2(tp.z - car.z, tp.x - car.x) - car.a); const dd = Math.hypot(tp.z - car.z, tp.x - car.x); const steer = clamp(Math.atan2(2 * spec.wheelbase * Math.sin(al), dd) / Math.min(spec.maxSteer, Math.atan((spec.wheelbase * spec.grip * 9.81 * (1 - 0.3 * m.wet) * 1.05) / Math.max(car.v * car.v, 1))), -1, 1);
    // target speed: limit, curves, stop points, traffic
    let want = (ex.limit - 3) / 3.6; let ahead = -k.s; const stopAt = (d: number) => { want = Math.min(want, d < 0.35 ? 0 : Math.sqrt(2 * 2.2 * d) * 0.9); };
    for (let j = at; j < lanes.length && ahead < 70; j++) {
      const q = lanes[j];
      for (let u = Math.max(0, -ahead); u < q.p.length; u += 3) { const a1 = q.p.at(u).a; const a2 = q.p.at(Math.min(u + 3, q.p.length)).a; const c = Math.abs(wrap(a2 - a1)) / 3; if (c > 0.008) want = Math.min(want, Math.sqrt(2.2 / c + 2 * 2.0 * Math.max(0, ahead + u))); }
      if (q.lane && j < lanes.length - 1) { const cn = lanes[j + 1].conn!; const line = ahead + q.lane.stop - half; if (line > -0.7 && line < 45) { const ctrl = cn.armIn.ctrl; let go = true; const sig = tr.signals.state(cn.armIn); if (ctrl === 'signal') go = sig === 'green' || (sig === 'yellow' && line < car.v * 1.2); if (ctrl === 'stop' && Math.abs(car.v) < 0.05 && line < 1.5) stopped = 1; if (ctrl === 'stop' && !stopped) go = false;
        if (go) for (const ag of tr.agents.get(cn.node) ?? []) { if (ag.who === body) continue; const cf = cn.conflicts.find((c) => c.c === ag.conn); const other = ag.who as { v: number }; if (cf && (tr.mustYield(cn, ag.conn) || ag.inside) && (ag.inside ? ag.prog < cf.o1 + ag.len : ag.dist / Math.max(other.v, 3) < 6) && !(ctrl === 'signal' && !ag.inside && tr.signals.state(ag.conn.armIn) === 'red')) go = false; }
        if (go) for (const l of [cn.from, cn.to]) for (const e of tr.vehicles) if (l === cn.to && e.lane === l && e.s - e.length / 2 < spec.length + 2 && e.v < 1) go = false;
        hold = go ? hold : hold + dt; if (!go) { stopAt(line - 0.4); why = `junction ${cn.node.id} ${ctrl} ${sig}`; } } }
      if (q.lane?.works) { const g = tr.gateFor(q.lane.edge); const d = ahead + q.lane.works.s0 - half - 1; if (g?.oncoming && d > -1.5 && d < 45) stopAt(d - 0.5); }
      const e = q.lane?.edge; if (e) for (const c of e.crossings) { const cs = (q.lane!.dir === 1 ? c.s : e.center.length - c.s) - c.width / 2 - half; const d = ahead + cs; if (d > -0.3 && d < 40 && [...c.users].some((u) => u.state === 'cross' || (c.kind === 'zebra'))) { stopAt(d - 1); why = "crossing " + c.kind + " " + [...c.users].map((u) => u.state + u.wait.toFixed(0)); } }
      if (j === lanes.length - 1) stopAt(ahead + q.end); ahead += q.p.length;
    }
    for (const v of [...tr.vehicles, ...tr.people]) { const f = (v.x - car.x) * Math.cos(car.a) + (v.z - car.z) * Math.sin(car.a); const r = Math.abs(-(v.x - car.x) * Math.sin(car.a) + (v.z - car.z) * Math.cos(car.a)); const len = 'length' in v ? v.length / 2 : 0.3; if (f > 0 && f < 45 && r < ('length' in v ? 1.6 : 1.5) && Math.cos(('a' in v ? v.a : 0) - car.a) > ('length' in v ? 0.5 : -2)) { why2 = `${"kind" in v ? v.kind : ""} f${f.toFixed(1)} r${r.toFixed(1)} v${v.v.toFixed(1)}`; stopAt(f - len - half - 2.2 + Math.max(0, v.v) * 1.1); } }
    const err = want - car.v; const gas = err > 0 ? clamp(err * 0.35, 0.05, 0.5) : 0; const brake = want < 0.3 && car.v < 1.5 ? 0.5 : err < -0.4 ? clamp(-err * 0.5, 0.05, 0.9) : 0;
    if (car.running && car.selector !== 'D') car.setSelector('D'); if (car.running && car.handbrake) car.toggleHandbrake();
    car.events.length = 0; car.step(dt, { gas: car.selector === 'D' ? gas : 0, brake: car.selector === 'D' ? brake : 0.5, clutch: 0, steer, analogSteer: true });
    // indicators
    let b: -1 | 0 | 1 = 0; let d = -k.s; for (let j = at; j < lanes.length && d < 40; j++) { const c = lanes[j].conn; if (c && c.node.def.kind !== 'plain' && c.node.def.kind !== 'bab') { if (c.node.def.kind === 'roundabout') { if (j === at && k.s > c.path.length - 15) b = 1; } else b = c.turn === 'left' ? -1 : c.turn === 'right' ? 1 : 0; break; } d += lanes[j].p.length; } st.blink = b; if (lanes[at].conn) stopped = 0;
    st.lookL = st.lookR = 0; Object.assign(body, { x: car.x, z: car.z, a: car.a, v: car.v, blink: b }); tr.step(dt); ex.step(dt); navi.step(dt, ex.edge, ex.dir, ex.along, !!ex.junction || !net.locate(car.x, car.z, 8));
    const tg = spotPose(targets[stage]); if ((targets[stage].edge.def.cls === 'bahn' ? ex.edge === targets[stage].edge && ex.along > targets[stage].s : Math.hypot(tg.x - car.x, tg.z - car.z) < 8 && Math.abs(car.v) < 0.15)) { log.push(`target ${stage + 1} at ${t.toFixed(0)}s`); stage++; if (stage < targets.length) plan(); stuck = 0; }
    if (car.v < 0.1) stuck += dt; else stuck = 0; if (stuck > 90) { log.push(`stuck at x${car.x.toFixed(0)} z${car.z.toFixed(0)} want ${want.toFixed(2)} ${why} | ${why2}`); break; }
  }
  const faults = ex.entries.length; console.log(`${stage >= targets.length ? 'ok  ' : 'FAIL'} ${m.id}: ${stage}/${targets.length} targets, ${(car.odometer / 1000).toFixed(2)} km, ${t.toFixed(0)} s, ${faults} faults, ${ex.points} points, reroutes ${said.filter((q) => q === 'neu').length}\n     ${log.join('\n     ')}\n     navi: ${said.join(' ')}`); return stage >= targets.length;
}
let ok = true; for (const m of MISSIONS) if (!['schalten', 'bremsen', 'parken', 'frei'].includes(m.id) && (!ids.length || ids.includes(m.id))) ok = drive(m) && ok; process.exit(ok ? 0 : 1);
