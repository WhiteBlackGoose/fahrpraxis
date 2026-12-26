// The menu: turning the car with the mouse, and changing cars on slow and broken connections (never anything but the real models).
import { launch } from './browser.mjs';
const b = await launch(); let bad = 0; const check = (ok, t, x = '') => { console.log(`${ok ? 'ok   ' : 'FAIL '}${t} ${JSON.stringify(x)}`); if (!ok) bad++; };
const url = `http://localhost:${process.env.PORT ?? 5199}/?debug`;
const open = async (setup) => { const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', (e) => check(false, 'page error', e.message)); await setup?.(p); await p.goto(url); await p.waitForFunction(() => window.game && document.querySelector('#load').classList.contains('gone'), null, { timeout: 60000 }); return p; };
const view = (p) => p.evaluate(() => { const s = game.show; const c = game.camera.position; return { yaw: s.yaw, tilt: s.tilt, zoom: s.zoom, y: c.y, d: Math.hypot(c.x - game.car.x, c.z - game.car.z) }; });
const turn = async () => {
  const p = await open(); await p.screenshot({ path: 'shots/menu0.png' }); const a = await view(p);
  await p.mouse.move(640, 240); await p.mouse.down(); await p.mouse.move(840, 300, { steps: 8 }); await p.waitForTimeout(400); const c = await view(p); await p.waitForTimeout(600); const c2 = await view(p); await p.mouse.up(); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/menu1.png' });
  check(c.yaw - a.yaw > 1.2 && c.y > a.y + 0.5, 'dragging turns and tilts', [a, c]); check(c2.yaw === c.yaw, 'stands still while held');
  await p.mouse.move(640, 300); await p.mouse.down(); await p.mouse.move(640, -400, { steps: 6 }); await p.waitForTimeout(300); const low = await view(p); await p.mouse.up(); check(low.y > 0.25, 'camera stays above the ground', low.y);
  await p.mouse.move(640, 240); for (let i = 0; i < 8; i++) await p.mouse.wheel(0, -120); await p.waitForTimeout(1200); const z = await view(p); await p.screenshot({ path: 'shots/menu2.png' }); check(z.zoom < 0.6, 'wheel zooms in', z.zoom);
  await p.mouse.move(100, 300); await p.mouse.wheel(0, 300); await p.waitForTimeout(500); check(Math.abs((await view(p)).zoom - z.zoom) < 0.06, 'wheel over the lessons does not zoom');
  const r = await view(p); await p.waitForTimeout(7500); check((await view(p)).yaw > r.yaw, 'turns by itself again');
  await p.click('.go'); await p.waitForFunction(() => game.mode === 'drive'); const s = await view(p); await p.mouse.move(640, 300); await p.mouse.down(); await p.mouse.move(800, 300, { steps: 4 }); await p.waitForTimeout(200); check((await view(p)).yaw === s.yaw && await p.evaluate(() => Math.abs(game.input.mouseYaw) > 0.1), 'in the car the mouse looks around'); await p.mouse.up(); await p.close();
};
const slow = async () => {
  const p = await open((q) => q.route(/bussard\.glb/, async (r) => { await new Promise((f) => setTimeout(f, 6000)); await r.continue(); }));
  await p.getByText('Mercedes', { exact: true }).click(); await p.waitForTimeout(200); check(await p.evaluate(() => game.hero.id === 'kiebitz' && !!game.loading), 'the present car stays until the new one is there');
  await p.click('.go'); check(await p.evaluate(() => game.mode === 'menu'), 'start waits for the car'); await p.waitForFunction(() => game.mode === 'drive', null, { timeout: 25000 }); check(await p.evaluate(() => game.hero.id === 'bussard' && game.car.spec.id === 'bussard'), 'then starts with it'); await p.close();
};
const broken = async () => {
  const p = await open((q) => q.route(/albatros\.glb/, (r) => r.abort()));
  await p.getByText('Tesla', { exact: true }).click(); await p.waitForFunction(() => !game.loading, null, { timeout: 25000 }); check(await p.evaluate(() => game.hero.id === 'kiebitz' && ui.set.car === 'kiebitz' && document.querySelector('[data-c=kiebitz]').getAttribute('aria-pressed') === 'true'), 'a car that cannot be loaded is not chosen'); await p.close();
  const q = await b.newPage(); await q.route(/kiebitz\.glb/, (r) => r.abort()); await q.goto(url); await q.waitForFunction(() => /Verbindung/.test(document.querySelector('#loadtext').textContent), null, { timeout: 60000 }); check(true, 'start without cars tells why'); await q.close();
};
await Promise.all([turn(), slow(), broken()]); await b.close(); console.log(bad ? 'FAIL' : 'ok'); process.exit(bad ? 1 : 0);
