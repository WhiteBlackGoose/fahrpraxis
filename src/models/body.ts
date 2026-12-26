/** Small building blocks: a curved patch (windscreen) and a simple wheel for the traffic. */
import type { Mesher, V3 } from '../gfx/mesher';
import { lerp } from '../sim/path';

const mix = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
/** bulging surface between four corners */
export function patch(a: V3, b: V3, c: V3, d: V3, n: V3, bulge: number): (u: number, v: number, out?: number) => V3 {
  return (u, v, out = 0) => { const p = mix(mix(a, b, u), mix(d, c, u), v); const k = bulge * 4 * u * (1 - u) * 0.6 + bulge * 1.6 * v * (1 - v) + out; return [p[0] + n[0] * k, p[1] + n[1] * k, p[2] + n[2] * k]; };
}

export function wheel(M: Mesher, R: number, spokes: number, rim: string, high: boolean, w = 0.2) { // axis = X, outer face +X, centred
  M.push().rotZ(-Math.PI / 2);
  const h = w / 2; const r = R * 0.7; const seg = high ? 32 : 12;
  M.color('#131415').lathe('tyre', [[r, -h * 0.9], [R * 0.93, -h], [R, -h * 0.7], [R, h * 0.7], [R * 0.93, h], [r, h * 0.92]], seg);
  M.color('#0b0c0d').lathe('tyre', [[r * 0.98, h * 0.2], [0.001, h * 0.2]], high ? 20 : 8);
  M.color(rim).lathe('rim', [[r, h * 0.92], [r * 0.93, h * 0.86], [r * 0.9, h * 0.2]], seg);
  for (let i = 0; i < spokes; i++) { M.push().rotY((i / spokes) * Math.PI * 2); const a = spokes > 7 ? 0.016 : spokes > 5 ? 0.024 : 0.034; const y = h * 0.8; M.quad('rim', [-a * 1.3, y, 0.02], [a * 1.3, y, 0.02], [a * 0.9, y - 0.004, r * 0.95], [-a * 0.9, y - 0.004, r * 0.95]); if (high) { M.quad('rim', [a * 1.3, y, 0.02], [a * 1.3, y - 0.045, 0.02], [a * 0.9, y - 0.045, r * 0.95], [a * 0.9, y, r * 0.95]).quad('rim', [-a * 1.3, y - 0.045, 0.02], [-a * 1.3, y, 0.02], [-a * 0.9, y, r * 0.95], [-a * 0.9, y - 0.045, r * 0.95]); } M.pop(); }
  M.lathe('rim', [[R * 0.2, h * 0.7], [R * 0.17, h * 0.88], [0.001, h * 0.9]], high ? 16 : 6);
  if (high) M.color('#8d9296').lathe('chrome', [[r * 0.8, h * 0.25], [r * 0.2, h * 0.25]], 24);
  M.pop();
}
