/** At every signal the player stands at red for about 3 s at most, whenever he arrives. */
import { Traffic, type PlayerBody } from '../src/sim/traffic';
import { Network } from '../src/world/network';
const net = new Network(); let worst = 0; let sum = 0; let n = 0; let reds = 0;
for (const lane of net.lanes.filter((l) => !l.tram && l.to.def.kind === 'signal' && l.path.length > 60)) for (const start of [0, 5, 9, 14, 17, 21, 26, 32, 35]) {
  const b: PlayerBody = { player: true, x: 0, z: 0, a: 0, v: 11, length: 4, width: 1.8, blink: 0, wait: 0 }; const t = new Traffic(net, { cars: 0, bikes: 0, people: 0, trams: 0, seed: 1 }, b); t.signals.time = start; const arm = lane.dir === 1 ? lane.edge.armB : lane.edge.armA;
  let s = lane.stop - 50; let wait = 0; let red = false;
  for (let i = 0; i < 20 * 40; i++) { const d = lane.stop - s - 3; const st = t.signals.state(arm); if (st === 'green' && (red || d < 2)) break; if (st !== 'green') { b.v = Math.min(b.v, Math.sqrt(Math.max(0, 2 * 3 * d))); if (d < 0.2) b.v = 0; } s += b.v * 0.05; if (b.v < 0.5) { red = true; wait += 0.05; } const p = lane.path.at(s); b.x = p.x; b.z = p.z; b.a = p.a; t.step(0.05); }
  worst = Math.max(worst, wait); sum += wait; n++; if (red) reds++;
}
console.log(`${n} arrivals, ${reds} stops at red, average ${(sum / Math.max(1, reds)).toFixed(1)} s, longest ${worst.toFixed(1)} s`); if (worst > 3.2) process.exit(1);
