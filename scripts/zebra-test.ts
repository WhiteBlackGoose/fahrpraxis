/** Nobody loses points at a zebra crossing without a visible person there, also not after restarting a lesson on the same map. */
import { Traffic, type PlayerBody } from '../src/sim/traffic';
import { Network } from '../src/world/network';
import { Examiner, type DriverState } from '../src/sim/examiner';
import { Car } from '../src/sim/car';
import { carById } from '../src/sim/cars';
const net = new Network(); let passes = 0; let faults = 0; let wrong = 0; const far: string[] = [];
const zebras = net.edges.flatMap((e) => e.crossings.filter((c) => c.kind === 'zebra').map((c) => ({ e, c })));
for (let round = 0; round < 4; round++) for (const { e, c } of zebras) for (const dir of [1, -1] as const) {
  const lane = e.lanes.find((l) => l.dir === dir && !l.tram); if (!lane) continue;
  const L = e.center.length; const mid = dir === 1 ? c.s : L - c.s; const car = new Car(carById('reiher'));
  const body: PlayerBody = { player: true, x: 0, z: 0, a: 0, v: 8, length: 4.7, width: 1.8, blink: 0, wait: 0 };
  let s = Math.max(3, mid - 28); const put = () => { const p = lane.path.at(Math.min(lane.path.length, s * lane.path.length / L)); body.x = car.x = p.x; body.z = car.z = p.z; body.a = car.a = p.a; car.v = body.v; }; put();
  const t = new Traffic(net, { cars: 0, bikes: 0, people: 60, trams: 0, seed: round * 31 + passes }, body);
  const st: DriverState = { blink: 0, hazard: false, low: true, high: false, belt: true, lookL: 0, lookR: 0 }; const ex = new Examiner(net, t, car, st, { shoulder: false, dark: 0, wet: 0 });
  for (let i = 0; i < 20 * (round * 3); i++) t.step(0.05);
  ex.onFault = (f) => { if (f.id !== 'zebra') return; faults++; const near = t.people.map((p) => Math.hypot(p.x - car.x, p.z - car.z)).sort((a, b) => a - b)[0] ?? 99; if (near > 8) { wrong++; far.push(near.toFixed(0)); } };
  while (s < Math.min(L - 3, mid + 8)) { s += body.v * 0.05; put(); t.step(0.05); ex.step(0.05); }
  passes++;
}
console.log(`${passes} crossings passed, ${faults} zebra faults, ${wrong} without a visible person ${far.slice(0, 8).join(' ')}`); if (wrong) process.exit(1);
