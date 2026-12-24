// Several viewer/game screenshots in parallel tabs. Usage: node scripts/shots.mjs outdir name='query' name2='query' ...
import { launch } from './browser.mjs';
const [dir, ...jobs] = process.argv.slice(2);
const b = await launch();
await Promise.all(jobs.map(async (j) => {
  const i = j.indexOf('='); const name = j.slice(0, i); const q = j.slice(i + 1);
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  p.on('pageerror', (e) => console.log(name, 'PAGEERROR', e.message));
  p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log(name, m.text().slice(0, 300)); });
  await p.goto(`http://localhost:${process.env.PORT ?? 5199}/${q.startsWith('/') ? q.slice(1) : 'viewer.html?' + q}`);
  await p.waitForFunction(() => window.ready, null, { timeout: 60000 }).catch(() => console.log(name, 'timeout'));
  await p.waitForTimeout(300);
  console.log(name, await p.textContent('#info').catch(() => ''));
  await p.screenshot({ path: `${dir}/${name}.png` });
}));
await b.close();
