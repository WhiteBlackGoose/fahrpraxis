// Plays the clutch lesson like a learner who follows the hints, once with a deliberate stall and a missed clutch.
import { launch } from './browser.mjs';
const b = await launch(); const p = await b.newPage({ viewport: { width: 1440, height: 810 } }); p.setDefaultTimeout(5000); p.on('pageerror', (e) => console.log('PAGEERROR', e.message));
await p.goto(`http://localhost:${process.env.PORT ?? 5199}/?debug`); await p.waitForFunction(() => window.game, null, { timeout: 25000 }); await p.waitForTimeout(800); await p.click('.go');
await p.evaluate(() => { window.__jump = 0; let x = null, z; const f = () => { const c = game.car; if (x !== null && game.mode === 'drive') window.__jump = Math.max(window.__jump, +Math.hypot(c.x - x, c.z - z).toFixed(1)); x = c.x; z = c.z; requestAnimationFrame(f); }; setTimeout(f, 500); });
const h = () => p.evaluate(() => ({ hid: document.querySelector('.hint').hidden && game.mode === 'drive', key: document.querySelector('.hint kbd').textContent, text: document.querySelector('.hint b').textContent, sub: document.querySelector('.hint span').textContent, i: game.clutch?.i, gear: game.car.gear, rpm: Math.round(game.car.rpm), v: +(game.car.v * 3.6).toFixed(0), mode: game.mode, stalls: game.clutch?.stalls, run: game.car.running, clutch: game.input.clutch, off: Math.round(Math.abs(game.car.x)) }));
const down = async (k) => p.keyboard.down(k); const up = async (k) => p.keyboard.up(k); let last = ''; let sabotage = !process.argv.includes('clean'); let shot = 0; const T = Date.now();
while (Date.now() - T < 75000) {
  const s = await h(); if (s.hid) { await p.waitForTimeout(60); continue; } if (s.mode === 'done') { console.log('FERTIG', s.stalls, 'mal abgewürgt,', Math.round((Date.now() - T) / 1000), 's'); break; }
  if (s.text !== last) { console.log(`${s.i + 1}. [${s.key}] ${s.text}  (Gang ${s.gear}, ${s.rpm}/min, ${s.v} km/h)`); last = s.text; if (s.i === 9 || s.i === 1) await p.screenshot({ path: `shots/clutch${shot++}.png` }); }
  const t = s.text;
  if (sabotage && s.i === 7) { sabotage = false; await up('ShiftLeft'); await p.waitForTimeout(400); await p.keyboard.press('Digit1'); await p.waitForTimeout(300); console.log('  ohne Kupplung:', (await h()).sub); continue; }
  if (/loslassen/.test(t) && !/^W loslassen/.test(t)) { await up('ShiftLeft'); if (/Gas|W weiter|Etwas/.test(t)) await down('KeyW'); }
  else if (/^W loslassen/.test(t)) { await up('KeyW'); await down('ShiftLeft'); }
  else if (/Dazu Kupplung/.test(t)) await down('ShiftLeft');
  else if (/bremsen|langsamer/.test(t)) { await up('KeyW'); await down('KeyS'); }
  else if (/Hochschalten/.test(t)) { await up('KeyW'); await down('ShiftLeft'); }
  else if (/Kupplung treten/.test(t)) { await up('KeyS'); await up('KeyW'); await down('ShiftLeft'); }
  else if (/^(U|T|N|1|2|3)$/.test(s.key)) { if (s.key === 'N') { await up('KeyS'); } await p.keyboard.press(/\d/.test(s.key) ? 'Digit' + s.key : 'Key' + s.key); if (s.key === 'N') { await up('ShiftLeft'); } await p.waitForTimeout(250); }
  else if (s.key === 'Leertaste') { await p.keyboard.press('Space'); await p.waitForTimeout(150); } else if (s.key === 'W') { await up('KeyS'); await down('KeyW'); }
  await p.waitForTimeout(90);
}
console.log('größter Sprung', await p.evaluate(() => window.__jump), 'm, Strecke', await p.evaluate(() => Math.round(game.car.x + 1300)), 'm');
await p.waitForTimeout(1800); await p.screenshot({ path: 'shots/clutchend.png' }); console.log(JSON.stringify(await h())); await b.close();
