// Really drives into the bay by obeying the parking hints with the keyboard.
import { launch } from './browser.mjs';
const b = await launch(); let bad = 0;
const run = async (car, off) => {
  const p = await b.newPage({ viewport: { width: 640, height: 400 } }); await p.goto(`http://localhost:${process.env.PORT ?? 5199}/?debug`); await p.waitForFunction(() => window.game, null, { timeout: 40000 });
  await p.evaluate(async ([car, off]) => { const g = game; await g.setCar(car, '#e2ae1f'); const M = (await import('/src/sim/missions.ts')).MISSIONS.find((m) => m.id === 'parken'); g.begin({ ...M, cars: 0, people: 0, bikes: 0 }); g.traffic.vehicles.length = 0; const c = g.car; const y = g.parkBay; c.x = y.x + Math.cos(y.a) * 6 - Math.sin(y.a) * off; c.z = y.z + Math.sin(y.a) * 6 + Math.cos(y.a) * off; c.a = y.a; g.state.belt = true; g.state.blink = 1; c.running = true; c.rpm = 900; c.handbrake = false; c.selector = 'R'; c.gear = -1; }, [car, off]);
  const held = new Set(); const set = async (want) => { for (const k of [...held]) if (!want.has(k)) { await p.keyboard.up(k); held.delete(k); } for (const k of want) if (!held.has(k)) { await p.keyboard.down(k); held.add(k); } };
  const T = Date.now(); let r; const log = [];
  while (Date.now() - T < 60000) {
    r = await p.evaluate(() => { const g = game; const h = g.mode === 'drive' ? g.hint() : null; const q = g.bayPose(); return { m: g.mode, k: h?.key, t: h?.text, v: Math.abs(g.car.v), q: [q.u, q.w, q.ang].map((x) => +x.toFixed(2)), f: g.examiner.entries.map((e) => e.id) }; });
    if (r.m !== 'drive') break; if (log.at(-1)?.t !== r.t) log.push({ t: r.t, q: r.q.join(' ') });
    const w = new Set(); const slow = r.v > 0.9;
    if (r.k === 'P' || r.k === 'F' || r.k === 'R') { await set(new Set(['KeyS'])); await p.waitForTimeout(300); await p.keyboard.press('Key' + r.k); await p.waitForTimeout(150); continue; }
    if (r.k === 'S') w.add(/zurück/.test(r.t) && !slow ? 'none' : 'KeyS'); if (r.k === 'D') w.add('KeyD'); if (r.k === 'A') w.add('KeyA'); if (r.k === 'W' && r.v < 0.6) w.add('KeyW'); if (slow) w.add('KeyS'); w.delete('none'); await set(w); await p.waitForTimeout(40);
  }
  console.log(`== ${car} ${off}: ${r.m} nach ${Math.round((Date.now() - T) / 1000)} s, Lage ${r.q}, Fehler ${r.f}\n  ` + log.slice(0, 16).map((l) => `${l.t} (${l.q})`).join('\n  ')); if (r.m !== 'done') bad++; await p.close();
};
await Promise.all([run('reiher', -2.4), run('kolibri', -2.7), run('albatros', -2.5), run('bussard', -2.8)]); await b.close(); console.log(bad ? 'FAIL' : 'ok'); process.exit(bad ? 1 : 0);
