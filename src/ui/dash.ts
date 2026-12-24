/** Canvas instruments: six different clusters and the navigation screen. */
import type { Theme } from '../models/cockpit';
import type { Car } from '../sim/car';
import type { DriverState } from '../sim/examiner';
import type { Guide, Navi } from '../sim/navi';
import { clamp } from '../sim/path';
import type { Network } from '../world/network';

type C = CanvasRenderingContext2D;
export interface DashInfo { car: Car; state: DriverState; flash: boolean; limit: number; dist: number; clock: string; temp: number }
const G = '#38d66b'; const R = '#ff3b30'; const B = '#3f8cff'; const Y = '#ffb21c';

function dial(c: C, T: Theme, x: number, y: number, r: number, v: number, max: number, step: number, sub: number, label: string, red = Infinity, div = 1, a0 = 2.35, a1 = 6.93) {
  const d = T.dials; const ang = (q: number) => a0 + (a1 - a0) * clamp(q / max, 0, 1.02);
  c.lineCap = 'butt'; c.strokeStyle = d.ink; c.globalAlpha = 0.25; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r, a0, a1); c.stroke(); c.globalAlpha = 1;
  if (red < max) { c.strokeStyle = R; c.lineWidth = r * 0.06; c.beginPath(); c.arc(x, y, r * 0.96, ang(red), a1); c.stroke(); }
  c.fillStyle = d.ink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `600 ${r * 0.17}px ${d.font}`;
  for (let q = 0; q <= max + 0.01; q += step / sub) {
    const big = Math.abs(q / step - Math.round(q / step)) < 0.01; const a = ang(q); const l = big ? 0.14 : 0.07; c.strokeStyle = q >= red ? R : d.ink; c.lineWidth = big ? r * 0.028 : r * 0.014;
    c.beginPath(); c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); c.lineTo(x + Math.cos(a) * r * (1 - l), y + Math.sin(a) * r * (1 - l)); c.stroke();
    if (big) c.fillText(String(Math.round(q / div)), x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72);
  }
  c.globalAlpha = 0.6; c.font = `500 ${r * 0.12}px ${d.font}`; c.fillText(label, x, y + r * 0.36); c.globalAlpha = 1;
  const a = ang(v); c.strokeStyle = d.needle; c.lineWidth = r * 0.045; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - Math.cos(a) * r * 0.14, y - Math.sin(a) * r * 0.14); c.lineTo(x + Math.cos(a) * r * 0.88, y + Math.sin(a) * r * 0.88); c.stroke();
  c.fillStyle = '#1b1d20'; c.beginPath(); c.arc(x, y, r * 0.1, 0, 7); c.fill();
}
function tell(c: C, x: number, y: number, s: number, kind: string, on: boolean, col: string) {
  c.save(); c.translate(x, y); c.scale(s / 20, s / 20); c.globalAlpha = on ? 1 : 0.09; c.fillStyle = c.strokeStyle = on ? col : '#aaa'; c.lineWidth = 2; c.lineCap = 'round'; c.textAlign = 'center'; c.textBaseline = 'middle';
  const p = (...q: number[]) => { c.beginPath(); for (let i = 0; i < q.length; i += 2) i ? c.lineTo(q[i], q[i + 1]) : c.moveTo(q[i], q[i + 1]); };
  switch (kind) {
    case 'left': p(-10, 0, 0, -8, 0, -3, 9, -3, 9, 3, 0, 3, 0, 8); c.fill(); break;
    case 'right': p(10, 0, 0, -8, 0, -3, -9, -3, -9, 3, 0, 3, 0, 8); c.fill(); break;
    case 'low': case 'high': c.beginPath(); c.arc(0, 0, 7, -1.57, 1.57); c.closePath(); c.stroke(); for (const k of [-5, 0, 5]) { p(-3, k, -11, kind === 'low' ? k + 3 : k); c.stroke(); } break;
    case 'belt': c.beginPath(); c.arc(0, -6, 3.4, 0, 7); c.fill(); p(-6, 9, -5, -1, 5, -1, 6, 9); c.stroke(); p(-5, 0, 6, 8); c.stroke(); break;
    case 'park': c.beginPath(); c.arc(0, 0, 6.5, 0, 7); c.stroke(); c.font = '700 10px Arial'; c.fillText('P', 0, 0.5); c.beginPath(); c.arc(0, 0, 10, 2.4, 3.9); c.stroke(); c.beginPath(); c.arc(0, 0, 10, -0.75, 0.75); c.stroke(); break;
    case 'batt': c.strokeRect(-9, -5, 18, 11); c.fillRect(-7, -8, 4, 3); c.fillRect(3, -8, 4, 3); c.font = '700 9px Arial'; c.fillText('– +', 0, 1); break;
    case 'oil': p(-10, -2, -3, -2, -1, 4, 6, 4, 11, -3); c.stroke(); p(-3, -2, 4, -2, 6, 4); c.stroke(); break;
    case 'abs': c.beginPath(); c.arc(0, 0, 9, 0, 7); c.stroke(); c.font = '700 7px Arial'; c.fillText('ABS', 0, 0.5); break;
    case 'ready': c.font = '700 9px Arial'; c.fillText('READY', 0, 0); break;
  }
  c.restore();
}
export const gearText = (car: Car) => (car.spec.drive === 'manual' ? (car.gear === 0 ? 'N' : car.gear < 0 ? 'R' : String(car.gear)) : car.selector === 'D' && car.spec.drive === 'auto' ? `D${car.gear}` : car.selector);

export function drawCluster(c: C, w: number, h: number, T: Theme, i: DashInfo) {
  const { car, state } = i; const d = T.dials; const kmh = Math.abs(car.v) * 3.6; const ev = car.spec.drive === 'ev'; const on = car.running || car.cranking > 0;
  c.fillStyle = d.bg; c.fillRect(0, 0, w, h);
  const font = (px: number, wt = 600) => { c.font = `${wt} ${px}px ${d.font}`; }; c.textBaseline = 'middle';
  const text = (s: string, x: number, y: number, px: number, col = d.ink, al: CanvasTextAlign = 'center', wt = 600) => { c.fillStyle = col; c.textAlign = al; font(px, wt); c.fillText(s, x, y); };
  const gear = gearText(car);
  const infoCol = (x: number) => { text(gear, x, h * 0.42, h * 0.3, T.glow); text(`${i.temp}°C`, x, h * 0.64, h * 0.085, d.ink, 'center', 500); text(i.clock, x, h * 0.74, h * 0.085, d.ink, 'center', 500); text(`${(car.odometer / 1000).toFixed(1).replace('.', ',')} km`, x, h * 0.84, h * 0.075, d.ink, 'center', 400); };
  if (T.cluster === 'round') { // kiebitz: one big speedometer, small rev counter
    dial(c, T, w * 0.62, h * 0.53, h * 0.45, kmh, 200, 20, 2, 'km/h'); dial(c, T, w * 0.2, h * 0.55, h * 0.34, car.rpm, 7000, 1000, 2, '×1000/min', car.spec.redline, 1000);
    text(gear, w * 0.62, h * 0.86, h * 0.13, T.glow); text(i.clock, w * 0.2, h * 0.87, h * 0.075);
  } else if (T.cluster === 'sport') { // falke: rev counter in the middle with digital speed
    dial(c, T, w * 0.5, h * 0.53, h * 0.47, car.rpm, 8000, 1000, 5, '', car.spec.redline, 1000);
    text(String(Math.round(kmh)), w * 0.5, h * 0.72, h * 0.21); text('km/h', w * 0.5, h * 0.88, h * 0.07, '#aaa'); text(gear, w * 0.86, h * 0.42, h * 0.38, car.rpm > car.spec.redline * 0.93 ? R : d.ink); text('GANG', w * 0.86, h * 0.66, h * 0.07, '#888');
    text(i.clock, w * 0.14, h * 0.38, h * 0.1); text(`${i.temp}°C`, w * 0.14, h * 0.52, h * 0.09, '#aaa'); text(`${(car.odometer / 1000).toFixed(1).replace('.', ',')} km`, w * 0.14, h * 0.65, h * 0.08, '#aaa');
    const lit = clamp((car.rpm - 4200) / (car.spec.redline - 4200), 0, 1) * 10; for (let k = 0; k < 10; k++) { c.fillStyle = k < lit ? (k > 7 ? R : k > 4 ? Y : G) : '#222'; c.fillRect(w * 0.5 + (k - 5) * w * 0.028, h * 0.012, w * 0.024, h * 0.035); }
  } else if (T.cluster === 'classic' || T.cluster === 'wide') {
    const wide = T.cluster === 'wide'; const rmax = car.spec.fuel === 'Diesel' ? 5000 : 7000;
    if (wide) { const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#2a1708'); g.addColorStop(0.5, '#0b0a0a'); g.addColorStop(1, '#2a1708'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
    dial(c, T, w * 0.21, h * 0.54, h * 0.43, car.rpm, rmax, 1000, wide ? 4 : 2, '×1000/min', car.spec.redline, 1000); dial(c, T, w * 0.79, h * 0.54, h * 0.43, kmh, wide ? 260 : 240, wide ? 40 : 20, 2, 'km/h'); infoCol(w * 0.5); text(`${Math.round(kmh)}`, w * 0.79, h * 0.86, h * 0.12);
  } else if (T.cluster === 'tablet') { // kolibri: friendly digital
    text(String(Math.round(kmh)), w * 0.36, h * 0.5, h * 0.5, d.ink, 'center', 700); text('km/h', w * 0.36, h * 0.82, h * 0.1, '#7fa39d');
    const k = clamp(car.power / (car.spec.ps * 0.735), -0.6, 1); c.lineWidth = h * 0.05; c.lineCap = 'round'; c.strokeStyle = '#1e3331'; c.beginPath(); c.arc(w * 0.36, h * 0.52, h * 0.44, 2.6, 6.8); c.stroke(); c.strokeStyle = k < 0 ? G : T.glow; c.beginPath(); const z = 3.6; if (k < 0) c.arc(w * 0.36, h * 0.52, h * 0.44, z + k * 1.6, z); else c.arc(w * 0.36, h * 0.52, h * 0.44, z, z + k * 3.2 + 0.01); c.stroke();
    text(gear, w * 0.82, h * 0.34, h * 0.3, T.glow, 'center', 700); battery(c, w * 0.72, h * 0.56, w * 0.2, h * 0.13, car.soc); text(`${Math.round(car.soc * 100)} %`, w * 0.82, h * 0.78, h * 0.1); text(i.clock, w * 0.82, h * 0.91, h * 0.08, '#7fa39d');
  } else { // albatros: thin strip
    text(String(Math.round(kmh)), w * 0.24, h * 0.5, h * 0.6, d.ink, 'center', 600); text('km/h', w * 0.24, h * 0.86, h * 0.11, '#8ea2bf');
    const x0 = w * 0.4; const ww = w * 0.34; const y = h * 0.44; const zero = x0 + ww * 0.25; c.fillStyle = '#131a26'; c.fillRect(x0, y, ww, h * 0.1); const k = clamp(car.power / (car.spec.ps * 0.735), -0.33, 1); c.fillStyle = k < 0 ? G : T.glow; c.fillRect(k < 0 ? zero + k * ww * 0.75 : zero, y, Math.abs(k) * ww * 0.75, h * 0.1); c.fillStyle = '#fff'; c.fillRect(zero - 1, y - h * 0.04, 2, h * 0.18);
    text(`${Math.round(car.power)} kW`, x0 + ww / 2, h * 0.7, h * 0.13, '#b9c8de'); battery(c, w * 0.8, h * 0.66, w * 0.15, h * 0.14, car.soc); text(`${Math.round(car.soc * 100)} %`, w * 0.875, h * 0.91, h * 0.1, '#b9c8de'); text(gear, w * 0.875, h * 0.38, h * 0.36, d.ink); text(i.clock, x0 + ww / 2, h * 0.9, h * 0.1, '#8ea2bf');
  }
  // tell-tales
  const t = h * 0.1; const y = T.cluster === 'sport' ? h * 0.12 : h * 0.09; const lb = (state.blink === -1 || state.hazard) && i.flash; const rb = (state.blink === 1 || state.hazard) && i.flash;
  const m = T.cluster === 'round' ? 0.4 : 0.5;
  tell(c, w * 0.05, y, t * 1.35, 'left', lb, G); tell(c, w * 0.95, y, t * 1.35, 'right', rb, G);
  const row = T.cluster === 'sport' ? [0.12, 0.17, 0.22, 0.27, 0.73, 0.78, 0.83, 0.88] : T.cluster === 'round' ? [0.31, 0.355, 0.4, 0.445, 0.85, 0.9, 0.85, 0.9] : [m - 0.16, m - 0.11, m - 0.06, m - 0.01, m + 0.04, m + 0.09, m + 0.14, m + 0.19];
  const ry = (k: number) => (T.cluster === 'round' ? (k > 5 ? h * 0.92 : k > 3 ? h * 0.8 : y) : y); const S: [string, boolean, string][] = [['low', state.low, G], ['high', state.high, B], ['belt', !state.belt, R], ['park', car.handbrake || car.selector === 'P' && car.spec.drive !== 'manual', R], ['abs', car.abs, Y], [ev ? 'ready' : 'batt', ev ? car.running : !car.running && on !== car.running, ev ? G : R], [ev ? 'batt' : 'oil', !car.running, R]];
  S.forEach(([k, o, col], n) => tell(c, w * row[n], ry(n), t, k, o, col));
  if (i.limit && kmh > i.limit + 3) { c.strokeStyle = R; c.lineWidth = h * 0.02; c.globalAlpha = i.flash ? 1 : 0.4; c.strokeRect(1, 1, w - 2, h - 2); c.globalAlpha = 1; }
}
function battery(c: C, x: number, y: number, w: number, h: number, k: number) { c.strokeStyle = '#8ea2a0'; c.lineWidth = 2; c.strokeRect(x, y, w, h); c.fillStyle = '#8ea2a0'; c.fillRect(x + w, y + h * 0.3, w * 0.05, h * 0.4); c.fillStyle = k < 0.15 ? R : G; c.fillRect(x + 3, y + 3, (w - 6) * k, h - 6); }

export function turnArrow(c: C, x: number, y: number, s: number, g: Guide['turn'], exit = 1, col = '#fff') {
  c.save(); c.translate(x, y); c.scale(s / 100, s / 100); c.strokeStyle = c.fillStyle = col; c.lineWidth = 15; c.lineCap = 'butt'; c.lineJoin = 'round';
  const head = (hx: number, hy: number, a: number) => { c.save(); c.translate(hx, hy); c.rotate(a); c.beginPath(); c.moveTo(22, 0); c.lineTo(-8, -23); c.lineTo(-8, 23); c.fill(); c.restore(); };
  c.beginPath();
  if (g === 'left' || g === 'right') { const k = g === 'left' ? -1 : 1; c.moveTo(-18 * k, 44); c.lineTo(-18 * k, -4); c.quadraticCurveTo(-18 * k, -20, 0, -20); c.lineTo(14 * k, -20); c.stroke(); head(20 * k, -20, k < 0 ? Math.PI : 0); } else if (g === 'straight') { c.moveTo(0, 44); c.lineTo(0, -16); c.stroke(); head(0, -22, -Math.PI / 2); } else if (g === 'exit') { c.lineWidth = 9; c.globalAlpha = 0.35; c.arc(0, -4, 25, 0, 7); c.stroke(); c.globalAlpha = 1; c.lineWidth = 13; const e = Math.PI / 2 - (exit * Math.PI) / 2; c.beginPath(); c.moveTo(0, 48); c.lineTo(0, 21); c.arc(0, -4, 25, Math.PI / 2, e, true); c.stroke(); head(Math.cos(e) * 36, -4 + Math.sin(e) * 36, e); c.font = '700 30px "Inter Variable",Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(exit), 0, -3); } else { c.beginPath(); c.arc(0, -12, 22, 0.6, Math.PI - 0.6, true); c.lineTo(0, 40); c.closePath(); c.fill(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(0, -12, 8, 0, 7); c.fill(); }
  c.restore();
}
export const metres = (d: number) => (d >= 1000 ? `${(d / 1000).toFixed(1).replace('.', ',')} km` : `${Math.max(0, Math.round(d / 10) * 10)} m`);

/** Heading-up street map. */
export function drawNavi(c: C, w: number, h: number, net: Network, navi: Navi, car: Car, limit: number, night: boolean, zoom: number, accent: string) {
  const bg = night ? '#10161f' : '#e9ebe4'; const land = night ? '#18212d' : '#d3dfc3'; const road = night ? '#3b4a5e' : '#ffffff'; const edge = night ? '#0a0e14' : '#c2c4bd'; const ink = night ? '#c8d4e4' : '#3b434c';
  c.fillStyle = bg; c.fillRect(0, 0, w, h);
  const cx = w * 0.5; const cy = h * 0.72; const k = (h / 100) * zoom;
  c.save(); c.translate(cx, cy); c.rotate(-car.a - Math.PI / 2); c.scale(k, k); c.translate(-car.x, -car.z);
  c.fillStyle = land; for (const n of net.edges) if (n.def.use === 'feld' || n.def.use === 'villen') { const m = n.center.at(n.center.length / 2); if (Math.hypot(m.x - car.x, m.z - car.z) < 300) { c.beginPath(); c.arc(m.x, m.z, 45, 0, 7); c.fill(); } }
  const trace = (p: { xs: Float64Array; zs: Float64Array }) => { c.beginPath(); for (let i = 0; i < p.xs.length; i++) i ? c.lineTo(p.xs[i], p.zs[i]) : c.moveTo(p.xs[i], p.zs[i]); };
  const near = net.edges.filter((e) => e.center.project(car.x, car.z).d < 210 / zoom); c.lineCap = 'round'; c.lineJoin = 'round';
  for (const pass of [0, 1]) for (const e of near) { trace(e.full); c.strokeStyle = pass ? (e.def.cls === 'gleis' ? '#8a6f8f' : e.def.cls === 'bahn' ? (night ? '#3d62a0' : '#8fb2e3') : road) : edge; c.lineWidth = e.def.cls === 'gleis' ? 2 : Math.max(5, e.hw * 1.25) + (pass ? 0 : 2); c.stroke(); }
  for (const e of near) if (e.prof.tram) { trace(e.full); c.strokeStyle = '#b06ab0'; c.lineWidth = 0.8; c.stroke(); }
  if (navi.line.length) { c.beginPath(); navi.line.forEach((p, i) => (i ? c.lineTo(p.x, p.z) : c.moveTo(p.x, p.z))); c.strokeStyle = night ? '#1c4fa8' : '#1f5fd0'; c.lineWidth = 6.4; c.stroke(); c.strokeStyle = accent; c.lineWidth = 4.4; c.stroke(); }
  c.fillStyle = ink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '600 6px "Inter Variable",Arial';
  for (const e of near) { if (e.def.cls === 'gleis' || e.center.length < 45) continue; const p = e.center.at(e.center.length / 2); let a = p.a; const vis = Math.cos(a - car.a - Math.PI / 2); if (vis < 0) a += Math.PI; c.save(); c.translate(p.x, p.z); c.rotate(a); c.lineWidth = 1.6; c.strokeStyle = road; c.strokeText(e.def.name, 0, 0); c.fillText(e.def.name, 0, 0); c.restore(); }
  if (navi.target) { const l = navi.target.edge.lanes.filter((q) => q.dir === navi.target!.dir && !q.tram).pop()!; const p = l.path.at(navi.target.s); c.fillStyle = '#e0392b'; c.beginPath(); c.arc(p.x, p.z, 4, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(p.x, p.z, 1.6, 0, 7); c.fill(); }
  c.restore();
  c.save(); c.translate(cx, cy); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0, -h * 0.065); c.lineTo(h * 0.05, h * 0.05); c.lineTo(0, h * 0.025); c.lineTo(-h * 0.05, h * 0.05); c.closePath(); c.fill(); c.fillStyle = '#e0392b'; c.scale(0.72, 0.72); c.fill(); c.restore();
  const g = navi.guide;
  if (g) { const bh = h * 0.24; c.fillStyle = night ? '#0d2a55' : '#174a94'; c.fillRect(0, 0, w, bh); const im = document.createElement('canvas'); void im; turnArrow(c, bh * 0.62, bh * 0.52, bh * 0.95, g.turn, g.exit); c.fillStyle = '#fff'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = `700 ${bh * 0.42}px "Inter Variable",Arial`; c.fillText(metres(g.dist), bh * 1.25, bh * 0.33); c.font = `500 ${bh * 0.26}px "Inter Variable",Arial`; c.fillText(g.turn === 'arrive' ? 'Ziel: ' + g.street : g.street, bh * 1.25, bh * 0.74, w - bh * 1.4); }
  if (navi.target) { c.fillStyle = night ? 'rgba(10,16,24,.85)' : 'rgba(255,255,255,.88)'; c.fillRect(0, h * 0.89, w * 0.36, h * 0.11); c.fillStyle = ink; c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = `600 ${h * 0.062}px "Inter Variable",Arial`; c.fillText(`noch ${metres(navi.remaining)}`, w * 0.025, h * 0.947); }
  if (limit) { const x = w * 0.91; const y = h * 0.86; const r = h * 0.095; c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.strokeStyle = '#c1121c'; c.lineWidth = r * 0.24; c.beginPath(); c.arc(x, y, r * 0.86, 0, 7); c.stroke(); c.fillStyle = '#111'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 ${r * (limit > 99 ? 0.72 : 0.95)}px "Inter Variable",Arial`; c.fillText(String(limit), x, y + r * 0.05); }
}

/** North-up town map for choosing a destination. */
export interface MapView { x: number; z: number; k: number }
export function drawTownMap(c: C, w: number, h: number, net: Network, navi: Navi, car: { x: number; z: number; a: number }, v: MapView, pick: { x: number; z: number } | null) {
  c.fillStyle = '#e3e9d8'; c.fillRect(0, 0, w, h); c.save(); c.translate(w / 2, h / 2); c.scale(v.k, v.k); c.translate(-v.x, -v.z); c.lineCap = 'round'; c.lineJoin = 'round';
  const edges = net.edges.filter((e) => !e.def.practice); const trace = (p: { xs: Float64Array; zs: Float64Array }) => { c.beginPath(); for (let i = 0; i < p.xs.length; i++) i ? c.lineTo(p.xs[i], p.zs[i]) : c.moveTo(p.xs[i], p.zs[i]); };
  for (const e of edges) if (e.def.use && e.def.use !== 'feld') { trace(e.full); c.strokeStyle = e.def.use === 'markt' ? '#f3dcb6' : '#dcdad3'; c.lineWidth = 74; c.stroke(); }
  for (const pass of [0, 1]) for (const e of edges) { const big = e.def.cls === 'ring' || e.def.cls === 'allee' || e.def.cls === 'land'; trace(e.full); c.strokeStyle = e.def.cls === 'gleis' ? '#a58fa8' : e.def.cls === 'bahn' || e.def.cls === 'rampe' ? (pass ? '#7fa6dc' : '#2f5f9f') : pass ? (big ? '#ffe39a' : '#ffffff') : big ? '#c9a23c' : '#a9aca6'; c.lineWidth = e.def.cls === 'gleis' ? 2 : Math.max(8, e.hw * 1.7) + (pass ? 0 : 3); c.stroke(); }
  if (navi.line.length) { c.beginPath(); navi.line.forEach((p, i) => (i ? c.lineTo(p.x, p.z) : c.moveTo(p.x, p.z))); c.strokeStyle = '#1f5fd0'; c.lineWidth = Math.max(6, 5 / v.k); c.stroke(); }
  const fs = Math.max(9, 12 / v.k); c.font = `600 ${fs}px "Inter Variable",Arial`; c.textAlign = 'center'; c.textBaseline = 'middle'; const seen: [string, number, number][] = [];
  for (const e of [...edges].sort((a, b) => b.center.length - a.center.length)) { const L = e.center.length; if (e.def.cls === 'gleis' || c.measureText(e.def.name).width > L * 1.1) continue; const p = e.center.at(L / 2); if (seen.some((q) => q[0] === e.def.name && Math.hypot(q[1] - p.x, q[2] - p.z) < 260)) continue; seen.push([e.def.name, p.x, p.z]); let a = p.a; if (Math.cos(a) < -0.01) a += Math.PI; c.save(); c.translate(p.x, p.z); c.rotate(a); c.strokeStyle = '#ffffffd0'; c.lineWidth = fs * 0.3; c.strokeText(e.def.name, 0, 0); c.fillStyle = '#2b3138'; c.fillText(e.def.name, 0, 0); c.restore(); }
  const pin = (x: number, z: number, col: string) => { const r = 11 / v.k; c.fillStyle = col; c.strokeStyle = '#fff'; c.lineWidth = 2.5 / v.k; c.beginPath(); c.arc(x, z - r * 2, r, Math.PI * 0.85, Math.PI * 2.15); c.lineTo(x, z); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, z - r * 2, r * 0.38, 0, 7); c.fill(); };
  if (navi.target) { const l = navi.target.edge.lanes.filter((q) => q.dir === navi.target!.dir && !q.tram).pop()!; const p = l.path.at(navi.target.s); pin(p.x, p.z, '#1f5fd0'); } if (pick) pin(pick.x, pick.z, '#e0392b');
  c.translate(car.x, car.z); c.rotate(car.a + Math.PI / 2); c.scale(1 / v.k, 1 / v.k); c.fillStyle = '#e0392b'; c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -15); c.lineTo(11, 11); c.lineTo(0, 5); c.lineTo(-11, 11); c.closePath(); c.stroke(); c.fill(); c.restore();
}
