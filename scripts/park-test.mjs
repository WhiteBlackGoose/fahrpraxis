// Parks by following the hints on screen, with a manual, an automatic and an electric car; once with a stalled engine.
import { launch } from './browser.mjs';
const b = await launch(); let bad = 0;
const run = async (car, stall) => {
  const p = await b.newPage({ viewport: { width: 1000, height: 600 } }); p.on('pageerror', (e) => { console.log('PAGEERROR', e.message); bad++; });
  await p.goto(`http://localhost:${process.env.PORT ?? 5199}/?debug`); await p.waitForFunction(() => window.game, null, { timeout: 40000 });
  await p.evaluate(async (car) => { const g = game; await g.setCar(car, '#e2ae1f'); g.opt.shoulder = false; }, car);
  const r = await p.evaluate(async ([car, stall]) => {
    const g = game; const M = (await import('/src/sim/missions.ts')).MISSIONS.find((m) => m.id === 'parken'); g.begin(M); const c = g.car; const bay = g.parkBay; const out = []; const man = c.spec.drive === 'manual';
    const put = (u, w, ang) => { c.x = bay.x + Math.cos(bay.a) * u - Math.sin(bay.a) * w; c.z = bay.z + Math.sin(bay.a) * u + Math.cos(bay.a) * w; c.a = bay.a + ang; c.v = 0; c.steer = 0; };
    g.state.belt = true; c.running = true; c.handbrake = false; const wait = (ms) => new Promise((f) => setTimeout(f, ms)); const say = (n) => { const h = g.hint(); out.push(`${n}: ${h ? `[${h.key}] ${h.text}` : '-'}`); };
    put(-10, -2.6, 0); say('davor'); g.state.blink = 1; say('blinkt'); put(6, -2.6, 0); say('vorn');
    if (man) c.gear = -1; else { c.selector = 'R'; c.gear = -1; } say('R drin'); put(4.8, -2.5, 0); say('einlenken'); put(2, -0.9, -0.6); say('gegenlenken'); put(0.2, 0.1, 0.02); say('steht');
    if (stall) { c.running = false; c.rpm = 0; if (man) c.gear = 0; say('Motor aus'); } await wait(900); out.push(`noch offen: ${g.mode}`); if (man) c.handbrake = true; else { c.selector = 'P'; } const t0 = performance.now(); while (g.mode === 'drive' && performance.now() - t0 < 25000) await wait(100); out.push(`fertig nach ${Math.round(performance.now() - t0)} ms`); out.push(`Ende: ${g.mode}`); return out;
  }, [car, stall]);
  console.log(`== ${car}${stall ? ' (Motor aus)' : ''}\n  ` + r.join('\n  ')); if (!r.at(-1).includes('done') || !r.some((x) => /steht: .*(Handbremse anziehen|P einlegen)/.test(x)) || !r.includes('noch offen: drive')) bad++; await p.close();
};
await Promise.all([run('kiebitz', true), run('reiher', false), run('kolibri', false)]); await b.close(); console.log(bad ? 'FAIL' : 'ok'); process.exit(bad ? 1 : 0);
