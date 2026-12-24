// Free driving: silent without a destination, map opens with M, a click picks a destination, arriving clears it.
import { launch } from './browser.mjs';
const b = await launch(); const p = await b.newPage({ viewport: { width: 1440, height: 810 } }); let bad = 0; p.on('pageerror', (e) => { console.log('PAGEERROR', e.message); bad++; });
await p.goto(`http://localhost:${process.env.PORT ?? 5199}/?debug`); await p.waitForFunction(() => window.game, null, { timeout: 40000 }); await p.waitForTimeout(600);
await p.getByText('Freie Fahrt').first().click(); await p.screenshot({ path: 'shots/free.png' }); await p.evaluate(() => { window.said = []; const s = game.sound; const o = s.say.bind(s); s.say = (id, x) => { said.push(id); o(id, x); }; }); await p.click('.go'); await p.waitForTimeout(1500);
const st = () => p.evaluate(() => ({ mode: game.mode, target: game.navi.target?.edge.def.name ?? null, said: said.join(','), rest: Math.round(game.navi.remaining) })); const check = (ok, t, x) => { console.log((ok ? 'ok   ' : 'FAIL ') + t, JSON.stringify(x)); if (!ok) bad++; };
let s = await st(); check(!s.target && !s.said, 'start: kein Ziel, keine Ansage', s);
await p.keyboard.press('KeyM'); await p.waitForTimeout(400); await p.screenshot({ path: 'shots/map0.png' }); s = await st(); check(s.mode === 'pause', 'M öffnet die Karte', s);
const r = await p.locator('dialog canvas').boundingBox(); await p.mouse.click(r.x + r.width * 0.62, r.y + r.height * 0.43); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/map1.png' }); console.log('    ', await p.locator('dialog p').textContent());
await p.click('dialog .go'); await p.waitForTimeout(300); s = await st(); check(s.mode === 'drive' && s.target && s.said === 'n_start', 'Ziel gewählt', s); await p.keyboard.press('KeyM'); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/map2.png' }); await p.keyboard.press('Escape'); await p.waitForTimeout(200); s = await st(); check(s.mode === 'drive', 'Esc schließt die Karte', s);
await p.keyboard.press('KeyM'); await p.waitForTimeout(150); await p.keyboard.press('KeyM'); await p.waitForTimeout(150); s = await st(); check(s.mode === 'drive', 'M schließt die Karte', s);
await p.evaluate(() => { const m = game.marker.position; game.car.x = m.x; game.car.z = m.z; game.car.v = 0; }); await p.waitForTimeout(1500); s = await st(); check(s.mode === 'drive' && !s.target, 'angekommen: Ziel ist weg, Fahrt geht weiter', s);
await b.close(); process.exit(bad ? 1 : 0);
