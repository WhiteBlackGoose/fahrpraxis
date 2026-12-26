import { signImage, type SignId } from '../gfx/signs';
import type { Game, GameUI, Result } from '../game/game';
import type { Sound } from '../audio/sound';
import { CARS, carById, type CarId } from '../sim/cars';
import { FAULTS } from '../sim/catalog';
import type { Entry } from '../sim/examiner';
import { MISSIONS } from '../sim/missions';
import { drawClutch } from '../game/clutch';
import { drawTownMap, gearText, metres, turnArrow, type MapView } from './dash';
import { spotPose, type Spot } from '../sim/navi';

export interface Settings { car: CarId; colors: Partial<Record<CarId, string>>; lesson: string; best: Record<string, number>; volume: number; voice: number; engine: number; quality: 0 | 1 | 2; autoClutch: boolean; shoulder: boolean; coach: boolean; mouseSteer: boolean; hints: boolean; keys: boolean; dark: number; wet: number; density: number; naviVoice: boolean; rules: number }
const KEY = 'fahrpraxis';
export function loadSettings(): Settings {
  const d: Settings = { car: 'kiebitz', colors: {}, lesson: 'schalten', best: {}, volume: 0.9, voice: 1, engine: 0.8, quality: 1, autoClutch: false, shoulder: true, coach: true, mouseSteer: false, hints: true, keys: true, dark: 0, wet: 0, density: 1, naviVoice: true, rules: 1 };
  try { Object.assign(d, JSON.parse(localStorage.getItem(KEY) ?? '{}')); } catch { /* private mode or damaged data: defaults */ }
  if (!CARS.some((c) => c.id === d.car)) d.car = 'kiebitz'; if (!MISSIONS.some((m) => m.id === d.lesson)) d.lesson = 'start';
  return d;
}
const el = <T extends HTMLElement = HTMLElement>(html: string): T => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild as T; };
const euro = (n: number) => `${n} €`; const time = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const pts = (n: number) => `${n} ${n === 1 ? 'Punkt' : 'Punkte'}`;

const HELP = `<h2>Steuerung</h2><div class="keys"><div><h3>Fahren</h3>
<p>Gas (sanft) <kbd>W</kbd></p><p>Vollgas <kbd>V</kbd></p><p>Bremse <kbd>S</kbd></p><p>Lenken <span><kbd>A</kbd> <kbd>D</kbd></span></p><p>Motor an/aus <kbd>T</kbd></p><p>Gurt <kbd>U</kbd></p><p>Handbremse <kbd>Leertaste</kbd></p><p>Hupe <kbd>H</kbd></p>
<h3>Schaltwagen</h3><p>Kupplung treten <kbd>Umschalt links</kbd></p><p>Gang wählen <span><kbd>1</kbd> bis <kbd>6</kbd></span></p><p>Leerlauf <kbd>N</kbd></p><p>Rückwärtsgang <kbd>R</kbd></p><p>Hoch / runter <span><kbd>Bild↑</kbd> <kbd>Bild↓</kbd></span></p>
<h3>Automatik und Elektro</h3><p>Vorwärts (D) <kbd>F</kbd></p><p>Rückwärts <kbd>R</kbd></p><p>Neutral <kbd>N</kbd></p><p>Parken <kbd>P</kbd></p></div><div>
<h3>Umsehen</h3><p>Links / rechts (Schulterblick) <span><kbd>J</kbd> <kbd>L</kbd></span></p><p>Innenspiegel <kbd>I</kbd></p><p>Nach hinten <kbd>K</kbd></p><p>Frei umsehen <kbd>Maus ziehen</kbd></p><p>Außenkamera <kbd>C</kbd></p>
<h3>Licht und Sicht</h3><p>Blinker links / rechts <span><kbd>Q</kbd> <kbd>E</kbd></span></p><p>Warnblinker <kbd>X</kbd></p><p>Abblendlicht <kbd>B</kbd></p><p>Fernlicht <kbd>G</kbd></p><p>Scheibenwischer <kbd>O</kbd></p>
<h3>Sonstiges</h3><p>Karte <kbd>M</kbd></p><p>Navi-Zoom <kbd>,</kbd></p><p>Zurück auf die Straße <kbd>Rücktaste</kbd></p><p>Tastenübersicht <kbd>Tab</kbd></p><p>Pause <kbd>Esc</kbd></p></div></div>
<h3 style="margin-top:1rem">Anfahren mit Kupplung</h3><p style="line-height:1.4">Umschalt halten, <kbd>1</kbd> drücken, Handbremse lösen, etwas Gas geben und Umschalt loslassen. Der Fuß geht am Schleifpunkt von allein langsamer hoch. Zum Schalten: Gas weg, Umschalt halten, nächster Gang, loslassen. Ein Gamepad funktioniert auch. Meldet sich Windows mit der Einrastfunktion, nimm statt Umschalt die Taste <kbd>&lt;</kbd>.</p>`;

export class UI implements GameUI {
  game!: Game;
  private menu: HTMLElement; private hud: HTMLElement; private toasts!: HTMLElement; private faultEls = new Map<Entry, HTMLElement>(); private signs = new Map<string, string>(); private lastGuide = ''; private lastHint = ''; private lastLimit = -1; private hintAt = 0; private discs = { a: 0, b: 0 }; private discT = 0; private dlg: HTMLDialogElement;
  private detail!: HTMLElement; private garage!: HTMLElement; private list!: HTMLElement;
  constructor(root: HTMLElement, public set: Settings, private sound: Sound) {
    this.menu = el('<main class="menu" hidden></main>'); this.hud = el('<div class="hud" hidden></div>'); this.dlg = el<HTMLDialogElement>('<dialog></dialog>'); root.append(this.menu, this.hud, this.dlg);
    this.dlg.addEventListener('keydown', (e) => { if (e.code === 'KeyM' && !e.repeat && this.dlg.classList.contains('map')) { e.stopPropagation(); this.back(); } });
    this.dlg.addEventListener('cancel', (e) => { e.preventDefault(); this.back(); });
    root.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('button')) this.sound.click(); });
  }
  private back: () => void = () => this.dlg.close();
  escape() { if (this.dlg.open) this.back(); else this.pause(); }
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.set)); } catch { /* storage unavailable */ } }
  sign(id: SignId) { let s = this.signs.get(id); if (!s) { s = signImage(id, 128); this.signs.set(id, s); } return s; }
  apply() { const { set, game } = this; Object.assign(game.opt, { shoulder: set.shoulder, autoClutch: set.autoClutch, coach: set.coach, mouseSteer: set.mouseSteer, hints: set.hints, dark: set.dark, wet: set.wet, density: set.density, naviVoice: set.naviVoice, rules: set.rules }); game.input.mouseSteer = set.mouseSteer; if (game.opt.quality !== set.quality) { game.opt.quality = set.quality; game.resize(); } this.sound.setMix({ master: set.volume, voice: set.voice, engine: set.engine, world: set.engine }); this.save(); }

  // ------------------------------------------------------------ menu
  build() {
    this.menu.append(el('<header><h1 class="ort"><b>Fahrpraxis</b><span>Stadt Gänsefurt</span></h1><div><button class="btn" data-a="help">Steuerung</button><button class="btn" data-a="set">Einstellungen</button></div></header>'));
    this.list = el('<nav class="lessons panel" aria-label="Lektionen"></nav>'); this.garage = el('<section class="garage panel" aria-label="Auto wählen"></section>'); this.detail = el('<section class="detail panel"></section>'); this.menu.append(this.list, this.garage, this.detail);
    this.menu.querySelector('[data-a=help]')!.addEventListener('click', () => this.open(HELP)); this.menu.querySelector('[data-a=set]')!.addEventListener('click', () => this.settings());
    this.hud.innerHTML = '<div class="where"><img alt="" hidden><div><b></b><span></span></div></div><div class="guide" hidden><canvas width="104" height="104"></canvas><div><b></b><span></span></div></div><div class="hint" hidden><kbd></kbd><div><b></b><span></span></div><em></em></div><canvas class="clutch" width="600" height="452" hidden></canvas><aside class="keymap" aria-label="Tasten"></aside><div class="big" hidden></div><div class="toasts" role="status"></div><div class="feet"></div><div class="speed" hidden><span></span><small>km/h</small></div><div class="tools"><button class="btn" data-a="keys">Tasten (Tab)</button><button class="btn" data-a="pause">Pause (Esc)</button></div>';
    this.toasts = this.hud.querySelector('.toasts')!; this.hud.querySelector('[data-a=keys]')!.addEventListener('click', (e) => { (e.currentTarget as HTMLElement).blur(); this.toggleKeys(); }); this.hud.querySelector('[data-a=pause]')!.addEventListener('click', () => this.pause());
  }
  showMenu() { this.hud.hidden = true; this.menu.hidden = false; if (this.dlg.open) this.dlg.close(); this.renderList(); this.renderGarage(); this.renderDetail(); }
  private renderList() {
    const man = carById(this.set.car).drive === 'manual'; if (!man && MISSIONS.find((m) => m.id === this.set.lesson)?.manual) this.set.lesson = 'start';
    this.list.replaceChildren(...MISSIONS.filter((m) => man || !m.manual).map((m) => { const best = this.set.best[m.id]; const b = el(`<button aria-pressed="${m.id === this.set.lesson}"><img alt="" src="${this.sign(m.signs[0])}"><span>${m.title}</span><small>${best === undefined ? '' : best === 0 ? '<span class="ok">fehlerfrei</span>' : `<span class="ok">geschafft</span><br>${pts(best)}`}</small></button>`); b.addEventListener('click', () => { this.set.lesson = m.id; this.save(); for (const x of this.list.children) x.setAttribute('aria-pressed', String(x === b)); this.renderDetail(); }); return b; }));
  }
  private renderDetail() {
    const m = MISSIONS.find((q) => q.id === this.set.lesson)!; const touch = matchMedia('(pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches;
    this.detail.innerHTML = `<div class="signs">${m.signs.map((s) => `<img alt="" src="${this.sign(s)}">`).join('')}</div><h2>${m.title}</h2><p>${m.brief}</p>${m.special === 'free' ? '<div class="free"></div>' : `<ul>${m.learn.map((l) => `<li>${l}</li>`).join('')}</ul>`}${touch ? '<p><b>Zum Fahren brauchst du eine Tastatur oder ein Gamepad.</b></p>' : ''}<button class="go">Einsteigen</button>`;
    const f = this.detail.querySelector('.free');
    if (f) f.append(this.choice('Tageszeit', [['Tag', 0], ['Abend', 0.45], ['Nacht', 1]], 'dark'), this.choice('Wetter', [['Trocken', 0], ['Leichter Regen', 0.5], ['Regen', 1]], 'wet'), this.choice('Verkehr', [['Wenig', 0.4], ['Normal', 1], ['Viel', 1.5]], 'density'), this.choice('Verstöße', [['Still anzeigen', 1], ['Nicht zählen', 0]], 'rules'));
    this.detail.querySelector('.go')!.addEventListener('click', () => this.start());
  }
  private choice(label: string, opts: [string, number][], key: 'dark' | 'wet' | 'density' | 'quality' | 'rules') { const r = el(`<label class="row"><span>${label}</span><select>${opts.map(([t, v]) => `<option value="${v}" ${this.set[key] === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`); r.querySelector('select')!.addEventListener('change', (e) => { (this.set[key] as number) = Number((e.target as HTMLSelectElement).value); this.apply(); }); return r; }
  private renderGarage() {
    const { set } = this; const c = carById(set.car); const col = set.colors[c.id] ?? c.colors[0].hex; const g: [string, string][] = [['manual', 'Schaltgetriebe'], ['auto', 'Automatik'], ['ev', 'Elektro']]; const named = c.colors.find((q) => q.hex === col);
    this.garage.innerHTML = `<div class="tabs">${g.map(([d, t]) => `<div><span>${t}</span>${CARS.filter((q) => q.drive === d).map((q) => `<button data-c="${q.id}" aria-pressed="${q.id === c.id}">${q.name.split(' ')[0]}</button>`).join('')}</div>`).join('')}</div><div class="about"><p>${c.claim}</p><b>${c.name}<br>${c.ps} PS, ${c.fuel}</b></div><div class="paint">${c.colors.map((q) => `<button data-h="${q.hex}" style="background:${q.hex}" title="${q.name}" aria-label="${q.name}" aria-pressed="${q.hex === col}"></button>`).join('')}<label title="Eigene Farbe" aria-pressed="${!named}"><input type="color" aria-label="Eigene Farbe" value="${col}"></label><span>${named?.name ?? 'Eigene Farbe'}</span></div>`;
    this.garage.querySelectorAll<HTMLElement>('[data-c]').forEach((b) => b.addEventListener('click', () => { set.car = b.dataset.c as CarId; this.save(); const all = () => { this.renderGarage(); this.renderList(); this.renderDetail(); }; const p = this.game.setCar(set.car, set.colors[set.car] ?? carById(set.car).colors[0].hex); all(); void p.then((ok) => { if (ok) return; set.car = this.game.carId; this.save(); all(); }); }));
    const paint = (h: string) => { set.colors[c.id] = h; this.save(); this.game.setColor(h); };
    this.garage.querySelectorAll<HTMLElement>('[data-h]').forEach((b) => b.addEventListener('click', () => { paint(b.dataset.h!); this.renderGarage(); }));
    const inp = this.garage.querySelector('input')!; inp.addEventListener('input', () => paint(inp.value)); inp.addEventListener('change', () => this.renderGarage());
  }
  start() {
    const w = this.game.loading; if (w) { const go = this.detail.querySelector<HTMLButtonElement>('.go'); if (go) { go.disabled = true; go.textContent = 'Auto kommt …'; } void w.then((ok) => { this.renderDetail(); if (ok) this.start(); }); return; }
    void this.sound.start().catch(() => { /* no audio device: play silently */ }); this.apply(); this.sound.hush(); (document.activeElement as HTMLElement | null)?.blur(); this.menu.hidden = true; if (this.dlg.open) this.dlg.close(); this.hud.hidden = false; this.toasts.replaceChildren(); this.faultEls.clear(); this.lastGuide = this.lastHint = ''; this.lastLimit = -1;
    const m = MISSIONS.find((q) => q.id === this.set.lesson)!; const man = this.game.car.spec.drive === 'manual'; const auto = this.game.car.spec.drive === 'auto';
    this.hud.querySelector('.feet')!.innerHTML = `<div class="g"><span></span>${man ? '<small>Gang</small>' : '<small><kbd>F</kbd> vor<br><kbd>R</kbd> zurück</small>'}</div>${man ? '<div class="c"><i><em></em></i>Kuppl.<br><kbd>Umschalt</kbd></div>' : ''}<div class="b"><i><em></em></i>Bremse<br><kbd>S</kbd></div><div class="a"><i><em></em></i>${auto || man ? 'Gas' : 'Strom'}<br><kbd>W</kbd></div>`;
    this.buildKeys(); this.game.begin(m); this.hud.querySelector<HTMLElement>('.clutch')!.hidden = !this.game.clutch; this.hud.classList.toggle('lesson', !!this.game.clutch);
  }

  /** Key overview beside the road; caps light up while pressed. */
  private caps: [HTMLElement, string[]][] = [];
  private buildKeys() {
    const man = this.game.car.spec.drive === 'manual'; const S = 'ShiftLeft';
    const rows: ([string, [string, ...string[]][]] | string)[] = [
      'Fahren', ['Gas', [['W', 'KeyW', 'ArrowUp']]], ['Vollgas', [['V', 'KeyV']]], ['Bremse', [['S', 'KeyS', 'ArrowDown']]], ['Lenken', [['A', 'KeyA', 'ArrowLeft'], ['D', 'KeyD', 'ArrowRight']]],
      ...(man ? [['Kupplung', [['Umschalt', S]]], ['Gänge', [['1', 'Digit1'], ['bis', ''], [String(this.game.car.spec.ratios.length), 'Digit5', 'Digit6']]], ['Leerlauf, rückwärts', [['N', 'KeyN'], ['R', 'KeyR']]]] as [string, [string, ...string[]][]][] : [['Vorwärts (D)', [['F', 'KeyF']]], ['Rückwärts (R)', [['R', 'KeyR']]], ['Parken, neutral', [['P', 'KeyP'], ['N', 'KeyN']]]] as [string, [string, ...string[]][]][]),
      ['Handbremse', [['Leer', 'Space']]], ['Motor, Gurt', [['T', 'KeyT'], ['U', 'KeyU']]],
      ['Karte', [['M', 'KeyM']]],
      'Schauen (halten)', ['Links, rechts', [['J', 'KeyJ'], ['L', 'KeyL']]], ['Innenspiegel', [['I', 'KeyI']]], ['Nach hinten', [['K', 'KeyK']]],
      'Signale', ['Blinker links, rechts', [['Q', 'KeyQ'], ['E', 'KeyE']]], ['Licht, Fernlicht', [['B', 'KeyB'], ['G', 'KeyG']]], ['Wischer, Hupe', [['O', 'KeyO'], ['H', 'KeyH']]],
    ];
    const box = this.hud.querySelector<HTMLElement>('.keymap')!; box.replaceChildren(); this.caps = [];
    for (const r of rows) { if (typeof r === 'string') { box.append(el(`<h3>${r}</h3>`)); continue; } const p = el(`<p><span>${r[0]}</span><i></i></p>`); for (const [t, ...codes] of r[1]) { const k = el(codes[0] ? `<kbd>${t}</kbd>` : `<small>${t}</small>`); p.lastElementChild!.append(k); this.caps.push([k, codes]); } box.append(p); }
    box.hidden = !this.set.keys;
  }
  toggleKeys() { this.set.keys = !this.set.keys; this.hud.querySelector<HTMLElement>('.keymap')!.hidden = !this.set.keys; this.save(); }

  // ------------------------------------------------------------ dialogs
  open(html: string, onBack?: () => void) { this.dlg.innerHTML = html + '<div class="foot"><button class="btn" data-a="close">Schließen</button></div>'; this.back = onBack ?? (() => this.dlg.close()); this.dlg.querySelector('[data-a=close]')!.addEventListener('click', () => this.back()); if (!this.dlg.open) this.dlg.showModal(); this.dlg.scrollTop = 0; }
  settings(onBack?: () => void) {
    this.open('<h2>Einstellungen</h2><div class="list"></div>', onBack); const l = this.dlg.querySelector('.list')!; const { set } = this;
    const range = (t: string, k: 'volume' | 'voice' | 'engine') => { const r = el(`<label class="row"><span>${t}</span><input type="range" min="0" max="1" step="0.05" value="${set[k]}"></label>`); r.querySelector('input')!.addEventListener('input', (e) => { set[k] = Number((e.target as HTMLInputElement).value); this.apply(); }); return r; };
    const check = (t: string, s: string, k: 'autoClutch' | 'shoulder' | 'coach' | 'mouseSteer' | 'hints') => { const r = el(`<label class="row"><span>${t}<small>${s}</small></span><input type="checkbox" ${set[k] ? 'checked' : ''}></label>`); r.querySelector('input')!.addEventListener('change', (e) => { set[k] = (e.target as HTMLInputElement).checked; this.apply(); }); return r; };
    l.append(range('Gesamtlautstärke', 'volume'), range('Motor und Umgebung', 'engine'), range('Navi und Fahrlehrer', 'voice'), this.choice('Grafik', [['Schnell', 0], ['Normal', 1], ['Schön', 2]], 'quality'),
      check('Tasten-Hinweise', 'Zeigt rechtzeitig, welche Taste du brauchst, und die Einführung in der ersten Lektion', 'hints'), check('Fahrlehrer spricht', 'Erklärt Fehler und gibt Tipps', 'coach'), check('Schulterblick prüfen', 'Vor Abbiegen und Spurwechsel mit J oder L zur Seite schauen', 'shoulder'), check('Kupplungshilfe', 'Schaltwagen: Gänge selbst wählen, die Kupplung tritt sich von allein', 'autoClutch'), check('Lenken mit der Maus', 'Mausposition links oder rechts der Mitte lenkt', 'mouseSteer'));
    l.after(el('<p class="credits">Automodelle: <a href="https://sketchfab.com/3d-models/renault-logan-2004-e4f9463f6e004b90bb977d12f6375b9c" target="_blank" rel="noopener">Denis Petrushin</a> (Renault Logan), <a href="https://sketchfab.com/3d-models/low-poly-car-bmw-e30-1985-white-9dea494b447e442fafbddfc7eccbf158" target="_blank" rel="noopener">tedpermana</a> (BMW M3 E30), <a href="https://sketchfab.com/3d-models/audi-a4-b55-avant-2f6aea1435bd4ad093146c019c8e0fb6" target="_blank" rel="noopener">Tomaso</a> (Audi A4 Avant), <a href="https://sketchfab.com/3d-models/mercedes-e-class-w212-119c5e10733142b197aa53b86f6aeb04" target="_blank" rel="noopener">Peter_D</a> (Mercedes E 350), <a href="https://sketchfab.com/3d-models/smart-fortwo-w451-low-poly-model-25c6874d173a4f6ca63e150bbd505686" target="_blank" rel="noopener">Daniel Zhabotinsky</a> (Smart fortwo), <a href="https://sketchfab.com/3d-models/tesla-m3-model-3a602469d7874d1397efa67182198705" target="_blank" rel="noopener">wintrez</a> (Tesla Model 3), bearbeitet, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Marken und Logos gehören den Herstellern, das Spiel steht in keiner Verbindung zu ihnen.</p>'));
  }
  pause() {
    const g = this.game; if (g.mode !== 'drive') return; g.mode = 'pause'; g.input.enabled = false; g.input.reset(); void this.sound.ctx?.suspend();
    const resume = () => { this.dlg.close(); g.mode = 'drive'; g.input.enabled = true; void this.sound.ctx?.resume(); };
    const show = () => {
      this.dlg.innerHTML = '<h2>Pause</h2><div class="foot"><button class="go" data-a="go">Weiterfahren</button><button class="btn" data-a="re">Neu starten</button><button class="btn" data-a="set">Einstellungen</button><button class="btn" data-a="help">Steuerung</button><button class="btn" data-a="end">Fahrt beenden</button></div>'; this.back = resume; const on = (a: string, f: () => void) => this.dlg.querySelector(`[data-a=${a}]`)!.addEventListener('click', f);
      on('go', resume); on('re', () => { void this.sound.ctx?.resume(); this.start(); }); on('set', () => this.settings(show)); on('help', () => this.open(HELP, show)); on('end', () => { void this.sound.ctx?.resume(); if (g.mission?.special === 'free') { g.mode = 'drive'; g.end(true, 'Fahrt beendet'); } else this.leave(); }); if (!this.dlg.open) this.dlg.showModal();
    }; show();
  }
  /** Town map; in free driving a click picks the destination. */
  map() {
    const g = this.game; if (g.mode !== 'drive' || g.clutch) return; g.mode = 'pause'; g.input.enabled = false; g.input.reset(); void this.sound.ctx?.suspend(); const free = g.mission!.special === 'free'; const navi = g.navi!;
    this.dlg.classList.add('map'); this.dlg.innerHTML = `<canvas></canvas><div class="foot"><p></p>${free ? `<label><input type="checkbox" ${this.set.naviVoice ? 'checked' : ''}> Navi spricht</label><button class="go" data-a="go" disabled>Hierhin fahren</button><button class="btn" data-a="off" ${navi.target ? '' : 'hidden'}>Ziel löschen</button>` : ''}<button class="btn" data-a="close">Schließen</button></div>`;
    const q = <T extends HTMLElement>(s: string) => this.dlg.querySelector<T>(s)!; const cv = q<HTMLCanvasElement>('canvas'); const c = cv.getContext('2d')!; const text = q('p'); let pick: Spot | null = null; let at: { x: number; z: number } | null = null; const view: MapView = { x: 0, z: 80, k: 1 }; const fit = { k: 1 };
    const say = (t: string) => { text.textContent = t; }; say(free ? 'Klick auf eine Straße, um ein Ziel zu wählen.' : navi.target ? `Ziel: ${navi.target.edge.def.name}` : '');
    const draw = () => { const r = devicePixelRatio; c.setTransform(r, 0, 0, r, 0, 0); drawTownMap(c, cv.clientWidth, cv.clientHeight, g.net, navi, g.car, view, at); };
    const out = (e?: { def: { cls: string } } | null) => e?.def.cls === 'bahn' || e?.def.cls === 'rampe'; const wide = out(navi.target?.edge) || out(g.examiner!.edge) || navi.legs.some((l) => out(l.edge)); // show the whole ring only when it matters
    const size = () => { cv.width = cv.clientWidth * devicePixelRatio; cv.height = cv.clientHeight * devicePixelRatio; const b = g.net.edges.filter((e) => !e.def.practice && (wide || (e.def.cls !== 'bahn' && e.def.cls !== 'rampe'))).reduce((m, e) => [Math.min(m[0], e.a.x, e.b.x), Math.min(m[1], e.a.z, e.b.z), Math.max(m[2], e.a.x, e.b.x), Math.max(m[3], e.a.z, e.b.z)], [1e9, 1e9, -1e9, -1e9]); fit.k = Math.min(cv.clientWidth / (b[2] - b[0] + 90), cv.clientHeight / (b[3] - b[1] + 340)); view.k = fit.k; view.x = (b[0] + b[2]) / 2; view.z = (b[1] + b[3]) / 2 + 90; draw(); };
    const world = (e: { clientX: number; clientY: number }) => { const r = cv.getBoundingClientRect(); return { x: view.x + (e.clientX - r.left - r.width / 2) / view.k, z: view.z + (e.clientY - r.top - r.height / 2) / view.k }; };
    const close = () => { removeEventListener('resize', size); this.dlg.classList.remove('map'); this.dlg.close(); g.mode = 'drive'; g.input.enabled = true; void this.sound.ctx?.resume(); }; const drive = () => { if (!pick) return; const p = pick; if (g.setDestination(p)) close(); else say('Dorthin führt von hier kein Weg.'); };
    let drag: { x: number; y: number; moved: boolean } | null = null;
    cv.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, moved: false }; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', (e) => { if (!drag) return; if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 5) return; drag.moved = true; view.x -= (e.clientX - drag.x) / view.k; view.z -= (e.clientY - drag.y) / view.k; drag.x = e.clientX; drag.y = e.clientY; draw(); });
    cv.addEventListener('pointerup', (e) => { const d = drag; drag = null; if (d?.moved || !free) return; const p = world(e); const l = g.net.pickSpot(p.x, p.z, Math.max(25, 30 / view.k)); if (!l) { say('Dort ist keine Straße. Klick näher an eine Straße.'); return; } pick = l; at = spotPose(l); q<HTMLButtonElement>('[data-a=go]').disabled = false; say(`Ziel: ${l.edge.def.name}`); draw(); });
    cv.addEventListener('dblclick', drive);
    cv.addEventListener('wheel', (e) => { e.preventDefault(); const p = world(e); const k = Math.min(4, Math.max(fit.k * 0.35, view.k * Math.exp(-e.deltaY * 0.0015))); view.x = p.x - ((p.x - view.x) * view.k) / k; view.z = p.z - ((p.z - view.z) * view.k) / k; view.k = k; draw(); }, { passive: false });
    this.dlg.querySelector('[data-a=go]')?.addEventListener('click', drive); this.dlg.querySelector('[data-a=off]')?.addEventListener('click', () => { g.setDestination(null); close(); }); this.dlg.querySelector('input')?.addEventListener('change', (e) => { this.set.naviVoice = (e.target as HTMLInputElement).checked; this.apply(); }); q('[data-a=close]').addEventListener('click', close);
    this.back = close; addEventListener('resize', size); this.dlg.showModal(); size();
  }
  leave() { this.sound.hush(); this.sound.silence(); this.game.showroom(); this.showMenu(); }
  finish(r: Result) {
    const free = r.mission.special === 'free'; if (r.passed && !free) { const b = this.set.best[r.mission.id]; if (b === undefined || r.points < b) this.set.best[r.mission.id] = r.points; this.save(); }
    const next = MISSIONS[MISSIONS.indexOf(r.mission) + 1]; const fine = r.entries.reduce((a, e) => a + e.fine, 0); const fl = r.entries.reduce((a, e) => a + e.flens, 0);
    setTimeout(() => {
      if (this.game.mode !== 'done') return;
      this.dlg.innerHTML = `${free ? '' : `<span class="stamp ${r.passed ? '' : 'no'}">${r.passed ? 'Bestanden' : 'Nicht bestanden'}</span>`}<h2>${r.mission.title}: ${r.reason}</h2>${r.mission.special === 'clutch' ? '' : `<div class="score"><div><b>${r.points}${free ? '' : ` von ${r.mission.max}`}</b><span>Fehlerpunkte</span></div><div><b>${euro(fine)}</b><span>Bußgeld wäre fällig</span></div><div><b>${fl}</b><span>${fl === 1 ? 'Punkt' : 'Punkte'} in Flensburg</span></div><div><b>${r.km.toFixed(1).replace('.', ',')} km</b><span>in ${time(r.seconds)} min</span></div><div><b>${r.good}</b><span>gut gelöst</span></div></div>`}${r.note ? `<p>${r.note}</p>` : ''}${r.entries.length ? `<ul class="faults">${[...r.entries].sort((a, b) => b.points - a.points).map((e) => { const f = FAULTS[e.id]; return `<li><time>${time(e.t)}</time><b>${f.title}${e.detail ? ` <small>(${e.detail})</small>` : ''}</b><em>${e.points}</em><p>${f.why}${f.law ? ` <small>${f.law}</small>` : ''}</p></li>`; }).join('')}</ul>` : r.mission.special === 'clutch' ? '<p style="margin-top:.5rem;line-height:1.4">Merksatz: Kupplung drücken, Gang wählen, Kupplung kommen lassen, Gas geben. Vor dem Anhalten Kupplung treten.</p>' : '<p>Keine Fehler. Sehr sauber gefahren.</p>'}<div class="foot">${r.passed && next && !free ? '<button class="go" data-a="next">Nächste Lektion</button>' : ''}<button class="${r.passed && next && !free ? 'btn' : 'go'}" data-a="re">Noch einmal</button><button class="btn" data-a="menu">Zum Menü</button></div>`;
      this.back = () => this.leave(); this.dlg.querySelector('[data-a=re]')!.addEventListener('click', () => this.start()); this.dlg.querySelector('[data-a=menu]')!.addEventListener('click', () => this.leave()); this.dlg.querySelector('[data-a=next]')?.addEventListener('click', () => { this.set.lesson = next.id; this.save(); this.leave(); }); this.dlg.showModal(); this.dlg.scrollTop = 0;
    }, r.passed ? 1300 : 2200);
  }

  // ------------------------------------------------------------ while driving
  private push(t: HTMLElement, ms: number) { this.toasts.prepend(t); while (this.toasts.children.length > 4) this.toasts.lastElementChild!.remove(); setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 450); }, ms); }
  toast(kind: 'fault' | 'good' | 'info', title: string, text = '', foot = '') { this.push(el(`<div class="toast ${kind}"><b>${title}</b>${text ? `<p>${text}</p>` : ''}${foot ? `<small>${foot}</small>` : ''}</div>`), kind === 'good' ? 3200 : 6000); }
  private faultHtml(e: Entry) { const f = FAULTS[e.id]; const cost = [pts(e.points).replace('Punkt', 'Fehlerpunkt'), e.fine ? euro(e.fine) : '', e.flens ? `${pts(e.flens)} in Flensburg` : '', f.law].filter(Boolean).join(' · '); return `<b>${f.title}</b><p>${e.detail ? `${e.detail[0].toUpperCase()}${e.detail.slice(1)}. ` : ''}${f.why}</p><small>${cost}</small>`; }
  fault(e: Entry) { const t = el(`<div class="toast fault">${this.faultHtml(e)}</div>`); this.faultEls.set(e, t); this.push(t, 8500); }
  updateFault(e: Entry) { const t = this.faultEls.get(e); if (t) t.innerHTML = this.faultHtml(e); }
  big(text: string, ms: number) { const b = this.hud.querySelector<HTMLElement>('.big')!; b.textContent = text; b.hidden = false; setTimeout(() => { b.hidden = true; }, ms); }

  frame() {
    const g = this.game; if (this.hud.hidden || !g.examiner) return; const $ = <T extends HTMLElement>(s: string) => this.hud.querySelector<T>(s)!; const m = g.mission!;
    const bar = (c: string, v: number) => { const q = this.hud.querySelector<HTMLElement>(`.feet .${c} em`); if (q) q.style.height = `${Math.round(v * 100)}%`; };
    bar('c', g.car.clutchPedal); bar('b', g.car.brake); bar('a', g.car.gas); const gt = gearText(g.car); const ge = $('.feet .g span'); if (ge.textContent !== gt) ge.textContent = gt;
    const out = g.view === 'outside'; $('.speed').hidden = !out; if (out) $('.speed span').textContent = String(Math.round(Math.abs(g.car.v) * 3.6));
    if (g.examiner.limit !== this.lastLimit) { this.lastLimit = g.examiner.limit; const im = $<HTMLImageElement>('.where img'); im.src = this.sign(`t${this.lastLimit}` as SignId); im.hidden = !!g.clutch; }
    const place = g.parkBay && m.to[g.stage] === 'BAY' ? 'Parklücke' : g.navi?.target?.edge.def.name ?? ''; const t1 = m.title; const t2 = g.clutch ? `Schritt ${Math.min(g.clutch.i + 1, g.clutch.total)} von ${g.clutch.total}` : m.special === 'free' ? `${pts(g.examiner.points).replace('Punkt', 'Fehlerpunkt')}` : `${m.to.length > 1 && place ? `Ziel ${Math.min(g.stage + 1, m.to.length)} von ${m.to.length} · ` : ''}${g.examiner.points} von ${m.max} Fehlerpunkten`;
    if ($('.where b').textContent !== t1) $('.where b').textContent = t1; if ($('.where span').textContent !== t2) $('.where span').textContent = t2;
    const gd = g.navi?.guide ?? null; $('.guide').hidden = !gd;
    if (gd) { const lh = g.navi!.laneHint(g.examiner.junction ? null : g.examiner.edge, g.examiner.dir, g.examiner.lane); const a = metres(gd.dist); const b = lh ? lh[0].toUpperCase() + lh.slice(1) : gd.turn === 'arrive' ? `Ziel: ${place}` : gd.turn === 'exit' ? `${gd.exit}. Ausfahrt, ${gd.street}` : gd.street; const k = gd.turn + gd.exit + a + b; if (k !== this.lastGuide) { this.lastGuide = k; $('.guide b').textContent = a; $('.guide span').textContent = b; const c = $<HTMLCanvasElement>('.guide canvas').getContext('2d')!; c.clearRect(0, 0, 104, 104); turnArrow(c, 52, 52, 100, gd.turn, gd.exit); } }
if (g.clutch) { const c = $<HTMLCanvasElement>('.clutch').getContext('2d')!; const t = performance.now(); c.setTransform(2, 0, 0, 2, 0, 0); drawClutch(c, 300, 226, g.car, g.car.clutchPedal, this.discs, Math.min(0.1, (t - this.discT) / 1000)); this.discT = t; }
    for (const [k, codes] of this.caps) k.classList.toggle('on', codes.some((c) => g.input.down.has(c)));
    const h = g.mode === 'drive' ? g.hint() : null; const hk = h ? [h.key, h.text, h.sub, h.step].join('|') : ''; const now = performance.now();
    if (hk !== this.lastHint && (now - this.hintAt > 120 || !this.lastHint)) { this.lastHint = hk; this.hintAt = now; $('.hint').hidden = !h; if (h) { $('.hint kbd').textContent = h.key; $('.hint b').textContent = h.text; $('.hint span').textContent = h.sub ?? ''; $('.hint em').textContent = h.step ? h.step + (g.clutch ? '' : ' · Enter überspringt') : ''; } }
  }
}
