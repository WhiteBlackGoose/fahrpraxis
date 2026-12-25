/** The player's car seen from outside (own materials) and everybody else (instanced, one draw call per part). */
import * as THREE from 'three';
import { Mesher, type V3 } from '../gfx/mesher';
import { canvas, texture } from '../gfx/textures';
import type { CarId } from '../sim/cars';
import { rng } from '../sim/path';
import type { Person, Traffic, VehKind, Vehicle } from '../sim/traffic';
import { BODIES, buildBody, wheel } from './body';
import { FITS } from './cockpit';
import { loadModel, lowModels, type CarModel } from './loaded';

/** rotation.y for a model that faces -Z, given a heading. */
export const yawOf = (a: number) => -a - Math.PI / 2;
export interface LightState { low: boolean; high: boolean; brake: boolean; reverse: boolean; left: boolean; right: boolean }

const LIGHTS = ['head', 'tail', 'left', 'right', 'rev', 'blue'];
const LIGHT_BASE: Record<string, string> = { head: '#dfe6ea', tail: '#8c1210', left: '#b56a18', right: '#b56a18', rev: '#cfd3d5', blue: '#1d3f9c' };

export class HeroCar {
  root = new THREE.Group();
  /** built-in body: what the driver sees of his car from inside, and everything until the model is loaded */ private base = new THREE.Group();
  private upper = new THREE.Group();
  private model: THREE.Group | null = null; private own: THREE.Material[] = [];
  private inside = false; private gone = false;
  steer: THREE.Group[] = [];
  wheels: THREE.Object3D[] = [];
  private mats: Record<string, THREE.MeshStandardMaterial> = {};
  private paint: THREE.MeshPhysicalMaterial;

  constructor(public id: CarId, color: THREE.ColorRepresentation) {
    const d = BODIES[id];
    this.paint = new THREE.MeshPhysicalMaterial({ color, roughness: 0.38, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.04, vertexColors: true });
    const std = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
    this.mats = {
      paint: this.paint, roofPaint: std({ roughness: 0.3, metalness: 0.1 }), glass: std({ color: 0x0c1114, roughness: 0.04, metalness: 0.6, envMapIntensity: 1.3 }), trim: std({ roughness: 0.6 }), chrome: std({ roughness: 0.15, metalness: 1 }),
      tyre: std({ roughness: 0.9 }), rim: std({ roughness: 0.25, metalness: 0.85 }), plate: std({ map: plate(), roughness: 0.4 }),
    };
    for (const l of LIGHTS) this.mats[l] = std({ color: LIGHT_BASE[l], roughness: 0.12, metalness: 0.1, emissive: l === 'tail' ? 0xff0502 : l === 'left' || l === 'right' ? 0xff7a00 : 0xfff4e0, emissiveIntensity: 0 });
    for (const part of ['lower', 'upper'] as const) {
      const M = new Mesher(); buildBody(M, id, true, part);
      const g = part === 'lower' ? this.base : this.upper;
      for (const [k, geo] of M.geometries()) { const m = new THREE.Mesh(geo, this.mats[k]); m.castShadow = true; m.receiveShadow = true; g.add(m); }
    }
    this.base.add(this.upper); this.root.add(this.base);
    const W = new Mesher(); wheel(W, d.R, d.spokes, d.rim, true);
    const geos = [...W.geometries()];
    for (const [i, [z, s]] of ([[-d.wb / 2, -1], [-d.wb / 2, 1], [d.wb / 2, -1], [d.wb / 2, 1]] as const).entries()) {
      const holder = new THREE.Group(); holder.position.set(s * (d.W / 2 - 0.125), d.R, z);
      const spin = new THREE.Group(); const face = new THREE.Group(); if (s < 0) face.rotation.y = Math.PI;
      for (const [k, g] of geos) { const m = new THREE.Mesh(g, this.mats[k]); m.castShadow = true; face.add(m); }
      spin.add(face); holder.add(spin); this.base.add(holder);
      this.wheels.push(spin); if (i < 2) this.steer.push(holder);
    }
    loadModel(id).then((m) => { if (!this.gone) this.attach(m); }).catch(() => undefined);
  }
  /** Inside: the model where its interior is good enough, else our own bonnet and doors around our own cockpit. */
  setInside(on: boolean) { this.inside = on; this.upper.visible = !on; const fits = this.model && FITS[this.id]; this.base.visible = (on && !fits) || !this.model; if (this.model) this.model.visible = !on || !!fits; for (const o of this.outer) o.visible = !on; }
  /** the model brings its own interior, and it is loaded */ get fitted() { return !!this.model && !!FITS[this.id]; }
  /** the model's steering wheel */ wheel: THREE.Object3D | null = null;
  /** called once the detailed model is there */ onModel: (() => void) | null = null;
  /** what we replace or do not want to look through from inside */ private outer: THREE.Object3D[] = [];

  private attach(m: CarModel) {
    const g = new THREE.Group(); const std = (o: THREE.MeshPhysicalMaterialParameters) => { const q = new THREE.MeshPhysicalMaterial(o); this.own.push(q); return q; };
    const paint = std({ color: this.paint.color, roughness: 0.34, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.03 }); this.modelPaint = paint;
    const glass = std({ color: 0x10171a, roughness: 0.03, metalness: 0.2, transparent: true, opacity: 0.55, envMapIntensity: 1.6, side: THREE.DoubleSide });
    const mats = new Map<THREE.Material, THREE.Material>();
    // textures that contain the paint: alpha says which texels take the colour of the car
    const painted = (src: THREE.MeshStandardMaterial) => {
      const q = std({ map: src.map, normalMap: src.normalMap, roughness: 0.6, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.03, side: THREE.DoubleSide }); const u = { value: paint.color };
      q.onBeforeCompile = (s) => { s.uniforms.carPaint = u; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 carPaint;').replace('#include <map_fragment>', 'vec4 carT = texture2D(map, vMapUv); float carM = clamp(carT.a * 2. - 1., 0., 1.); diffuseColor.rgb = mix(carT.rgb, carT.rgb * carPaint, carM);').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(.55, .34, carM);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = .35 * carM;').replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat *= carM;'); };
      q.customProgramCacheKey = () => 'painted'; return q;
    };
    const pick = (role: string, src: THREE.MeshStandardMaterial): THREE.Material => {
      if (role === 'paint') return paint; if (role === 'glass') return glass; if (role === 'roofPaint') return this.roof ??= std({ color: 0xf1efe8, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05 });
      let q = mats.get(src); if (q) return q;
      if (role === 'painted') q = painted(src);
      else if (LIGHTS.includes(role)) q = std({ map: src.map, color: src.map ? 0xffffff : LIGHT_BASE[role], roughness: 0.1, transparent: src.transparent, emissive: (this.mats[role] as THREE.MeshStandardMaterial).emissive, emissiveIntensity: 0, side: THREE.DoubleSide });
      else if (role === 'lens') q = std({ color: 0xffffff, roughness: 0.03, transparent: true, opacity: 0.16, envMapIntensity: 1.5 });
      else { q = src.clone(); this.own.push(q); const s = q as THREE.MeshStandardMaterial; s.side = THREE.DoubleSide; s.transparent = false; if (role === 'wheel') { s.metalness = Math.min(s.metalness, 0.6); s.roughness = Math.max(s.roughness, 0.35); } if (role === 'interior' || role === 'steer') { if (!s.metalnessMap) { s.roughness = Math.max(s.roughness, 0.7); s.metalness = 0; } const t = TINT[this.id]; if (t) { s.color.setRGB(...t); twoTone(s); } } }
      mats.set(src, q); if (LIGHTS.includes(role)) this.lamps.push([role, q as THREE.MeshPhysicalMaterial]); return q;
    };
    const add = (to: THREE.Object3D, l: CarModel['body']) => { for (const p of l) { const q = new THREE.Mesh(p.geometry, pick(p.role, p.material)); q.castShadow = p.role !== 'glass' && p.role !== 'lens'; q.receiveShadow = p.role !== 'interior' && p.role !== 'misc'; if (p.role === 'glass' || p.role === 'sweeper') this.outer.push(q); to.add(q); } };
    const steer = new THREE.Group(); add(g, m.body);
    if (m.info.wheel) { // turns about its own axis
      const w = m.info.wheel; const pivot = new THREE.Group(); pivot.position.fromArray(w.c); pivot.rotation.x = -w.tilt; const back = new THREE.Group(); back.matrixAutoUpdate = false; back.matrix.makeRotationX(w.tilt).multiply(new THREE.Matrix4().makeTranslation(-w.c[0], -w.c[1], -w.c[2])); add(back, m.steer); steer.add(back); pivot.add(steer); g.add(pivot); this.wheel = steer;
    }
    for (const [i, h] of m.info.hubs.entries()) { const holder = new THREE.Group(); holder.position.fromArray(h); const spin = new THREE.Group(); const face = new THREE.Group(); if (h[0] < 0) face.rotation.y = Math.PI; add(face, m.wheel); spin.add(face); holder.add(spin); g.add(holder); this.wheels.push(spin); if (i < 2) this.steer.push(holder); }
    const pm = new THREE.MeshStandardMaterial({ map: plate(), roughness: 0.4 }); this.own.push(pm);
    for (const [i, [y, inset, lean]] of PLATES[this.id].entries()) { const q = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.11, 0.012), pm); q.position.set(0, y, i ? m.info.rear - inset + 0.012 : m.info.front + inset - 0.012); q.rotation.set(lean, i ? 0 : Math.PI, 0); g.add(q); }
    const bm = new THREE.MeshStandardMaterial({ map: BADGES[this.id] ? badge(this.id) : null, roughness: 0.3, metalness: 0.2 }); this.own.push(bm);
    for (const [at, n, r, onWheel] of BADGES[this.id] ?? []) {
      const q = new THREE.Mesh(new THREE.CircleGeometry(r, 32), bm); const up = new THREE.Vector3(...n).normalize(); q.position.set(...at).addScaledVector(up, 0.004); q.rotation.order = 'YXZ'; q.rotation.set(n[2] < 0 ? Math.asin(-up.y) : -Math.asin(up.y), n[2] < 0 ? Math.PI : 0, 0);
      g.add(q); if (onWheel && this.wheel) { g.updateMatrixWorld(true); this.wheel.attach(q); }
    }
    g.traverse((o) => o.layers.mask = this.root.layers.mask); this.model = g; this.root.add(g); this.setInside(this.inside); if (this.state) this.setLights(this.state); this.onModel?.();
  }
  private modelPaint: THREE.MeshPhysicalMaterial | null = null; private roof: THREE.Material | null = null; private lamps: [string, THREE.MeshPhysicalMaterial][] = []; private state: LightState | null = null;
  setColor(c: THREE.ColorRepresentation) { this.paint.color.set(c); this.modelPaint?.color.set(c); }
  setLights(s: LightState) {
    this.mats.head.emissiveIntensity = s.high ? 9 : s.low ? 5 : 0.05; this.mats.tail.emissiveIntensity = s.brake ? 1.5 : s.low ? 0.45 : 0;
    this.mats.left.emissiveIntensity = s.left ? 1.8 : 0; this.mats.right.emissiveIntensity = s.right ? 1.8 : 0; this.mats.rev.emissiveIntensity = s.reverse ? 3 : 0;
    this.state = s; for (const [role, m] of this.lamps) m.emissiveIntensity = this.mats[role].emissiveIntensity;
  }
  dispose() { this.gone = true; this.base.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).geometry.dispose(); }); for (const m of this.own) m.dispose(); }
}

/** number plates: height, distance from the end of the car and lean, front and rear */
const PLATES: Record<CarId, [y: number, inset: number, lean: number][]> = { kiebitz: [[0.42, 0.0, 0], [0.45, 0.0, 0]], falke: [[0.42, 0, 0], [0.68, 0.06, 0]], reiher: [[0.4, 0, 0], [0.86, 0.035, 0]], bussard: [[0.5, 0, 0], [0.82, 0.05, 0]], kolibri: [[0.42, 0, 0], [0.6, 0, 0]], albatros: [[0.42, 0, 0], [0.76, 0.025, 0]] };
/** Badges the models lack: point on the surface, normal, radius; the last flag marks the one on the steering wheel. */
type Badge = [at: [number, number, number], normal: [number, number, number], r: number, wheel?: boolean];
const BADGES: Partial<Record<CarId, Badge[]>> = {
  falke: [[[0, 0.765, -1.889], [0, 0.917, -0.399], 0.041], [[0, 0.834, 2.18], [0, 0.09, 0.996], 0.052], [[-0.36, 0.85, -0.265], [0, 0.458, 0.889], 0.027, true]],
  kolibri: [[[0, 0.735, -1.268], [0, 0.65, -0.76], 0.04], [[0, 1.015, 1.254], [0, 0.201, 0.98], 0.036], [[-0.326, 0.95, -0.188], [0, 0.254, 0.967], 0.02, true]],
};
const badgeTex: Partial<Record<CarId, THREE.Texture>> = {};
function badge(id: CarId) {
  return (badgeTex[id] ??= texture(canvas(256, 256, (c) => {
    const disc = (r: number, col: string) => { c.fillStyle = col; c.beginPath(); c.arc(128, 128, r, 0, 7); c.fill(); };
    if (id === 'falke') {
      disc(128, '#c9cdd1'); disc(121, '#0b0c0e'); disc(78, '#c9cdd1');
      for (let k = 0; k < 4; k++) { c.fillStyle = k % 2 ? '#f4f6f7' : '#1c6fb8'; c.beginPath(); c.moveTo(128, 128); c.arc(128, 128, 73, (k * Math.PI) / 2, ((k + 1) * Math.PI) / 2); c.fill(); }
      c.fillStyle = '#eef0f2'; c.font = '700 40px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; for (const [t, w] of [['B', -0.72], ['M', 0], ['W', 0.72]] as const) { c.save(); c.translate(128, 128); c.rotate(w); c.fillText(t, 0, -98); c.restore(); }
    } else {
      disc(128, '#d3d7da'); disc(120, '#26292c'); c.strokeStyle = '#e3e6e8'; c.lineWidth = 34; c.beginPath(); c.arc(116, 128, 66, 0.75, Math.PI * 2 - 0.75); c.stroke();
      c.fillStyle = '#f2c200'; c.beginPath(); c.moveTo(150, 84); c.lineTo(212, 128); c.lineTo(150, 172); c.fill();
    }
  }), true, false));
}
/** The Smart's interior is one plain grey: dark top and dials, light panels, cloth seats with a red stripe, fine grain. */
function twoTone(m: THREE.MeshStandardMaterial) {
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCab;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvCab = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vCab;\nfloat cabH(vec3 p){ p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }').replace('#include <color_fragment>', `#include <color_fragment>
bool seat = vCab.z > -.08 && vCab.y < 1.32 && abs(vCab.x) < .6; float mid = abs(abs(vCab.x) - .325);
vec3 cab = seat ? (mid < .13 ? vec3(.16, .018, .016) : vec3(.022, .023, .026)) : vCab.y > 1.3 ? vec3(.3, .3, .29) : (vCab.z < -.2 && vCab.y > .93) ? vec3(.02, .021, .024) : vCab.y < .42 ? vec3(.012) : vec3(.085, .088, .094);
float near = 1. - smoothstep(.0008, .003, length(fwidth(vCab)));
diffuseColor.rgb = cab * (1. + near * .35 * (seat ? sin(vCab.x * 1400.) * sin((vCab.y + vCab.z) * 1400.) * .5 : cabH(floor(vCab * 700.)) - .5));`);
  };
  m.customProgramCacheKey = () => 'twotone';
}
/** brightens and colours the nearly black interior textures */
const TINT: Partial<Record<CarId, [number, number, number]>> = { kolibri: [0.15, 0.155, 0.165] };
let plateTex: THREE.Texture | null = null;
function plate() {
  return (plateTex ??= texture(canvas(512, 108, (c) => {
    c.fillStyle = '#111'; c.fillRect(0, 0, 512, 108); c.fillStyle = '#f6f6f2'; c.fillRect(5, 5, 502, 98); c.fillStyle = '#123f8f'; c.fillRect(5, 5, 44, 98);
    c.fillStyle = '#fff'; c.font = '700 26px Arial'; c.textAlign = 'center'; c.fillText('D', 27, 90); c.fillStyle = '#f7d117'; for (let i = 0; i < 12; i++) { const a = i * 0.5236; c.fillRect(26 + Math.cos(a) * 14, 34 + Math.sin(a) * 14, 3, 3); }
    c.fillStyle = '#111'; c.font = '700 84px "DIN Alternate","Bahnschrift",Arial'; c.fillText('GF·FP 26', 278, 84, 430);
  }), true, false));
}

// ------------------------------------------------------------------ other vehicles
type Kind = VehKind | 'tramMid';
/** Rounded box lofted through sections [z, halfWidth, y0, y1, radius]. */
function hull(M: Mesher, mat: string, sec: [number, number, number, number, number][], seg = 3) {
  const ring = ([z, w, y0, y1, r]: (typeof sec)[0]): V3[] => {
    const p: V3[] = [];
    for (const [cx, cy, a0] of [[w - r, y1 - r, 0], [-w + r, y1 - r, 1], [-w + r, y0 + r, 2], [w - r, y0 + r, 3]] as const) for (let i = 0; i <= seg; i++) { const a = (a0 + i / seg) * (Math.PI / 2); p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, z]); }
    p.push(p[0]);
    return p;
  };
  const rows = sec.map(ring);
  // hard edges: one grid per section pair keeps large flat faces clean
  for (let i = 0; i + 1 < rows.length; i++) M.grid(mat, [rows[i], rows[i + 1]], false);
  for (const [row, s] of [[rows[0], 0], [rows[rows.length - 1], 1]] as const) { const q = sec[s ? sec.length - 1 : 0]; const c: V3 = [0, (q[2] + q[3]) / 2, q[0]]; for (let j = 0; j + 1 < row.length; j++) s ? M.tri(mat, c, row[j], row[j + 1]) : M.tri(mat, c, row[j + 1], row[j]); }
}
const both = (f: (s: 1 | -1) => void) => { f(1); f(-1); };
function sideRect(M: Mesher, mat: string, s: number, x: number, z0: number, z1: number, y0: number, y1: number) { if (s > 0) M.quad(mat, [x, y0, z1], [x, y0, z0], [x, y1, z0], [x, y1, z1]); else M.quad(mat, [-x, y0, z0], [-x, y0, z1], [-x, y1, z1], [-x, y1, z0]); }
const frontRect = (M: Mesher, mat: string, x0: number, x1: number, y0: number, y1: number, z: number, lean = 0) => M.quad(mat, [x1, y0, z], [x0, y0, z], [x0, y1, z + lean], [x1, y1, z + lean]);
const rearRect = (M: Mesher, mat: string, x0: number, x1: number, y0: number, y1: number, z: number) => M.quad(mat, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]);
function wheels(M: Mesher, R: number, x: number, zs: number[]) { for (const z of zs) both((s) => { M.push().translate(s * x, R, z); if (s < 0) M.rotY(Math.PI); wheel(M, R, 6, '#9aa0a4', false, 0.24); M.pop(); }); }

function buildOther(M: Mesher, kind: Kind) {
  const w = (c = '#ffffff') => M.color(c);
  if (kind === 'van' || kind === 'ambulance') {
    const H = kind === 'van' ? 2.25 : 2.5; const L = kind === 'van' ? 5.6 : 6; const f = -L / 2; const r = L / 2;
    w(); hull(M, 'paint', [[f, 0.86, 0.42, 0.95, 0.1], [f + 0.12, 0.96, 0.36, 1.12, 0.12], [f + 0.95, 1.0, 0.34, 1.28, 0.12], [f + 1.75, 1.0, 0.34, H - 0.05, 0.16], [r - 0.05, 1.0, 0.34, H, 0.16], [r, 0.97, 0.38, H - 0.05, 0.16]]);
    w('#ffffff'); frontRect(M, 'glass', -0.84, 0.84, 1.3, H - 0.28, f + 0.86, 0.66);
    both((s) => { sideRect(M, 'glass', s, 1.008, f + 1.45, f + 2.45, 1.28, 1.85); w('#17191b'); sideRect(M, 'trim', s, 1.006, f + 2.52, f + 2.54, 0.5, 2.0); w('#ffffff'); frontRect(M, 'head', s * 0.6 - 0.18, s * 0.6 + 0.18, 0.86, 1.04, f - 0.008 + 0.04); rearRect(M, 'tail', s * 0.9 - 0.06, s * 0.9 + 0.06, 0.95, 1.5, r + 0.008); rearRect(M, s < 0 ? 'left' : 'right', s * 0.9 - 0.06, s * 0.9 + 0.06, 0.78, 0.94, r + 0.008); frontRect(M, s < 0 ? 'left' : 'right', s * 0.84 - 0.05, s * 0.84 + 0.05, 0.82, 0.86, f + 0.03); w('#141617').box('trim', s > 0 ? 1.02 : -1.26, 1.25, f + 1.35, s > 0 ? 1.26 : -1.02, 1.6, f + 1.45); w(); });
    w('#141617'); frontRect(M, 'trim', -0.5, 0.5, 0.5, 0.82, f - 0.006); rearRect(M, 'trim', -0.95, 0.95, 0.36, 0.55, r + 0.01); rearRect(M, 'trim', -0.008, 0.008, 0.6, H - 0.2, r + 0.012); w('#ffffff'); rearRect(M, 'glass', -0.8, -0.1, 1.4, 1.95, r + 0.01); rearRect(M, 'glass', 0.1, 0.8, 1.4, 1.95, r + 0.01);
    if (kind === 'ambulance') { both((s) => { w('#d2281e'); sideRect(M, 'trim', s, 1.007, f + 0.5, r - 0.1, 0.82, 1.12); w('#e8d51f'); sideRect(M, 'trim', s, 1.007, f + 0.5, r - 0.1, 0.68, 0.8); w('#1c4fa0'); sideRect(M, 'trim', s, 1.009, 0.5, 1.2, 1.35, 2.05); w('#ffffff'); sideRect(M, 'trim', s, 1.011, 0.77, 0.93, 1.42, 1.98); sideRect(M, 'trim', s, 1.011, 0.57, 1.13, 1.62, 1.78); }); w(); M.box('blue', -0.85, H - 0.02, f + 1.95, 0.85, H + 0.17, f + 2.2).box('blue', -0.85, H - 0.02, r - 0.35, 0.85, H + 0.13, r - 0.15); }
    wheels(M, 0.34, 0.86, [f + 0.95, r - 1.15]);
  } else if (kind === 'bus') {
    w(); hull(M, 'paint', [[-5.75, 1.15, 0.35, 2.95, 0.15], [-5.65, 1.25, 0.32, 3.05, 0.15], [5.65, 1.25, 0.32, 3.05, 0.15], [5.75, 1.18, 0.35, 2.98, 0.15]]);
    frontRect(M, 'glass', -1.08, 1.08, 1.0, 2.55, -5.765); w('#101214'); frontRect(M, 'trim', -1.0, 1.0, 2.58, 2.86, -5.77); w('#ffb52e'); M.push().translate(0, 0, 0); frontRect(M, 'trim', -0.8, 0.55, 2.66, 2.79, -5.78); M.pop(); w();
    both((s) => { for (let i = 0; i < 7; i++) sideRect(M, 'glass', s, 1.257, -5.4 + i * 1.55, -4.0 + i * 1.55, 1.2, 2.55); w('#2a4f7d'); sideRect(M, 'trim', s, 1.256, -5.5, 5.5, 0.55, 0.85); w(); if (s > 0) for (const z of [-5.0, 0.3]) { w('#14181b'); sideRect(M, 'trim', s, 1.262, z, z + 1.3, 0.42, 2.6); w('#5a7480'); sideRect(M, 'glass', s, 1.266, z + 0.08, z + 0.62, 0.6, 2.5); sideRect(M, 'glass', s, 1.266, z + 0.68, z + 1.22, 0.6, 2.5); w(); } frontRect(M, 'head', s * 0.85 - 0.18, s * 0.85 + 0.18, 0.62, 0.8, -5.77); frontRect(M, s < 0 ? 'left' : 'right', s * 0.85 - 0.18, s * 0.85 + 0.18, 0.54, 0.6, -5.77); rearRect(M, 'tail', s * 1.05 - 0.08, s * 1.05 + 0.08, 1.0, 1.5, 5.765); rearRect(M, s < 0 ? 'left' : 'right', s * 1.05 - 0.08, s * 1.05 + 0.08, 0.8, 0.98, 5.765); w('#141617').box('trim', s > 0 ? 1.27 : -1.5, 1.7, -5.95, s > 0 ? 1.5 : -1.27, 2.3, -5.85); w(); });
    rearRect(M, 'glass', -1.0, 1.0, 1.7, 2.6, 5.765); wheels(M, 0.48, 1.12, [-3.1, 2.9]);
  } else if (kind === 'truck') {
    w(); hull(M, 'paint', [[-4.0, 1.05, 0.5, 2.5, 0.12], [-3.9, 1.15, 0.45, 2.65, 0.12], [-2.2, 1.15, 0.45, 2.7, 0.12]]); w('#e9eaec'); hull(M, 'trim', [[-2.05, 1.2, 0.95, 3.3, 0.04], [4.0, 1.2, 0.95, 3.3, 0.04]], 1); w('#1c1e20').box('trim', -0.9, 0.5, -2.2, 0.9, 0.95, 3.9);
    w('#2f6043'); both((s) => sideRect(M, 'trim', s, 1.206, -1.6, 3.6, 1.7, 2.5)); w('#f3efe4'); both((s) => sideRect(M, 'trim', s, 1.21, -0.9, 2.9, 1.98, 2.2)); w();
    frontRect(M, 'glass', -1.0, 1.0, 1.5, 2.35, -4.01, 0.02); both((s) => { sideRect(M, 'glass', s, 1.158, -3.6, -2.7, 1.55, 2.3); frontRect(M, 'head', s * 0.82 - 0.16, s * 0.82 + 0.16, 0.7, 0.9, -4.01); frontRect(M, s < 0 ? 'left' : 'right', s * 0.82 - 0.16, s * 0.82 + 0.16, 0.92, 0.98, -4.01); rearRect(M, 'tail', s * 0.95 - 0.14, s * 0.95 + 0.14, 0.7, 0.85, 4.01); rearRect(M, s < 0 ? 'left' : 'right', s * 0.65 - 0.12, s * 0.65 + 0.12, 0.7, 0.85, 4.01); w('#141617').box('trim', s > 0 ? 1.17 : -1.4, 1.5, -3.95, s > 0 ? 1.4 : -1.17, 2.2, -3.85); w(); });
    w('#d8d8d6'); rearRect(M, 'trim', -1.15, 1.15, 0.98, 3.25, 4.012); w('#777777'); rearRect(M, 'trim', -0.01, 0.01, 1.0, 3.2, 4.02); wheels(M, 0.45, 1.0, [-3.0, 2.4]);
  } else if (kind === 'tram' || kind === 'tramMid') { // sections: end cars 10 m (nose at -Z), middle 9 m
    const nose = kind === 'tram'; const f = nose ? -5 : -4.6; const r = nose ? 4.6 : 4.6;
    w(); hull(M, 'paint', nose ? [[f, 0.72, 0.55, 1.35, 0.2], [f + 0.25, 1.0, 0.32, 2.1, 0.22], [f + 1.15, 1.2, 0.28, 3.2, 0.22], [r, 1.2, 0.28, 3.25, 0.18]] : [[f, 1.2, 0.28, 3.25, 0.18], [r, 1.2, 0.28, 3.25, 0.18]]);
    w('#24282b'); hull(M, 'trim', [[r, 1.05, 0.4, 3.1, 0.15], [r + 0.8, 1.05, 0.4, 3.1, 0.15]], 1); M.box('trim', -0.9, 3.2, f + 1.8, 0.9, 3.55, r - 0.8, 'y');
    w(); both((s) => { w('#ffffff'); sideRect(M, 'glass', s, 1.207, nose ? f + 1.45 : f + 0.3, r - 0.3, 1.25, 2.6); w('#f1efe8'); sideRect(M, 'trim', s, 1.206, nose ? f + 1.2 : f, r, 0.4, 0.95); for (const z of nose ? [-1.6, 2.2] : [-0.7]) { w('#c9a227'); sideRect(M, 'trim', s, 1.212, z, z + 1.4, 0.4, 2.75); w('#9fb6c0'); sideRect(M, 'glass', s, 1.216, z + 0.08, z + 0.67, 0.6, 2.65); sideRect(M, 'glass', s, 1.216, z + 0.73, z + 1.32, 0.6, 2.65); } });
    if (nose) { w(); M.quad('glass', [0.98, 1.75, f + 0.2], [-0.98, 1.75, f + 0.2], [-1.0, 2.95, f + 0.95], [1.0, 2.95, f + 0.95]); both((s) => { frontRect(M, 'head', s * 0.6 - 0.14, s * 0.6 + 0.14, 0.95, 1.12, f - 0.01); M.quad(s < 0 ? 'left' : 'right', [s * 0.85 + 0.08, 1.2, f + 0.02], [s * 0.85 - 0.08, 1.2, f + 0.02], [s * 0.85 - 0.08, 1.28, f + 0.02], [s * 0.85 + 0.08, 1.28, f + 0.02]); }); w('#141617').box('trim', -0.75, 0.3, f + 0.05, 0.75, 0.6, f + 0.5); w('#ffb52e'); M.quad('trim', [0.5, 3.0, f + 0.99], [-0.5, 3.0, f + 0.99], [-0.5, 3.12, f + 1.06], [0.5, 3.12, f + 1.06]); }
    w('#17191b').box('trim', -0.95, 0.05, -1.4, 0.95, 0.4, 1.4);
    if (!nose) { w('#3a4045'); M.tube('trim', [[-0.6, 3.55, 0.8], [0, 4.7, -0.4], [0, 5.88, 0.5]], 0.04, 4).box('trim', -0.8, 5.86, 0.4, 0.8, 5.92, 0.6); }
  } else if (kind === 'bike') {
    w('#1c1e20'); for (const z of [-0.52, 0.52]) { M.push().translate(0, 0.34, z).rotZ(Math.PI / 2); M.lathe('trim', [[0.315, -0.015], [0.34, 0], [0.315, 0.015]], 18); M.lathe('trim', [[0.315, 0.015], [0.315, -0.015]], 18); w('#a9afb3'); for (let i = 0; i < 6; i++) { M.push().rotY(i * 0.5236).box('trim', -0.31, -0.002, -0.002, 0.31, 0.002, 0.002).pop(); } M.pop(); w('#1c1e20'); }
    w(); const t = (a: V3, b: V3, r = 0.018) => M.tube('paint', [a, b], r, 5);
    t([0, 0.34, 0.52], [0, 0.3, 0.05]); t([0, 0.3, 0.05], [0, 0.86, 0.2]); t([0, 0.34, 0.52], [0, 0.78, 0.18]); t([0, 0.78, 0.18], [0, 0.82, -0.38]); t([0, 0.3, 0.05], [0, 0.74, -0.4], 0.02); t([0, 0.34, -0.52], [0, 0.95, -0.36]);
    w('#141617').box('trim', -0.08, 0.88, 0.08, 0.08, 0.94, 0.34); M.tube('trim', [[-0.28, 1.0, -0.22], [-0.2, 1.02, -0.36], [0.2, 1.02, -0.36], [0.28, 1.0, -0.22]], 0.014, 5); w(); M.box('head', -0.03, 0.8, -0.5, 0.03, 0.86, -0.45).box('tail', -0.03, 0.62, 0.8, 0.03, 0.68, 0.84);
  }
}

const lightMat = () => new THREE.ShaderMaterial({
  uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), day: { value: 1 } }, fog: true,
  vertexShader: `attribute float ch; attribute vec3 iA, iB; varying float on; varying vec3 base, hot; 
    #include <fog_pars_vertex>
    void main(){ int c=int(ch+.5); on = c==0?iA.x : c==1?iA.y : c==2?iA.z : c==3?iB.x : c==4?iB.y : iB.z;
      base = c==0||c==4?vec3(.55,.58,.6) : c==1?vec3(.22,.01,.01) : c==5?vec3(.02,.05,.3) : vec3(.4,.17,.02);
      hot = c==0||c==4?vec3(1.6,1.5,1.3) : c==1?vec3(1.7,.06,.03) : c==5?vec3(.15,.4,2.4) : vec3(1.8,.75,.03);
      vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position,1.); gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }`,
  fragmentShader: `uniform float day; varying float on; varying vec3 base, hot;
    #include <fog_pars_fragment>
    void main(){ gl_FragColor = vec4(mix(base*day, hot, on), 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`,
});

interface Set3 { paint?: THREE.InstancedMesh; glass?: THREE.InstancedMesh; rest?: THREE.InstancedMesh; lights?: THREE.InstancedMesh; iA: THREE.InstancedBufferAttribute; iB: THREE.InstancedBufferAttribute; n: number; max: number }
export interface ParkedCar { x: number; z: number; a: number; kind: CarId; color: number }
const m4 = new THREE.Matrix4(); const col = new THREE.Color(); const Y = new THREE.Vector3(0, 1, 0); const one = new THREE.Vector3(1, 1, 1); const qt = new THREE.Quaternion(); const p3 = new THREE.Vector3();

export class Fleet {
  group = new THREE.Group();
  private sets = new Map<Kind, Set3>();
  private people: People;
  private pools: THREE.InstancedMesh;
  private lm = lightMat();
  constructor() {
    const paint = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.32, metalness: 0.3 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x0e1417, roughness: 0.06, metalness: 0.55 });
    const rest = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.15 });
    const kinds: [Kind, number][] = [['kiebitz', 60], ['falke', 60], ['reiher', 60], ['bussard', 60], ['kolibri', 60], ['albatros', 60], ['van', 14], ['truck', 10], ['bus', 10], ['ambulance', 2], ['bike', 16], ['tram', 10], ['tramMid', 6]];
    for (const [kind, max] of kinds) {
      const M = new Mesher(); const low = lowModels.get(kind as CarId); let geos: [string, THREE.BufferGeometry][] = [];
      if (low) {
        geos = low.body.map((p) => [p.role, p.geometry.clone()]);
        const d = BODIES[kind as CarId]; for (const h of low.info.hubs) { M.push().translate(...h); if (h[0] < 0) M.rotY(Math.PI); wheel(M, low.info.R, d.spokes, d.rim, false); M.pop(); } geos.push(...M.geometries());
      } else if (kind in BODIES) { const id = kind as CarId; buildBody(M, id, false); const d = BODIES[id]; for (const z of [-d.wb / 2, d.wb / 2]) both((s) => { M.push().translate(s * (d.W / 2 - 0.12), d.R, z); if (s < 0) M.rotY(Math.PI); wheel(M, d.R, d.spokes, d.rim, false); M.pop(); }); } else buildOther(M, kind);
      const set: Set3 = { iA: new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3), iB: new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3), n: 0, max };
      const parts: Record<string, THREE.BufferGeometry[]> = { paint: [], glass: [], rest: [], lights: [] };
      if (!low) geos = [...M.geometries()];
      for (const [k, g] of geos) {
        const li = LIGHTS.indexOf(k);
        if (li >= 0) { g.setAttribute('ch', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(li), 1)); parts.lights.push(g); } else parts[k === 'paint' || k === 'glass' ? k : 'rest'].push(g);
      }
      for (const [k, mat] of [['paint', paint], ['glass', glass], ['rest', rest], ['lights', this.lm]] as const) {
        if (!parts[k].length) continue;
        const g = join(parts[k]);
        if (k === 'lights') { g.setAttribute('iA', set.iA); g.setAttribute('iB', set.iB); set.iA.setUsage(THREE.DynamicDrawUsage); set.iB.setUsage(THREE.DynamicDrawUsage); }
        const im = new THREE.InstancedMesh(g, mat, max); im.frustumCulled = false; im.count = 0; im.castShadow = k === 'paint' || (k === 'rest' && kind !== 'bike'); im.receiveShadow = k !== 'lights'; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        if (k === 'paint') im.setColorAt(0, col.set(0xffffff));
        set[k] = im; this.group.add(im);
      }
      this.sets.set(kind, set);
    }
    const glow = texture(canvas(128, 256, (c) => { const im = c.createImageData(128, 256); for (let y = 0; y < 256; y++) for (let x = 0; x < 128; x++) { const v = 1 - y / 256; const u = (x - 64) / 64; const w = 0.18 + v * 0.75; const a = Math.max(0, 1 - (u / w) ** 2) * Math.min(1, v * 9) * (1 - v) ** 1.6; const i = (y * 128 + x) * 4; im.data[i] = 255; im.data[i + 1] = 238; im.data[i + 2] = 205; im.data[i + 3] = a * 255; } c.putImageData(im, 0, 0); }), true, false);
    this.pools = new THREE.InstancedMesh(new THREE.PlaneGeometry(9, 22).rotateX(-Math.PI / 2).translate(0, 0.05, -13), new THREE.MeshBasicMaterial({ map: glow, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.35, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }), 70);
    this.pools.frustumCulled = false; this.pools.count = 0; this.group.add(this.pools);
    this.people = new People(); this.group.add(this.people.group);
  }

  private put(kind: Kind, x: number, y: number, z: number, yaw: number, color: number, l: { head: number; tail: number; left: number; right: number; rev?: number; blue?: number }) {
    const s = this.sets.get(kind)!; if (s.n >= s.max) return;
    m4.compose(p3.set(x, y, z), qt.setFromAxisAngle(Y, yaw), one);
    for (const im of [s.paint, s.glass, s.rest, s.lights]) im?.setMatrixAt(s.n, m4);
    s.paint?.setColorAt(s.n, col.set(color));
    s.iA.setXYZ(s.n, l.head, l.tail, l.left); s.iB.setXYZ(s.n, l.right, l.rev ?? 0, l.blue ?? 0);
    s.n++;
  }

  update(t: Traffic | null, parked: ParkedCar[], eye: { x: number; z: number }, time: number, dark: number, wet: number) {
    for (const s of this.sets.values()) s.n = 0;
    const flash = time % 0.72 < 0.38 ? 1 : 0; const on = dark > 0.3 || wet > 0.4 ? 1 : 0;
    let pools = 0; this.people.begin();
    if (t) for (const v of t.vehicles) {
      if (Math.hypot(v.x - eye.x, v.z - eye.z) > 330) continue;
      const l = { head: on || v.siren ? 1 : 0.12, tail: v.braking ? 1 : on * 0.45, left: v.blink === -1 ? flash : 0, right: v.blink === 1 ? flash : 0, blue: v.siren ? (Math.sin(time * 22) > 0.2 ? 1 : 0) : 0 };
      if (v.kind === 'tram') this.tram(t, v, l);
      else {
        this.put(v.kind, v.x, 0, v.z, yawOf(v.a), v.kind === 'bike' ? [0x2e6fb0, 0xb03a2e, 0x2f7d4f, 0x222222][v.id % 4] : v.color, l);
        if (v.kind === 'bike') this.people.rider(v, time);
      }
      if (dark > 0.45 && v.kind !== 'bike' && pools < 70) { m4.compose(p3.set(v.x, 0, v.z), qt.setFromAxisAngle(Y, yawOf(v.a)), one); this.pools.setMatrixAt(pools++, m4); }
    }
    for (const c of parked) if (Math.hypot(c.x - eye.x, c.z - eye.z) < 170) this.put(c.kind, c.x, 0, c.z, yawOf(c.a), c.color, { head: 0.08, tail: 0, left: 0, right: 0 });
    if (t) for (const p of t.people) if (Math.hypot(p.x - eye.x, p.z - eye.z) < 170) this.people.walker(p);
    this.people.end();
    this.pools.count = pools; this.pools.instanceMatrix.needsUpdate = true; (this.pools.material as THREE.MeshBasicMaterial).opacity = Math.max(0, dark - 0.4) * 0.6;
    this.lm.uniforms.day.value = 1 - dark * 0.88;
    for (const s of this.sets.values()) { for (const im of [s.paint, s.glass, s.rest, s.lights]) if (im) { im.count = s.n; im.visible = s.n > 0; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; } s.iA.needsUpdate = s.iB.needsUpdate = true; }
  }

  private tram(t: Traffic, v: Vehicle, l: { head: number; tail: number; left: number; right: number }) {
    const at = (d: number) => { const a = t.ahead(v, d + 3, 0, { x: 0, z: 0, a: 0 }); const b = t.ahead(v, d - 3, 0, { x: 0, z: 0, a: 0 }); return { x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, a: Math.atan2(a.z - b.z, a.x - b.x) }; };
    const y = 0.05; const f = at(10); const m = at(0); const r = at(-10); const c = 0xc33327;
    this.put('tram', f.x, y, f.z, yawOf(f.a), c, { ...l, tail: 0 }); this.put('tramMid', m.x, y, m.z, yawOf(m.a), c, l); this.put('tram', r.x, y, r.z, yawOf(r.a) + Math.PI, c, { ...l, head: 0.15 });
  }
}

function join(gs: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry(); const names = Object.keys(gs[0].attributes);
  for (const n of names) { const size = gs[0].attributes[n].itemSize; const total = gs.reduce((s, q) => s + q.attributes[n].count, 0); const a = new Float32Array(total * size); let o = 0; for (const q of gs) { a.set(q.attributes[n].array as Float32Array, o); o += q.attributes[n].count * size; } g.setAttribute(n, new THREE.BufferAttribute(a, size)); }
  const idx: number[] = []; let base = 0; for (const q of gs) { for (let i = 0; i < q.index!.count; i++) idx.push(q.index!.getX(i) + base); base += q.attributes.position.count; }
  g.setIndex(idx);
  return g;
}

// ------------------------------------------------------------------ people
const PARTS = ['torso', 'hips', 'legU', 'legL', 'armU', 'armL', 'hand', 'head', 'hair'] as const;
type Part = (typeof PARTS)[number];
class People {
  group = new THREE.Group();
  private im = {} as Record<Part, THREE.InstancedMesh>;
  private n = {} as Record<Part, number>;
  private looks = new Map<number, { top: number; pants: number; skin: number; hair: number; long: number; h: number; w: number }>();
  constructor() {
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 });
    const limb = (r0: number, r1: number, l: number, f?: (M: Mesher) => void) => { const M = new Mesher(); M.color('#ffffff').lathe('m', [[0.001, -l - r1], [r1 * 0.8, -l - r1 * 0.5], [r1, -l], [r0, -0.02], [r0 * 0.7, r0 * 0.7], [0.001, r0]], 8); f?.(M); return M.geometry('m'); };
    const oval = (prof: [number, number][], sx: number, sz: number) => { const M = new Mesher(); M.mul(new THREE.Matrix4().makeScale(sx, 1, sz)); M.color('#ffffff').lathe('m', prof, 12); return M.geometry('m'); };
    const g: Record<Part, THREE.BufferGeometry> = {
      torso: oval([[0.001, 0], [0.15, 0.01], [0.155, 0.12], [0.18, 0.36], [0.17, 0.46], [0.1, 0.53], [0.05, 0.56], [0.045, 0.62]], 1.06, 0.68), hips: oval([[0.001, -0.12], [0.13, -0.09], [0.158, 0], [0.152, 0.08]], 1.05, 0.72),
      legU: limb(0.082, 0.058, 0.41), legL: limb(0.058, 0.04, 0.38, (M) => { M.color('#2a211c').box('m', -0.045, -0.46, -0.16, 0.045, -0.38, 0.07); }),
      armU: limb(0.052, 0.04, 0.27), armL: limb(0.04, 0.032, 0.22), hand: limb(0.034, 0.028, 0.07), head: oval([[0.001, -0.115], [0.055, -0.1], [0.085, -0.03], [0.095, 0.04], [0.075, 0.11], [0.001, 0.14]], 0.88, 1.05), hair: oval([[0.099, -0.03], [0.106, 0.05], [0.082, 0.125], [0.001, 0.158]], 0.92, 1.05),
    };
    for (const p of PARTS) { const m = new THREE.InstancedMesh(g[p], mat, p === 'torso' || p === 'hips' || p === 'head' || p === 'hair' ? 90 : 180); m.frustumCulled = false; m.castShadow = true; m.setColorAt(0, col.set(0xffffff)); m.count = 0; this.im[p] = m; this.n[p] = 0; this.group.add(m); }
  }
  begin() { for (const p of PARTS) this.n[p] = 0; }
  end() { for (const p of PARTS) { const m = this.im[p]; m.count = this.n[p]; m.instanceMatrix.needsUpdate = true; m.instanceColor!.needsUpdate = true; } }
  private look(id: number, seed: number, kind: string) {
    let l = this.looks.get(id);
    if (!l) {
      const r = rng(seed); const pick = (a: number[]) => a[Math.floor(r() * a.length)];
      l = { top: pick(kind === 'child' ? [0xe8b13a, 0xd4364a, 0x3f8fc4, 0x58a05a] : [0x2f3e55, 0x7a2f2f, 0x4d5b45, 0xb99a6b, 0x23262b, 0x8c96a0, 0xd8d2c4, 0x5a4368]), pants: pick([0x2b3444, 0x1d1f24, 0x55493c, 0x6b7076, 0x36506e]), skin: pick([0xe9bd9d, 0xd9a47f, 0xf0cbb0, 0x9a6844, 0x6d4630]), hair: kind === 'senior' ? pick([0xd9d6cf, 0xb7b4ae]) : pick([0x2a1c14, 0x4d3322, 0x8a6238, 0x15110f, 0xb98d4f]), long: r() < 0.45 ? 1 : 0, h: (kind === 'child' ? 0.72 : 0.95) + r() * 0.1, w: 0.92 + r() * 0.2 };
      this.looks.set(id, l);
    }
    return l;
  }
  private put(p: Part, m: THREE.Matrix4, c: number) { const im = this.im[p]; const i = this.n[p]; if (i >= im.instanceMatrix.count) return; im.setMatrixAt(i, m); im.setColorAt(i, col.set(c)); this.n[p]++; }
  private bone(parent: THREE.Matrix4, x: number, y: number, z: number, rx: number, rz = 0): THREE.Matrix4 { return parent.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, 0, rz)), one)); }
  private rig(root: THREE.Matrix4, l: ReturnType<People['look']>, hip: number, lean: number, legs: [number, number][], arms: [number, number][]) {
    const pelvis = this.bone(root, 0, hip, 0, 0);
    this.put('hips', pelvis, l.pants);
    const chest = this.bone(pelvis, 0, 0.02, 0, -lean); this.put('torso', chest, l.top);
    for (const [i, s] of [-1, 1].entries()) {
      const u = this.bone(pelvis, s * 0.085, -0.03, 0, legs[i][0]); this.put('legU', u, l.pants); this.put('legL', this.bone(u, 0, -0.42, 0, legs[i][1]), l.pants);
      const a = this.bone(chest, s * 0.195, 0.44, 0, arms[i][0], s * 0.09); this.put('armU', a, l.top); const b = this.bone(a, 0, -0.27, 0, arms[i][1]); this.put('armL', b, l.top); this.put('hand', this.bone(b, 0, -0.24, 0, 0), l.skin);
    }
    const head = this.bone(chest, 0, 0.72, -0.01, lean * 0.8); this.put('head', head, l.skin); const h = this.bone(head, 0, 0.012, 0.014, 0.12); if (l.long) h.multiply(new THREE.Matrix4().makeScale(1.06, 1.12, 1.12)); this.put('hair', h, l.hair);
  }
  walker(p: Person) {
    const l = this.look(p.id, p.seed, p.kind); const amt = Math.min(1, p.v / 1.1) * (p.runner ? 1.7 : 1); const s = Math.sin(p.phase); const c = Math.cos(p.phase);
    const onRoad = p.link.crossing || p.runner; const y = onRoad ? 0.01 : 0.12;
    const root = new THREE.Matrix4().compose(p3.set(p.x, y, p.z), qt.setFromAxisAngle(Y, yawOf(p.a)), new THREE.Vector3(l.w * l.h, l.h, l.w * l.h));
    const leg = (q: number, k: number): [number, number] => [q * 0.48 * amt, -Math.max(0, k) * 0.85 * amt - 0.04];
    this.rig(root, l, 0.93 + Math.abs(c) * 0.025 * amt - 0.02 * amt, 0.03 + 0.05 * amt, [leg(s, c), leg(-s, -c)], [[-s * 0.5 * amt, 0.15 + 0.25 * amt], [s * 0.5 * amt, 0.15 + 0.25 * amt]]);
  }
  rider(v: Vehicle, _t: number) {
    const l = this.look(v.id, v.id * 77, 'adult'); const root = new THREE.Matrix4().compose(p3.set(v.x, 0, v.z), qt.setFromAxisAngle(Y, yawOf(v.a)), one).multiply(new THREE.Matrix4().makeTranslation(0, 0.98, 0.2));
    const ph = (v.s + (v.conn ? 100 : 0)) * 1.6;
    const leg = (a: number): [number, number] => { // two-bone IK to the pedal
      const ty = -0.62 + Math.sin(a) * 0.16; const tz = -0.17 + Math.cos(a) * 0.16; const d = Math.min(Math.hypot(ty, tz), 0.8); const A = 0.42; const Bn = 0.42; const base = Math.atan2(-tz, -ty); const k = Math.acos((A * A + d * d - Bn * Bn) / (2 * A * d)); const kn = Math.PI - Math.acos((A * A + Bn * Bn - d * d) / (2 * A * Bn)); return [base + k, -kn]; };
    this.rig(root, { ...l, hair: [0xd43a2a, 0xf0f0f0, 0x2a6fb0][v.id % 3] }, 0, 0.55, [leg(ph), leg(ph + Math.PI)], [[1.35, 0.25], [1.35, 0.25]]);
  }
}
