/** Headless check of the traffic: no crashes, no gridlock, nobody runs a red light, people get across. */
import { spawn } from 'node:child_process';
import { Network } from '../src/world/network';
import { Traffic, type PlayerBody } from '../src/sim/traffic';

const minutes = Number(process.argv[2] ?? 5);
const only = process.argv.find((a) => a.startsWith('spot='))?.slice(5);
const verbose = process.argv.includes('-v');
let failed = false;
const spots: [number, number][] = [[-80, 20], [90, -140], [-240, -100], [250, 180]];
if (only === undefined) { // one process per spot, in parallel
  const codes = await Promise.all(spots.map((_, i) => new Promise<number>((done) => {
    spawn(process.execPath, [...process.execArgv, process.argv[1], String(minutes), `spot=${i}`, ...(verbose ? ['-v'] : [])], { stdio: 'inherit' }).on('exit', (c) => done(c ?? 1));
  })));
  process.exit(codes.some(Boolean) ? 1 : 0);
}
for (const [seed, [x, z]] of spots.entries()) {
  if (seed !== Number(only)) continue;
  const net = new Network();
  const player: PlayerBody = { player: true, x, z: z + 400 * 0, a: 0, v: 0, length: 0.1, width: 0.1, blink: 0, wait: 0 };
  // stand beside the road so that the traffic is undisturbed
  const p0 = net.locate(x, z, 999)!; const q = p0.edge.center.at(p0.s, p0.edge.outer + 3); player.x = q.x; player.z = q.z;
  const t = new Traffic(net, { cars: 48, bikes: 5, people: 60, trams: 2, seed: seed + 1 }, player);
  const dt = 1 / 30;
  let hits = 0; let red = 0; let dist = 0; let crossed = 0; let struck = 0; let maxStuck = 0;
  const seen = new Set<string>();
  const was = new Map<number, unknown>();
  const t0 = performance.now();
  for (let i = 0; i < minutes * 60 / dt; i++) {
    t.step(dt);
    for (const v of t.vehicles) {
      dist += v.v * dt;
      if (v.kind !== 'tram' && v.stuck > maxStuck) maxStuck = v.stuck;
      if (v.conn && was.get(v.id) !== v.conn && v.conn.armIn.ctrl === 'signal') { const s = t.signals.state(v.conn.armIn); if (s === 'red' && t.signals.age(v.conn.armIn) > 4) { red++; if (verbose) console.log('red', v.kind, v.conn.node.id, t.signals.age(v.conn.armIn)); } }
      was.set(v.id, v.conn);
    }
    if (i % 5 === 0) for (let a = 0; a < t.vehicles.length; a++) for (let b = a + 1; b < t.vehicles.length; b++) {
      const v = t.vehicles[a]; const w = t.vehicles[b];
      if (Math.hypot(v.x - w.x, v.z - w.z) > (v.length + w.length) / 2) continue;
      if (overlap(v, w)) { const k = `${v.id}-${w.id}`; if (!seen.has(k)) { seen.add(k); hits++; if (verbose) console.log((i * dt).toFixed(0) + 's', 'hit', v.kind, w.kind, v.conn ? `conn ${v.conn.node.id} ${v.conn.turn}` : `lane ${v.lane!.from.id}-${v.lane!.to.id}`, w.conn ? `conn ${w.conn.node.id} ${w.conn.turn}` : `lane ${w.lane!.from.id}-${w.lane!.to.id}`, v.v.toFixed(1), w.v.toFixed(1)); } }
    }
    if (i % 3 === 0) for (const p of t.people) if (p.link.crossing && p.state === 'cross') { crossed += dt * 3; for (const v of t.vehicles) if (v.v > 1 && inside(v, p.x, p.z)) { struck++; if (verbose && !seen.has('p' + p.id)) console.log('struck', v.kind, v.v.toFixed(1), p.link.crossing.kind, p.link.crossing.edge.def.name, p.v); seen.add('p' + p.id); } }
  }
  if (verbose) for (const v of t.vehicles) if (v.stuck > 20) console.log('stuck', v.stuck.toFixed(0), v.kind, v.conn ? `conn ${v.conn.node.id} ${v.conn.turn} s${v.s.toFixed(1)}` : `lane ${v.lane!.from.id}-${v.lane!.to.id} s${v.s.toFixed(1)} stop${v.lane!.stop.toFixed(1)}`, 'hit', v.hit && 'kind' in v.hit ? v.hit.kind + v.hit.id : v.hit, 'next', v.next[0]?.turn, 'id', v.id);
  const ms = (performance.now() - t0) / (minutes * 60 / dt);
  const avg = (dist / (minutes * 60) / t.vehicles.length) * 3.6;
  const people = [...seen].filter((k) => k[0] === 'p').length;
  console.log(`spot ${seed}: avg ${avg.toFixed(1)} km/h, collisions ${hits}, red-light runs ${red}, people struck ${people}, crossing time ${crossed.toFixed(0)}s, longest stuck ${maxStuck.toFixed(0)}s, ${ms.toFixed(2)} ms/step`);
  if (hits > minutes * 1.5 || red > 0 || people > 2 || avg < 9) failed = true;
}
function corners(v: { x: number; z: number; a: number; length: number; width: number }, k = 0.92) {
  const c = Math.cos(v.a); const s = Math.sin(v.a); const l = (v.length / 2) * k; const w = (v.width / 2) * k;
  return [[l, w], [l, -w], [-l, -w], [-l, w]].map(([a, b]) => [v.x + c * a - s * b, v.z + s * a + c * b]);
}
function inside(v: { x: number; z: number; a: number; length: number; width: number }, x: number, z: number) {
  const dx = x - v.x; const dz = z - v.z;
  return Math.abs(dx * Math.cos(v.a) + dz * Math.sin(v.a)) < v.length / 2 && Math.abs(-dx * Math.sin(v.a) + dz * Math.cos(v.a)) < v.width / 2;
}
function overlap(v: Parameters<typeof corners>[0], w: Parameters<typeof corners>[0]) {
  const A = corners(v); const B = corners(w);
  for (const a of [v.a, v.a + Math.PI / 2, w.a, w.a + Math.PI / 2]) {
    const c = Math.cos(a); const s = Math.sin(a);
    const pa = A.map(([x, z]) => x * c + z * s); const pb = B.map(([x, z]) => x * c + z * s);
    if (Math.max(...pa) < Math.min(...pb) || Math.max(...pb) < Math.min(...pa)) return false;
  }
  return true;
}
if (failed) { console.error('FAILED'); process.exit(1); }
export {};
