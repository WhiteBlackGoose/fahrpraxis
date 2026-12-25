// Made public/cars once; not part of the build. Needs @gltf-transform/{core,extensions,functions}, meshoptimizer, sharp and the original files (see CREDITS.md).
// CARS_SRC=<folder with originals> [TEX_SRC=<folder with improved textures>] node pack-cars.mjs <car>
// Source model -> game frame (x right, -z forward, y up, origin mid-wheelbase on the ground), parts named by role.
import fs from 'node:fs'; import { NodeIO, Document } from '@gltf-transform/core'; import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { weld, prune, dedup, quantize, reorder } from '@gltf-transform/functions'; import { MeshoptSimplifier, MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer'; import sharp from 'sharp';
await MeshoptEncoder.ready; await MeshoptDecoder.ready; await MeshoptSimplifier.ready;
const S = process.env.CARS_SRC + '/'; const TS = process.env.TEX_SRC;
const lum = (c) => (c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11) / 255; const red = (c) => c[0] > 110 && c[0] > c[1] * 2.2; const yel = (c) => c[0] > 180 && c[1] > 90 && c[2] < c[1] * 0.75; const bright = (c) => lum(c) > 0.3;
const inBox = (b, q) => [0, 1, 2].every((k) => b[k] >= q[k] && b[k + 3] <= q[k + 3]);
/** role(node, material): null drops it, 'painted' = texture with paint in it. mask(rgb): is this texel paint? -> its shade. tri(centre, rgb, info): role of a single triangle. steer/drop(box, triangles, material): loose pieces. */
const CARS = {
  reiher: { f: 'real/2f6aea14/m.glb', front: '+z', wb: 2.617, W: 1.733, H: 1.44,
    role: (n, m) => /Rim|wheel\.0/.test(m) ? 'wheel' : /^steering/.test(n) ? 'steer' : /^Interior/.test(m) ? 'interior' : /^hull/.test(m) ? 'painted' : /^Glass/.test(m) ? 'glass' : 'misc',
    mask: (c) => (c[2] > c[0] * 2 && c[2] > c[1] * 1.5 && lum(c) < 0.2 ? 1 : 0),
    tri: (m, c, q, b) => q.role === 'painted' ? (m[2] > b.rear - 0.75 && red(c) ? 'tail' : m[2] < b.front + 0.55 && m[1] > 0.5 && m[1] < 0.8 && Math.abs(m[0]) > 0.35 && lum(c) > 0.16 ? 'head' : null) : q.role === 'glass' && (m[2] < b.front + 0.7) ? 'lens' : q.role === 'misc' && Math.max(...c) > 120 && Math.abs(m[0]) < 0.35 && m[1] > 0.3 && m[1] < 0.95 && (m[2] < b.front + 0.3 || m[2] > b.rear - 0.3) && !red(c) ? 'plate' : null },
  bussard: { f: 'real/119c5e10/m.glb', front: '-z', wb: 2.874, W: 1.854, H: 1.474,
    role: (n, m) => /_Gauge_/.test(n) ? null : /_Wheel/.test(n) ? 'wheel' : /Wipper/.test(n) ? 'sweeper' : /SteeringWheel/.test(n) ? 'steer' : /leather|inside|salon/.test(m) ? 'interior' : /glass/.test(m) ? (/lights/.test(m) ? 'lens' : 'glass') : /mat_body/.test(m) ? 'paint' : /mat_lights/.test(m) ? 'lamp' : 'misc',
    tri: (m, c, q, b) => (q.role === 'glass' && m[2] < b.front + 0.6 ? 'lens' : null) },
  falke: { f: 'real/9dea494b/m.glb', front: '-x', wb: 2.565, W: 1.68, H: 1.37, tex: { 0: 'bmw_body' },
    role: (n, m) => (m === 'Tire' ? 'wheel' : m === 'Glass' ? 'glass' : 'painted'), outside: true,
    mask: (c) => (lum(c) > 0.55 && Math.max(...c) - Math.min(...c) < 25 ? Math.min(1, lum(c) / 0.86) : 0),
    tri: (m, c, q, b) => q.role === 'glass' ? (red(c) ? 'tail' : yel(c) ? 'turn' : m[2] < b.front + 0.5 && m[1] < 0.85 ? 'head' : m[2] > b.rear - 0.3 && m[1] < 0.8 ? 'rev' : null) : null,
    drop: [[-0.6, 0.2, -1.05, -0.15, 0.6, -0.6]],
    steer: (b) => inBox(b, [-0.62, 0.62, -0.75, -0.08, 1.06, -0.1]) },
  albatros: { tilt: 0.42, f: 'real/3a602469/m.glb', front: '+z', wb: 2.875, W: 1.849, H: 1.443,
    role: (n, m) => /License|^White/.test(m) ? null : /TireRubber|Tire_Rims/.test(m) ? 'wheel' : m === 'carpaint' ? 'paint' : m === 'innerLights' ? 'lamp' : m === 'RedLight' ? 'tail' : m === 'OrangeLights' ? 'turn' : /^glass/.test(m) ? 'glass' : /Interior|interior|Suade|Wood/.test(m) ? 'interior' : 'misc',
    tri: (m, c, q, b) => (q.role === 'glass' && (m[2] < b.front + 0.75 || (m[2] > b.rear - 0.45 && m[1] < 1)) ? 'lens' : null),
    steer: (b, n, m) => inBox(b, [-0.66, 0.58, -0.95, -0.24, 1.08, -0.35]) && (n > 1000 || (/carBrand/.test(m))) },
  kiebitz: { f: 'real/e4f9463f/m.glb', front: '+z', wb: 2.63, W: 1.74, H: 1.525, tex: { 0: 'logan_salon', 6: 'logan_kuzov' },
    role: (n, m) => /^Nomer/.test(n) ? null : /Rezina|Disk/.test(n) ? 'wheel' : /Dvorniki/.test(n) ? 'sweeper' : /^(Salon|Sidenie)/.test(n) ? 'interior' : m === 'glass' ? (/Fara/.test(n) ? 'lens' : 'glass') : /Fara_lamp|Fara_2/.test(n) ? 'head' : /Fonar/.test(n) ? 'tail' : /Povorotnik/.test(n) ? 'turn' : m === 'Kuzov1' ? 'painted' : 'misc',
    mask: (c) => (c[0] > c[1] * 1.45 && c[0] > c[2] * 1.3 && c[0] > 60 ? 1 : 0), tri: (m, c, q) => (q.role === 'tail' && yel(c) ? 'turn' : q.role === 'tail' && lum(c) > 0.6 ? 'rev' : null),
    drop: [[-0.1, 0.6, -0.56, 0.08, 0.8, -0.36], [-0.65, 0.25, -1.1, -0.15, 0.62, -0.65]],
    steer: (b, n) => inBox(b, [-0.66, 0.75, -0.8, -0.1, 1.2, -0.2]) && (n > 400 || n === 48) },
  kolibri: { f: 'obja/25c6874d.glb', front: '-x', wb: 1.867, W: 1.56, H: 1.54,
    role: (n, m) => /^wheels_/.test(n) ? 'wheel' : /lights$/.test(m) ? 'lamp' : /glass/.test(m) ? 'glass' : /_body$/.test(m) ? 'paint' : /void/.test(m) ? 'interior' : 'misc',
    tri: (m, c, q, b) => (q.role === 'glass' && m[2] < b.front + 0.55 && m[1] < 0.95 ? 'lens' : null),
    steer: (b, n) => inBox(b, [-0.6, 0.7, -0.6, -0.1, 1.15, 0.05]) && (n === 96 || n === 76) },
};
const id = process.argv[2]; const C = CARS[id]; const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const src = await io.read(S + C.f); const texs = src.getRoot().listTextures();
// improved textures, where there are any: base, normal and roughness of the same atlas
if (TS && C.tex) for (const m of src.getRoot().listMaterials()) for (const [k, stem] of Object.entries(C.tex)) if (texs.length && m.getBaseColorTexture() && order(m) === +k) for (const [t, s] of [[m.getBaseColorTexture(), 'base'], [m.getNormalTexture(), 'normal'], [m.getMetallicRoughnessTexture(), 'mr']]) { const f = `${TS}/${stem}_${s}.webp`; if (t && fs.existsSync(f)) { t.setImage(fs.readFileSync(f)).setMimeType('image/webp'); console.log('  texture', stem, s); } }
function order(m) { let n = 0; const seen = new Set(); for (const q of src.getRoot().listMaterials()) for (const t of [q.getBaseColorTexture(), q.getNormalTexture(), q.getMetallicRoughnessTexture(), q.getOcclusionTexture(), q.getEmissiveTexture()]) { if (!t || seen.has(t)) continue; seen.add(t); if (q === m && t === m.getBaseColorTexture()) return n; n++; } return -1; }
const px = new Map(); for (const m of src.getRoot().listMaterials()) { const t = m.getBaseColorTexture(); if (t && !px.has(t)) { const r = await sharp(Buffer.from(t.getImage())).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); px.set(t, { d: r.data, w: r.info.width, h: r.info.height }); } }
const wrap = (v) => ((v % 1) + 1) % 1; const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); const srgb = (v) => 255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);
const at = (q, u, v) => { const T = px.get(q.mat.getBaseColorTexture()); const f = q.mat.getBaseColorFactor(); if (!T) return f.slice(0, 3).map(srgb); const k = (Math.min(T.h - 1, Math.floor(wrap(v) * T.h)) * T.w + Math.min(T.w - 1, Math.floor(wrap(u) * T.w))) * 4; return [T.d[k], T.d[k + 1], T.d[k + 2]]; };

const map = { '-z': (p) => p, '+z': (p) => [-p[0], p[1], -p[2]], '-x': (p) => [-p[2], p[1], p[0]] }[C.front]; let parts = [];
for (const n of src.getRoot().listNodes()) { const mesh = n.getMesh(); if (!mesh) continue; const M = n.getWorldMatrix(); const det = M[0] * (M[5] * M[10] - M[6] * M[9]) - M[4] * (M[1] * M[10] - M[2] * M[9]) + M[8] * (M[1] * M[6] - M[2] * M[5]);
  for (const p of mesh.listPrimitives()) { const mat = p.getMaterial(); const role = C.role(n.getName(), mat.getName()); if (!role || p.getMode() !== 4) continue;
    const P = p.getAttribute('POSITION'); const N = p.getAttribute('NORMAL'); const U = p.getAttribute('TEXCOORD_0'); const c = P.getCount(); const pos = new Float32Array(c * 3); const nor = new Float32Array(c * 3); const uv = new Float32Array(c * 2); const e = [];
    for (let i = 0; i < c; i++) { P.getElement(i, e); pos.set(map([0, 1, 2].map((k) => M[k] * e[0] + M[4 + k] * e[1] + M[8 + k] * e[2] + M[12 + k])), i * 3); if (N) { N.getElement(i, e); const v = map([0, 1, 2].map((k) => M[k] * e[0] + M[4 + k] * e[1] + M[8 + k] * e[2])); const l = Math.hypot(...v) || 1; nor.set(v.map((x) => x / l), i * 3); } if (U) { U.getElement(i, e); uv.set([e[0], e[1]], i * 2); } }
    const I = p.getIndices(); const idx = I ? Uint32Array.from(I.getArray()) : Uint32Array.from({ length: c }, (_, i) => i); if (det < 0) for (let i = 0; i < idx.length; i += 3) { const t = idx[i]; idx[i] = idx[i + 1]; idx[i + 1] = t; }
    parts.push({ role, mat, pos, nor, uv, idx, name: n.getName() }); } }
const mid = (q, i) => [0, 1, 2].map((k) => (q.pos[q.idx[i] * 3 + k] + q.pos[q.idx[i + 1] * 3 + k] + q.pos[q.idx[i + 2] * 3 + k]) / 3);
const texel = (q, i) => at(q, (q.uv[q.idx[i] * 2] + q.uv[q.idx[i + 1] * 2] + q.uv[q.idx[i + 2] * 2]) / 3, (q.uv[q.idx[i] * 2 + 1] + q.uv[q.idx[i + 1] * 2 + 1] + q.uv[q.idx[i + 2] * 2 + 1]) / 3);
const paintShare = (q, i) => { let n = 0; for (const w of [[1, 1, 1], [4, 1, 1], [1, 4, 1], [1, 1, 4], [2, 2, 1], [1, 2, 2], [2, 1, 2]]) { const t = w[0] + w[1] + w[2]; const f = (k) => w.reduce((a, v, j) => a + (v / t) * q.uv[q.idx[i + j] * 2 + k], 0); if (C.mask(at(q, f(0), f(1)))) n++; } return n / 7; };
/** splits a part by the role each triangle gets */
const divide = (q, f) => { const by = new Map(); for (let i = 0; i < q.idx.length; i += 3) { const r = f(i) ?? q.role; if (!by.has(r)) by.set(r, []); by.get(r).push(q.idx[i], q.idx[i + 1], q.idx[i + 2]); } return [...by].filter(([r]) => r !== 'drop').map(([role, idx]) => ({ ...q, role, idx: Uint32Array.from(idx) })); };
const box = (l) => { const b = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (const q of l) for (const i of q.idx) for (let k = 0; k < 3; k++) { b[k] = Math.min(b[k], q.pos[i * 3 + k]); b[k + 3] = Math.max(b[k + 3], q.pos[i * 3 + k]); } return b; };
const wheels = parts.filter((p) => p.role === 'wheel'); const all = box(wheels); const mx = (all[0] + all[3]) / 2; const mz = (all[2] + all[5]) / 2;
const quad = (sx, sz) => wheels.flatMap((q) => divide(q, (i) => { const m = mid(q, i); return (m[0] - mx) * sx > 0 && (m[2] - mz) * sz > 0 ? 'wheel' : 'drop'; }));
const hub = (l) => { const b = box(l); return [(b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2, (b[4] - b[1]) / 2]; };
const rr = quad(1, 1); const h = { rr: hub(rr), rl: hub(quad(-1, 1)), fr: hub(quad(1, -1)), fl: hub(quad(-1, -1)) };
const ground = h.rr[1] - h.rr[3]; const zf = (h.fr[2] + h.fl[2]) / 2; const zr = (h.rr[2] + h.rl[2]) / 2; const zc = (zf + zr) / 2; const cx = (h.rr[0] + h.rl[0]) / 2;
const shell = parts.filter((p) => ['paint', 'painted'].includes(p.role)); const pb = box(shell); // width without the mirrors: take it well behind them
let hw = 0; let top = 0; for (const q of shell) for (let i = 0; i < q.pos.length; i += 3) { if (q.pos[i + 2] > zc + (zr - zf) * 0.12) hw = Math.max(hw, Math.abs(q.pos[i] - cx)); if (Math.abs(q.pos[i] - cx) > (pb[3] - pb[0]) * 0.12) top = Math.max(top, q.pos[i + 1]); }
const sz = C.wb / (zr - zf); const sx = C.W / (2 * hw); const sy = C.H / (top - ground);
const fit = (q, c, s) => { const pos = new Float32Array(q.pos.length); const nor = new Float32Array(q.nor.length); for (let i = 0; i < pos.length; i += 3) { for (let k = 0; k < 3; k++) { pos[i + k] = (q.pos[i + k] - c[k]) * s[k]; nor[i + k] = q.nor[i + k] / s[k]; } const l = Math.hypot(nor[i], nor[i + 1], nor[i + 2]) || 1; for (let k = 0; k < 3; k++) nor[i + k] /= l; } return { ...q, pos, nor }; };
const wsrc = rr.map((q) => fit(q, h.rr.slice(0, 3), [sy, sy, sy])); const R = h.rr[3] * sy;
parts = parts.filter((q) => q.role !== 'wheel').map((q) => fit(q, [cx, ground, zc], [sx, sy, sz])); const sb = box(parts.filter((q) => q.role === 'paint' || q.role === 'painted')); const info = { front: sb[2], rear: sb[5] };
console.log(id, 'scale', sx.toFixed(4), sy.toFixed(4), sz.toFixed(4), 'length', (sb[5] - sb[2]).toFixed(2), 'front', sb[2].toFixed(2), 'rear', sb[5].toFixed(2), 'R', R.toFixed(3));

/** loose pieces of a part: [box, triangles] decides */
const pieces = (q, f) => { const n = q.pos.length / 3; const key = new Map(); const par = Array.from({ length: n }, (_, i) => { const s = [0, 1, 2].map((k) => Math.round(q.pos[i * 3 + k] * 2000)).join(); if (!key.has(s)) key.set(s, i); return key.get(s); }); const F = (i) => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; };
  for (let i = 0; i < q.idx.length; i += 3) { const r = F(q.idx[i]); par[F(q.idx[i + 1])] = r; par[F(q.idx[i + 2])] = r; } const G = new Map(); for (const i of q.idx) { const r = F(i); const b = G.get(r) ?? [9, 9, 9, -9, -9, -9, 0]; for (let k = 0; k < 3; k++) { b[k] = Math.min(b[k], q.pos[i * 3 + k]); b[k + 3] = Math.max(b[k + 3], q.pos[i * 3 + k]); } b[6] += 1 / 3; G.set(r, b); }
  const role = new Map([...G].map(([r, b]) => [r, f(b, Math.round(b[6]))])); return divide(q, (i) => role.get(F(q.idx[i]))); };
// what only the inside sees: most rays from the triangle hit the car itself
function outsideTest(list) {
  const T = []; for (const q of list) for (let i = 0; i < q.idx.length; i += 3) { const v = [0, 1, 2].map((j) => [0, 1, 2].map((k) => q.pos[q.idx[i + j] * 3 + k])); T.push([...v[0], v[1][0] - v[0][0], v[1][1] - v[0][1], v[1][2] - v[0][2], v[2][0] - v[0][0], v[2][1] - v[0][1], v[2][2] - v[0][2]]); }
  const hit = (o, d) => { for (const t of T) { const px = d[1] * t[8] - d[2] * t[7]; const py = d[2] * t[6] - d[0] * t[8]; const pz = d[0] * t[7] - d[1] * t[6]; const D = t[3] * px + t[4] * py + t[5] * pz; if (Math.abs(D) < 1e-12) continue; const a = o[0] - t[0]; const b = o[1] - t[1]; const c = o[2] - t[2]; const u = (a * px + b * py + c * pz) / D; if (u < 0 || u > 1) continue; const qx = b * t[5] - c * t[4]; const qy = c * t[3] - a * t[5]; const qz = a * t[4] - b * t[3]; const v = (d[0] * qx + d[1] * qy + d[2] * qz) / D; if (v < 0 || u + v > 1) continue; if ((t[6] * qx + t[7] * qy + t[8] * qz) / D > 0.004) return true; } return false; };
  const dirs = Array.from({ length: 24 }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / 24; const r = Math.sqrt(1 - y * y); return [Math.cos(i * 2.4) * r, y, Math.sin(i * 2.4) * r]; });
  return (q, i) => { const m = mid(q, i); const n = [0, 1, 2].map((k) => q.nor[q.idx[i] * 3 + k] + q.nor[q.idx[i + 1] * 3 + k] + q.nor[q.idx[i + 2] * 3 + k]); const l = Math.hypot(...n) || 1; const o = m.map((v, k) => v + (n[k] / l) * 0.006); let free = 0; let all = 0; for (const d of dirs) if ((d[0] * n[0] + d[1] * n[1] + d[2] * n[2]) / l > 0.25) { all++; if (!hit(o, d)) free++; } return free / all > 0.34; };
}
const outside = C.outside ? outsideTest(parts) : null; let body = [];
for (const q0 of parts) { let l = [q0]; if (C.steer && ['interior', 'misc', 'painted'].includes(q0.role)) l = pieces(q0, (b, n) => (C.steer(b, n, q0.mat.getName()) ? 'steer' : (C.drop ?? []).some((d) => inBox(b, d)) ? (console.log('  dropped', q0.name, n, b.slice(0, 6).map((v) => v.toFixed(2)).join(' ')), 'drop') : null));
  if (outside) l = l.flatMap((q) => (q.role === 'painted' ? divide(q, (i) => (outside(q, i) || Math.abs(mid(q, i)[0]) > 0.74 && mid(q, i)[1] > 0.82 || paintShare(q, i) > 0.4 && (mid(q, i)[2] > 1.05 || Math.abs(mid(q, i)[0]) > 0.6 && mid(q, i)[1] > 0.8 && mid(q, i)[1] < 0.98) ? 'painted' : 'interior')) : [q]));
  if (C.tri) l = l.flatMap((q) => divide(q, (i) => C.tri(mid(q, i), texel(q, i), q, info)));
  for (const p of l) if (p.role === 'plate') console.log('  plate', box([p]).map((v) => v.toFixed(3)).join(' '), p.name); body.push(...l.filter((p) => p.role !== 'plate')); }
const side = (q) => divide(q, (i) => (mid(q, i)[0] < 0 ? 'left' : 'right'));
body = body.flatMap((q) => { if (q.role === 'turn') return side(q); if (q.role !== 'lamp') return [q];
  return divide(q, (i) => (mid(q, i)[2] < 0 ? 'head' : 'tail')).flatMap((p) => { const b = box([p]); const o = Math.max(-b[0], b[3]) * (p.role === 'head' ? 0.88 : 0.86); return divide(p, (i) => { const m = mid(p, i); return Math.abs(m[0]) < o ? null : m[0] < 0 ? 'left' : 'right'; }); }); });
const steer = body.filter((q) => q.role === 'steer'); let sx3 = null;
if (steer.length) { // centre and axis: the direction in which the wheel is thinnest
  const b = box(steer); const c = [0, 1, 2].map((k) => (b[k] + b[k + 3]) / 2); let best = 9; let ax = 0; for (let a = 0; a < 1.2; a += 0.01) { let lo = 9; let hi = -9; const big = steer.filter((q) => q.idx.length === Math.max(...steer.map((s) => s.idx.length)))[0]; for (const i of big.idx) { const t = (q => q.pos[i * 3 + 1] * Math.sin(a) + q.pos[i * 3 + 2] * Math.cos(a))(big); lo = Math.min(lo, t); hi = Math.max(hi, t); } if (hi - lo < best) { best = hi - lo; ax = a; } }
  if (C.tilt) ax = C.tilt; sx3 = { c: c.map((v) => +v.toFixed(4)), tilt: +ax.toFixed(3), r: +((b[3] - b[0]) / 2).toFixed(3) }; console.log('  steering wheel', JSON.stringify(sx3), steer.reduce((a, q) => a + q.idx.length / 3, 0)); }
const hx = ((h.fr[0] - h.fl[0]) / 2) * sx; const hr = ((h.rr[0] - h.rl[0]) / 2) * sx; const extras = { R, hubs: [[-hx, R, -C.wb / 2], [hx, R, -C.wb / 2], [-hr, R, C.wb / 2], [hr, R, C.wb / 2]], front: sb[2], rear: sb[5], wheel: sx3 };

const cleaned = new Map(); // painted textures: alpha 255 = paint (texel is its shade), 128 = as it is
async function paintedTexture(t) { if (cleaned.has(t)) return cleaned.get(t); const T = px.get(t); const d = Buffer.from(T.d); for (let i = 0; i < d.length; i += 4) { const s = C.mask([d[i], d[i + 1], d[i + 2]]); if (s) { d[i] = d[i + 1] = d[i + 2] = Math.round(255 * s); d[i + 3] = 255; } else d[i + 3] = 128; } const b = await sharp(d, { raw: { width: T.w, height: T.h, channels: 4 } }).webp({ quality: 84, alphaQuality: 90 }).toBuffer(); cleaned.set(t, b); return b; }
async function build(low) {
  const doc = new Document(); const buf = doc.createBuffer(); const scene = doc.createScene(); const mats = new Map(); const tx = new Map();
  const tex = async (t, size, q) => { if (!t) return null; const k = t; if (!tx.has(k)) tx.set(k, doc.createTexture(t.getName()).setImage(await sharp(Buffer.from(t.getImage())).resize(size, size, { fit: 'inside', withoutEnlargement: true }).webp({ quality: q }).toBuffer()).setMimeType('image/webp')); return tx.get(k); };
  const material = async (q) => { const key = low ? q.role : `${q.role}|${q.mat.getName()}`; if (mats.has(key)) return mats.get(key); const m = doc.createMaterial(key); mats.set(key, m); if (low) return m; const s = q.mat;
    m.setBaseColorFactor(s.getBaseColorFactor()).setRoughnessFactor(s.getRoughnessFactor()).setMetallicFactor(s.getMetallicFactor()).setAlphaMode(s.getAlphaMode()).setDoubleSided(s.getDoubleSided()); if (['paint', 'glass'].includes(q.role)) return m; if (['head', 'tail', 'left', 'right', 'rev'].includes(q.role) && s.getAlphaMode() === 'BLEND') { m.setAlphaMode('OPAQUE').setBaseColorFactor([1, 1, 1, 1]); return m; }
    const near = ['interior', 'steer', 'painted'].includes(q.role); const t = s.getBaseColorTexture(); if (t) m.setBaseColorTexture(q.role === 'painted' ? doc.createTexture('painted').setImage(await paintedTexture(t)).setMimeType('image/webp') : await tex(t, TS && C.tex ? 2048 : 1024, 84));
    if (near || q.role === 'wheel') { m.setNormalTexture(await tex(s.getNormalTexture(), TS && C.tex ? 2048 : 1024, 82)); m.setMetallicRoughnessTexture(await tex(s.getMetallicRoughnessTexture(), 1024, 78)); } return m; };
  const group = async (name, list) => { const node = doc.createNode(name); const mesh = doc.createMesh(name); node.setMesh(mesh); scene.addChild(node); const by = new Map(); for (const q of list) { if (!q.idx.length) continue; const m = await material(q); const l = by.get(m); if (l) l.push(q); else by.set(m, [q]); }
    for (const [m, l] of by) { const nv = l.reduce((a, q) => a + q.pos.length / 3, 0); const pos = new Float32Array(nv * 3); const nor = new Float32Array(nv * 3); const uv = new Float32Array(nv * 2); const col = new Float32Array(nv * 3); const idx = []; let o = 0;
      for (const q of l) { pos.set(q.pos, o * 3); nor.set(q.nor, o * 3); uv.set(q.uv, o * 2); if (low) for (let i = 0; i < q.pos.length / 3; i++) col.set(q.role === 'paint' ? [1, 1, 1] : (q.dark && C.mask(at(q, q.uv[i * 2], q.uv[i * 2 + 1])) ? [0.02, 0.02, 0.02] : at(q, q.uv[i * 2], q.uv[i * 2 + 1]).map((v) => lin(v / 255))), (o + i) * 3); for (const i of q.idx) idx.push(i + o); o += q.pos.length / 3; }
      const acc = (a, t) => doc.createAccessor().setArray(a).setType(t).setBuffer(buf); const p = doc.createPrimitive().setMaterial(m).setAttribute('POSITION', acc(pos, 'VEC3')).setAttribute('NORMAL', acc(nor, 'VEC3')).setIndices(acc(new Uint32Array(idx), 'SCALAR')); if (low) p.setAttribute('COLOR_0', acc(col, 'VEC3')); else p.setAttribute('TEXCOORD_0', acc(uv, 'VEC2')); mesh.addPrimitive(p); } };
  if (low) { const l = body.filter((q) => !['interior', 'steer', 'lens', 'sweeper'].includes(q.role) && !/bottom|Dno|Vihlop|Bak|Podkrilok|Bolt|suspension|inner/i.test(q.name + q.mat.getName())).flatMap((q) => (q.role === 'painted' ? divide(q, (i) => (paintShare(q, i) > 0.45 ? 'paint' : 'misc')).map((p) => ({ ...p, dark: p.role === 'misc' })) : [q])); await group('body', l); }
  else { await group('body', body.filter((q) => q.role !== 'steer')); if (steer.length) await group('steer', steer); await group('wheel', wsrc); }
  scene.setExtras(extras); await doc.transform(prune(), dedup({ propertyTypes: ['Accessor', 'Texture'] }), weld()); const tris = () => doc.getRoot().listMeshes().map((m) => m.getName() + ' ' + Math.round(m.listPrimitives().reduce((a, p) => a + p.getIndices().getCount() / 3, 0))).join(', '); const before = tris();
  const T = low ? { body: 3400 } : { body: 130000, wheel: 7000, steer: 12000 };
  for (const m of doc.getRoot().listMeshes()) { const n = m.listPrimitives().reduce((a, p) => a + p.getIndices().getCount() / 3, 0); const ratio = Math.min(1, T[m.getName()] / n); if (ratio < 0.98) for (const p of [...m.listPrimitives()]) { const P = p.getAttribute('POSITION').getArray(); const N = p.getAttribute('NORMAL').getArray(); const I = Uint32Array.from(p.getIndices().getArray()); const target = Math.max(low ? 20 : 200, Math.floor((I.length * ratio) / 3)) * 3; if (I.length <= target) continue; const [r] = MeshoptSimplifier.simplifyWithAttributes(I, P, 3, N, 3, low ? [0.2, 0.2, 0.2] : [0.5, 0.5, 0.5], null, target, low ? 0.06 : 0.01, low && !/head|tail|left|right|rev/.test(p.getMaterial().getName()) ? ['Prune'] : []); if (!r.length) { m.removePrimitive(p); continue; } p.setIndices(doc.createAccessor().setArray(r).setType('SCALAR').setBuffer(buf)); } }
  await doc.transform(prune(), reorder({ encoder: MeshoptEncoder }), quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12 })); doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.FILTER });
  const f = `out/${id}${low ? '_low' : ''}.glb`; const b = await io.writeBinary(doc); fs.writeFileSync(f, b); console.log(' ', f, (b.length / 1024).toFixed(0) + ' KB |', before, '->', tris(), '|', doc.getRoot().listMaterials().map((m) => m.getName()).join('; '));
}
await build(false); await build(true);
