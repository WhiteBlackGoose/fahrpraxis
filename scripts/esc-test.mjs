// Real key presses: Esc pauses, Esc again resumes, also from sub-dialogs.
import { launch } from './browser.mjs';
const b = await launch(); const p = await b.newPage({ viewport: { width: 1000, height: 600 } }); await p.goto(`http://localhost:${process.env.PORT ?? 5199}/?debug`); await p.waitForFunction(() => window.game, null, { timeout: 25000 }); p.setDefaultTimeout(4000); await p.waitForTimeout(800);
const st = () => p.evaluate(() => `${game.mode}/${document.querySelector('dialog').open ? 'dialog' : 'zu'}`); const out = [];
await p.click('.go'); await p.waitForTimeout(800); out.push(['start', await st()]);
for (let i = 0; i < 4; i++) { await p.keyboard.press('Escape'); await p.waitForTimeout(400); out.push([`esc${i + 1}`, await st()]); }
await p.keyboard.press('Escape'); await p.waitForTimeout(300); await p.click('dialog [data-a=set]'); await p.keyboard.press('Escape'); await p.waitForTimeout(300); out.push(['esc in Einstellungen', await st(), await p.textContent('dialog h2')]);
await p.keyboard.press('Escape'); await p.waitForTimeout(300); out.push(['esc', await st()]); console.log(out.map((o) => o.join(' ')).join(' | ')); await b.close();
