/** Six different interiors built around the same body frame the outside uses. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Mesher, type V3 } from '../gfx/mesher';
import type { CarId } from '../sim/cars';
import { lerp } from '../sim/path';
import { BODIES, Body, patch, sheet } from './body';

export interface Cockpit {
  root: THREE.Group; eye: THREE.Vector3; wheel: THREE.Object3D; cluster: THREE.Mesh; clusterSize: [number, number]; screen: THREE.Mesh; screenSize: [number, number];
  mirrors: { inner: THREE.Mesh; left: THREE.Mesh; right: THREE.Mesh }; lever: THREE.Object3D; pedals: { clutch: THREE.Object3D | null; brake: THREE.Object3D; gas: THREE.Object3D };
  handbrake: THREE.Object3D | null; wipers: THREE.Object3D[]; windscreen: THREE.Mesh; stalk: THREE.Object3D; theme: Theme; setNight(k: number): void; setColor(c: THREE.ColorRepresentation): void;
}
export interface Theme {
  dash: string; low: string; accent: string; seat: string; seat2: string; lining: string; glow: string; wheel: 'round' | 'flat' | 'three' | 'two' | 'square'; cluster: 'round' | 'sport' | 'classic' | 'wide' | 'tablet' | 'slim';
  accentRough: number; accentMetal: number; eyeY: number; dials: { bg: string; ink: string; needle: string; font: string };
}
export const THEMES: Record<CarId, Theme> = {
  kiebitz: { dash: '#2c2f33', low: '#44484d', accent: 'paint', seat: '#3c4450', seat2: '#66707d', lining: '#c9c6bd', glow: '#ff9d3c', wheel: 'round', cluster: 'round', accentRough: 0.4, accentMetal: 0.1, eyeY: -0.3, dials: { bg: '#0e1012', ink: '#f4f4ee', needle: '#ff5a1f', font: 'Arial' } },
  falke: { dash: '#17181a', low: '#1d1e21', accent: '#8f1d1a', seat: '#1b1c1f', seat2: '#a32420', lining: '#1e1f22', glow: '#ff9a3c', wheel: 'flat', cluster: 'classic', accentRough: 0.35, accentMetal: 0.2, eyeY: -0.28, dials: { bg: '#070708', ink: '#ffffff', needle: '#ff5a26', font: 'Arial' } },
  reiher: { dash: '#3a3d42', low: '#5c5f63', accent: '#6b4a2f', seat: '#54585d', seat2: '#74787c', lining: '#d2cfc6', glow: '#ff3b2a', wheel: 'three', cluster: 'classic', accentRough: 0.35, accentMetal: 0, eyeY: -0.3, dials: { bg: '#101317', ink: '#ffd9d2', needle: '#ff3b2a', font: 'Arial' } },
  bussard: { dash: '#2a211c', low: '#7b4a2a', accent: '#8d8f90', seat: '#8e5630', seat2: '#a8693d', lining: '#cfc6b6', glow: '#ffbf73', wheel: 'three', cluster: 'wide', accentRough: 0.25, accentMetal: 0.8, eyeY: -0.31, dials: { bg: '#0b0a0a', ink: '#f2f4f5', needle: '#ff7a3c', font: 'Arial' } },
  kolibri: { dash: '#d9d6cb', low: '#8fa3a3', accent: 'paint', seat: '#93a7a4', seat2: '#d8d2c2', lining: '#ece9e0', glow: '#4fe0c8', wheel: 'two', cluster: 'tablet', accentRough: 0.4, accentMetal: 0.05, eyeY: -0.31, dials: { bg: '#0c1517', ink: '#e8fffa', needle: '#4fe0c8', font: '"Inter Variable",Arial' } },
  albatros: { dash: '#26292d', low: '#dfe0de', accent: '#aeb6bb', seat: '#e4e3df', seat2: '#8a9095', lining: '#3a3d41', glow: '#5a9bff', wheel: 'square', cluster: 'slim', accentRough: 0.2, accentMetal: 0.9, eyeY: -0.29, dials: { bg: '#05070b', ink: '#eaf2ff', needle: '#5a9bff', font: '"Inter Variable",Arial' } },
};

/** Where our working parts sit in the interior of a loaded model. The steering wheel is the model's own; so are lever, stalks and pedals unless given here. */
interface Fit {
  eye: V3; cluster: V3; clusterSize: [number, number]; /** leaning back, default half way to the eye */ tilt?: number; /** a hood of our own around the dials */ hood?: boolean;
  screen: V3; screenSize: [number, number]; screenRot?: [number, number]; /** no frame: the screens fill one in the model */ flush?: boolean;
  lever?: V3; brake?: V3; pedals?: [number, number]; stalks?: V3; inner: V3; outer: V3; mirror?: [number, number]; /** windscreen: half width, y, z below and above */ glass: [V3, V3];
}
export const FITS: Partial<Record<CarId, Fit>> = {
  kiebitz: { eye: [-0.39, 1.22, 0.05], cluster: [-0.387, 1.03, -0.655], clusterSize: [0.25, 0.103], screen: [0, 1.055, -0.6], screenSize: [0.2, 0.127], lever: [-0.014, 0.62, -0.45], brake: [0.02, 0.6, -0.08], pedals: [0.62, -0.95], inner: [0, 1.325, -0.355], outer: [0.905, 1.015, -0.63], glass: [[0.62, 1.00, -1.1], [0.5, 1.4, -0.45]] },
  falke: { eye: [-0.36, 1.13, 0.2], cluster: [-0.36, 0.888, -0.42], clusterSize: [0.29, 0.098], screen: [0, 0.985, -0.46], screenSize: [0.2, 0.127], lever: [0.02, 0.4, -0.3], brake: [0.03, 0.4, 0.08], pedals: [0.5, -0.78], stalks: [-0.36, 0.85, -0.42], inner: [0, 1.24, -0.2], outer: [0.82, 0.955, -0.35], glass: [[0.6, 0.90, -0.85], [0.5, 1.28, -0.3]] },
  reiher: { eye: [-0.37, 1.18, 0.16], cluster: [-0.37, 0.935, -0.57], clusterSize: [0.29, 0.1], screen: [0, 0.99, -0.62], screenSize: [0.22, 0.14], inner: [0, 1.285, -0.23], outer: [0.785, 1.012, -0.485], mirror: [0.165, 0.105], glass: [[0.65, 0.95, -0.95], [0.52, 1.37, -0.3]] },
  bussard: { eye: [-0.353, 1.19, 0.2], cluster: [-0.36, 0.985, -0.59], clusterSize: [0.35, 0.122], screen: [-0.012, 0.99, -0.585], screenSize: [0.185, 0.1], screenRot: [0, 0], inner: [-0.02, 1.27, -0.19], outer: [0.955, 1.04, -0.39], mirror: [0.2, 0.12], glass: [[0.68, 0.97, -0.9], [0.55, 1.4, -0.25]] },
  kolibri: { eye: [-0.325, 1.27, 0.3], cluster: [-0.33, 1.01, -0.315], clusterSize: [0.2, 0.096], screen: [0, 1.065, -0.32], screenSize: [0.2, 0.127], inner: [0, 1.35, -0.2], outer: [0.8, 1.055, -0.44], glass: [[0.6, 1.00, -0.75], [0.52, 1.45, -0.2]] },
  albatros: { eye: [-0.37, 1.15, 0.15], cluster: [-0.004, 0.936, -0.618], clusterSize: [0.4, 0.07], tilt: 0.34, screen: [-0.004, 0.845, -0.587], screenSize: [0.4, 0.124], screenRot: [-0.34, 0], flush: true, inner: [0, 1.245, -0.15], outer: [0.92, 1.0, -0.51], glass: [[0.68, 0.92, -1.0], [0.52, 1.35, -0.2]] },
};

/** Grain and weave without textures, and a little less light towards the floor. */
function detailed(m: THREE.MeshStandardMaterial, cloth: boolean) {
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCab;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvCab = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vCab;
float cabH(vec3 p){ p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float cabN(vec3 p){ vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(cabH(i), cabH(i + vec3(1,0,0)), f.x), mix(cabH(i + vec3(0,1,0)), cabH(i + vec3(1,1,0)), f.x), f.y), mix(mix(cabH(i + vec3(0,0,1)), cabH(i + vec3(1,0,1)), f.x), mix(cabH(i + vec3(0,1,1)), cabH(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float cabFar = 1. - smoothstep(.0008, .003, length(fwidth(vCab)));
float cabG = ${cloth ? '(sin(vCab.x * 1500.) * sin((vCab.y + vCab.z) * 1500.) * .5 + cabN(vCab * 420.) - .5) * .3' : '(cabN(vCab * 520.) - .5) * .34'};
diffuseColor.rgb *= (1. + cabG * cabFar) * mix(.5, 1.04, smoothstep(.25, .95, vCab.y)) * (.95 + .1 * cabN(vCab * 9.));`);
  };
  m.customProgramCacheKey = () => `cab${cloth}`; return m;
}

export function createCockpit(id: CarId, color: THREE.ColorRepresentation, fitted = false): Cockpit {
  const fit = fitted ? FITS[id] : undefined;
  const d = BODIES[id]; const B = new Body(d); const T = THEMES[id];
  const root = new THREE.Group();
  const eye = fit ? new THREE.Vector3(...fit.eye) : new THREE.Vector3(-0.37, d.H + T.eyeY, 0.2);
  const lip = Math.min(d.cowl + 0.44, eye.z - 0.66);
  const topY = Math.min(d.cowlY + 0.015, eye.y - 0.175);
  const std = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
  const paint = std({ color, roughness: T.accentRough, metalness: 0.1 });
  const mats: Record<string, THREE.Material> = {
    soft: detailed(std({ roughness: 0.78 }), false), cloth: detailed(std({ roughness: 1 }), true), shiny: std({ roughness: 0.22, metalness: 0.1 }), metal: std({ roughness: 0.25, metalness: 0.9 }), accent: T.accent === 'paint' ? paint : std({ color: T.accent, roughness: T.accentRough, metalness: T.accentMetal }),
    glow: std({ color: 0x111111, emissive: new THREE.Color(T.glow), emissiveIntensity: 0.5 }), paint,
  };
  // S: the still life around the driver, replaced by the model where there is one. F: housings of the working parts, always there.
  const S = new Mesher(); const F = fit ? new Mesher() : S; let M = S;
  const rbox = (mat: string, w: number, h: number, dd: number, x: number, y: number, z: number, r = 0.03) => { M.push().translate(x, y, z).geom(mat, new RoundedBoxGeometry(w, h, dd, 3, Math.min(r, w / 2.01, h / 2.01, dd / 2.01))).pop(); };
  const hw = B.belt(d.cowl + 0.2) - 0.02;

  // dashboard: a profile swept across the car
  const wide = id === 'bussard' || id === 'albatros'; const slim = id === 'kolibri' || id === 'albatros';
  const profile: [number, number][] = slim
    ? [[d.cowl - 0.02, topY - 0.02], [lerp(d.cowl, lip, 0.5), topY], [lip - 0.03, topY - 0.012], [lip, topY - 0.035], [lip, topY - 0.15], [lip - 0.05, topY - 0.17], [lip - 0.13, topY - 0.3], [lip - 0.2, topY - 0.45]]
    : [[d.cowl - 0.02, topY - 0.02], [lerp(d.cowl, lip, 0.5), topY + 0.004], [lip - 0.05, topY - 0.005], [lip - 0.01, topY - 0.03], [lip - 0.03, topY - 0.09], [lip - 0.005, topY - 0.13], [lip + 0.03, topY - 0.22], [lip + 0.02, topY - 0.36], [lip - 0.08, topY - 0.46], [lip - 0.2, topY - 0.5]];
  const sweep = (mat: string, p: [number, number][], x0: number, x1: number, curve: number) => { const pts: V3[][] = p.map(([z, y]) => Array.from({ length: 17 }, (_, j) => { const x = lerp(x0, x1, j / 16); return [x, y - 0.012 * (x / hw) ** 2, z + curve * (x / hw) ** 2] as V3; })); M.grid(mat, pts, true); };
  M.color(T.dash); sweep('soft', profile.slice(0, 5), -hw, hw, wide ? 0.05 : 0.02);
  M.color(T.low); sweep('soft', profile.slice(4), -hw, hw, wide ? 0.05 : 0.02);
  // trim strip
  const ty = topY - (slim ? 0.105 : 0.15); M.color('#ffffff'); sweep('accent', [[lip + 0.012, ty + 0.032], [lip + 0.016, ty], [lip + 0.012, ty - 0.032]], -hw + 0.02, hw - 0.02, wide ? 0.05 : 0.02);
  if (id === 'albatros' || id === 'bussard' || id === 'falke') sweep('glow', [[lip + 0.018, ty - 0.034], [lip + 0.02, ty - 0.037], [lip + 0.018, ty - 0.041]], -hw + 0.02, hw - 0.02, wide ? 0.05 : 0.02);
  // vents
  for (const x of id === 'albatros' ? [] : [-hw + 0.11, 0.37, hw - 0.11]) {
    const y = topY - 0.07; M.color('#0b0c0d');
    if (id === 'kiebitz' || id === 'falke') { M.push().translate(x, y, lip - 0.02).rotX(Math.PI / 2); M.cyl('shiny', 0.047, 0, 0.022, 20); mats; M.color(id === 'falke' ? '#8f1d1a' : '#c9ced1').lathe('metal', [[0.05, 0.0], [0.05, 0.026], [0.043, 0.026]], 24); M.pop(); M.color('#2a2d30'); for (let i = -2; i <= 2; i++) M.box('soft', x - 0.04, y + i * 0.015 - 0.002, lip + 0.002, x + 0.04, y + i * 0.015 + 0.002, lip + 0.008); } else { rbox('shiny', 0.17, 0.05, 0.03, x, y, lip - 0.008, 0.01); M.color('#33373b'); for (let i = -1; i <= 1; i++) M.box('soft', x - 0.075, y + i * 0.014 - 0.002, lip + 0.006, x + 0.075, y + i * 0.014 + 0.002, lip + 0.012); }
  }
  if (id === 'albatros') { M.color('#0b0c0d'); M.box('shiny', -hw + 0.04, topY - 0.05, lip + 0.02, hw - 0.04, topY - 0.038, lip + 0.028); }
  // glove box joint
  M.color('#0b0c0d').box('soft', 0.3, topY - (slim ? 0.2 : 0.22), lip + (slim ? -0.03 : 0.033), hw - 0.06, topY - (slim ? 0.197 : 0.217), lip + (slim ? -0.02 : 0.036));

  // steering wheel and instrument binnacle
  const cS: [number, number] = fit ? fit.clusterSize : ({ round: [0.27, 0.125], sport: [0.31, 0.13], classic: [0.31, 0.125], wide: [0.33, 0.125], tablet: [0.24, 0.115], slim: [0.34, 0.095] } as Record<Theme['cluster'], [number, number]>)[T.cluster];
  const cz = fit ? fit.cluster[2] : lip + (T.cluster === 'slim' ? 0.075 : T.cluster === 'tablet' ? 0.06 : 0.035); const cy = fit ? fit.cluster[1] : eye.y - (T.cluster === 'slim' ? 0.2 : 0.245) - cS[1] * 0.35;
  const tilt = Math.atan2(eye.y - cy, eye.z - cz) * (fit ? 0.5 : 0.75) * (fit?.tilt ? 0 : 1) + (fit?.tilt ?? 0); const cx = fit ? fit.cluster[0] : eye.x;
  const plane = (w: number, h: number, x: number, y: number, z: number, rx: number, ry: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: 0x080808 })); m.position.set(x, y, z); m.rotation.set(rx, ry, 0, 'YXZ'); root.add(m); return m; };
  const cluster = plane(cS[0], cS[1], cx, cy, cz + 0.012, -tilt, 0);
  if (T.cluster === 'tablet' || T.cluster === 'slim' ? !fit?.flush : fit?.hood) M = F;
  M.push().translate(cx, cy, cz).rotX(-tilt);
  if (T.cluster === 'tablet' || T.cluster === 'slim') { M.color('#0a0b0c'); rbox('shiny', cS[0] + 0.02, cS[1] + 0.018, 0.018, 0, 0, 0, 0.008); } else {
    M.color(T.dash); const w = cS[0] / 2 + 0.022; const h = cS[1] / 2 + 0.014; const arch: V3[][] = [[], []];
    for (let i = 0; i <= 14; i++) { const a = Math.PI * (i / 14); const c = -Math.cos(a); const q = T.cluster === 'round' ? 0.75 : 0.45; const x = Math.sign(c) * Math.abs(c) ** q * w; const y = Math.sin(a) ** q * h * 2 - h; arch[0].push([x, y, -0.05]); arch[1].push([x * 0.985, y, 0.075]); }
    M.grid('soft', arch, false).color('#0a0a0b').grid('soft', arch.map((r) => r.map(([x, y, z]) => [x * 0.96, y * 0.96, z] as V3)), true);
    M.color(T.dash).box('soft', -w, -h - 0.02, -0.05, w, -h, 0.03); M.color('#0a0a0b').box('soft', -w, -h, -0.02, w, h * 0.9, 0.0, 'yxX');
  }
  M.pop(); M = S;
  const column = new THREE.Group(); if (fit) column.visible = false; else column.position.set(eye.x, eye.y - (id === 'albatros' ? 0.41 : 0.375), eye.z - 0.55); column.rotation.x = -0.42; root.add(column);
  const wheel = new THREE.Group(); column.add(wheel);
  { const W = new Mesher(); const R = id === 'falke' || id === 'kolibri' ? 0.178 : 0.188; const pts: V3[] = [];
    for (let i = 0; i < 44; i++) { const a = (i / 44) * Math.PI * 2; let x = Math.cos(a) * R; let y = Math.sin(a) * R; if (T.wheel === 'flat') y = Math.max(y, -R * 0.82); if (T.wheel === 'square') { const c = Math.cos(a); const s = Math.sin(a); x = Math.sign(c) * Math.abs(c) ** 0.72 * R; y = Math.sign(s) * Math.abs(s) ** 0.72 * R * 0.87; } pts.push([x, y, 0]); }
    const rim = id === 'kolibri' ? '#e4e1d6' : id === 'bussard' ? '#3a261a' : '#151618'; W.color(rim).tube('soft', pts, T.wheel === 'flat' ? 0.0165 : 0.015, 10, true);
    if (id === 'falke') { W.color('#c22420').tube('soft', [[-0.022, R, 0], [0.022, R, 0]], 0.0172, 10); }
    const bx = (mat: string, w: number, h: number, dd: number, x: number, y: number, z: number, r: number) => W.push().translate(x, y, z).geom(mat, new RoundedBoxGeometry(w, h, dd, 3, r)).pop();
    W.color(id === 'kolibri' ? '#c9d2d0' : '#1c1e20');
    if (T.wheel === 'two' || T.wheel === 'square') bx('soft', R * 1.86, 0.034, 0.018, 0, -0.012, -0.014, 0.008); else { bx('soft', R * 1.86, 0.03, 0.018, 0, 0.0, -0.014, 0.008); bx('soft', 0.032, R * 0.86, 0.018, 0, -R * 0.48, -0.014, 0.008); if (T.wheel === 'round') bx('soft', 0.02, R * 0.86, 0.016, 0.03, -R * 0.48, -0.014, 0.008); }
    bx('soft', T.wheel === 'square' ? 0.13 : 0.105, T.wheel === 'square' ? 0.06 : 0.09, 0.04, 0, -0.008, -0.002, 0.018);
    W.color('#c9ced1').push().translate(0, -0.006, 0.019).rotX(Math.PI / 2).cyl('metal', 0.014, 0, 0.003, 18).pop();
    if (id !== 'kiebitz') { W.color(T.accentMetal > 0.5 ? '#b9bec2' : '#0d0e0f'); for (const s of [-1, 1]) bx('shiny', 0.034, 0.022, 0.012, s * 0.085, 0.0, 0.0, 0.004); }
    for (const [k, g] of W.geometries()) { const m = new THREE.Mesh(g, mats[k]); wheel.add(m); } }
  M.push().translate(eye.x, column.position.y - 0.025, column.position.z - 0.07).rotX(-0.42); M.color('#141517'); rbox('soft', 0.085, 0.085, 0.2, 0, 0, -0.06, 0.02); M.pop(); M = S;
  const stalk = new THREE.Group(); if (fit) { stalk.position.set(...(fit.stalks ?? eye.toArray())); stalk.visible = !!fit.stalks; } else stalk.position.set(eye.x, column.position.y - 0.01, column.position.z - 0.05); root.add(stalk);
  { const W = new Mesher(); W.color('#1a1c1e').tube('soft', [[-0.04, 0, 0], [-0.12, 0.012, 0.012], [-0.165, 0.02, 0.02]], 0.008, 6); stalk.add(new THREE.Mesh(W.geometry('soft'), mats.soft)); const V = new Mesher(); V.color('#1a1c1e').tube('soft', [[0.04, 0, 0], [0.12, 0.012, 0.012], [0.165, 0.02, 0.02]], 0.008, 6); const v = new THREE.Mesh(V.geometry('soft'), mats.soft); v.position.copy(stalk.position); v.visible = stalk.visible; root.add(v); }

  // navigation display
  const sS: [number, number] = fit ? fit.screenSize : id === 'albatros' ? [0.36, 0.215] : id === 'kolibri' ? [0.27, 0.17] : id === 'bussard' ? [0.33, 0.165] : id === 'kiebitz' ? [0.235, 0.15] : [0.27, 0.165];
  const [sx, sy, sz] = fit ? fit.screen : [0.03, id === 'kiebitz' ? topY - 0.05 : topY - 0.015, lip + 0.05]; const [srx, sry] = fit?.screenRot ?? [-0.18, -0.16];
  const screen = plane(sS[0], sS[1], sx, sy, sz + 0.013, srx, sry);
  { M = fit?.flush ? S : F; M.push().translate(sx, sy, sz).rotY(sry).rotX(srx); M.color('#0a0b0c'); rbox('shiny', sS[0] + 0.022, sS[1] + 0.022, 0.02, 0, 0, 0, 0.009); M.pop(); M = S; }
  // climate controls
  const ky = topY - (slim ? 0.2 : 0.265); M.color('#141618');
  if (!slim) { rbox('shiny', 0.26, 0.07, 0.03, 0, ky, lip + 0.025, 0.012); for (const x of [-0.08, 0, 0.08]) { M.push().translate(x, ky, lip + 0.04).rotX(Math.PI / 2); M.color('#2b2e31').cyl('soft', 0.022, 0, 0.018, 18); M.color(T.glow).box('glow', -0.0015, 0.018, -0.02, 0.0015, 0.02, -0.008); M.pop(); } }

  // console, lever, brake
  const consoleY = Math.min(topY - 0.38, 0.62); const cEnd = 0.62;
  M.color(T.low); if (id !== 'kolibri') rbox('soft', 0.21, consoleY - 0.2, cEnd - lip + 0.1, 0, (consoleY + 0.2) / 2, (lip + cEnd) / 2 - 0.05, 0.03); else rbox('soft', 0.2, 0.2, 0.42, 0, 0.36, 0.38, 0.04);
  M.color('#ffffff'); if (id !== 'kolibri') rbox('accent', 0.16, 0.012, 0.34, 0, consoleY + 0.003, lip + 0.26, 0.005);
  M.color('#0c0d0e'); for (const z of [0.12, 0.21]) M.push().translate(-0.035 + (z > 0.2 ? 0.07 : 0), consoleY + 0.006, z).cyl('shiny', 0.036, 0, 0.004, 18).pop();
  M.color(T.seat); rbox('cloth', 0.17, 0.09, 0.3, 0, consoleY + 0.06, 0.45, 0.03);
  const lever = new THREE.Group(); root.add(lever); const manual = id === 'kiebitz' || id === 'falke'; if (fit) { lever.position.set(...(fit.lever ?? eye.toArray())); lever.visible = !!fit.lever; } else lever.position.set(-0.02, id === 'kolibri' ? topY - 0.2 : consoleY, id === 'kolibri' ? lip + 0.02 : lip + 0.25);
  { const W = new Mesher(); if (manual) { W.color('#1b1c1e').lathe('soft', [[0.055, 0], [0.035, 0.05], [0.012, 0.09]], 14).color('#b9bec2').cyl('metal', 0.007, 0.05, 0.15, 8).color(id === 'falke' ? '#c9ced1' : '#17181a').lathe(id === 'falke' ? 'metal' : 'soft', [[0.012, 0.145], [0.026, 0.165], [0.027, 0.185], [0.015, 0.202], [0.001, 0.205]], 16); } else if (id === 'kolibri') { W.color('#24282a').push().rotX(Math.PI / 2).cyl('soft', 0.035, 0, 0.03, 20).pop(); } else { W.color('#141618').push().translate(0, 0.04, 0).geom('shiny', new RoundedBoxGeometry(0.045, 0.085, 0.06, 3, 0.014)).pop(); }
    for (const [k, g] of W.geometries()) lever.add(new THREE.Mesh(g, mats[k])); }
  let handbrake: THREE.Group | null = null;
  if (manual) { handbrake = new THREE.Group(); if (fit?.brake) handbrake.position.set(...fit.brake); else handbrake.position.set(0.06, consoleY, 0.33); const W = new Mesher(); W.color('#1b1c1e').tube('soft', [[0, 0, 0], [0, 0.045, -0.1], [0, 0.055, -0.24]], 0.014, 8).color('#c9ced1').tube('metal', [[0, 0.055, -0.24], [0, 0.0555, -0.252]], 0.008, 8); for (const [k, g] of W.geometries()) handbrake.add(new THREE.Mesh(g, mats[k])); root.add(handbrake); } else { M.color('#101214'); rbox('shiny', 0.03, 0.012, 0.03, 0.06, consoleY + 0.008, 0.05, 0.004); }
  // pedals
  const pedal = (x: number, w: number, h: number) => { const g = new THREE.Group(); g.position.set(x, fit?.pedals?.[0] ?? 0.52, fit?.pedals?.[1] ?? lip - 0.12); g.visible = !fit || !!fit.pedals; const W = new Mesher(); W.color('#222426').tube('m', [[0, 0, 0], [0, -0.14, 0.02], [0, -0.2, 0.05]], 0.008, 5).color('#8d9296').push().translate(0, -0.22, 0.06).rotX(-0.5).box('m', -w / 2, -h / 2, -0.008, w / 2, h / 2, 0.008).pop(); g.add(new THREE.Mesh(W.geometry('m'), mats.metal)); root.add(g); return g; };
  const pedals = { clutch: manual ? pedal(eye.x - 0.14, 0.055, 0.055) : null, brake: pedal(eye.x - (manual ? 0.01 : 0.04), manual ? 0.055 : 0.11, 0.055), gas: pedal(eye.x + 0.12, 0.045, 0.12) };

  // floor, doors, pillars, roof
  M.color('#17181a').box('cloth', -hw - 0.05, 0.2, d.cowl - 0.05, hw + 0.05, 0.25, d.deck, 'y');
  M.color('#101112').box('cloth', -hw, 0.2, d.cowl - 0.08, hw, topY - 0.05, d.cowl - 0.04);
  const rearZ = Math.min(d.deck - 0.35, 1.62);
  for (const s of [-1, 1] as const) {
    const at = (z: number, y: number, inn: number): V3 => [s * (B.belt(z) - inn), y, z];
    const zs = Array.from({ length: 13 }, (_, i) => lerp(d.cowl, d.deck - 0.02, i / 12));
    const strip = (mat: string, y0: (z: number) => number, i0: number, y1: (z: number) => number, i1: number, f: boolean, za = 0, zb = 13) => { const Z = zs.slice(za, zb); M.grid(mat, [Z.map((z) => at(z, y0(z), i0)), Z.map((z) => at(z, y1(z), i1))], f); };
    const top = (z: number) => B.top(z) - 0.005;
    M.color(T.dash); strip('soft', (z) => top(z) - 0.02, 0.075, top, 0.055, s < 0); strip('soft', top, 0.055, (z) => top(z) - 0.002, 0.0, s < 0);
    M.color(T.low); strip('soft', (z) => top(z) - 0.2, 0.06, (z) => top(z) - 0.02, 0.075, s < 0);
    M.color('#ffffff'); strip('accent', (z) => top(z) - 0.13, 0.075, (z) => top(z) - 0.09, 0.08, s < 0, 2, 11);
    M.color(id === 'kolibri' || id === 'albatros' || id === 'bussard' ? T.seat : T.low); strip('cloth', () => 0.24, 0.05, (z) => top(z) - 0.2, 0.06, s < 0);
    M.color(T.dash); for (const z of [-0.12, 0.85]) if (z < rearZ) { rbox('soft', 0.075, 0.045, 0.42, s * (B.belt(z) - 0.1), top(z) - 0.27, z, 0.018); M.color('#b9bec2'); rbox('metal', 0.014, 0.018, 0.09, s * (B.belt(z) - 0.09), top(z) - 0.075, z - 0.2, 0.006); M.color(T.dash); }
    if (id === 'albatros' || id === 'falke') { M.color(T.glow); strip('glow', (z) => top(z) - 0.137, 0.078, (z) => top(z) - 0.132, 0.079, s < 0, 2, 11); }
    // pillars
    const { fb, ft, rt, rb } = B.house(); const inn = (p: V3, k = 0.02): V3 => [s * (p[0] - k), p[1], p[2]];
    M.color(T.lining === '#1e1f22' ? '#232427' : id === 'albatros' ? '#303337' : '#8f8d87');
    const post = (a: V3, b: V3, w: number, dep: number) => { const A = new THREE.Vector3(...a); const C = new THREE.Vector3(...b); const l = A.distanceTo(C); M.push().mul(new THREE.Matrix4().compose(A.clone().add(C).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), C.clone().sub(A).normalize()), new THREE.Vector3(1, 1, 1))); M.geom('soft', new RoundedBoxGeometry(w, l + 0.04, dep, 2, 0.012)); M.pop(); };
    post(inn(fb), inn(ft), 0.042, 0.055);
    const mid = d.doors === 4 ? 0.47 : 0.57; const L3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
    post(inn(L3(fb, rb, mid)), inn(L3(ft, rt, mid)), 0.045, 0.1); if (d.doors === 4) post(inn(L3(fb, rb, 0.775)), inn(L3(ft, rt, 0.775)), 0.045, 0.07);
    post(inn(rb), inn(rt), 0.06, 0.12); post(inn(ft, 0.01), inn(rt, 0.01), 0.05, 0.05);
    // belt and grab handle
    M.color('#1b1c1f'); const bp = inn(L3(L3(fb, rb, mid), L3(ft, rt, mid), 0.8), 0.06); M.tube('cloth', [bp, [bp[0] - s * 0.02, 0.5, bp[2] + 0.02]], 0.016, 4);
    if (s > 0) { M.color('#77756f'); const g = L3(ft, rt, 0.18); M.tube('soft', [[g[0] - 0.05, g[1] - 0.01, g[2]], [g[0] - 0.07, g[1] - 0.05, g[2] + 0.04], [g[0] - 0.07, g[1] - 0.05, g[2] + 0.16], [g[0] - 0.05, g[1] - 0.01, g[2] + 0.2]], 0.009, 6); }
  }
  const { fb, ft, rt, rb } = B.house(); const mm = (p: V3, s: number, dy = 0): V3 => [p[0] * s, p[1] + dy, p[2]];
  M.color(T.lining); sheet(M, 'cloth', patch(mm(ft, -1, -0.01), mm(ft, 1, -0.01), mm(rt, 1, -0.01), mm(rt, -1, -0.01), [0, 1, 0], 0.03), 0, 1, 0, 1, 8, 8, 0, false);
  rbox('cloth', ft[0] * 2, 0.03, 0.06, 0, ft[1] - 0.0, ft[2] + 0.01, 0.012);
  for (const s of [-1, 1]) rbox('cloth', 0.36, 0.014, 0.14, s * 0.3, ft[1] - 0.01, ft[2] + 0.09, 0.006);
  M.color('#d8d5cc'); rbox('soft', 0.12, 0.02, 0.09, 0, ft[1] + 0.0, ft[2] + 0.12, 0.008);
  M.color(T.dash); rbox('soft', rb[0] * 1.9, 0.04, 0.3, 0, rb[1] - 0.03, rb[2] - 0.16, 0.015);
  // seats
  const seat = (x: number, z: number, w: number, head: boolean) => {
    M.color(T.seat); rbox('cloth', w, 0.15, 0.5, x, 0.42, z, 0.06); rbox('cloth', w * 0.2, 0.18, 0.46, x - w * 0.42, 0.44, z, 0.05); rbox('cloth', w * 0.2, 0.18, 0.46, x + w * 0.42, 0.44, z, 0.05);
    M.push().translate(x, 0.46, z + 0.25).rotX(0.26); rbox('cloth', w * 0.92, d.H * 0.4, 0.12, 0, d.H * 0.2, 0, 0.055); for (const e of [-1, 1]) rbox('cloth', w * 0.18, d.H * 0.33, 0.16, e * w * 0.41, d.H * 0.18, -0.03, 0.05);
    M.color(T.seat2); rbox('cloth', w * 0.5, d.H * 0.34, 0.02, 0, d.H * 0.2, -0.063, 0.008); if (head) { M.color(T.seat); rbox('cloth', 0.25, 0.15, 0.09, 0, d.H * 0.4 + 0.1, -0.02, 0.04); M.color('#9aa0a4'); for (const e of [-1, 1]) M.push().translate(e * 0.06, 0, -0.02).cyl('metal', 0.006, d.H * 0.38, d.H * 0.4 + 0.05, 6).pop(); }
    M.pop();
  };
  seat(-0.37, 0.26, 0.5, true); seat(0.37, 0.26, 0.5, true); seat(0, rearZ - 0.35, 1.2, false); for (const x of [-0.36, 0.36]) { M.color(T.seat); rbox('cloth', 0.24, 0.13, 0.08, x, 0.46 + d.H * 0.4 + 0.05, rearZ + 0.02, 0.035); }
  if (id === 'kolibri') { M.color('#e8b13a'); M.push().translate(0.5, topY + 0.02, lerp(d.cowl, lip, 0.55)); M.cyl('soft', 0.03, 0, 0.05, 12, 0.036).color('#4d7a35').lathe('soft', [[0.03, 0.05], [0.036, 0.075], [0.02, 0.11], [0.001, 0.12]], 8); M.pop(); }
  if (id === 'kiebitz') { M.color('#f4efe3'); M.push().translate(0.62, topY + 0.03, lerp(d.cowl, lip, 0.6)); rbox('soft', 0.05, 0.035, 0.08, 0, 0, 0, 0.016); M.color('#e8862a'); rbox('soft', 0.012, 0.01, 0.02, 0, 0.022, 0.055, 0.004); M.color('#f4efe3'); rbox('soft', 0.012, 0.045, 0.014, 0, 0.02, 0.03, 0.005); M.pop(); } // the goose

  // mirrors
  const glassMesh = (w: number, h: number, pos: V3, back: V3, r: number) => {
    const s = new THREE.Shape(); const x = w / 2; const y = h / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
    const g = new THREE.ShapeGeometry(s, 6); const uv = g.attributes.uv; const p = g.attributes.position; for (let i = 0; i < p.count; i++) uv.setXY(i, 1 - (p.getX(i) / w + 0.5), p.getY(i) / h + 0.5);
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xe6ebee })); m.position.set(...pos); m.lookAt(new THREE.Vector3(...back)); root.add(m); return m;
  };
  M = F; const im: V3 = fit ? fit.inner : [0.02, ft[1] - 0.085, ft[2] - 0.13]; const toEye = (p: V3, k: number): V3 => [lerp(p[0], eye.x, k), lerp(p[1], eye.y, k), p[2] + (eye.z - p[2]) * k + (1 - k) * 0.6];
  const inner = glassMesh(0.27, 0.074, im, toEye(im, 0.55), 0.02);
  { M.push().mul(inner.matrixWorld.compose(inner.position, inner.quaternion, inner.scale)); M.color('#141517'); rbox('soft', 0.29, 0.09, 0.03, 0, 0, -0.018, 0.013); M.pop(); if (!fit) M.tube('soft', [[im[0], im[1] + 0.02, im[2] - 0.03], [im[0], ft[1] + 0.005, ft[2] - 0.06]], 0.011, 6); }
  const mz = lerp(d.cowl, ft[2], 0.28); const mx = lerp(fb[0], ft[0], 0.2) + 0.16;
  const out = ([-1, 1] as const).map((s) => { const p: V3 = fit ? [s * fit.outer[0], fit.outer[1], fit.outer[2]] : [s * mx, d.cowlY + 0.1, mz + 0.05]; const [gw, gh] = fit ? fit.mirror ?? [0.175, 0.112] : [0.205, 0.135]; const g = glassMesh(gw, gh, p, toEye(p, 0.35), 0.03); M.push().mul(new THREE.Matrix4().compose(g.position, g.quaternion, new THREE.Vector3(1, 1, 1))); if (!fit) { M.color('#ffffff'); rbox('paint', 0.235, 0.16, 0.09, 0, 0, -0.05, 0.04); } M.color('#0b0c0d'); rbox('soft', gw + 0.014, gh + 0.013, 0.02, 0, 0, -0.011, 0.009); M.pop(); if (!fit) M.color('#111213').tube('soft', [[s * (fb[0] - 0.03), d.cowlY + 0.02, mz + 0.02], [s * (mx - 0.05), d.cowlY + 0.05, mz + 0.02]], 0.022, 6); return g; });

  // windscreen for rain, wipers in its plane
  const [gb, gt] = fit ? fit.glass : [fb, ft];
  const wsP = patch(mm(gb, -1), mm(gb, 1), mm(gt, 1), mm(gt, -1), [0, 0.5, -0.86], 0.05);
  const WS = new Mesher(); WS.color('#ffffff'); { const pts: V3[][] = []; for (let i = 0; i <= 8; i++) pts.push(Array.from({ length: 13 }, (_, j) => wsP(j / 12, i / 8, 0.002))); WS.grid('g', pts, false, (i, j) => [j / 12, i / 8]); }
  const windscreen = new THREE.Mesh(WS.geometry('g'), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); windscreen.renderOrder = 5; root.add(windscreen);
  const wipers: THREE.Object3D[] = [];
  const upDir = new THREE.Vector3(0, gt[1] - gb[1], gt[2] - gb[2]).normalize(); const xAxis = new THREE.Vector3(1, 0, 0); const nrm = xAxis.clone().cross(upDir);
  for (const [x, len] of [[-0.12, 0.56], [0.5, 0.5]]) { const p = wsP(0.5 + x / (2 * gb[0]), 0.02, 0.022); const g = new THREE.Group(); g.position.set(...p); g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xAxis, upDir, nrm)); const arm = new THREE.Group(); g.add(arm); const W = new Mesher(); W.color('#0c0d0e').box('m', -len, -0.006, -0.004, 0, 0.006, 0.004).box('m', -len - 0.02, -0.01, -0.016, -len * 0.25, -0.004, -0.004); arm.add(new THREE.Mesh(W.geometry('m'), mats.soft)); root.add(g); wipers.push(arm); }

  for (const [k, g] of F.geometries()) { const m = new THREE.Mesh(g, mats[k]); m.name = k; root.add(m); }
  return {
    root, eye, wheel, cluster, clusterSize: cS, screen, screenSize: sS, mirrors: { inner, left: out[0], right: out[1] }, lever, pedals, handbrake, wipers, windscreen, stalk, theme: T,
    setNight(k) { (mats.glow as THREE.MeshStandardMaterial).emissiveIntensity = 0.35 + k * 1.1; },
    setColor(c) { paint.color.set(c); },
  };
}
