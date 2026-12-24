/** The one-lane passage at the roadworks must keep flowing in both directions, also with the player waiting in the queue. */
import { Traffic, type PlayerBody } from '../src/sim/traffic';
import { Network } from '../src/world/network';
const net = new Network(); const lane = net.lanes.find((l) => l.works)!; const w = lane.works!; let ok = true;
for (const [seed, mode] of [[1, 'weg'], [2, 'weg'], [3, 'wartet'], [4, 'wartet']] as const) {
  const p = lane.path.at(mode === 'weg' ? 2 : w.s0 - 4); const body: PlayerBody = { player: true, x: p.x + (mode === 'weg' ? 0 : 0), z: p.z + (mode === 'weg' ? 30 : 0), a: p.a, v: 0, length: 4, width: 1.8, blink: 0, wait: 0 };
  const t = new Traffic(net, { cars: 60, bikes: 4, people: 60, trams: 0, seed }, body); const pass = [0, 0]; const was = new Map<number, number>(); const still = new Map<number, number>(); let worst = 0; let free = 0; let where = '';
  for (let i = 0; i < 240 * 20; i++) {
    t.step(0.05); const g = t.gateFor(lane.edge)!; if (!g.oncoming) free += 0.05;
    for (const v of t.vehicles) { if (v.lane?.edge !== lane.edge) { was.delete(v.id); still.delete(v.id); continue; } const mid = v.lane.dir === 1 ? w.s1 : lane.path.length - w.s0; if ((was.get(v.id) ?? 1e9) < mid && v.s >= mid) pass[v.lane.dir === 1 ? 0 : 1]++; was.set(v.id, v.s); const q = v.v < 0.2 ? (still.get(v.id) ?? 0) + 0.05 : 0; still.set(v.id, q); if (q > worst) { worst = q; where = `${v.kind} dir ${v.lane.dir} s ${v.s.toFixed(0)}`; } }
  }
  const fine = pass[1] > 5 && (mode === 'wartet' ? free > 60 : pass[0] > 5 && worst < 60); ok &&= fine; console.log(`${fine ? 'ok  ' : 'FAIL'} ${mode} seed ${seed}: durch ${pass[0]} / Gegenrichtung ${pass[1]}, längster Stillstand ${worst.toFixed(0)} s (${where}), frei ${free.toFixed(0)} von 240 s`);
}
if (!ok) process.exit(1);
