/** Procedural houses with real relief. The current mesher matrix puts the front wall's foot centre at the origin, facing +Z. */
import type { Mesher, V3 } from '../gfx/mesher';
import { SHOPS, WIN_COLS, WIN_ROWS } from '../gfx/textures';
import { rng } from '../sim/path';

export type Style = 'altbau' | 'gruenderzeit' | 'modern' | 'nachkrieg' | 'fachwerk' | 'villa' | 'buero' | 'halle';
export interface BuildingSpec { width: number; depth: number; floors: number; style: Style; shop: boolean; seed: number; openLeft?: boolean; openRight?: boolean }

const WALLS: Record<Style, string[]> = {
  altbau: ['#e9d9b4', '#d9b98c', '#c9d3c0', '#e6c4ae', '#d8dcd8', '#e3cf9a', '#bcc8d2', '#d8a98e'],
  gruenderzeit: ['#efe3c8', '#d3b07f', '#cfd8d8', '#dfb9a2', '#c7d0b4', '#ece8de', '#c98f73'],
  modern: ['#f0efeb', '#dcdcd8', '#c9ccce', '#e8e2d6'],
  nachkrieg: ['#e8e0cc', '#dcd3bf', '#e6d2b0', '#d5dbd6', '#ead9c8'],
  fachwerk: ['#f3eee0', '#efe4c8', '#f0e9da'],
  villa: ['#f4efe2', '#e9dcc0', '#dfe5e6', '#f0d9c6'],
  buero: ['#b9c0c6', '#a3a9ae', '#d0cbc0'],
  halle: ['#aeb7bd', '#c4c7c4', '#8fa3b3'],
};
const ROOFS = ['#9c4a34', '#8a3f2e', '#6d4a3f', '#4d4e54', '#a5583c', '#5a4640'];

export function building(M: Mesher, s: BuildingSpec): number {
  const r = rng(s.seed);
  const pick = <T,>(a: T[]): T => a[Math.floor(r() * a.length)];
  const W = s.width; const D = s.depth; const x0 = -W / 2; const x1 = W / 2;
  const old = s.style === 'altbau' || s.style === 'gruenderzeit';
  const wall = pick(WALLS[s.style]);
  const trim = old ? '#f4efe3' : s.style === 'fachwerk' ? '#5a3a26' : '#e6e6e2';
  const ground = s.shop ? 3.9 : old ? 3.7 : 3.2;
  const fh = old ? 3.45 : s.style === 'halle' ? 5 : 2.95;
  const H = ground + (s.floors - 1) * fh;
  const type = old ? 0 : s.style === 'modern' || s.style === 'buero' ? 2 : s.style === 'fachwerk' ? 3 : 1;
  const winW = old ? 1.15 : s.style === 'buero' ? 2.1 : s.style === 'modern' ? 1.9 : 1.3;
  const winH = old ? 2.0 : s.style === 'buero' ? 1.7 : s.style === 'modern' ? 1.9 : 1.4;
  const bays = Math.max(2, Math.round((W - 0.6) / (s.style === 'modern' || s.style === 'buero' ? 3.1 : old ? 2.35 : 2.7)));
  const bw = W / bays;
  const uv = 1 / 3;
  const wuv = (ax: number, ay: number, bx: number, by: number): [number, number, number, number] => [ax * uv, ay * uv, bx * uv, by * uv];
  const winUV = (t: number): [number, number, number, number] => { const row = Math.floor(r() * WIN_ROWS); return [t / WIN_COLS, 1 - (row + 1) / WIN_ROWS, (t + 1) / WIN_COLS, 1 - row / WIN_ROWS]; };
  const winMat = () => (r() < 0.45 ? 'winLit' : 'win');

  if (s.style === 'halle') {
    M.color(wall).box('metal', x0, 0, -D, x1, H, 0, 'y');
    M.color('#4b5560').box('plain', x0 - 0.1, H, -D - 0.1, x1 + 0.1, H + 0.5, 0.1, 'y');
    M.color('#ffffff');
    for (let i = 0; i < bays; i++) { const a = x0 + i * bw + 0.5; M.color(i % 3 ? '#66717a' : '#3f4a55').box('metal', a, 0, 0, a + bw - 1, 3.6, 0.06, 'yz'); }
    const k = Math.floor(r() * 16); void k;
    return H;
  }

  // front wall with recessed windows
  const depth = old ? 0.24 : 0.16;
  const cell = (cx0: number, cx1: number, y0: number, y1: number, hx0: number, hx1: number, hy0: number, hy1: number, fill: () => void) => {
    M.color(wall);
    const q = (a: number, b: number, c: number, d: number) => { if (c - a > 0.01 && d - b > 0.01) M.quad('plaster', [a, b, 0], [c, b, 0], [c, d, 0], [a, d, 0], wuv(a, b, c, d)); };
    q(cx0, y0, cx1, hy0); q(cx0, hy1, cx1, y1); q(cx0, hy0, hx0, hy1); q(hx1, hy0, cx1, hy1);
    M.quad('plaster', [hx0, hy0, 0], [hx0, hy0, -depth], [hx0, hy1, -depth], [hx0, hy1, 0]).quad('plaster', [hx1, hy0, -depth], [hx1, hy0, 0], [hx1, hy1, 0], [hx1, hy1, -depth]);
    M.quad('plaster', [hx0, hy1, -depth], [hx1, hy1, -depth], [hx1, hy1, 0], [hx0, hy1, 0]).quad('plaster', [hx0, hy0, 0], [hx1, hy0, 0], [hx1, hy0, -depth], [hx0, hy0, -depth]);
    fill();
  };
  const door = Math.floor(r() * bays);
  const balcony = (old && r() < 0.5) || s.style === 'modern' || (s.style === 'nachkrieg' && r() < 0.5) ? (door + 1 + Math.floor(r() * (bays - 1))) % bays : -1;
  for (let f = 0; f < s.floors; f++) {
    const y0 = f === 0 ? 0 : ground + (f - 1) * fh;
    const y1 = f === 0 ? ground : y0 + fh;
    if (f === 0 && s.shop) {
      const n = Math.max(1, Math.floor((W - 2.2) / 6.2));
      const dw = 1.5; const sw = (W - dw - 0.8) / n;
      cell(x0, x0 + dw + 0.4, 0, y1, x0 + 0.4, x0 + 0.4 + dw - 0.4, 0.05, 2.6, () => doorQuad(M, x0 + 0.4, x0 + dw, 0.05, 2.6, depth, pick(['#4a2f22', '#2d4436', '#34414f'])));
      for (let i = 0; i < n; i++) {
        const a = x0 + dw + 0.4 + i * sw; const id = Math.floor(r() * SHOPS.length);
        cell(a, i === n - 1 ? x1 : a + sw, 0, y1, a + 0.2, a + sw - 0.2, 0.18, 3.35, () => {
          const u = (id % 4) / 4; const v = 1 - Math.floor(id / 4) / 4;
          M.color('#ffffff').quad('shop', [a + 0.2, 0.18, -depth], [a + sw - 0.2, 0.18, -depth], [a + sw - 0.2, 3.35, -depth], [a + 0.2, 3.35, -depth], [u, v - 0.25, u + 0.25, v]);
        });
        if (r() < 0.55) { // awning
          const c = pick(['#a3302c', '#2f6043', '#24507a', '#c98a2b', '#6e6a62']);
          const k = 8; for (let j = 0; j < k; j++) { const p = a + 0.2 + ((sw - 0.4) * j) / k; const q = p + (sw - 0.4) / k; M.color(j % 2 ? '#f3efe4' : c).quad('cloth', [p, 2.42, 1.25], [q, 2.42, 1.25], [q, 2.78, 0], [p, 2.78, 0]).quad('cloth', [p, 2.2, 1.25], [q, 2.2, 1.25], [q, 2.42, 1.25], [p, 2.42, 1.25]); }
        }
      }
    } else for (let i = 0; i < bays; i++) {
      const a = x0 + i * bw; const c = a + bw / 2;
      if (f === 0 && i === door) {
        cell(a, a + bw, 0, y1, c - 0.62, c + 0.62, 0.05, 2.65, () => doorQuad(M, c - 0.62, c + 0.62, 0.05, 2.65, depth, pick(['#4a2f22', '#2d4436', '#34414f', '#6b2a22'])));
        M.color('#b9b5aa').box('plain', c - 0.85, 0, 0, c + 0.85, 0.16, 0.45, 'yz');
        if (!old) M.color('#8a9096').box('plain', c - 0.95, 2.8, 0, c + 0.95, 2.9, 0.9, 'z');
        continue;
      }
      const isBal = i === balcony && f > 0;
      const hw = winW / 2; const sill = isBal ? y0 + 0.12 : y0 + (f === 0 ? 1.0 : s.style === 'modern' ? 0.55 : 0.82);
      const top = Math.min(sill + winH + (isBal ? 0.7 : 0), y1 - 0.3);
      cell(a, a + bw, y0, y1, c - hw, c + hw, sill, top, () => { M.color('#ffffff').quad(winMat(), [c - hw, sill, -depth], [c + hw, sill, -depth], [c + hw, top, -depth], [c - hw, top, -depth], winUV(type)); });
      M.color(trim);
      if (!isBal) M.box('plain', c - hw - 0.08, sill - 0.09, -0.02, c + hw + 0.08, sill, 0.12, 'yz');
      if (old) {
        M.box('plain', c - hw - 0.16, sill, 0, c - hw, top, 0.05, 'zyY').box('plain', c + hw, sill, 0, c + hw + 0.16, top, 0.05, 'zyY');
        M.box('plain', c - hw - 0.24, top, 0, c + hw + 0.24, top + 0.2, 0.13, 'z');
        if (s.style === 'gruenderzeit' && f === 1) { const p: V3[] = [[c - hw - 0.26, top + 0.2, 0.1], [c + hw + 0.26, top + 0.2, 0.1], [c, top + 0.55, 0.1]]; M.tri('plain', p[0], p[1], p[2]); }
      }
      if (isBal) {
        const b = bw * 0.46; const o = 1.15;
        M.color('#cfcac0').box('plain', c - b, y0 - 0.08, 0, c + b, y0 + 0.08, o, 'z');
        if (old) { M.color('#24272b'); for (let k = 0; k <= 12; k++) { const p = c - b + (2 * b * k) / 12; M.box('plain', p - 0.012, y0 + 0.08, o - 0.04, p + 0.012, y0 + 1.0, o - 0.015, 'yY'); } M.box('plain', c - b, y0 + 1, o - 0.06, c + b, y0 + 1.05, o); for (const e of [c - b, c + b - 0.03]) M.box('plain', e, y0 + 0.08, 0, e + 0.03, y0 + 1.05, o, 'yz'); } else { M.color(s.style === 'modern' ? '#9fb4bd' : pick(['#c98f3c', '#7d95a5', '#b1684c'])).box('plain', c - b, y0 + 0.08, o - 0.05, c + b, y0 + 1.02, o).box('plain', c - b, y0 + 0.08, 0, c - b + 0.05, y0 + 1.02, o, 'z').box('plain', c + b - 0.05, y0 + 0.08, 0, c + b, y0 + 1.02, o, 'z'); }
        if (r() < 0.6) { M.color('#4d7a35').box('plain', c - b + 0.1, y0 + 0.85, o, c + b - 0.1, y0 + 1.1, o + 0.2, 'z'); for (let k = 0; k < 7; k++) M.color(pick(['#d4364a', '#e8b13a', '#c65fa8'])).box('plain', c - b + 0.15 + k * b * 0.26, y0 + 1.02, o + 0.02, c - b + 0.27 + k * b * 0.26, y0 + 1.15, o + 0.22, 'yz'); }
      }
    }
  }
  // side and rear walls with flat windows
  M.color(wall);
  M.quad('plaster', [x1, 0, -D], [x0, 0, -D], [x0, H, -D], [x1, H, -D], wuv(0, 0, W, H));
  M.quad('plaster', [x0, 0, -D], [x0, 0, 0], [x0, H, 0], [x0, H, -D], wuv(0, 0, D, H)).quad('plaster', [x1, 0, 0], [x1, 0, -D], [x1, H, -D], [x1, H, 0], wuv(0, 0, D, H));
  M.color('#ffffff');
  const flat = (side: -1 | 1 | 0) => {
    const len = side ? D : W; const n = Math.max(1, Math.floor(len / 3.6));
    for (let f = 0; f < s.floors; f++) for (let i = 0; i < n; i++) {
      const y = (f === 0 ? 0 : ground + (f - 1) * fh) + 0.95; const p = ((i + 0.5) / n) * len; const w = Math.min(winW, 1.4) / 2; const h = Math.min(winH, 1.8);
      if (side === 0) { const c = x1 - p; M.quad(winMat(), [c + w, y, -D - 0.02], [c - w, y, -D - 0.02], [c - w, y + h, -D - 0.02], [c + w, y + h, -D - 0.02], winUV(type)); } else if (side === -1) { const c = -D + p; M.quad(winMat(), [x0 - 0.02, y, c - w], [x0 - 0.02, y, c + w], [x0 - 0.02, y + h, c + w], [x0 - 0.02, y + h, c - w], winUV(type)); } else { const c = -p; M.quad(winMat(), [x1 + 0.02, y, c + w], [x1 + 0.02, y, c - w], [x1 + 0.02, y + h, c - w], [x1 + 0.02, y + h, c + w], winUV(type)); }
    }
  };
  flat(0);
  if (s.openLeft) flat(-1);
  if (s.openRight) flat(1);

  if (old) { // cornices and plinth
    M.color(trim).box('plain', x0, ground - 0.28, 0, x1, ground - 0.05, 0.14, 'z').box('plain', x0, H - 0.42, 0, x1, H - 0.2, 0.18, 'z').box('plain', x0, H - 0.2, 0, x1, H + 0.02, 0.38, 'z');
    M.color('#a39c8d').box('plain', x0, 0, 0, x1, 0.55, 0.05, 'zy');
    if (s.style === 'gruenderzeit') { M.color(trim); for (const e of [x0, x1 - 0.4]) for (let k = 0; k < Math.floor(H / 0.7); k += 2) M.box('plain', e, k * 0.7 + 0.6, 0, e + 0.4, k * 0.7 + 1.2, 0.05, 'z'); }
  } else if (s.style === 'nachkrieg' || s.style === 'villa') M.color('#8f8a80').box('plain', x0, 0, 0, x1, 0.4, 0.03, 'zy');
  if (s.style === 'fachwerk') {
    M.color('#54331f');
    for (let f = 1; f < s.floors; f++) { const y = ground + (f - 1) * fh; M.box('plain', x0, y - 0.12, 0, x1, y + 0.14, 0.09, 'z'); for (let i = 0; i <= bays; i++) { const p = Math.min(Math.max(x0 + i * bw, x0 + 0.1), x1 - 0.1); M.box('plain', p - 0.1, y, 0, p + 0.1, y + fh, 0.07, 'zyY'); }
      for (let i = 0; i < bays; i++) { const p = x0 + i * bw + 0.1; const q = p + 0.55; if ((i + f) % 2) { M.quad('plain', [p, y + 0.1, 0.05], [p + 0.18, y + 0.1, 0.05], [q, y + fh, 0.05], [q - 0.18, y + fh, 0.05]); } else { const e = p + bw - 0.2; M.quad('plain', [e - 0.18, y + 0.1, 0.05], [e, y + 0.1, 0.05], [e - 0.4, y + fh, 0.05], [e - 0.58, y + fh, 0.05]); } } }
    M.box('plain', x0, H - 0.2, 0, x1, H, 0.1, 'z');
  }
  // rainwater pipe
  M.color('#7e8587').box('plain', x1 - 0.22, 0, 0.02, x1 - 0.12, H, 0.12, 'yYz');

  // roof
  if (s.style === 'modern' || s.style === 'buero') {
    M.color('#8b9094').quad('plain', [x0, H, 0], [x1, H, 0], [x1, H, -D], [x0, H, -D]);
    M.color('#d9d9d5').box('plain', x0 - 0.05, H - 0.02, -0.25, x1 + 0.05, H + 0.45, 0.08, 'y').box('plain', x0 - 0.05, H, -D, x0 + 0.2, H + 0.45, 0, 'y').box('plain', x1 - 0.2, H, -D, x1 + 0.05, H + 0.45, 0, 'y');
    M.color('#777d82').box('plain', -1.5, H, -D * 0.7, 1.2, H + 2.1, -D * 0.4, 'y');
    if (s.style === 'modern' && s.floors > 2) { M.color(pick(['#a8734a', '#69757d', '#8b5a3c'])).box('plain', x0 + bw * door, ground, 0, x0 + bw * door + 0.25, H, 0.06, 'z'); }
    return H + 0.45;
  }
  const roof = pick(ROOFS); const over = 0.45; const pitch = s.style === 'fachwerk' ? 1.15 : old ? 0.8 : 0.72; const rh = (D / 2) * pitch; const ridge = -D / 2;
  M.color(roof);
  const sl = Math.hypot(D / 2 + over, rh);
  if (s.style === 'villa') { // hipped
    const inset = Math.min(W / 2 - 0.4, D / 2);
    const A: V3 = [x0 - over, H - 0.15, over]; const B: V3 = [x1 + over, H - 0.15, over]; const C: V3 = [x1 + over, H - 0.15, -D - over]; const E: V3 = [x0 - over, H - 0.15, -D - over];
    const p: V3 = [x0 + inset, H + rh, ridge]; const q: V3 = [x1 - inset, H + rh, ridge];
    M.quad('roof', A, B, q, p, [0, 0, W / 2.4, sl / 2.4]).quad('roof', C, E, p, q, [0, 0, W / 2.4, sl / 2.4]).tri('roof', B, C, q, [[0, 0], [D / 2.4, 0], [D / 4.8, sl / 2.4]]).tri('roof', E, A, p, [[0, 0], [D / 2.4, 0], [D / 4.8, sl / 2.4]]);
    M.color('#e9e4d8').quad('plain', E, C, B, A);
  } else {
    const y0 = H - over * pitch;
    M.quad('roof', [x0, y0, over], [x1, y0, over], [x1, H + rh, ridge], [x0, H + rh, ridge], [0, 0, W / 2.4, sl / 2.4]).quad('roof', [x1, y0, -D - over], [x0, y0, -D - over], [x0, H + rh, ridge], [x1, H + rh, ridge], [0, 0, W / 2.4, sl / 2.4]);
    M.color(wall).tri('plaster', [x0, H, -D], [x0, H, 0], [x0, H + rh, ridge]).tri('plaster', [x1, H, 0], [x1, H, -D], [x1, H + rh, ridge]);
    M.color('#6f7678').box('plain', x0, y0 - 0.08, over - 0.02, x1, y0 + 0.05, over + 0.12);
    // dormers
    const n = r() < 0.75 ? Math.max(1, Math.floor(bays / 2)) : 0;
    for (let i = 0; i < n; i++) {
      const c = x0 + (W * (i + 0.5)) / n; const z = -0.9; const by = H + (-z) * pitch; const h = 1.45; const back = -((by + h - H) / pitch);
      M.color(old ? trim : wall).quad('plaster', [c - 0.75, by - 0.1, z], [c + 0.75, by - 0.1, z], [c + 0.75, by + h, z], [c - 0.75, by + h, z]);
      M.tri('plaster', [c - 0.75, by, z], [c - 0.75, by + h, z], [c - 0.75, by + h, back]).tri('plaster', [c + 0.75, by, z], [c + 0.75, by + h, back], [c + 0.75, by + h, z]);
      M.color('#ffffff').quad(winMat(), [c - 0.5, by + 0.15, z + 0.03], [c + 0.5, by + 0.15, z + 0.03], [c + 0.5, by + h - 0.1, z + 0.03], [c - 0.5, by + h - 0.1, z + 0.03], winUV(type));
      const bk = back - 0.45 / pitch;
      M.color(roof).quad('roof', [c - 0.9, by + h, z + 0.2], [c, by + h + 0.45, z + 0.2], [c, by + h + 0.45, bk], [c - 0.9, by + h, back]).quad('roof', [c, by + h + 0.45, z + 0.2], [c + 0.9, by + h, z + 0.2], [c + 0.9, by + h, back], [c, by + h + 0.45, bk]);
      M.color(trim).tri('plain', [c - 0.8, by + h, z], [c + 0.8, by + h, z], [c, by + h + 0.4, z]);
    }
  }
  M.color('#8b4b3a'); const cx = x0 + W * (0.2 + r() * 0.6); M.box('plain', cx - 0.35, H + rh * 0.5, ridge - 0.9, cx + 0.35, H + rh + 0.9, ridge - 0.3, 'y');
  return H + rh;
}

function doorQuad(M: Mesher, a: number, b: number, y0: number, y1: number, d: number, col: string) {
  M.color(col).quad('plain', [a, y0, -d], [b, y0, -d], [b, y1, -d], [a, y1, -d]);
  const m = (a + b) / 2;
  M.color('#cfe0e6').quad('win', [m - 0.28, y0 + 1.2, -d + 0.02], [m + 0.28, y0 + 1.2, -d + 0.02], [m + 0.28, y1 - 0.25, -d + 0.02], [m - 0.28, y1 - 0.25, -d + 0.02], [0.52, 0.8, 0.7, 0.96]);
  M.color('#d8d2c0').box('plain', b - 0.2, y0 + 1.0, -d, b - 0.12, y0 + 1.12, -d + 0.08, 'z');
}

export type Landmark = 'kirche' | 'rathaus' | 'bahnhof' | 'schule' | 'krankenhaus' | 'supermarkt' | 'fahrschule';
export const LANDMARK_SIZE: Record<Landmark, [number, number]> = { kirche: [16, 34], rathaus: [34, 16], bahnhof: [46, 16], schule: [40, 15], krankenhaus: [44, 18], supermarkt: [38, 24], fahrschule: [14, 11] };

export function landmark(M: Mesher, kind: Landmark): void {
  const [W, D] = LANDMARK_SIZE[kind];
  const label = (y: number, z: number, i: number, w = 7) => M.color('#ffffff').quad('label', [-w / 2, y, z], [w / 2, y, z], [w / 2, y + w / 8, z], [-w / 2, y + w / 8, z], [0, 1 - (i + 1) / 8, 1, 1 - i / 8]);
  const order: Landmark[] = ['rathaus', 'bahnhof', 'schule', 'krankenhaus', 'supermarkt', 'fahrschule'];
  if (kind === 'kirche') {
    M.color('#cdbf9f');
    M.box('plaster', -5, 0, -34, 5, 9, -7, 'yZ', 1 / 3);
    M.color('#54575e').quad('roof', [-5.6, 8.7, -6.8], [-5.6, 8.7, -34.4], [0, 16, -34.4], [0, 16, -6.8], [0, 0, 11, 4]).quad('roof', [5.6, 8.7, -34.4], [5.6, 8.7, -6.8], [0, 16, -6.8], [0, 16, -34.4], [0, 0, 11, 4]);
    M.color('#cdbf9f').tri('plaster', [5, 9, -34], [-5, 9, -34], [0, 16, -34]);
    M.box('plaster', -3.6, 0, -7.4, 3.6, 24, 0, 'y', 1 / 3);
    const T: V3 = [0, 45, -3.7];
    M.color('#3f6b5c'); const c: V3[] = [[-3.9, 24, 0.3], [3.9, 24, 0.3], [3.9, 24, -7.7], [-3.9, 24, -7.7]];
    for (let i = 0; i < 4; i++) M.tri('roof', c[i], c[(i + 1) % 4], T, [[0, 0], [3, 0], [1.5, 9]]);
    M.color('#d9b64a').box('plain', -0.06, 45, -3.76, 0.06, 47, -3.64).box('plain', -0.5, 46.1, -3.76, 0.5, 46.25, -3.64);
    M.color('#39404a'); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const z = -10 - i * 4; M.quad('winLit', s < 0 ? [-5.02, 2.5, z - 0.7] : [5.02, 2.5, z + 0.7], s < 0 ? [-5.02, 2.5, z + 0.7] : [5.02, 2.5, z - 0.7], s < 0 ? [-5.02, 7.4, z + 0.7] : [5.02, 7.4, z - 0.7], s < 0 ? [-5.02, 7.4, z - 0.7] : [5.02, 7.4, z + 0.7], [0.51, 0.01, 0.74, 0.24]); }
    M.color('#4a2f22').quad('plain', [-1.4, 0.05, 0.04], [1.4, 0.05, 0.04], [1.4, 4, 0.04], [-1.4, 4, 0.04]);
    M.color('#f4efe0').push().translate(0, 20.5, 0.06).lathe('plain', [[0.001, 0], [1.4, 0]], 24).pop();
    M.push().translate(0, 20.5, 0.05).rotX(Math.PI / 2); M.color('#f6f1e2').cyl('plain', 1.5, 0, 0.05, 24); M.color('#1a1a1a').box('plain', -0.06, 0.05, -1.1, 0.06, 0.08, 0.1).box('plain', -0.1, 0.05, -0.08, 0.8, 0.08, 0.08); M.pop();
    M.color('#2c2f33').quad('plain', [-1, 14, 0.03], [1, 14, 0.03], [1, 18, 0.03], [-1, 18, 0.03]);
    return;
  }
  const spec: Record<string, BuildingSpec> = {
    rathaus: { width: W, depth: D, floors: 3, style: 'gruenderzeit', shop: false, seed: 5 },
    bahnhof: { width: W, depth: D, floors: 2, style: 'gruenderzeit', shop: false, seed: 12 },
    schule: { width: W, depth: D, floors: 3, style: 'nachkrieg', shop: false, seed: 9 },
    krankenhaus: { width: W, depth: D, floors: 5, style: 'buero', shop: false, seed: 4 },
    supermarkt: { width: W, depth: D, floors: 1, style: 'halle', shop: false, seed: 3 },
    fahrschule: { width: W, depth: D, floors: 3, style: 'altbau', shop: true, seed: 28 },
  };
  const h = building(M, { ...spec[kind], openLeft: true, openRight: true });
  const i = order.indexOf(kind);
  const y = kind === 'supermarkt' ? 4 : kind === 'krankenhaus' ? 15.2 : kind === 'fahrschule' ? 4 : 3.45;
  label(y, kind === 'fahrschule' ? 0.2 : 0.42, i, kind === 'fahrschule' ? 6 : 8);
  if (kind === 'rathaus' || kind === 'bahnhof') { // clock turret
    M.color('#efe3c8').box('plaster', -2.2, h - 3.5, -D / 2 - 2.2, 2.2, h + 3, -D / 2 + 2.2, 'y', 1 / 3);
    const t: V3 = [0, h + (kind === 'rathaus' ? 9.5 : 6), -D / 2]; M.color('#3f6b5c');
    const c: V3[] = [[-2.5, h + 3, -D / 2 + 2.5], [2.5, h + 3, -D / 2 + 2.5], [2.5, h + 3, -D / 2 - 2.5], [-2.5, h + 3, -D / 2 - 2.5]];
    for (let k = 0; k < 4; k++) M.tri('roof', c[k], c[(k + 1) % 4], t);
    M.push().translate(0, h + 1.3, -D / 2 + 2.21).rotX(Math.PI / 2); M.color('#fbf7ea').cyl('plain', 1.15, 0, 0.05, 24); M.color('#1a1a1a').box('plain', -0.05, 0.05, -0.85, 0.05, 0.08, 0.08).box('plain', -0.08, 0.05, -0.06, 0.6, 0.08, 0.06); M.pop();
    if (kind === 'rathaus') for (const [x, c1, c2, c3] of [[-6, '#111111', '#c1121c', '#f7ba0b'], [6, '#154889', '#f7ba0b', '#154889']] as const) { M.push().translate(x, 4.4, 0.1).rotX(0.9); M.color('#dddddd').cyl('plain', 0.03, 0, 2.6, 6); M.pop(); const z = 2.0; M.color(c1).quad('cloth', [x, 5.4, z], [x + 1.1, 5.3, z + 0.1], [x + 1.1, 5.7, z + 0.1], [x, 5.8, z]).color(c2).quad('cloth', [x, 5.0, z], [x + 1.1, 4.9, z + 0.1], [x + 1.1, 5.3, z + 0.1], [x, 5.4, z]).color(c3).quad('cloth', [x, 4.6, z], [x + 1.1, 4.5, z + 0.1], [x + 1.1, 4.9, z + 0.1], [x, 5.0, z]); }
  }
}
export const LANDMARK_LABELS = ['RATHAUS', 'BAHNHOF GÄNSEFURT', 'GRUNDSCHULE AM PARK', 'KLINIKUM GÄNSEFURT', 'FRISCHEMARKT', 'FAHRSCHULE GANS'];
