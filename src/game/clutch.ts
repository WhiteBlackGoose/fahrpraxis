/** First lesson for manual cars: clutch and gears, one small step at a time, advanced by what the learner actually does. */
import type { Car } from '../sim/car';
import type { Hint } from './game';
import type { Input } from './input';

interface Step { key: string; text: string; sub: string; say?: string; done: (c: Car, i: Input) => boolean; /** how long the condition has to hold */ hold?: number; /** step to return to when `lost` becomes true */ back?: string; lost?: (c: Car, i: Input) => boolean; id: string }
const UP = 2500; // shift up around this engine speed
const pressed = (_: Car, i: Input) => i.clutch > 0.9;
const letGo = (_: Car, i: Input) => i.clutch < 0.6;
const kmh = (c: Car) => Math.abs(c.v) * 3.6;

const shift = (to: number, from: number): Step[] => {
  const n = ['', 'ersten', 'zweiten', 'dritten'][to]; const up = to > from;
  return [
    { id: `tritt${from}${to}`, key: 'Umschalt links', text: up ? 'W loslassen, Kupplung treten' : 'Kupplung treten', sub: `Halten! Erst drücken, dann schalten. ${up ? 'Das Auto rollt solange von allein weiter.' : 'Der zweite Gang zieht bei wenig Tempo besser.'}`, say: up && to === 2 ? 'k_hoch' : up ? undefined : 'k_runter', done: (c, i) => i.clutch > 0.9 || c.gear === to },
    { id: `gang${from}${to}`, key: String(to), text: `Jetzt in den ${n} Gang`, sub: 'Umschalt links dabei weiter gedrückt halten.', done: (c) => c.gear === to, back: `tritt${from}${to}`, lost: letGo },
    { id: `los${from}${to}`, key: 'Umschalt links', text: 'Kupplung loslassen', sub: up ? 'Danach wieder sanft Gas geben (W).' : 'Fertig. Jetzt passt der Gang wieder zum Tempo.', done: (c, i) => c.gear === to && i.clutch < 0.05 },
  ];
};
const STEPS: Step[] = [
  { id: 'gurt', key: 'U', text: 'Anschnallen', sub: 'Dann schauen wir uns in Ruhe die Kupplung an. Hier gibt es keine Fehlerpunkte.', say: 'k_hallo', done: () => false },
  { id: 'treten', key: 'Umschalt links', text: 'Halten: Kupplung treten', sub: 'Getreten sind Motor und Räder getrennt. Schau rechts auf die beiden Scheiben.', say: 'k_treten', done: pressed, hold: 1.2 },
  { id: 'lassen', key: 'Umschalt links', text: 'Wieder loslassen', sub: 'Jetzt liegen die Scheiben aufeinander: Der Motor ist mit dem Getriebe verbunden.', say: 'k_lassen', done: (_, i) => i.clutch < 0.05, hold: 0.8 },
  { id: 'start', key: 'T', text: 'Motor starten', sub: 'Die Kupplung dabei weiter halten.', done: (c) => c.running },
  { id: 'frei', key: 'Umschalt links', text: 'Kupplung wieder loslassen', sub: 'Es ist kein Gang drin (N, Leerlauf). Deshalb darfst du das jetzt.', done: (_, i) => i.clutch < 0.05 },
  { id: 'heulen', key: 'W', text: 'Kurz Gas geben', sub: 'Der Motor dreht hoch, aber das Auto steht: Im Leerlauf kommt nichts an den Rädern an.', say: 'k_leerlauf', done: (c) => c.rpm > 1900 },
  { id: 'kuppeln', key: 'Umschalt links', text: 'Halten: Kupplung treten', sub: 'Merksatz: erst drücken, dann schalten. Halte sie gedrückt.', say: 'k_erst', done: pressed },
  { id: 'eins', key: '1', text: 'Jetzt in den ersten Gang', sub: 'Umschalt links dabei weiter gedrückt halten.', done: (c) => c.gear === 1, back: 'kuppeln', lost: letGo },
  { id: 'hand', key: 'Leertaste', text: 'Handbremse lösen', sub: 'Die Kupplung bleibt getreten.', done: (c) => !c.handbrake },
  { id: 'gas', key: 'W', text: 'Halten: sanft Gas geben', sub: 'Die Kupplung bleibt noch getreten. Der Motor dreht nur etwas höher.', say: 'k_gas', done: (c, i) => i.gas > 0.2 && c.rpm > 1250 },
  { id: 'kommen', key: 'Umschalt links', text: 'Kupplung loslassen, W weiter halten', sub: 'Im gelben Bereich schleift die Kupplung: Das Auto rollt sanft an.', say: 'k_schleif', done: (c, i) => i.clutch < 0.05 && c.v > 1.5 && c.gear === 1 },
  { id: 'dreh1', key: 'W', text: 'Halten: schneller werden', sub: 'Beobachte den Drehzahlmesser. Ab etwa 2500 Umdrehungen schaltest du hoch.', say: 'k_drehzahl', done: (c) => c.gear > 1 || c.rpm > UP },
  ...shift(2, 1),
  { id: 'dreh2', key: 'W', text: 'Halten: wieder beschleunigen', sub: 'Im zweiten Gang genauso: Bei 2500 Umdrehungen kommt der nächste Gang.', done: (c) => c.gear > 2 || (c.gear === 2 && c.rpm > UP) },
  ...shift(3, 2),
  { id: 'rollen', key: 'W', text: 'Kurz im dritten Gang fahren', sub: 'Hörst du es? Höherer Gang heißt: gleiches Tempo, ruhigerer Motor.', done: (c) => c.gear === 3 && c.v > 5, hold: 2 },
  { id: 'bremsen', key: 'S', text: 'Halten: langsamer werden', sub: 'Bremse auf etwa 20 km/h ab. Die Kupplung brauchst du dafür noch nicht.', say: 'k_bremsen', done: (c) => kmh(c) < 21 },
  ...shift(2, 3),
  { id: 'halt1', key: 'S', text: 'Halten: bis zum Stand bremsen', sub: 'Gleich, unter 12 km/h, trittst du zusätzlich die Kupplung.', done: (c) => kmh(c) < 12 },
  { id: 'halt2', key: 'Umschalt links', text: 'Dazu Kupplung treten, S weiter halten', sub: 'Sonst zwingen die stehenden Räder auch den Motor zum Stehen: Er geht aus.', say: 'k_halt', done: (c, i) => i.clutch > 0.6 && kmh(c) < 0.5 },
  { id: 'leer', key: 'N', text: 'Leerlauf einlegen', sub: 'Danach darfst du die Kupplung loslassen.', done: (c) => c.gear === 0 },
  { id: 'allein', key: 'W', text: 'Jetzt du: anfahren bis in den dritten Gang', sub: 'Kupplung treten, 1, etwas Gas, Kupplung kommen lassen. Bei 2500 Umdrehungen hochschalten.', say: 'k_allein', done: (c, i) => c.gear === 3 && i.clutch < 0.05 && kmh(c) > 18, hold: 0.8 },
];

export class ClutchLesson {
  i = 0; stalls = 0; private t = 0; private said = ''; private off = 0; /** gear when the clutch went down */ private before = 0; private note = '';
  constructor(private belt: () => boolean, private say: (id: string) => void, private good: () => void) {}
  get total() { return STEPS.length; }
  get finished() { return this.i >= STEPS.length; }
  private go(id: string) { this.i = STEPS.findIndex((s) => s.id === id); this.t = 0; this.said = ''; }

  step(dt: number, c: Car, inp: Input, stalled: boolean, grind: boolean) {
    const s = STEPS[this.i]; if (!s) return;
    if (inp.clutch < 0.3) this.before = c.gear;
    if (this.off > 0) this.off -= dt; else this.note = '';
    if (grind) { this.note = 'Es hat gekracht: Die Kupplung war nicht getreten. Erst Umschalt links halten, dann die Zahl.'; this.off = 6; this.say('f_getriebe'); }
    if (stalled) { this.stalls++; this.note = 'Abgewürgt, das passiert allen! Die Räder standen noch, der Motor musste mit stehen bleiben.'; this.off = 9; this.say('k_aus'); if (s.id !== 'allein') this.go('kuppeln'); return; }
    if (!c.running && this.i > 3) return; // hint() asks for a restart first
    const ok = s.id === 'gurt' ? this.belt() : s.done(c, inp);
    if (ok) { this.t += dt; if (this.t >= (s.hold ?? 0.12)) { this.i++; this.t = 0; this.off = 0; this.note = ''; this.good(); const n = STEPS[this.i]; if (n?.id === 'hand' && !c.handbrake) this.i++; } } else { this.t = 0; if (s.lost?.(c, inp) && s.back) this.go(s.back); }
  }

  hint(c: Car, inp: Input): Hint | null {
    const s = STEPS[this.i]; if (!s) return null; const step = `Schritt ${this.i + 1} von ${STEPS.length}`;
    if (!c.running && this.i > 3) { const why = this.note || 'Der Motor ist aus.'; if (c.cranking > 0) return null; return inp.clutch < 0.6 ? { key: 'Umschalt links', text: 'Halten: Kupplung treten', sub: `${why} Zum Starten muss die Kupplung getreten sein.`, step } : { key: 'T', text: 'Motor wieder starten', sub: why, step }; }
    if (this.said !== s.id) { this.said = s.id; if (s.say) this.say(s.say); }
    if (s.id === 'start' && inp.clutch < 0.6) return { key: 'Umschalt links', text: 'Halten: Kupplung treten', sub: 'Nur mit getretener Kupplung lässt sich der Motor starten.', step };
    if (s.id === 'allein') { // help only with the next move
      const x = (key: string, text: string): Hint => ({ key, text, sub: this.note || s.sub, step });
      if (c.gear === 0) return inp.clutch > 0.6 ? x('1', 'Ersten Gang einlegen') : x('Umschalt links', 'Jetzt du: Kupplung treten'); if (c.handbrake) return x('Leertaste', 'Handbremse lösen');
      if (c.gear < 3 && c.gear > 0 && inp.clutch < 0.1 && c.rpm > UP) return x('Umschalt links', `Hochschalten in den ${c.gear + 1}. Gang`); if (inp.clutch > 0.6) return c.gear > 0 && c.v > 3 && c.gear < 3 && c.rpm > 1000 && this.before === c.gear ? x(String(c.gear + 1), `Den ${c.gear + 1}. Gang einlegen`) : c.v > 3 ? x('Umschalt links', 'Kupplung loslassen, dann Gas') : x('W', 'Etwas Gas, dann Kupplung loslassen');
    }
    return { key: s.key, text: s.text, sub: this.note || s.sub, step };
  }
}

/** What happens inside: engine disc and wheel disc, pedal with bite zone, gear gate. */
export function drawClutch(x: CanvasRenderingContext2D, w: number, h: number, car: Car, pedal: number, t: { a: number; b: number }, dt: number) {
  const F = '"Barlow Semi Condensed",Arial'; const engaged = 1 - pedal; const bite = Math.min(1, Math.max(0, (engaged - 0.3) / 0.45)); const ratio = car.gear ? (car.gear < 0 ? car.spec.reverse : car.spec.ratios[car.gear - 1]) * car.spec.final : 0;
  const input = ratio ? (Math.abs(car.v) / car.spec.wheelR) * ratio * 9.55 : bite > 0 ? car.rpm * bite : 0; t.a += car.rpm * dt * 0.012; t.b += input * dt * 0.012;
  x.clearRect(0, 0, w, h); x.textAlign = 'center'; x.textBaseline = 'middle'; const y = 88; const gap = 5 + (1 - bite) * 34; const mid = 150; const slip = bite > 0.02 && bite < 0.98;
  const state = bite <= 0.02 ? 'getrennt' : slip ? 'schleift' : 'verbunden'; const col = bite <= 0.02 ? '#aeb8c2' : slip ? '#f7c600' : '#4fd07f';
  const disc = (cx: number, a: number, c: string) => { x.fillStyle = c; x.beginPath(); x.ellipse(cx, y, 15, 46, 0, 0, 7); x.fill(); x.save(); x.beginPath(); x.ellipse(cx, y, 15, 46, 0, 0, 7); x.clip(); x.strokeStyle = '#0007'; x.lineWidth = 4; for (let k = 0; k < 6; k++) { const q = a + (k * Math.PI) / 3; x.beginPath(); x.moveTo(cx, y); x.lineTo(cx + Math.cos(q) * 15, y + Math.sin(q) * 46); x.stroke(); } x.restore(); };
  x.fillStyle = '#59626d'; x.fillRect(18, y - 7, mid - 18 - gap / 2, 14); x.fillRect(mid + gap / 2, y - 7, w - mid - gap / 2 - 18, 14); disc(mid - gap / 2 - 12, t.a, '#e2574c'); disc(mid + gap / 2 + 12, t.b, '#5a9bff');
  if (slip) { x.strokeStyle = '#f7c600'; x.lineWidth = 3; for (const k of [-1, 1]) { x.beginPath(); x.moveTo(mid - 5, y + k * 54); x.lineTo(mid, y + k * 62); x.lineTo(mid + 5, y + k * 54); x.stroke(); } }
  x.fillStyle = '#fff'; x.font = `600 17px ${F}`; x.fillText('Motor', 48, y - 28); x.fillText('Räder', w - 48, y - 28); x.font = `500 14px ${F}`; x.fillStyle = '#c4ccd4'; x.fillText(`${Math.round(car.rpm / 50) * 50}/min`, 48, y + 26); x.fillText(`${Math.round(Math.abs(car.v) * 3.6)} km/h`, w - 48, y + 26);
  x.fillStyle = col; x.font = `700 20px ${F}`; x.fillText(`Kupplung ${state}`, mid, 18);
  // rev band
  const rx = 18; const rw = 170; const ry = 190; const top = car.spec.redline; x.fillStyle = '#fff2'; x.fillRect(rx, ry, rw, 13); x.fillStyle = '#4fd07f66'; x.fillRect(rx + (rw * 1500) / top, ry, (rw * 1300) / top, 13); x.fillStyle = '#e2574c88'; x.fillRect(rx + (rw * 4500) / top, ry, rw - (rw * 4500) / top, 13); x.fillStyle = '#fff'; x.fillRect(rx + rw * Math.min(1, car.rpm / top) - 2, ry - 5, 4, 23); x.textAlign = 'left'; x.font = `600 15px ${F}`; x.fillText('Drehzahl', rx, ry - 14); x.font = `500 13px ${F}`; x.fillStyle = '#c4ccd4'; x.fillText('nach Grün hochschalten', rx, ry + 27);
  // gate
  const n = car.spec.ratios.length; const cols = Math.ceil((n + 1) / 2); const gx = w - 82; const gy = 192; const cw = 60 / (cols - 1); x.strokeStyle = '#aeb8c2'; x.lineWidth = 3; x.beginPath(); x.moveTo(gx, gy); x.lineTo(gx + 60, gy); for (let k = 0; k < cols; k++) { x.moveTo(gx + k * cw, gy - 22); x.lineTo(gx + k * cw, gy + 22); } x.stroke(); x.textAlign = 'center'; x.font = `700 15px ${F}`;
  const pos = (g: number): [number, number] => (g === 0 ? [gx + cw, gy] : g < 0 ? [gx + (cols - 1) * cw, gy + 22] : [gx + Math.floor((g - 1) / 2) * cw, gy + (g % 2 ? -22 : 22)]);
  for (const g of [-1, ...Array.from({ length: n }, (_, k) => k + 1)]) { if (g < 0 && n % 2 === 0) continue; const [px, py] = pos(g); const on = car.gear === g; x.fillStyle = on ? '#f7c600' : '#2a3037'; x.beginPath(); x.arc(px, py, 11, 0, 7); x.fill(); x.fillStyle = on ? '#111' : '#fff'; x.fillText(g < 0 ? 'R' : String(g), px, py + 1); }
  if (car.gear === 0) { x.fillStyle = '#f7c600'; x.beginPath(); x.arc(...pos(0), 10, 0, 7); x.fill(); x.fillStyle = '#111'; x.fillText('N', pos(0)[0], pos(0)[1] + 1); }
}
