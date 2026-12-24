/** Nobody may stand on a crossing for ever, whatever the player's car does there. */
import { Traffic, type PlayerBody } from '../src/sim/traffic';
import { Network } from '../src/world/network';
const net = new Network(); let bad = 0; let checked = 0; let longest = 0; const why = new Map<string, number>();
const zebras = net.edges.flatMap((e) => e.crossings.map((c) => ({ e, c }))).filter((q) => q.c.kind === 'zebra');
// stand before, with the nose on, and right across the zebra crossing
for (const [k, off] of [-0.4, 0.4, 2.0, 4.0].entries()) for (const z of zebras.filter((_, i) => i % 4 === k)) {
  const { e, c } = z; const lane = e.lanes.find((l) => !l.tram)!; const cs = lane.dir === 1 ? c.s : e.center.length - c.s; const s = cs - c.width / 2 + off - 2; const p = lane.path.at(Math.max(0.5, s));
  const body: PlayerBody = { player: true, x: p.x, z: p.z, a: p.a, v: 0, length: 4, width: 1.8, blink: 0, wait: 0 };
  const t = new Traffic(net, { cars: 35, bikes: 2, people: 80, trams: 0, seed: 40 + checked }, body); for (const q of net.edges) for (const x of q.crossings) for (const u of x.users) if (!(t.people as unknown[]).includes(u)) { bad++; why.set('Geist', (why.get('Geist') ?? 0) + 1); }
  const still = new Map<number, { x: number; z: number; t: number }>(); const cars = new Map<number, number>();
  for (let i = 0; i < 70 * 20; i++) { t.step(0.05); for (const q of t.people) { if (q.state !== 'cross' || !q.link.crossing) { still.delete(q.id); continue; } const w = still.get(q.id); if (!w || Math.hypot(w.x - q.x, w.z - q.z) > 0.25) still.set(q.id, { x: q.x, z: q.z, t: 0 }); else { w.t += 0.05; longest = Math.max(longest, w.t); if (Math.abs(w.t - 12) < 0.026) { bad++; const key = `${q.link.crossing.kind} ${Math.hypot(q.x - body.x, q.z - body.z) < 6 ? 'Spieler' : 'KI-Auto'}`; why.set(key, (why.get(key) ?? 0) + 1); } } } void cars; }
  checked++;
}
console.log(`${checked} crossings, stuck pedestrians ${bad}, longest stand ${longest.toFixed(0)} s`, Object.fromEntries(why)); if (bad) process.exit(1);
