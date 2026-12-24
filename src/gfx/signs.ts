/** German road signs drawn on one atlas (8 × 8 cells of 256 px). */
import * as THREE from 'three';
import { canvas, texture } from './textures';

export type SignId = 'vorfahrtGewaehren' | 'stop' | 'vorfahrtstrasse' | 'vorfahrt' | 'rvl' | 't30' | 't50' | 't70' | 't60' | 't100' | 't130' | 'autobahn' | 'autobahnEnde' | 'ausfahrt' | 'vorN1' | 'vorN5' | 'vorS1' | 'vorS5' | 'abN' | 'abS' | 'zone30' | 'zone30ende' | 'einfahrtVerboten' | 'einbahn' | 'zebra' | 'kreisel'
  | 'kinder' | 'baustelle' | 'haltestelle' | 'parken' | 'gegenverkehrVorrang' | 'vorrang' | 'links' | 'ampel' | 'tram' | 'ort' | 'ortEnde' | 'kurve' | 'rechtsVorbei' | 'fahrschule' | 'ueberholverbot';
export const SIGN_IDS: SignId[] = ['vorfahrtGewaehren', 'stop', 'vorfahrtstrasse', 'vorfahrt', 'rvl', 't30', 't50', 't70', 't100', 'zone30', 'zone30ende', 'einfahrtVerboten', 'einbahn', 'zebra', 'kreisel',
  'kinder', 'baustelle', 'haltestelle', 'parken', 'gegenverkehrVorrang', 'vorrang', 'links', 'ampel', 'tram', 'ort', 'ortEnde', 'kurve', 'rechtsVorbei', 'fahrschule', 'ueberholverbot',
  't60', 't130', 'autobahn', 'autobahnEnde', 'ausfahrt', 'vorN1', 'vorN5', 'vorS1', 'vorS5', 'abN', 'abS'];
/** Panels wider than high: only the band from 43 to 213 of the cell is used. */
const WIDE = new Set<SignId>(['ort', 'ortEnde', 'ausfahrt', 'vorN1', 'vorN5', 'vorS1', 'vorS5', 'abN', 'abS']);
/** real size in metres (width, height) */
export const SIGN_SIZE: Partial<Record<SignId, [number, number]>> = { ort: [1.5, 1], ortEnde: [1.5, 1], einbahn: [0.9, 0.34], zone30: [0.7, 0.7], zone30ende: [0.7, 0.7], autobahn: [1.1, 1.1], autobahnEnde: [1.1, 1.1], ausfahrt: [2.4, 1.6], vorN1: [4.2, 2.8], vorN5: [4.2, 2.8], vorS1: [4.2, 2.8], vorS5: [4.2, 2.8], abN: [4.2, 2.8], abS: [4.2, 2.8] };
const RED = '#c1121c'; const BLUE = '#154889'; const YEL = '#f7ba0b';

type C = CanvasRenderingContext2D;
const text = (c: C, s: string, x: number, y: number, px: number, col = '#111', w = 700) => { c.fillStyle = col; c.font = `${w} ${px}px "DIN Alternate","Bahnschrift","Inter Variable",Arial,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y); };
const circle = (c: C, r: number, col: string) => { c.fillStyle = col; c.beginPath(); c.arc(128, 128, r, 0, 7); c.fill(); };
const poly = (c: C, p: number[][], col: string) => { c.fillStyle = col; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const ring = (c: C) => { circle(c, 124, '#fff'); circle(c, 121, RED); circle(c, 94, '#fff'); };
const warn = (c: C) => { poly(c, [[128, 14], [252, 230], [4, 230]], '#fff'); poly(c, [[128, 18], [248, 227], [8, 227]], RED); poly(c, [[128, 64], [207, 203], [49, 203]], '#fff'); };
const square = (c: C, col: string) => { c.fillStyle = '#fff'; c.fillRect(6, 6, 244, 244); c.fillStyle = col; c.fillRect(12, 12, 232, 232); };
const man = (c: C, x: number, y: number, s: number, col = '#111') => {
  c.strokeStyle = c.fillStyle = col; c.lineCap = 'round'; c.lineWidth = 9 * s;
  c.beginPath(); c.arc(x, y - 44 * s, 10 * s, 0, 7); c.fill();
  c.beginPath(); c.moveTo(x, y - 28 * s); c.lineTo(x - 2 * s, y + 4 * s); c.moveTo(x - 2 * s, y + 4 * s); c.lineTo(x - 20 * s, y + 42 * s); c.moveTo(x - 2 * s, y + 4 * s); c.lineTo(x + 18 * s, y + 24 * s); c.lineTo(x + 24 * s, y + 44 * s);
  c.moveTo(x, y - 24 * s); c.lineTo(x - 20 * s, y); c.moveTo(x, y - 24 * s); c.lineTo(x + 22 * s, y - 4 * s); c.stroke();
};
const arrow = (c: C, x0: number, y0: number, x1: number, y1: number, w: number, col: string) => {
  const a = Math.atan2(y1 - y0, x1 - x0); c.save(); c.translate(x1, y1); c.rotate(a); const l = Math.hypot(x1 - x0, y1 - y0);
  c.fillStyle = col; c.fillRect(-l, -w / 2, l - w * 1.2, w); c.beginPath(); c.moveTo(0, 0); c.lineTo(-w * 1.7, -w * 1.35); c.lineTo(-w * 1.7, w * 1.35); c.fill(); c.restore();
};

const panel = (c: C) => { c.fillStyle = '#fff'; c.fillRect(0, 43, 256, 170); c.fillStyle = BLUE; c.fillRect(4, 47, 248, 162); };
const bahn = (c: C, x: number, y: number, k: number) => { // two carriageways with a bridge
  c.save(); c.translate(x, y); c.scale(k, k); poly(c, [[-16, -88], [-5, -88], [-14, 92], [-70, 92]], '#fff'); poly(c, [[5, -88], [16, -88], [70, 92], [14, 92]], '#fff'); c.fillStyle = '#fff'; c.fillRect(-96, -36, 192, 17); c.fillRect(-84, -36, 13, 44); c.fillRect(71, -36, 13, 44); c.restore();
};
const ahead = (where: string, dist: string) => (c: C) => { panel(c); bahn(c, 44, 92, 0.3); text(c, 'A 27', 120, 94, 34, '#fff', 700); text(c, 'Gänsefurt-' + where, 128, 142, 32, '#fff', 600); text(c, dist, 128, 184, 32, '#fff', 600); };
const off = (where: string) => (c: C) => { panel(c); text(c, 'Gänsefurt-' + where, 128, 84, 32, '#fff', 600); arrow(c, 96, 194, 176, 118, 20, '#fff'); };
const DRAW: Record<SignId, (c: C) => void> = {
  t60: (c) => { ring(c); text(c, '60', 128, 135, 122); }, t130: (c) => { ring(c); text(c, '130', 128, 135, 92); },
  autobahn: (c) => { square(c, BLUE); bahn(c, 128, 128, 1); },
  autobahnEnde: (c) => { square(c, BLUE); bahn(c, 128, 128, 1); c.strokeStyle = RED; c.lineWidth = 20; c.beginPath(); c.moveTo(14, 242); c.lineTo(242, 14); c.stroke(); },
  ausfahrt: (c) => { panel(c); text(c, 'Ausfahrt', 128, 88, 46, '#fff', 700); arrow(c, 90, 196, 172, 120, 22, '#fff'); },
  vorN1: ahead('Nord', '1000 m'), vorN5: ahead('Nord', '500 m'), vorS1: ahead('Süd', '1000 m'), vorS5: ahead('Süd', '500 m'), abN: off('Nord'), abS: off('Süd'),
  vorfahrtGewaehren: (c) => { poly(c, [[4, 26], [252, 26], [128, 242]], '#fff'); poly(c, [[8, 29], [248, 29], [128, 238]], RED); poly(c, [[52, 54], [204, 54], [128, 186]], '#fff'); },
  stop: (c) => {
    const o = (r: number) => Array.from({ length: 8 }, (_, i) => [128 + r * Math.cos((i + 0.5) * Math.PI / 4), 128 + r * Math.sin((i + 0.5) * Math.PI / 4)]);
    poly(c, o(132), '#fff'); poly(c, o(124), RED); text(c, 'STOP', 128, 134, 92, '#fff', 800);
  },
  vorfahrtstrasse: (c) => { poly(c, [[128, 4], [252, 128], [128, 252], [4, 128]], '#fff'); poly(c, [[128, 46], [210, 128], [128, 210], [46, 128]], YEL); c.strokeStyle = '#222'; c.lineWidth = 3; c.beginPath(); c.moveTo(128, 8); c.lineTo(248, 128); c.lineTo(128, 248); c.lineTo(8, 128); c.closePath(); c.stroke(); },
  vorfahrt: (c) => { warn(c); c.fillStyle = '#111'; c.fillRect(118, 92, 20, 104); c.beginPath(); c.moveTo(128, 76); c.lineTo(150, 108); c.lineTo(106, 108); c.fill(); c.fillRect(88, 142, 80, 9); },
  rvl: (c) => { warn(c); c.strokeStyle = '#111'; c.lineWidth = 17; c.beginPath(); c.moveTo(98, 118); c.lineTo(158, 190); c.moveTo(158, 118); c.lineTo(98, 190); c.stroke(); },
  t30: (c) => { ring(c); text(c, '30', 128, 135, 122); }, t50: (c) => { ring(c); text(c, '50', 128, 135, 122); }, t70: (c) => { ring(c); text(c, '70', 128, 135, 122); }, t100: (c) => { ring(c); text(c, '100', 128, 135, 92); },
  zone30: (c) => { c.fillStyle = '#fff'; c.fillRect(2, 2, 252, 252); c.save(); c.translate(38, 8); c.scale(0.7, 0.7); ring(c); text(c, '30', 128, 135, 122); c.restore(); text(c, 'ZONE', 128, 220, 56); },
  zone30ende: (c) => { c.fillStyle = '#fff'; c.fillRect(2, 2, 252, 252); c.save(); c.translate(38, 8); c.scale(0.7, 0.7); circle(c, 121, '#999'); circle(c, 96, '#fff'); text(c, '30', 128, 135, 122, '#999'); c.restore(); text(c, 'ZONE', 128, 220, 56, '#999'); c.strokeStyle = '#111'; c.lineWidth = 7; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(40 + i * 13, 230 + i * 6); c.lineTo(216 + i * 13, 26 + i * 6); c.stroke(); } },
  einfahrtVerboten: (c) => { circle(c, 124, '#fff'); circle(c, 121, RED); c.fillStyle = '#fff'; c.fillRect(38, 104, 180, 48); },
  einbahn: (c) => { c.fillStyle = '#fff'; c.fillRect(0, 80, 256, 96); c.fillStyle = BLUE; c.fillRect(3, 83, 250, 90); poly(c, [[14, 104], [196, 104], [196, 88], [246, 128], [196, 168], [196, 152], [14, 152]], '#fff'); text(c, 'Einbahnstraße', 108, 129, 26, '#111'); },
  zebra: (c) => { square(c, BLUE); poly(c, [[128, 34], [232, 214], [24, 214]], '#fff'); man(c, 128, 150, 1.05); c.fillStyle = '#111'; for (let i = 0; i < 5; i++) c.fillRect(56 + i * 32, 198, 18, 9); },
  kreisel: (c) => { circle(c, 124, '#fff'); circle(c, 121, BLUE); for (let i = 0; i < 3; i++) { c.save(); c.translate(128, 128); c.rotate((i * Math.PI * 2) / 3); c.strokeStyle = '#fff'; c.lineWidth = 20; c.beginPath(); c.arc(0, 0, 62, 0.35, -1.15, true); c.stroke(); poly(c, [[Math.cos(-1.55) * 62, Math.sin(-1.55) * 62 - 2], [62 * Math.cos(-1.08) + 14, 62 * Math.sin(-1.08) - 26], [62 * Math.cos(-1.08) - 10, 62 * Math.sin(-1.08) + 26]], '#fff'); c.restore(); } },
  kinder: (c) => { warn(c); man(c, 110, 160, 0.72); man(c, 152, 166, 0.6); },
  baustelle: (c) => { warn(c); man(c, 122, 152, 0.75); c.strokeStyle = '#111'; c.lineWidth = 6; c.beginPath(); c.moveTo(118, 134); c.lineTo(160, 190); c.stroke(); poly(c, [[148, 196], [186, 196], [168, 172]], '#111'); },
  haltestelle: (c) => { circle(c, 124, '#0a6b3c'); circle(c, 112, YEL); circle(c, 92, YEL); c.strokeStyle = '#0a6b3c'; c.lineWidth = 14; c.beginPath(); c.arc(128, 128, 98, 0, 7); c.stroke(); text(c, 'H', 128, 136, 150, '#0a6b3c', 800); },
  parken: (c) => { square(c, BLUE); text(c, 'P', 128, 138, 200, '#fff', 700); },
  gegenverkehrVorrang: (c) => { ring(c); arrow(c, 92, 60, 92, 200, 22, RED); arrow(c, 162, 200, 162, 60, 22, '#111'); },
  vorrang: (c) => { square(c, BLUE); arrow(c, 90, 210, 90, 44, 26, '#fff'); arrow(c, 172, 60, 172, 200, 20, RED); },
  links: (c) => { circle(c, 124, '#fff'); circle(c, 121, BLUE); arrow(c, 210, 128, 44, 128, 34, '#fff'); },
  ampel: (c) => { warn(c); c.fillStyle = '#111'; c.fillRect(108, 90, 40, 104); circleAt(c, 128, 108, 13, RED); circleAt(c, 128, 142, 13, YEL); circleAt(c, 128, 176, 13, '#0a7a3c'); },
  tram: (c) => { warn(c); c.fillStyle = '#111'; c.fillRect(100, 108, 56, 72); c.fillStyle = '#fff'; c.fillRect(107, 116, 42, 26); c.fillStyle = '#111'; c.fillRect(94, 186, 68, 7); c.fillRect(124, 92, 8, 16); c.fillRect(106, 90, 44, 5); },
  ort: (c) => { c.fillStyle = '#111'; c.fillRect(0, 43, 256, 170); c.fillStyle = YEL; c.fillRect(4, 47, 248, 162); text(c, 'Gänsefurt', 128, 112, 50); text(c, 'Kreis Federsee', 128, 172, 26, '#111', 500); },
  ortEnde: (c) => { c.fillStyle = '#111'; c.fillRect(0, 43, 256, 170); c.fillStyle = YEL; c.fillRect(4, 47, 248, 162); text(c, 'Federsee 5 km', 128, 84, 28); text(c, 'Gänsefurt', 128, 160, 50); c.strokeStyle = RED; c.lineWidth = 8; c.beginPath(); c.moveTo(14, 200); c.lineTo(242, 122); c.stroke(); },
  kurve: (c) => { warn(c); c.strokeStyle = '#111'; c.lineWidth = 15; c.beginPath(); c.moveTo(112, 192); c.quadraticCurveTo(108, 140, 140, 118); c.stroke(); poly(c, [[164, 98], [126, 104], [152, 138]], '#111'); },
  rechtsVorbei: (c) => { circle(c, 124, '#fff'); circle(c, 121, BLUE); arrow(c, 70, 70, 190, 190, 34, '#fff'); },
  fahrschule: (c) => { square(c, '#0c3f7d'); text(c, 'FAHR', 128, 88, 70, '#fff', 800); text(c, 'SCHULE', 128, 164, 58, '#fff', 800); },
  ueberholverbot: (c) => { ring(c); const car = (x: number, col: string) => { c.fillStyle = col; c.fillRect(x, 128, 56, 22); c.fillRect(x + 10, 110, 36, 20); c.beginPath(); c.arc(x + 13, 152, 8, 0, 7); c.arc(x + 43, 152, 8, 0, 7); c.fill(); }; car(64, RED); car(136, '#111'); },
};
function circleAt(c: C, x: number, y: number, r: number, col: string) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }

export function signAtlas(): THREE.CanvasTexture {
  return texture(canvas(2048, 1536, (c) => {
    SIGN_IDS.forEach((id, i) => { c.save(); c.translate((i % 8) * 256, Math.floor(i / 8) * 256); c.beginPath(); c.rect(0, 0, 256, 256); c.clip(); DRAW[id](c); c.restore(); });
  }), true, false);
}
export function signUV(id: SignId): [number, number, number, number] {
  const i = SIGN_IDS.indexOf(id); const x = i % 8; const y = Math.floor(i / 8);
  const [a, b] = id === 'einbahn' ? [80 / 256, 176 / 256] : WIDE.has(id) ? [43 / 256, 213 / 256] : [0, 1];
  return [x / 8, 1 - (y + b) / 6, (x + 1) / 8, 1 - (y + a) / 6];
}
/** Single sign as a data URL for the interface. */
export function signImage(id: SignId, size = 96): string {
  return canvas(size, size, (c) => { c.scale(size / 256, size / 256); DRAW[id](c); }).toDataURL();
}

/** Street name plates, one row per name. */
export function nameAtlas(names: string[]): THREE.CanvasTexture {
  return texture(canvas(1024, 2048, (c) => {
    names.forEach((n, i) => {
      const x = (i % 2) * 512; const y = Math.floor(i / 2) * 96;
      c.fillStyle = '#fff'; c.fillRect(x, y, 512, 96); c.fillStyle = '#163f7a'; c.fillRect(x + 5, y + 5, 502, 86); text(c, n, x + 256, y + 50, 54, '#fff', 600);
    });
  }), true, false);
}
export const nameUV = (i: number): [number, number, number, number] => [(i % 2) / 2, 1 - ((Math.floor(i / 2) + 1) * 96) / 2048, (i % 2) / 2 + 0.5, 1 - (Math.floor(i / 2) * 96) / 2048];
