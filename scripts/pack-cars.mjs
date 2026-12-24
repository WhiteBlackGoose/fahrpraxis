// Made public/cars once; not part of the build. Needs @gltf-transform/{core,extensions,functions}, meshoptimizer, sharp and the original files (see CREDITS.md).
// CARS_SRC=<folder with originals/> node pack-cars.mjs <car>: source model -> game frame (x right, -z forward, y up, origin mid-wheelbase on the ground), parts by role.
import { NodeIO, Document } from '@gltf-transform/core'; import { ALL_EXTENSIONS, EXTMeshoptCompression, EXTTextureWebP } from '@gltf-transform/extensions';
import { weld, simplify, prune, dedup, textureCompress, quantize, reorder } from '@gltf-transform/functions'; import { MeshoptSimplifier, MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer'; import sharp from 'sharp';
await MeshoptEncoder.ready; await MeshoptDecoder.ready; await MeshoptSimplifier.ready;
const S = process.env.CARS_SRC;
const zhab = (n, m) => { // models with single parts
  if (/pusher|Engine|Hood_inner|Rollcage|BADGE|badge|Numberplate/i.test(n + m)) return null;
  if (/Sweepers/.test(n)) return 'sweeper';
  if (/^Wheel_/.test(n)) return 'wheel'; if (/Brakes_/.test(n)) return null;
  if (/Glass_TS|glass_TS|Turnsignal_Glass/.test(n)) return 'turn'; if (/Headlights_glass|Headlights_Glass|Headlight_Glass/.test(n)) return 'head'; if (/everse/.test(n) && /lass/.test(n)) return 'rev'; if (/Brakelight|Stoplight/.test(n) && /lass/.test(n)) return 'tail'; if (/Bumper_lights_glass/.test(n)) return 'lens';
  if (/GLASS_CLEAN/.test(m)) return 'glass'; if (/Steering_wheel/.test(n)) return 'steer'; if (/INTERIOR|interior/.test(m)) return 'interior'; if (/^Roof_/.test(n)) return 'roofPaint'; if (/body$/i.test(m)) return 'paint'; return 'misc';
};
const one = (n, m) => (/^wheels_/.test(n) ? 'wheel' : /headlights$/.test(m) ? 'lamp' : /_glass$/.test(m) ? (/^glass_/.test(n) ? 'glass' : 'lens') : /_body$/.test(m) ? 'paint' : /void|interior/.test(m) || /^interior/.test(n) ? 'interior' : 'misc');
const concept = (n, m) => { if (/License|Emblem|Interior/.test(n) && !/Interior(Seats|Floor|Dash|Steering(?!Emb)|Pillar|Rear|Mid|Door|Cage)/.test(n)) return null; if (/^Wheel|^$/.test(n) || /^Tire/.test(m)) return /BrakePad/.test(n) ? null : 'wheel'; if (/^Interior/.test(n)) return 'interior'; if (/Headlights$/.test(n)) return 'head'; if (/Turnsignals/.test(n)) return 'turn'; if (/Taillights$/.test(n)) return 'tail'; if (m === 'Glass') return 'glass'; if (/^Paint 1/.test(m)) return 'paint'; return n === 'Engine' ? null : 'misc'; };
const CARS = {
  kiebitz: { f: 'obja/122a22d2', role: zhab, wb: 2.45, W: 1.7, H: 1.49 }, kolibri: { f: 'obja/1269720e', role: zhab, wb: 2.5, W: 1.65, H: 1.5 }, reiher: { f: 'obja/aa0becb6', role: zhab, wb: 2.6, W: 1.84, H: 1.5 },
  bussard: { f: 'obja/2866efdf', role: one, wb: 2.86, W: 1.92, H: 1.72 }, albatros: { f: 'obja/7fd6e157', role: one, wb: 2.95, W: 1.9, H: 1.46 }, falke: { f: 'khronos/CarConcept', role: concept, wb: 2.75, W: 1.95, H: 1.16, front: 'z' },
};
const id = process.argv[2]; const C = CARS[id]; const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const src = await io.read(S + C.f + '.glb'); const parts = []; // {role, mat, pos, nor, uv, idx}
const map = C.front === 'z' ? (p) => [-p[0], p[1], -p[2]] : (p) => [-p[2], p[1], p[0]];
for (const n of src.getRoot().listNodes()) { const mesh = n.getMesh(); if (!mesh) continue; const M = n.getWorldMatrix(); const det = M[0] * (M[5] * M[10] - M[6] * M[9]) - M[4] * (M[1] * M[10] - M[2] * M[9]) + M[8] * (M[1] * M[6] - M[2] * M[5]);
  for (const p of mesh.listPrimitives()) { const mat = p.getMaterial(); const role = C.role(n.getName(), mat?.getName() ?? ''); if (!role || p.getMode() !== 4) continue;
    const P = p.getAttribute('POSITION'); const N = p.getAttribute('NORMAL'); const U = p.getAttribute('TEXCOORD_0'); const c = P.getCount(); const pos = new Float32Array(c * 3); const nor = new Float32Array(c * 3); const uv = new Float32Array(c * 2); const e = [];
    for (let i = 0; i < c; i++) { P.getElement(i, e); const w = map([0, 1, 2].map((k) => M[k] * e[0] + M[4 + k] * e[1] + M[8 + k] * e[2] + M[12 + k])); pos.set(w, i * 3); if (N) { N.getElement(i, e); const v = map([0, 1, 2].map((k) => M[k] * e[0] + M[4 + k] * e[1] + M[8 + k] * e[2])); const l = Math.hypot(...v) || 1; nor.set(v.map((x) => x / l), i * 3); } if (U) { U.getElement(i, e); uv.set([e[0], e[1]], i * 2); } }
    const I = p.getIndices(); const idx = I ? Uint32Array.from(I.getArray()) : Uint32Array.from({ length: c }, (_, i) => i); if (det < 0) for (let i = 0; i < idx.length; i += 3) { const t = idx[i]; idx[i] = idx[i + 1]; idx[i + 1] = t; }
    parts.push({ role, mat, pos, nor, uv, idx, name: n.getName() });
  } }
const pick = (q, keep, role) => ({ ...q, role, idx: Uint32Array.from((function* () { for (let i = 0; i < q.idx.length; i += 3) { const a = [q.idx[i], q.idx[i + 1], q.idx[i + 2]]; const m = [0, 1, 2].map((k) => (q.pos[a[0] * 3 + k] + q.pos[a[1] * 3 + k] + q.pos[a[2] * 3 + k]) / 3); if (keep(m)) yield* a; } })()) });
const box = (l) => { const b = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (const q of l) for (const i of q.idx) for (let k = 0; k < 3; k++) { b[k] = Math.min(b[k], q.pos[i * 3 + k]); b[k + 3] = Math.max(b[k + 3], q.pos[i * 3 + k]); } return b; };
const wheels = parts.filter((p) => p.role === 'wheel'); const all = box(wheels); const mx = (all[0] + all[3]) / 2; const mz = (all[2] + all[5]) / 2;
const quad = (sx, sz) => wheels.map((q) => pick(q, (m) => (m[0] - mx) * sx > 0 && (m[2] - mz) * sz > 0, 'wheel')).filter((q) => q.idx.length); // one wheel
const hub = (l) => { const b = box(l); return [(b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2, (b[4] - b[1]) / 2]; };
const rr = quad(1, 1); const h = { rr: hub(rr), rl: hub(quad(-1, 1)), fr: hub(quad(1, -1)), fl: hub(quad(-1, -1)) };
const ground = h.rr[1] - h.rr[3]; const zf = (h.fr[2] + h.fl[2]) / 2; const zr = (h.rr[2] + h.rl[2]) / 2; const zc = (zf + zr) / 2; const pb = box(parts.filter((p) => p.role === 'paint' || p.role === 'roofPaint')); const cx = (pb[0] + pb[3]) / 2;
const sz = C.wb / (zr - zf); const sx = C.W / (pb[3] - pb[0]); const sy = C.H / (pb[4] - ground); console.log(id, 'scale', sx.toFixed(3), sy.toFixed(3), sz.toFixed(3), 'length', ((pb[5] - pb[2]) * sz).toFixed(2), 'front', ((pb[2] - zc) * sz).toFixed(2), 'rear', ((pb[5] - zc) * sz).toFixed(2));
const fit = (q, c, s) => { const pos = new Float32Array(q.pos.length); const nor = new Float32Array(q.nor.length); for (let i = 0; i < pos.length; i += 3) { for (let k = 0; k < 3; k++) { pos[i + k] = (q.pos[i + k] - c[k]) * s[k]; nor[i + k] = q.nor[i + k] / s[k]; } const l = Math.hypot(nor[i], nor[i + 1], nor[i + 2]) || 1; for (let k = 0; k < 3; k++) nor[i + k] /= l; } return { ...q, pos, nor }; };
// gear lever and pedals of the model: ours move
const PED = [-0.5, 0.25, -0.99, -0.17, 0.55, -0.6]; const MIR = [-0.25, 1.2, -0.45, 0.25, 1.45, -0.08]; const DROP = { kiebitz: [PED, MIR, [-0.06, 0.47, -0.56, 0.06, 0.7, -0.4]], reiher: [PED, MIR, [-0.06, 0.52, -0.45, 0.06, 0.76, -0.33]], kolibri: [PED, [-0.06, 0.28, -0.9, 0.06, 0.7, -0.4]] };
const without = (q, boxes) => { if (!boxes.length) return q; const n = q.pos.length / 3; const key = new Map(); const par = Array.from({ length: n }, (_, i) => { const s = [0, 1, 2].map((k) => Math.round(q.pos[i * 3 + k] * 500)).join(); if (!key.has(s)) key.set(s, i); return key.get(s); }); const f = (i) => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; };
  for (let i = 0; i < q.idx.length; i += 3) { const r = f(q.idx[i]); par[f(q.idx[i + 1])] = r; par[f(q.idx[i + 2])] = r; }
  const out = new Set(); for (const i of q.idx) for (const [bi, b] of boxes.entries()) if ([0, 1, 2].some((k) => q.pos[i * 3 + k] < b[k] || q.pos[i * 3 + k] > b[k + 3])) out.add(f(i) + ':' + bi);
  const idx = []; let gone = 0; for (let i = 0; i < q.idx.length; i += 3) { const r = f(q.idx[i]); if (boxes.some((_, bi) => !out.has(r + ':' + bi))) gone++; else idx.push(q.idx[i], q.idx[i + 1], q.idx[i + 2]); } if (gone) console.log('  dropped', gone, q.name); return { ...q, idx: Uint32Array.from(idx) }; };
const R = h.rr[3] * sy; const body = []; const plates = {};
for (const q0 of parts) { if (q0.role === 'wheel') continue; const q = fit(q0, [cx, ground, zc], [sx, sy, sz]);
  if (q.role === 'turn') { body.push(pick(q, (m) => m[0] < 0, 'left'), pick(q, (m) => m[0] >= 0, 'right')); continue; }
  if (q.role === 'lamp') { const front = pick(q, (m) => m[2] < 0, 'head'); const rear = pick(q, (m) => m[2] >= 0, 'tail'); const bf = box([front]); const br = box([rear]); const outer = (b) => (Math.max(-b[0], b[3]) * 0.86);
    body.push(pick(front, (m) => Math.abs(m[0]) < outer(bf) || m[1] < bf[1] + (bf[4] - bf[1]) * 0.35, 'head'), pick(front, (m) => m[0] <= -outer(bf) && m[1] >= bf[1] + (bf[4] - bf[1]) * 0.35, 'left'), pick(front, (m) => m[0] >= outer(bf) && m[1] >= bf[1] + (bf[4] - bf[1]) * 0.35, 'right'));
    body.push(pick(rear, (m) => Math.abs(m[0]) < outer(br), 'tail'), pick(rear, (m) => m[0] <= -outer(br), 'left'), pick(rear, (m) => m[0] >= outer(br), 'right')); continue; }
  body.push(q.role === 'interior' || q.role === 'misc' ? without(q, DROP[id] ?? []) : q); }
const wsrc = rr.map((q) => fit(q, h.rr.slice(0, 3), [sy, sy, sy]));
for (const [k, l] of [['front', parts], ['rear', parts]]) void l, k;
const hubs = [[-(h.fr[0] - h.fl[0]) / 2 * sx, R, -C.wb / 2], [(h.fr[0] - h.fl[0]) / 2 * sx, R, -C.wb / 2], [-(h.rr[0] - h.rl[0]) / 2 * sx, R, C.wb / 2], [(h.rr[0] - h.rl[0]) / 2 * sx, R, C.wb / 2]];
const steer = body.filter((q) => q.role === 'steer'); const bb = box(body.filter((q) => q.role === 'paint' || q.role === 'misc')); const extras = { R, hubs, front: bb[2], rear: bb[5], steer: steer.length ? box(steer) : null };

// ---- textures as pixels for baking
const px = new Map(); const tex = async (t) => { if (!t) return null; if (!px.has(t)) { const r = await sharp(Buffer.from(t.getImage())).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); px.set(t, { d: r.data, w: r.info.width, h: r.info.height }); } return px.get(t); };
const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
async function build(detail) {
  const doc = new Document(); const buf = doc.createBuffer(); const scene = doc.createScene(); const mats = new Map(); const low = detail === 'low';
  const material = async (q) => { const key = low ? q.role : q.role + '|' + (q.mat?.getName() ?? ''); if (mats.has(key)) return mats.get(key); const m = doc.createMaterial(low ? q.role : key); mats.set(key, m); if (low) return m; const s = q.mat; if (s) { m.setBaseColorFactor(s.getBaseColorFactor()).setRoughnessFactor(s.getRoughnessFactor()).setMetallicFactor(s.getMetallicFactor()).setAlphaMode(s.getAlphaMode()).setDoubleSided(s.getDoubleSided()); const t = s.getBaseColorTexture(); if (t && !['paint', 'roofPaint', 'glass'].includes(q.role)) m.setBaseColorTexture(textures.get(t) ?? textures.set(t, doc.createTexture(t.getName()).setImage(t.getImage()).setMimeType(t.getMimeType())).get(t)); } return m; };
  const textures = new Map();
  const group = async (name, list) => { const node = doc.createNode(name); const mesh = doc.createMesh(name); node.setMesh(mesh); scene.addChild(node); const by = new Map();
    for (const q of list) { if (!q.idx.length) continue; const m = await material(q); const l = by.get(m); if (l) l.push(q); else by.set(m, [q]); }
    for (const [m, l] of by) { const nv = l.reduce((a, q) => a + q.pos.length / 3, 0); const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), col = new Float32Array(nv * 3); const idx = []; let o = 0;
      for (const q of l) { pos.set(q.pos, o * 3); nor.set(q.nor, o * 3); uv.set(q.uv, o * 2); if (low) { const T = await tex(q.mat?.getBaseColorTexture()); const f = q.mat?.getBaseColorFactor() ?? [1, 1, 1, 1]; for (let i = 0; i < q.pos.length / 3; i++) { let c = f.slice(0, 3); if (T) { const u = ((q.uv[i * 2] % 1) + 1) % 1; const v = ((q.uv[i * 2 + 1] % 1) + 1) % 1; const k = (Math.min(T.h - 1, Math.floor(v * T.h)) * T.w + Math.min(T.w - 1, Math.floor(u * T.w))) * 4; c = c.map((x, j) => x * lin(T.d[k + j] / 255)); } col.set(q.role === 'paint' ? [1, 1, 1] : c, (o + i) * 3); } } for (const i of q.idx) idx.push(i + o); o += q.pos.length / 3; }
      const acc = (a, t) => doc.createAccessor().setArray(a).setType(t).setBuffer(buf); const p = doc.createPrimitive().setMaterial(m).setAttribute('POSITION', acc(pos, 'VEC3')).setAttribute('NORMAL', acc(nor, 'VEC3')).setIndices(acc(new Uint32Array(idx), 'SCALAR')); if (low) p.setAttribute('COLOR_0', acc(col, 'VEC3')); else p.setAttribute('TEXCOORD_0', acc(uv, 'VEC2')); mesh.addPrimitive(p); } };
  if (low) { const skip = ['interior', 'steer', 'lens']; await group('body', body.filter((q) => !skip.includes(q.role) && !/Suspension|SUSPENSION|Exhaust|exhaust|inner|Inner(?!.*Door_FL)/.test(q.name) || /Door_inner_F|Door_F._Inner|Bumper_\w+_inner/.test(q.name)).map((q) => (q.role === 'roofPaint' ? { ...q, role: 'misc' } : q))); await group('wheel', wsrc.map((q) => ({ ...q, role: 'misc' }))); } else { await group('body', body.filter((q) => q.role !== 'steer')); if (steer.length) await group('steer', steer); await group('wheel', wsrc); }
  scene.setExtras(extras); await doc.transform(prune(), dedup({ propertyTypes: ['Accessor', 'Texture'] }), weld());
  const tris = () => doc.getRoot().listMeshes().map((m) => m.getName() + ' ' + Math.round(m.listPrimitives().reduce((a, p) => a + p.getIndices().getCount() / 3, 0))).join(', '); const before = tris();
  const T = low ? { body: 2900, wheel: 180 } : { body: 60000, wheel: 6000, steer: 3000 };
  for (const m of doc.getRoot().listMeshes()) { const n = m.listPrimitives().reduce((a, p) => a + p.getIndices().getCount() / 3, 0); const ratio = Math.min(1, T[m.getName()] / n); if (ratio < 0.98) for (const p of m.listPrimitives()) { const P = p.getAttribute('POSITION').getArray(); const attr = p.getAttribute('NORMAL').getArray(); const I = Uint32Array.from(p.getIndices().getArray()); const lamp = /head|tail|left|right|rev/.test(p.getMaterial().getName()); if (lamp && !low) continue; const target = Math.max(low ? 24 : 60, Math.floor((I.length * ratio) / 3)) * 3; const [r] = MeshoptSimplifier.simplifyWithAttributes(I, P, 3, attr, 3, [0.5, 0.5, 0.5], null, Math.min(I.length, target), low ? (id === 'falke' ? 0.2 : 0.05) : 0.01, low ? [] : ['LockBorder']); p.setIndices(doc.createAccessor().setArray(r).setType('SCALAR').setBuffer(buf)); } }
  await doc.transform(prune()); if (!low) await doc.transform(textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [1024, 1024], quality: 82 }));
  await doc.transform(reorder({ encoder: MeshoptEncoder }), quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12 })); doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.FILTER });
  const f = `out/${id}${low ? '_low' : ''}.glb`; const b = await io.writeBinary(doc); (await import('node:fs')).writeFileSync(f, b); console.log(' ', f, (b.length / 1024).toFixed(0) + ' KB |', before, '->', tris(), '|', doc.getRoot().listMaterials().map((m) => m.getName()).join(' ; '));
}
await build('high'); await build('low');
