import '@fontsource/barlow-semi-condensed/500.css';
import '@fontsource/barlow-semi-condensed/600.css';
import '@fontsource/barlow-semi-condensed/700.css';
import '@fontsource-variable/inter';
import './ui/style.css';
import { Sound } from './audio/sound';
import { Game } from './game/game';
import { Input } from './game/input';
import { preload } from './models/loaded';
import { CARS, carById } from './sim/cars';
import { UI, loadSettings } from './ui/ui';
import { Network } from './world/network';
import { Town } from './world/town';

const $ = (s: string) => document.querySelector<HTMLElement>(s)!;
async function boot() {
  await Promise.all([document.fonts.load('600 20px "Barlow Semi Condensed"'), document.fonts.load('600 20px "Inter Variable"')]).catch(() => undefined);
  const models = preload(CARS.map((c) => c.id));
  const net = new Network(); const town = new Town(net);
  await town.build(async (p) => { $('#loadbar').style.width = `${Math.round((p as number) * 90)}%`; await new Promise((r) => setTimeout(r)); });
  await models; const set = loadSettings(); const sound = new Sound(); const ui = new UI($('#ui'), set, sound); const canvas = $('#view') as HTMLCanvasElement; const input = new Input(canvas);
  const game = new Game(canvas, net, town, input, sound, ui); ui.game = game; ui.build(); ui.apply();
  game.setCar(set.car, set.colors[set.car] ?? carById(set.car).colors[0].hex); ui.showMenu();
  input.onKey = (c) => { if (c === 'Tab' && game.mode === 'drive') { ui.toggleKeys(); return; } game.key(c); };
  // Esc is handled here alone: left to the browser, the key press that opens the pause dialog would close it again
  addEventListener('keydown', (e) => { if (e.code !== 'Escape') return; e.preventDefault(); if (!e.repeat) ui.escape(); }, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) ui.pause(); });
  if (location.search.includes('debug')) Object.assign(window, { game, ui });
  let last = performance.now();
  const loop = (now: number) => { requestAnimationFrame(loop); const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now; if (game.mode !== 'pause') { game.update(dt); ui.frame(); } };
  game.update(0.016); $('#loadbar').style.width = '100%'; $('#load').classList.add('gone'); requestAnimationFrame(loop);
}
boot().catch((e) => { console.error(e); $('#loadtext').textContent = 'Das Spiel konnte nicht starten. Es braucht einen Browser mit WebGL 2 und aktiver Grafikbeschleunigung.'; });
