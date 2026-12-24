// Pictures of the motorway lesson in the running game: places given as "A>B@0.5#lane".
import { launch } from './browser.mjs';
const b = await launch(); const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', (e) => console.log('PAGEERROR', e.message));
await p.goto(`http://localhost:${process.env.PORT ?? 5199}/?debug`); await p.waitForFunction(() => window.game, null, { timeout: 40000 }); await p.waitForTimeout(500);
await p.getByText('Autobahn', { exact: true }).first().click(); await p.screenshot({ path: 'shots/bab_menu.png' }); await p.getByText('Reiher', { exact: true }).click(); await p.click('.go'); await p.waitForTimeout(500); await p.keyboard.press('KeyU'); await p.keyboard.down('KeyS'); await p.keyboard.press('KeyT'); await p.waitForTimeout(1800); await p.keyboard.press('KeyF'); await p.waitForTimeout(200); await p.keyboard.up('KeyS'); await p.evaluate(() => { if (game.car.handbrake) game.car.toggleHandbrake(); }); await p.waitForTimeout(800);
const at = process.argv.slice(2); let i = 0;
for (const c of at) {
  await p.evaluate((c) => { const [, a, z, f, l] = /^(\w+)>(\w+)@([\d.]+)#(\d)$/.exec(c); const e = game.net.edges.find((e) => e.def.a === a && e.def.b === z); const k = e.lanes.find((q) => q.idx === Number(l)); const q = k.path.at(k.path.length * Number(f)); Object.assign(game.car, { x: q.x, z: q.z, a: q.a, v: e.def.cls === 'bahn' ? 30 : 14 });  }, c);
  await p.waitForTimeout(700); await p.screenshot({ path: `shots/bab${i++}.png` });
}
await p.keyboard.press('KeyM'); await p.waitForTimeout(300); await p.mouse.move(640, 300); for (let k = 0; k < 6; k++) await p.mouse.wheel(0, 200); await p.waitForTimeout(300); await p.screenshot({ path: 'shots/bab_map.png' });
console.log(await p.evaluate(() => ({ calls: game.renderer?.info.render.calls, tris: game.renderer?.info.render.triangles })));
await b.close();
