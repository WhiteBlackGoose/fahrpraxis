// Opens the real game and takes pictures. Usage: node scripts/play.mjs outdir name='js run in page' ...
import { launch } from './browser.mjs';
const [dir, ...jobs] = process.argv.slice(2);
const b = await launch();
const run = async (j) => {
  const i = j.indexOf('='); const name = j.slice(0, i); const js = j.slice(i + 1);
  const p = await b.newPage({ viewport: { width: Number(process.env.W ?? 1440), height: Number(process.env.H ?? 810) } });
  p.on('pageerror', (e) => console.log(name, 'PAGEERROR', e.stack?.slice(0, 500)));
  p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log(name, m.text().slice(0, 300)); });
  await p.goto(`http://localhost:${process.env.PORT ?? 5199}/${process.env.BASE ?? ''}?debug`);
  await p.waitForFunction(() => window.game, null, { timeout: 25000 }); await p.waitForTimeout(1500);
  const r = await p.evaluate(`(async()=>{ const wait=(s)=>new Promise(r=>setTimeout(r,s*1000)); const key=(c)=>game.key(c); const go=(l,c)=>{ if(c){ui.set.car=c;void game.setCar(c,game.color);} ui.set.lesson=l; ui.start(); }; const hold=(c)=>game.input.down.add(c); const free=(c)=>game.input.down.delete(c); ${js} })()`).catch((e) => 'ERR ' + e.message.slice(0, 400));
  await p.screenshot({ path: `${dir}/${name}.png` }); console.log(name, r === undefined ? '' : JSON.stringify(r)); await p.close();
};
await Promise.all(jobs.map(run));
await b.close();
