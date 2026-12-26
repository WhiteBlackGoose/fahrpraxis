/** Ready-made car models (public/cars, see CREDITS.md): parts are named by role, already in the frame of our cars. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import type { CarId } from '../sim/cars';

export interface ModelInfo { /** wheel radius */ R: number; /** front left, front right, rear left, rear right */ hubs: [number, number, number][]; front: number; rear: number; /** steering wheel: centre, tilt of its axis, radius */ wheel: { c: [number, number, number]; tilt: number; r: number } | null }
export interface Part { role: string; geometry: THREE.BufferGeometry; material: THREE.MeshStandardMaterial }
export interface CarModel { info: ModelInfo; body: Part[]; wheel: Part[]; steer: Part[] }

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const cache = new Map<string, Promise<CarModel>>();
/** what is loaded; the traffic uses the light versions */ export const models = new Map<CarId, CarModel>(); export const lowModels = new Map<CarId, CarModel>();

export function loadModel(id: CarId, low = false): Promise<CarModel> {
  const key = id + (low ? '_low' : ''); let p = cache.get(key);
  if (!p) { p = fetchModel(`${import.meta.env?.BASE_URL ?? '/'}cars/${key}.glb`).then((m) => { (low ? lowModels : models).set(id, m); return m; }); p.catch(() => cache.delete(key)); cache.set(key, p); }
  return p;
}
/** three tries: there is nothing else to show */
async function fetchModel(url: string): Promise<CarModel> {
  for (let n = 1; ; n++) try { return read((await loader.loadAsync(url)).scene); } catch (e) { if (n > 2) throw new Error(`Automodell fehlt: ${url}`, { cause: e }); await new Promise((r) => setTimeout(r, n * 700)); }
}

function read(scene: THREE.Group): CarModel {
  scene.updateMatrixWorld(true); const m: CarModel = { info: scene.userData as ModelInfo, body: [], wheel: [], steer: [] };
  scene.traverse((o) => {
    const q = o as THREE.Mesh; if (!q.isMesh) return; let n: THREE.Object3D | null = q; while (n && !['body', 'wheel', 'steer'].includes(n.name)) n = n.parent; if (!n) return;
    const material = q.material as THREE.MeshStandardMaterial; m[n.name as 'body'].push({ role: material.name.split('|')[0], geometry: plain(q.geometry, q.matrixWorld), material });
  });
  return m;
}
/** Quantised attributes back to ordinary floats, so that parts can be moved and joined. */
function plain(g: THREE.BufferGeometry, m: THREE.Matrix4): THREE.BufferGeometry {
  const r = new THREE.BufferGeometry();
  for (const [k, a] of Object.entries(g.attributes)) { const f = new Float32Array(a.count * a.itemSize); for (let i = 0; i < a.count; i++) for (let c = 0; c < a.itemSize; c++) f[i * a.itemSize + c] = a.getComponent(i, c); r.setAttribute(k, new THREE.BufferAttribute(f, a.itemSize)); }
  r.setIndex(g.index!.clone()); return r.applyMatrix4(m);
}
