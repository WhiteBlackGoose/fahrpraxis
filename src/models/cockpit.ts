/** The working parts of the interior (dials, screen, mirrors, levers, wipers), fitted into the loaded car models. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Mesher, type V3 } from '../gfx/mesher';
import type { CarId } from '../sim/cars';
import { lerp } from '../sim/path';
import { patch } from './body';

export interface Cockpit {
  root: THREE.Group; eye: THREE.Vector3; cluster: THREE.Mesh; clusterSize: [number, number]; screen: THREE.Mesh; screenSize: [number, number];
  mirrors: { inner: THREE.Mesh; left: THREE.Mesh; right: THREE.Mesh }; lever: THREE.Object3D; pedals: { clutch: THREE.Object3D | null; brake: THREE.Object3D; gas: THREE.Object3D };
  handbrake: THREE.Object3D | null; wipers: THREE.Object3D[]; windscreen: THREE.Mesh; stalk: THREE.Object3D; theme: Theme;
}
export interface Theme { /** lit figures */ glow: string; cluster: 'round' | 'classic' | 'wide' | 'tablet' | 'slim'; dials: { bg: string; ink: string; needle: string; font: string } }
export const THEMES: Record<CarId, Theme> = {
  kiebitz: { glow: '#ff9d3c', cluster: 'round', dials: { bg: '#0e1012', ink: '#f4f4ee', needle: '#ff5a1f', font: 'Arial' } },
  falke: { glow: '#ff9a3c', cluster: 'classic', dials: { bg: '#070708', ink: '#ffffff', needle: '#ff5a26', font: 'Arial' } },
  reiher: { glow: '#ff3b2a', cluster: 'classic', dials: { bg: '#101317', ink: '#ffd9d2', needle: '#ff3b2a', font: 'Arial' } },
  bussard: { glow: '#ffbf73', cluster: 'wide', dials: { bg: '#0b0a0a', ink: '#f2f4f5', needle: '#ff7a3c', font: 'Arial' } },
  kolibri: { glow: '#4fe0c8', cluster: 'tablet', dials: { bg: '#0c1517', ink: '#e8fffa', needle: '#4fe0c8', font: '"Inter Variable",Arial' } },
  albatros: { glow: '#5a9bff', cluster: 'slim', dials: { bg: '#05070b', ink: '#eaf2ff', needle: '#5a9bff', font: '"Inter Variable",Arial' } },
};

/** Where our working parts sit in the interior of a loaded model. The steering wheel is the model's own; so are lever, stalks and pedals unless given here. */
interface Fit {
  eye: V3; cluster: V3; clusterSize: [number, number]; /** leaning back, default half way to the eye */ tilt?: number;
  screen: V3; screenSize: [number, number]; screenRot?: [number, number]; /** no frame: the screens fill one in the model */ flush?: boolean;
  lever?: V3; brake?: V3; pedals?: [number, number]; stalks?: V3; inner: V3; outer: V3; mirror?: [number, number]; /** windscreen: half width, y, z below and above */ glass: [V3, V3];
}
export const FITS: Record<CarId, Fit> = {
  kiebitz: { eye: [-0.39, 1.22, 0.05], cluster: [-0.387, 1.03, -0.655], clusterSize: [0.25, 0.103], screen: [0, 1.055, -0.6], screenSize: [0.2, 0.127], lever: [-0.014, 0.62, -0.45], brake: [0.02, 0.6, -0.08], pedals: [0.62, -0.95], inner: [0, 1.325, -0.355], outer: [0.905, 1.015, -0.63], glass: [[0.62, 1.00, -1.1], [0.5, 1.4, -0.45]] },
  falke: { eye: [-0.36, 1.13, 0.2], cluster: [-0.36, 0.888, -0.42], clusterSize: [0.29, 0.098], screen: [0, 0.985, -0.46], screenSize: [0.2, 0.127], lever: [0.02, 0.4, -0.3], brake: [0.03, 0.4, 0.08], pedals: [0.5, -0.78], stalks: [-0.36, 0.85, -0.42], inner: [0, 1.24, -0.2], outer: [0.82, 0.955, -0.35], glass: [[0.6, 0.90, -0.85], [0.5, 1.28, -0.3]] },
  reiher: { eye: [-0.37, 1.18, 0.16], cluster: [-0.37, 0.935, -0.57], clusterSize: [0.29, 0.1], screen: [0, 0.99, -0.62], screenSize: [0.22, 0.14], inner: [0, 1.285, -0.23], outer: [0.785, 1.012, -0.485], mirror: [0.165, 0.105], glass: [[0.65, 0.95, -0.95], [0.52, 1.37, -0.3]] },
  bussard: { eye: [-0.353, 1.19, 0.2], cluster: [-0.36, 0.985, -0.59], clusterSize: [0.35, 0.122], screen: [-0.012, 0.99, -0.585], screenSize: [0.185, 0.1], screenRot: [0, 0], inner: [-0.02, 1.27, -0.19], outer: [0.955, 1.04, -0.39], mirror: [0.2, 0.12], glass: [[0.68, 0.97, -0.9], [0.55, 1.4, -0.25]] },
  kolibri: { eye: [-0.325, 1.27, 0.3], cluster: [-0.33, 1.01, -0.315], clusterSize: [0.2, 0.096], screen: [0, 1.065, -0.32], screenSize: [0.2, 0.127], inner: [0, 1.35, -0.2], outer: [0.8, 1.055, -0.44], glass: [[0.6, 1.00, -0.75], [0.52, 1.45, -0.2]] },
  albatros: { eye: [-0.37, 1.15, 0.15], cluster: [-0.004, 0.936, -0.618], clusterSize: [0.4, 0.07], tilt: 0.34, screen: [-0.004, 0.845, -0.587], screenSize: [0.4, 0.124], screenRot: [-0.34, 0], flush: true, inner: [0, 1.245, -0.15], outer: [0.92, 1.0, -0.51], glass: [[0.68, 0.92, -1.0], [0.52, 1.35, -0.2]] },
};

/** Plastic grain without textures, and a little less light towards the floor. */
function grained(m: THREE.MeshStandardMaterial) {
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCab;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvCab = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vCab;
float cabH(vec3 p){ p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float cabN(vec3 p){ vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(cabH(i), cabH(i + vec3(1,0,0)), f.x), mix(cabH(i + vec3(0,1,0)), cabH(i + vec3(1,1,0)), f.x), f.y), mix(mix(cabH(i + vec3(0,0,1)), cabH(i + vec3(1,0,1)), f.x), mix(cabH(i + vec3(0,1,1)), cabH(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float cabFar = 1. - smoothstep(.0008, .003, length(fwidth(vCab)));
float cabG = (cabN(vCab * 520.) - .5) * .34;
diffuseColor.rgb *= (1. + cabG * cabFar) * mix(.5, 1.04, smoothstep(.25, .95, vCab.y)) * (.95 + .1 * cabN(vCab * 9.));`);
  };
  m.customProgramCacheKey = () => 'cab'; return m;
}

export function createCockpit(id: CarId, manual: boolean): Cockpit {
  const fit = FITS[id]; const T = THEMES[id]; const root = new THREE.Group(); const eye = new THREE.Vector3(...fit.eye);
  const std = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
  const mats: Record<string, THREE.Material> = { soft: grained(std({ roughness: 0.78 })), shiny: std({ roughness: 0.22, metalness: 0.1 }), metal: std({ roughness: 0.25, metalness: 0.9 }) };
  const M = new Mesher(); // frames of the working parts
  const rbox = (mat: string, w: number, h: number, dd: number, x: number, y: number, z: number, r = 0.03) => { M.push().translate(x, y, z).geom(mat, new RoundedBoxGeometry(w, h, dd, 3, Math.min(r, w / 2.01, h / 2.01, dd / 2.01))).pop(); };
  const group = (at: V3, build: (W: Mesher) => void) => { const g = new THREE.Group(); g.position.set(...at); const W = new Mesher(); build(W); for (const [k, q] of W.geometries()) g.add(new THREE.Mesh(q, mats[k])); root.add(g); return g; };

  // instruments
  const cS = fit.clusterSize; const [cx, cy, cz] = fit.cluster; const tilt = fit.tilt ?? Math.atan2(eye.y - cy, eye.z - cz) * 0.5;
  const plane = (w: number, h: number, x: number, y: number, z: number, rx: number, ry: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: 0x080808 })); m.position.set(x, y, z); m.rotation.set(rx, ry, 0, 'YXZ'); root.add(m); return m; };
  const cluster = plane(cS[0], cS[1], cx, cy, cz + 0.012, -tilt, 0);
  if (T.cluster === 'tablet') { M.push().translate(cx, cy, cz).rotX(-tilt).color('#0a0b0c'); rbox('shiny', cS[0] + 0.02, cS[1] + 0.018, 0.018, 0, 0, 0, 0.008); M.pop(); }

  // navigation display
  const sS = fit.screenSize; const [sx, sy, sz] = fit.screen; const [srx, sry] = fit.screenRot ?? [-0.18, -0.16];
  const screen = plane(sS[0], sS[1], sx, sy, sz + 0.013, srx, sry);
  if (!fit.flush) { M.push().translate(sx, sy, sz).rotY(sry).rotX(srx).color('#0a0b0c'); rbox('shiny', sS[0] + 0.022, sS[1] + 0.022, 0.02, 0, 0, 0, 0.009); M.pop(); }

  // stalks, lever, handbrake and pedals, where the model leaves them to us
  const arm = (s: 1 | -1) => (W: Mesher) => { if (fit.stalks) W.color('#1a1c1e').tube('soft', [[s * 0.04, 0, 0], [s * 0.12, 0.012, 0.012], [s * 0.165, 0.02, 0.02]], 0.008, 6); };
  const stalk = group(fit.stalks ?? fit.eye, arm(-1)); group(fit.stalks ?? fit.eye, arm(1));
  const lever = group(fit.lever ?? fit.eye, (W) => { if (fit.lever) W.color('#1b1c1e').lathe('soft', [[0.055, 0], [0.035, 0.05], [0.012, 0.09]], 14).color('#b9bec2').cyl('metal', 0.007, 0.05, 0.15, 8).color(id === 'falke' ? '#c9ced1' : '#17181a').lathe(id === 'falke' ? 'metal' : 'soft', [[0.012, 0.145], [0.026, 0.165], [0.027, 0.185], [0.015, 0.202], [0.001, 0.205]], 16); });
  const handbrake = manual && fit.brake ? group(fit.brake, (W) => { W.color('#1b1c1e').tube('soft', [[0, 0, 0], [0, 0.045, -0.1], [0, 0.055, -0.24]], 0.014, 8).color('#c9ced1').tube('metal', [[0, 0.055, -0.24], [0, 0.0555, -0.252]], 0.008, 8); }) : null;
  const pedal = (x: number, w: number, h: number) => group([x, fit.pedals?.[0] ?? 0, fit.pedals?.[1] ?? 0], (W) => { if (fit.pedals) W.color('#222426').tube('metal', [[0, 0, 0], [0, -0.14, 0.02], [0, -0.2, 0.05]], 0.008, 5).color('#8d9296').push().translate(0, -0.22, 0.06).rotX(-0.5).box('metal', -w / 2, -h / 2, -0.008, w / 2, h / 2, 0.008).pop(); });
  const pedals = { clutch: manual ? pedal(eye.x - 0.14, 0.055, 0.055) : null, brake: pedal(eye.x - (manual ? 0.01 : 0.04), manual ? 0.055 : 0.11, 0.055), gas: pedal(eye.x + 0.12, 0.045, 0.12) };

  // mirrors
  const glassMesh = (w: number, h: number, pos: V3, back: V3, r: number) => {
    const s = new THREE.Shape(); const x = w / 2; const y = h / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
    const g = new THREE.ShapeGeometry(s, 6); const uv = g.attributes.uv; const p = g.attributes.position; for (let i = 0; i < p.count; i++) uv.setXY(i, 1 - (p.getX(i) / w + 0.5), p.getY(i) / h + 0.5);
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xe6ebee })); m.position.set(...pos); m.lookAt(new THREE.Vector3(...back)); root.add(m); return m;
  };
  const toEye = (p: V3, k: number): V3 => [lerp(p[0], eye.x, k), lerp(p[1], eye.y, k), p[2] + (eye.z - p[2]) * k + (1 - k) * 0.6];
  const mirror = (p: V3, w: number, h: number, k: number, r: number, rim: number, deep: number) => { const g = glassMesh(w, h, p, toEye(p, k), r); g.updateMatrix(); M.push().mul(g.matrix).color('#101113'); rbox('soft', w + rim, h + rim, deep, 0, 0, -deep / 2 - 0.002, 0.45 * deep); M.pop(); return g; };
  const inner = mirror(fit.inner, 0.27, 0.074, 0.55, 0.02, 0.018, 0.03); const [gw, gh] = fit.mirror ?? [0.175, 0.112];
  const [left, right] = [-1, 1].map((s) => mirror([s * fit.outer[0], fit.outer[1], fit.outer[2]], gw, gh, 0.35, 0.03, 0.014, 0.02));

  // windscreen for rain, wipers in its plane
  const [gb, gt] = fit.glass; const mm = (p: V3, s: number): V3 => [p[0] * s, p[1], p[2]];
  const wsP = patch(mm(gb, -1), mm(gb, 1), mm(gt, 1), mm(gt, -1), [0, 0.5, -0.86], 0.05);
  const WS = new Mesher(); WS.color('#ffffff'); { const pts: V3[][] = []; for (let i = 0; i <= 8; i++) pts.push(Array.from({ length: 13 }, (_, j) => wsP(j / 12, i / 8, 0.002))); WS.grid('g', pts, false, (i, j) => [j / 12, i / 8]); }
  const windscreen = new THREE.Mesh(WS.geometry('g'), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); windscreen.renderOrder = 5; root.add(windscreen);
  const wipers: THREE.Object3D[] = [];
  const upDir = new THREE.Vector3(0, gt[1] - gb[1], gt[2] - gb[2]).normalize(); const xAxis = new THREE.Vector3(1, 0, 0); const nrm = xAxis.clone().cross(upDir);
  for (const [x, len] of [[-0.12, 0.56], [0.5, 0.5]]) { const p = wsP(0.5 + x / (2 * gb[0]), 0.02, 0.022); const g = new THREE.Group(); g.position.set(...p); g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xAxis, upDir, nrm)); const arm = new THREE.Group(); g.add(arm); const W = new Mesher(); W.color('#0c0d0e').box('m', -len, -0.006, -0.004, 0, 0.006, 0.004).box('m', -len - 0.02, -0.01, -0.016, -len * 0.25, -0.004, -0.004); arm.add(new THREE.Mesh(W.geometry('m'), mats.soft)); root.add(g); wipers.push(arm); }

  for (const [k, g] of M.geometries()) root.add(new THREE.Mesh(g, mats[k]));
  return { root, eye, cluster, clusterSize: cS, screen, screenSize: sS, mirrors: { inner, left, right }, lever, pedals, handbrake, wipers, windscreen, stalk, theme: T };
}
