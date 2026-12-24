// Motorway hints in the running game: what is the learner told when joining, overtaking and leaving?
import { launch } from './browser.mjs';
const b = await launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); let bad = 0; p.on('pageerror', (e) => { console.log('PAGEERROR', e.message); bad++; });
await p.goto(`http://localhost:${process.env.PORT ?? 5199}/?debug`); await p.waitForFunction(() => window.game, null, { timeout: 40000 }); await p.waitForTimeout(500);
await p.getByText('Autobahn', { exact: true }).first().click(); await p.getByText('Reiher', { exact: true }).click(); await p.click('.go'); await p.waitForTimeout(500);
await p.keyboard.press('KeyU'); await p.keyboard.down('KeyS'); await p.keyboard.press('KeyT'); await p.waitForTimeout(1800); await p.keyboard.press('KeyF'); await p.waitForTimeout(200); await p.keyboard.up('KeyS'); await p.evaluate(() => { if (game.car.handbrake) game.car.toggleHandbrake(); });
const at = async (place, v, blink, look, want, cars = []) => {
  const h = await p.evaluate(async ([place, v, blink, look, cars]) => {
    const [, a, z, f, l] = /^(\w+)>(\w+)@([\d.]+)#(\d)$/.exec(place); const e = game.net.edges.find((e) => e.def.a === a && e.def.b === z); const lane = (i) => e.lanes.find((q) => q.idx === i); const s = lane(+l).path.length * +f; const q = lane(+l).path.at(s);
    const T = game.traffic; T.vehicles.length = Math.min(T.vehicles.length, 6); T.vehicles.forEach((o, i) => { const c = cars[i]; const L = c ? lane(c[0]) : game.net.edges.find((e) => e.def.a === 'G1').lanes[0]; Object.assign(o, { lane: L, conn: null, next: [], commit: null, s: c ? s + c[1] : 700, v: c ? c[2] : 20, lat: 0, latT: 0, think: 9 }); T.plan(o); T.pose(o); });
    Object.assign(game.car, { x: q.x, z: q.z, a: q.a, v }); game.state.blink = blink; game.examiner.edge = null; game.examiner.junction = null; if (look) { game.state.lookL = game.state.lookR = 0; } else { game.state.lookL = game.state.lookR = 99; }
    game.examiner.laneT = -9; await new Promise((r) => { let n = 0; const t = () => (++n > 4 ? r() : requestAnimationFrame(t)); t(); }); if (look) game.state.lookL = game.state.lookR = 0; const h = game.hint(); return h ? `${h.key}: ${h.text}` : 'nichts';
  }, [place, v, blink, look, cars]);
  const ok = h.startsWith(want); if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', place, `${Math.round(v * 3.6)} km/h ->`, h, ok ? '' : `(erwartet ${want})`);
};
await at('S1>ZS@0.5#0', 15, 0, false, 'nichts');
await at('S1>ZS@0.85#0', 15, 0, false, 'Q: Links blinken');
await at('ZS>ES@0.1#2', 15, -1, false, 'W: Halten: kräftig');
await at('ZS>ES@0.4#2', 28, -1, false, 'J: ');
await at('ZS>ES@0.5#2', 28, -1, true, 'A: ');
await at('ZS>ES@0.5#2', 28, -1, true, 'W: Lücke suchen', [[1, 1, 28]]);
await at('ZS>ES@0.88#2', 28, -1, true, 'S: Bremsen und Lücke', [[1, 1, 28]]);
await at('ES>KN@0.3#1', 30, -1, false, 'Q: Blinker ausschalten');
await at('ES>KN@0.3#1', 32, 0, false, 'Q: Links blinken', [[1, 45, 23]]);
await at('ES>KN@0.3#1', 32, 0, false, 'S: Abstand', [[1, 45, 23], [0, -4, 33]]);
await at('ES>KN@0.4#0', 32, 0, false, 'E: Rechts blinken');
await at('ES>KN@0.4#0', 32, 0, false, 'nichts', [[1, 20, 24]]);
await at('KN>XN@0.2#1', 30, 0, false, 'E: Rechts blinken');
await at('KN>XN@0.2#1', 30, 1, true, 'D: ');
await at('KN>XN@0.6#2', 30, 1, true, 'S: Jetzt bremsen');
await at('XN>A2@0.3#0', 15, 0, false, 'nichts');
await at('XN>A2@0.9#0', 12, 0, false, 'E: Rechts blinken');
await b.close(); process.exit(bad ? 1 : 0);
