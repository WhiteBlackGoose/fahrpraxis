// Every car in the real game: picture from the driver's seat, looking round, at night and from outside; frame time and errors.
import { launch } from './browser.mjs';
const b = await launch(); let bad = 0;
const run = async (id) => {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', (e) => { console.log(id, 'PAGEERROR', e.message); bad++; }); p.on('requestfailed', (r) => { console.log(id, 'FAILED', r.url()); bad++; });
  p.on('console', (m) => { if (m.type() === 'error' && !/404/.test(m.text())) { console.log(id, m.text().slice(0, 300)); bad++; } });
  await p.goto(`http://localhost:${process.env.PORT ?? 5199}/?debug`); await p.waitForFunction(() => window.game, null, { timeout: 60000 });
  await p.evaluate((c) => { game.setCar(c, '#2f6fb0'); }, id); await p.waitForFunction(() => game.hero.model, null, { timeout: 20000 }); await p.waitForTimeout(700); await p.screenshot({ path: `shots/g_${id}_menu.png` });
  await p.getByText('Freie Fahrt').first().click(); await p.click('.go'); await p.waitForTimeout(1500); await p.screenshot({ path: `shots/g_${id}_drive.png` });
  await p.keyboard.down('KeyK'); await p.waitForTimeout(900); await p.screenshot({ path: `shots/g_${id}_back.png` }); await p.keyboard.up('KeyK');
  await p.keyboard.press('KeyC'); await p.waitForTimeout(900); await p.screenshot({ path: `shots/g_${id}_out.png` }); await p.keyboard.press('KeyC');
  console.log(id, JSON.stringify(await p.evaluate(() => ({ fitted: game.hero.fitted, outside: game.hero.model.visible, calls: game.renderer.info.render.calls, tris: game.renderer.info.render.triangles })))); await p.close();
};
const ids = ['kiebitz', 'falke', 'reiher', 'bussard', 'kolibri', 'albatros']; for (let i = 0; i < 6; i += 3) await Promise.all(ids.slice(i, i + 3).map(run));
await b.close(); process.exit(bad ? 1 : 0);
