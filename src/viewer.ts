// Dev-only viewer. viewer.html?town&x=0&z=0&h=1.3&a=0(deg heading)&pitch=0&dark=0&wet=0
import * as THREE from 'three';
import { Sky } from './gfx/sky';
import { Network } from './world/network';
import { Town } from './world/town';
import { Signals } from './sim/signals';

const q = new URLSearchParams(location.search);
const num = (k: string, d: number) => (q.has(k) ? Number(q.get(k)) : d);
const w = window as unknown as Record<string, unknown>;
const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
r.setSize(innerWidth, innerHeight);
document.body.append(r.domElement);
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(num('fov', 60), innerWidth / innerHeight, 0.1, 3000);
const sky = new Sky(r, scene);
async function cars() {
  sky.set({ dark: num('dark', 0), wet: 0, sunAz: num('az', 3.6) });
  const ground = new THREE.Mesh(new THREE.CircleGeometry(200, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x777777, roughness: 0.9 })); ground.receiveShadow = true; scene.add(ground);
  const { HeroCar, Fleet } = await import('./models/vehicles');
  const { CARS } = await import('./sim/cars'); const { loadModel, preload } = await import('./models/loaded'); await preload(CARS.map((c) => c.id)); await Promise.all(CARS.map((c) => loadModel(c.id)));
  if (q.has('fleet')) {
    const f = new Fleet(); scene.add(f.group);
    const kinds = ['kiebitz', 'falke', 'reiher', 'bussard', 'kolibri', 'albatros', 'van', 'truck', 'bus', 'ambulance', 'bike', 'bike'];
    const vs = kinds.map((kind, i) => ({ id: i, kind, color: [0xb8231f, 0x274b86, 0xf0f0f0, 0x333333][i % 4], x: (i % 6) * 4 - 10, z: Math.floor(i / 6) * 9, a: -Math.PI / 2 + 0.5, s: i, blink: i % 2 ? 1 : 0, braking: true, siren: kind === 'ambulance', conn: null }));
    const ps = Array.from({ length: 10 }, (_, i) => ({ id: 100 + i, seed: i * 13, kind: i % 4 === 3 ? 'child' : 'adult', x: i * 1.1 - 6, z: -5, a: -1 + i * 0.3, v: i % 3 ? 1.2 : 0, phase: i, link: {} }));
    f.update({ vehicles: vs, people: ps } as never, [], { x: 0, z: 0 }, 0.1, num('dark', 0), 0);
    cam.position.set(num('x', -8), num('h', 5), num('z', -16)); cam.lookAt(0, 0.8, 3);
  } else {
    const list = q.has('car') ? CARS.filter((c) => c.id === q.get('car')) : CARS;
    list.forEach((c, i) => { const h = new HeroCar(c.id, c.colors[num('c', 0)].hex); h.root.position.set((i % 3) * 4.4 - (list.length > 1 ? 4.4 : 0), 0, Math.floor(i / 3) * 6.5); h.root.rotation.y = THREE.MathUtils.degToRad(num('yaw', 35)); h.setLights({ low: q.has('on'), high: false, brake: q.has('on'), reverse: false, left: false, right: q.has('on') }); scene.add(h.root); hits(h.root); });
    cam.fov = num('fov', 40); cam.updateProjectionMatrix(); const d = num('d', list.length > 1 ? 14 : 7); cam.position.set(0, num('h', list.length > 1 ? 5 : 1.6), -d); cam.lookAt(0, 0.6, list.length > 1 ? 2.5 : 0);
  }
  await new Promise((f) => setTimeout(f, 60));
  sky.follow(cam.position); r.render(scene, cam);
  document.getElementById('info')!.textContent = `calls ${r.info.render.calls} tris ${r.info.render.triangles}`; w.ready = true;
}
/** window.hit(x, y): point and normal of the surface under a pixel, in the frame of the car */
function hits(root: THREE.Object3D) {
  (w as unknown as Record<string, unknown>).hit = (x: number, y: number) => { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(x * 2 - 1, 1 - y * 2), cam); rc.near = 0.05; const i = rc.intersectObjects((() => { const l: THREE.Object3D[] = []; root.traverseVisible((o) => { if ((o as THREE.Mesh).isMesh) l.push(o); }); return l; })(), false).find((q) => q.object.visible && !((q.object as THREE.Mesh).material as THREE.Material).transparent); return i ? [...root.worldToLocal(i.point.clone()).toArray(), ...i.face!.normal.toArray()].map((v) => +v.toFixed(3)) : null; };
}
async function inside() {
  const { HeroCar } = await import('./models/vehicles'); const { createCockpit } = await import('./models/cockpit'); const { carById } = await import('./sim/cars');
  const id = q.get('cockpit') as 'kiebitz'; const col = carById(id).colors[0].hex;
  const net = new Network(); const town = new Town(net); if (!q.has('fast')) { await town.build(async () => {}); scene.add(town.group); }
  sky.set({ dark: num('dark', 0), wet: 0, sunAz: num('az', 2.3) }); if (!q.has('fast')) town.setLight(num('dark', 0), 0);
  const h = new HeroCar(id, col); await (await import('./models/loaded')).loadModel(id); await new Promise((f) => setTimeout(f, 60)); const c = createCockpit(id, col, h.fitted); h.setInside(true); if (q.has('raw')) c.root.children.forEach((o) => (o.visible = false)); c.eye.set(num('ex', c.eye.x), num('ey', c.eye.y), num('ez', c.eye.z)); h.root.add(c.root); c.setNight(num('dark', 0));
  h.root.position.set(-200, 0, 5.2); h.root.rotation.y = -Math.PI / 2 + 0.03; scene.add(h.root); h.root.updateMatrixWorld();
  cam.fov = num('fov', 68); cam.near = 0.03; cam.updateProjectionMatrix(); c.root.add(cam); cam.position.copy(c.eye); cam.rotation.set(-THREE.MathUtils.degToRad(num('pitch', 5)), THREE.MathUtils.degToRad(num('yaw', 0)), 0, 'YXZ'); cam.updateMatrixWorld(true);
  hits(h.root);
  sky.follow(h.root.position); r.render(scene, cam); w.ready = true;
}
async function run() {
  if (q.has('cockpit')) return inside();
  if (!q.has('town')) return cars();
  const net = new Network();
  const town = new Town(net);
  const t0 = performance.now();
  await town.build(async () => {});
  const t1 = performance.now();
  scene.add(town.group);
  const sig = new Signals(); sig.time = num('t', 5);
  town.updateSignals(sig);
  sky.set({ dark: num('dark', 0), wet: num('wet', 0), sunAz: num('az', 2.3) });
  town.setLight(num('dark', 0), num('wet', 0));
  const a = THREE.MathUtils.degToRad(num('a', 0)); const p = THREE.MathUtils.degToRad(num('pitch', 0));
  cam.position.set(num('x', 0), num('h', 1.3), num('z', 0));
  cam.lookAt(cam.position.clone().add(new THREE.Vector3(Math.cos(a) * Math.cos(p), -Math.sin(p), Math.sin(a) * Math.cos(p))));
  sky.follow(cam.position);
  r.render(scene, cam);
  let tris = 0; town.group.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) tris += (m.geometry.index?.count ?? 0) / 3 * ((m as THREE.InstancedMesh).count ?? 1); });
  document.getElementById('info')!.textContent = `build ${(t1 - t0).toFixed(0)} ms, meshes ${town.group.children.length}, total tris ${tris | 0}, frame calls ${r.info.render.calls} tris ${r.info.render.triangles}`;
  w.ready = true;
}
run().catch((e) => { document.getElementById('info')!.textContent = String(e.stack ?? e); w.ready = true; });
