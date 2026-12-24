/** The traffic AI drives by the book, so an examiner sitting in its cars must (almost) never complain. */
import { CARS } from '../src/sim/cars';
import { Car } from '../src/sim/car';
import { Examiner, type DriverState } from '../src/sim/examiner';
import { Traffic, type PlayerBody } from '../src/sim/traffic';
import { Network } from '../src/world/network';

const net = new Network(); const far: PlayerBody = { player: true, x: 330, z: 60, a: 0, v: 0, length: 0.1, width: 0.1, blink: 0, wait: 0 };
const total = new Map<string, number>(); const samples = new Map<string, string[]>(); let km = 0; let good = 0;
for (const spot of [[330, 60], [150, 330], [420, 300]]) {
  far.x = spot[0]; far.z = spot[1]; const t = new Traffic(net, { cars: 55, bikes: 4, people: 70, trams: 2, seed: spot[0] }, far);
  const riders = t.vehicles.filter((v) => CARS.some((c) => c.id === v.kind)).map((v) => {
    const car = new Car(CARS.find((c) => c.id === v.kind)!); car.running = true; car.handbrake = false; const state: DriverState = { blink: 0, hazard: false, low: true, high: false, belt: true, lookL: 0, lookR: 0 };
    const view = { get vehicles() { return t.vehicles.filter((o) => o !== v); }, get people() { return t.people; }, signals: t.signals, cutoffs: [], playerConn: null, mustYield: () => false };
    const ex = new Examiner(net, view as never, car, state, { shoulder: true, dark: 0, wet: 0 }); ex.onFault = (e) => { total.set(e.id, (total.get(e.id) ?? 0) + 1); const s = samples.get(e.id) ?? []; if (s.length < 4) s.push(`${v.kind} x${v.x.toFixed(0)} z${v.z.toFixed(0)} ${(v.lane ?? v.conn?.from)?.edge.def.name} ${e.detail ?? ''} t${e.t.toFixed(0)} v${(v.v * 3.6).toFixed(0)}`); samples.set(e.id, s); };
    return { v, car, state, ex, x: v.x, z: v.z };
  });
  for (let i = 0; i < 240 * 20; i++) {
    t.step(0.05);
    for (const r of riders) { const jump = Math.hypot(r.v.x - r.x, r.v.z - r.z); r.x = r.v.x; r.z = r.v.z; if (jump > 3) { r.ex.edge = null; r.ex.junction = null; continue; } km += jump / 1000; Object.assign(r.car, { x: r.v.x, z: r.v.z, a: r.v.a, v: r.v.v }); r.state.blink = r.v.blink; r.state.lookL = r.state.lookR = 0; r.ex.step(0.05); }
  }
  good += riders.reduce((a, r) => a + r.ex.good, 0);
}
console.log(`${km.toFixed(1)} km supervised, ${good} situations solved`);
for (const [k, n] of [...total].sort((a, b) => b[1] - a[1])) { console.log(k, n); for (const s of samples.get(k)!) console.log('   ', s); }
const sum = [...total.values()].reduce((a, b) => a + b, 0); if (sum / km > 0.35) { console.error(`too many complaints: ${(sum / km).toFixed(2)} per km`); process.exit(1); }
