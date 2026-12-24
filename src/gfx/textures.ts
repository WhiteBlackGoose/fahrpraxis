/** All surfaces are painted on canvases at start-up; the game ships no image files. */
import * as THREE from 'three';
import { rng } from '../sim/path';

type Ctx = CanvasRenderingContext2D;
export function canvas(w: number, h: number, draw: (c: Ctx, w: number, h: number) => void): HTMLCanvasElement {
  const e = document.createElement('canvas');
  e.width = w; e.height = h;
  draw(e.getContext('2d')!, w, h);
  return e;
}
export function texture(e: HTMLCanvasElement, srgb = true, repeat = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(e);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Tileable value noise, several octaves, 0..1. */
export function noiseField(n: number, base: number, oct: number, seed: number): Float32Array {
  const out = new Float32Array(n * n);
  let amp = 1; let sum = 0;
  for (let o = 0; o < oct; o++) {
    const f = base << o;
    const r = rng(seed + o * 101);
    const g = Float32Array.from({ length: f * f }, () => r());
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const fx = (x / n) * f; const fy = (y / n) * f;
      const ix = Math.floor(fx); const iy = Math.floor(fy);
      let tx = fx - ix; let ty = fy - iy;
      tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
      const a = g[(iy % f) * f + (ix % f)]; const b = g[(iy % f) * f + ((ix + 1) % f)];
      const c = g[((iy + 1) % f) * f + (ix % f)]; const d = g[((iy + 1) % f) * f + ((ix + 1) % f)];
      out[y * n + x] += amp * (a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty);
    }
    sum += amp; amp *= 0.55;
  }
  for (let i = 0; i < out.length; i++) out[i] /= sum;
  return out;
}

function pixels(n: number, f: (x: number, y: number, i: number) => [number, number, number]): HTMLCanvasElement {
  return canvas(n, n, (c) => {
    const im = c.createImageData(n, n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const i = y * n + x;
      const [r, g, b] = f(x, y, i);
      im.data[i * 4] = r; im.data[i * 4 + 1] = g; im.data[i * 4 + 2] = b; im.data[i * 4 + 3] = 255;
    }
    c.putImageData(im, 0, 0);
  });
}

export function normalFrom(h: Float32Array, n: number, k: number): THREE.CanvasTexture {
  return texture(pixels(n, (x, y) => {
    const g = (a: number, b: number) => h[((b + n) % n) * n + ((a + n) % n)];
    const dx = (g(x - 1, y) - g(x + 1, y)) * k; const dy = (g(x, y - 1) - g(x, y + 1)) * k;
    const l = Math.hypot(dx, dy, 1);
    return [(dx / l) * 127 + 128, (-dy / l) * 127 + 128, (1 / l) * 127 + 128];
  }), false);
}

export function asphalt() {
  const n = 512; const big = noiseField(n, 4, 4, 3); const r = rng(5);
  const h = new Float32Array(n * n);
  const map = pixels(n, (_x, _y, i) => { const g = r(); h[i] = g; const v = 168 + (big[i] - 0.5) * 60 + (g - 0.5) * 52 + (g > 0.985 ? 45 : 0); return [v, v, v * 1.01]; });
  const c = map.getContext('2d')!; // cracks and repairs
  c.strokeStyle = 'rgba(40,40,44,.35)'; c.lineWidth = 1.3;
  for (let k = 0; k < 5; k++) { let x = r() * n; let y = r() * n; c.beginPath(); c.moveTo(x, y); for (let j = 0; j < 14; j++) { x += (r() - 0.5) * 34; y += r() * 18; c.lineTo(x, y); } c.stroke(); }
  c.fillStyle = 'rgba(70,70,74,.16)'; c.fillRect(300, 60, 130, 90);
  return { map: texture(map), normal: normalFrom(h, n, 0.5) };
}

/** Slabs laid in running bond. */
export function paving(nx: number, ny: number, seed: number, tone: [number, number, number], vary: number, bond = 0.5) {
  const n = 512; const f = noiseField(n, 8, 4, seed); const r = rng(seed);
  const tint = Array.from({ length: nx * ny * 2 }, () => r());
  const h = new Float32Array(n * n);
  const map = pixels(n, (x, y, i) => {
    const v = (y / n) * ny; const iy = Math.floor(v);
    const u = (x / n) * nx + (iy % 2) * bond; const ix = Math.floor(u) % nx;
    const e = Math.min(u % 1, 1 - (u % 1)) * (n / nx); const g = Math.min(v % 1, 1 - (v % 1)) * (n / ny);
    const d = Math.min(e, g);
    const joint = d < 1.6 ? 0.62 : d < 3 ? 0.9 : 1;
    h[i] = Math.min(1, d / 4) + f[i] * 0.25;
    const k = joint * (1 + (tint[iy * nx + ix] - 0.5) * vary + (f[i] - 0.5) * 0.28);
    return [tone[0] * k, tone[1] * k, tone[2] * k];
  });
  return { map: texture(map), normal: normalFrom(h, n, 1.1) };
}

export function plaster() {
  const n = 256; const f = noiseField(n, 4, 5, 11); const r = rng(12); const h = new Float32Array(n * n);
  const map = pixels(n, (_x, _y, i) => { const g = r(); h[i] = f[i] + g * 0.35; const v = 236 + (f[i] - 0.5) * 34 + (g - 0.5) * 12; return [v, v, v * 0.99]; });
  return { map: texture(map), normal: normalFrom(h, n, 0.7) };
}

export function roofTiles() {
  const n = 256; const f = noiseField(n, 4, 4, 21); const r = rng(22); const t = Array.from({ length: 64 }, () => r()); const h = new Float32Array(n * n);
  const map = pixels(n, (x, y, i) => {
    const row = Math.floor(y / 32); const v = (y % 32) / 32; const u = ((x + (row % 2) * 16) % 32) / 32; const ix = Math.floor(((x + (row % 2) * 16) % n) / 32);
    h[i] = Math.sin(u * Math.PI) * 0.7 + v * 0.8;
    const k = (0.72 + 0.28 * Math.sin(u * Math.PI)) * (v > 0.93 ? 0.55 : 1) * (0.86 + t[row * 8 + ix] * 0.24) * (0.85 + f[i] * 0.3);
    return [235 * k, 235 * k, 235 * k];
  });
  return { map: texture(map), normal: normalFrom(h, n, 1.6) };
}

export function grass() {
  const n = 512; const f = noiseField(n, 4, 6, 31); const g = noiseField(n, 64, 2, 32); const r = rng(33);
  return texture(pixels(n, (_x, _y, i) => { const k = 0.55 + f[i] * 0.55 + (g[i] - 0.5) * 0.5 + (r() - 0.5) * 0.16; return [104 * k * (0.9 + f[i] * 0.35), 134 * k, 62 * k]; }));
}

/** Leaf cluster card with alpha. */
export function leaves(seed: number, hue: [number, number, number]) {
  const r = rng(seed);
  return texture(canvas(256, 256, (c) => {
    c.clearRect(0, 0, 256, 256);
    for (let k = 0; k < 330; k++) {
      const a = r() * 6.28; const d = Math.sqrt(r()) * 108; const x = 128 + Math.cos(a) * d; const y = 128 + Math.sin(a) * d; const s = 7 + r() * 9;
      const l = 0.62 + r() * 0.5 - (k < 130 ? 0.22 : 0);
      c.save(); c.translate(x, y); c.rotate(r() * 6.28);
      c.fillStyle = `rgb(${hue[0] * l},${hue[1] * l},${hue[2] * l})`;
      c.beginPath(); c.moveTo(0, -s); c.quadraticCurveTo(s * 0.8, -s * 0.2, 0, s); c.quadraticCurveTo(-s * 0.8, -s * 0.2, 0, -s); c.fill();
      c.restore();
    }
  }), true, false);
}

/** Window atlas 4 × 4: columns = window type, rows = what is behind the pane. Returns colour, emissive and roughness maps. */
export const WIN_COLS = 4; export const WIN_ROWS = 4;
export function windows() {
  const S = 256; const W = S * WIN_COLS; const H = S * WIN_ROWS;
  const paint = (mode: 'map' | 'glow' | 'rough') => canvas(W, H, (c) => {
    const r = rng(41);
    for (let row = 0; row < WIN_ROWS; row++) for (let colI = 0; colI < WIN_COLS; colI++) {
      const x = colI * S; const y = row * S;
      const frame = mode === 'map' ? ['#f1efe8', '#e9e6dd', '#50555b', '#5b4636'][colI] : mode === 'glow' ? '#000' : '#a8a8a8';
      c.fillStyle = frame; c.fillRect(x, y, S, S);
      const panes: [number, number, number, number][] = colI === 0
        ? [[18, 18, 104, 66], [134, 18, 104, 66], [18, 98, 104, 140], [134, 98, 104, 140]]
        : colI === 1 ? [[18, 18, 104, 220], [134, 18, 104, 220]] : colI === 2 ? [[10, 10, 236, 236]] : [[18, 18, 104, 104], [134, 18, 104, 104], [18, 134, 104, 104], [134, 134, 104, 104]];
      for (const [px, py, pw, ph] of panes) {
        c.save(); c.beginPath(); c.rect(x + px, y + py, pw, ph); c.clip();
        if (mode === 'rough') { c.fillStyle = '#121212'; c.fillRect(x + px, y + py, pw, ph); c.restore(); continue; }
        const g = c.createLinearGradient(0, y, 0, y + S);
        if (mode === 'map') { g.addColorStop(0, '#2c3740'); g.addColorStop(1, '#151b20'); } else { g.addColorStop(0, '#ffdf9e'); g.addColorStop(1, '#c98d45'); }
        c.fillStyle = g; c.fillRect(x, y, S, S);
        if (row === 1) { // curtains
          for (const side of [0, 1]) for (let k = 0; k < 5; k++) { c.fillStyle = mode === 'map' ? `rgba(${205 - k * 12},${200 - k * 12},${186 - k * 12},.8)` : `rgba(255,${205 - k * 12},130,.9)`; const w = 14; c.fillRect(side ? x + S - 18 - (k + 1) * w : x + 18 + k * w, y, w - 2, S); }
        } else if (row === 2) { // roller blind half down, plant
          c.fillStyle = mode === 'map' ? '#aba596' : '#a8763a'; c.fillRect(x, y, S, 92);
          c.fillStyle = mode === 'map' ? '#33502f' : '#4a3a1c'; for (let k = 0; k < 16; k++) { c.beginPath(); c.ellipse(x + 70 + r() * 60, y + 196 - r() * 46, 12, 5, r() * 3, 0, 7); c.fill(); }
        } else if (row === 3) { // net curtain
          c.fillStyle = mode === 'map' ? 'rgba(214,214,206,.5)' : 'rgba(255,236,190,.6)'; c.fillRect(x, y, S, S);
          c.fillStyle = 'rgba(0,0,0,.07)'; for (let k = 0; k < S; k += 9) c.fillRect(x + k, y, 3, S);
        } else if (mode === 'glow') { c.fillStyle = 'rgba(90,50,20,.75)'; c.fillRect(x + 40, y + 120, 70, 120); c.beginPath(); c.fillStyle = '#fff3cf'; c.arc(x + 170, y + 60, 20, 0, 7); c.fill(); }
        if (mode === 'map') { c.fillStyle = 'rgba(190,215,235,.10)'; c.beginPath(); c.moveTo(x, y + S); c.lineTo(x + 110, y); c.lineTo(x + 170, y); c.lineTo(x + 60, y + S); c.fill(); }
        c.restore();
        if (mode === 'map') { c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 3; c.strokeRect(x + px, y + py, pw, ph); }
      }
    }
  });
  return { map: texture(paint('map'), true, false), glow: texture(paint('glow'), true, false), rough: texture(paint('rough'), false, false) };
}

export const SHOPS = ['Bäckerei Krume', 'Apotheke am Tor', 'Buchladen Lesezeit', 'Café Sonnenschein', 'Blumen Rosa', 'Friseur Schnittig', 'Eisdiele Venezia', 'Optik Klarblick',
  'Fahrrad Speiche', 'Weinhandlung Traube', 'Spielwaren Kreisel', 'Metzgerei Wurst & Co', 'Schuhhaus Sohle', 'Imbiss Hunger', 'Uhren Tick', 'Mode Faden'];
/** Shop front atlas: 4 × 4 cells, sign strip on top, display window below. */
export function shops() {
  const S = 512; const N = 4;
  const bg = ['#7a3b1e', '#a11f2a', '#1f3b57', '#c77a2c', '#3d6b43', '#2b2b30', '#e4c7a1', '#2a5e78', '#355e3b', '#5a1f3a', '#c4451f', '#8c2320', '#4a3b2a', '#d0991a', '#1f2f3f', '#6d3f66'];
  const paint = (glow: boolean) => canvas(S * N, (S / 2) * N, (c) => {
    const r = rng(51);
    for (let i = 0; i < 16; i++) {
      const x = (i % N) * S; const y = Math.floor(i / N) * (S / 2);
      c.fillStyle = glow ? '#000' : bg[i]; c.fillRect(x, y, S, S / 2);
      c.fillStyle = i === 6 ? '#5a2f1a' : '#fff6e2'; c.font = `600 ${SHOPS[i].length > 15 ? 38 : 46}px Georgia, serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(SHOPS[i], x + S / 2, y + 33, S - 30);
      const g = c.createLinearGradient(0, y + 66, 0, y + 256); g.addColorStop(0, glow ? '#ffe2ab' : '#3a4247'); g.addColorStop(1, glow ? '#c78e4c' : '#20262a');
      for (const [px, pw] of [[14, 186], [214, 84], [312, 186]]) {
        c.fillStyle = g; c.fillRect(x + px, y + 66, pw, 184);
        if (pw < 100) { c.fillStyle = glow ? '#402a12' : '#caa'; c.fillRect(x + px + 68, y + 150, 6, 34); continue; }
        for (let k = 0; k < 16; k++) { // goods on shelves
          const sx = x + px + 8 + (k % 8) * 22; const sy = y + (k < 8 ? 172 : 238); const h = 14 + r() * 34;
          c.fillStyle = `hsl(${(i * 47 + k * 31) % 360} ${glow ? 60 : 45}% ${glow ? 45 : 52}%)`;
          if (i % 3 === 0) { c.beginPath(); c.ellipse(sx + 8, sy - 7, 10, 7, 0, 0, 7); c.fill(); } else c.fillRect(sx, sy - h, 16, h);
        }
        c.fillStyle = glow ? '#4a3016' : '#7d6a52'; c.fillRect(x + px, y + 172, pw, 4); c.fillRect(x + px, y + 240, pw, 10);
        if (!glow) { c.fillStyle = 'rgba(200,225,240,.13)'; c.beginPath(); c.moveTo(x + px, y + 250); c.lineTo(x + px + 90, y + 66); c.lineTo(x + px + 140, y + 66); c.lineTo(x + px + 50, y + 250); c.fill(); }
      }
    }
  });
  return { map: texture(paint(false), true, false), glow: texture(paint(true), true, false) };
}
