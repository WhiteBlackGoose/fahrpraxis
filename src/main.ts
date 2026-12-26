import '@fontsource/barlow-semi-condensed/500.css';
import '@fontsource/barlow-semi-condensed/600.css';
import '@fontsource/barlow-semi-condensed/700.css';
import '@fontsource-variable/inter';
import './ui/style.css';
import { Sound } from './audio/sound';
import { Game } from './game/game';
import { Input } from './game/input';
import { loadModel } from './models/loaded';
import { CARS, carById } from './sim/cars';
import { UI, loadSettings } from './ui/ui';
import { Network } from './world/network';
import { Town } from './world/town';

const $ = (s: string) => document.querySelector<HTMLElement>(s)!;
async function boot() {
  await Promise.all([document.fonts.load('600 20px "Barlow Semi Condensed"'), document.fonts.load('600 20px "Inter Variable"')]).catch(() => undefined);
  const set = loadSettings(); if (!CARS.some((c) => c.id === set.car)) set.car = CARS[0].id;
  const ids = CARS.map((c) => c.id); const cars = Promise.all([loadModel(set.car), ...ids.map((id) => loadModel(id, true))]); cars.catch(() => undefined);
  const net = new Network(); const town = new Town(net);
  await town.build(async (p) => { $('#loadbar').style.width = `${Math.round((p as number) * 90)}%`; await new Promise((r) => setTimeout(r)); });
  $('#loadtext').textContent = 'Autos werden vorgefahren'; await cars; const sound = new Sound(); const ui = new UI($('#ui'), set, sound); const canvas = $('#view') as HTMLCanvasElement; const input = new Input(canvas);
  const game = new Game(canvas, net, town, input, sound, ui, set.car, set.colors[set.car] ?? carById(set.car).colors[0].hex); ui.game = game; ui.build(); ui.apply();
  ui.showMenu();
  input.onKey = (c) => { if (c === 'Tab' && game.mode === 'drive') { ui.toggleKeys(); return; } game.key(c); };
  // Esc is handled here alone: left to the browser, the key press that opens the pause dialog would close it again
  addEventListener('keydown', (e) => { if (e.code !== 'Escape') return; e.preventDefault(); if (!e.repeat) ui.escape(); }, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) ui.pause(); });
  if (location.search.includes('debug')) Object.assign(window, { game, ui });
  let last = performance.now();
  const loop = (now: number) => { requestAnimationFrame(loop); const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now; if (game.mode !== 'pause') { game.update(dt); ui.frame(); } };
  game.update(0.016); $('#loadbar').style.width = '100%'; $('#load').classList.add('gone'); requestAnimationFrame(loop);
  for (const id of ids) await loadModel(id).catch(() => undefined); // the other cars, one by one in the background
}
boot().catch((e) => { console.error(e); $('#loadtext').textContent = /Automodell/.test(String(e)) ? 'Die Autos konnten nicht geladen werden. Prüf deine Verbindung und lade die Seite neu.' : 'Das Spiel konnte nicht starten. Es braucht einen Browser mit WebGL 2 und aktiver Grafikbeschleunigung.'; });
