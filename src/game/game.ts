/** Ties simulation, picture, sound and interface together. */
import * as THREE from 'three';
import { RainStreaks, windscreenMaterial } from '../gfx/rain';
import { Sky } from '../gfx/sky';
import { createCockpit, type Cockpit } from '../models/cockpit';
import { loadModel, models } from '../models/loaded';
import { Fleet, HeroCar, yawOf, type ParkedCar } from '../models/vehicles';
import { Car, type Selector } from '../sim/car';
import { CARS, carById, type CarId } from '../sim/cars';
import type { FaultId } from '../sim/catalog';
import { Examiner, type DriverState } from '../sim/examiner';
import { parseSpot, type Mission } from '../sim/missions';
import { Navi, spotPose, type Spot } from '../sim/navi';
import { Path, approach, clamp, lerp, rng, wrap } from '../sim/path';
import { SIZES, Traffic, type Person, type PlayerBody } from '../sim/traffic';
import { drawCluster, drawNavi } from '../ui/dash';
import type { Sound } from '../audio/sound';
import { isBab, type Bay, type Edge, type Network } from '../world/network';
import { overlap, type Box2, type Town } from '../world/town';
import { ClutchLesson } from './clutch';
import type { Input } from './input';
import { Showroom } from './showroom';

export interface Options { shoulder: boolean; autoClutch: boolean; coach: boolean; quality: 0 | 1 | 2; mouseSteer: boolean; hints: boolean; dark: number; wet: number; density: number; naviVoice: boolean; rules: number }
export interface GameUI { toast(kind: 'fault' | 'good' | 'info', title: string, text?: string, foot?: string): void; big(text: string, ms: number): void; escape(): void; map(): void; finish(r: Result): void; fault(e: import('../sim/examiner').Entry): void; updateFault(e: import('../sim/examiner').Entry): void }
export interface Result { mission: Mission; passed: boolean; points: number; entries: Examiner['entries']; good: number; km: number; seconds: number; reason: string; note?: string }
export interface Hint { key: string; text: string; sub?: string; step?: string; done?: boolean }
const GRAVE: FaultId[] = ['rot', 'unfall', 'personenschaden', 'vorfahrt', 'rvl', 'linksabbieger', 'zebra', 'fussgaenger', 'einbahn', 'tram'];

export class Game {
  renderer: THREE.WebGLRenderer; scene = new THREE.Scene(); camera = new THREE.PerspectiveCamera(68, 1, 0.03, 900);
  sky: Sky; fleet: Fleet; rain = new RainStreaks();
  car!: Car; hero!: HeroCar; pit!: Cockpit; carId: CarId = 'kiebitz'; color = '#b8231f';
  traffic: Traffic | null = null; examiner: Examiner | null = null; navi: Navi | null = null; mission: Mission | null = null;
  player: PlayerBody = { player: true, x: 0, z: 0, a: 0, v: 0, length: 4, width: 1.8, blink: 0, wait: 0 };
  state: DriverState = { blink: 0, hazard: false, low: false, high: false, belt: false, lookL: 99, lookR: 99 };
  opt: Options = { shoulder: true, autoClutch: false, coach: true, quality: 1, mouseSteer: false, hints: true, dark: 0, wet: 0, density: 1, naviVoice: true, rules: 1 };
  mode: 'menu' | 'drive' | 'pause' | 'done' = 'menu';
  view: 'inside' | 'outside' = 'inside';
  wiper = 0; zoom = 1; time = 0; dark = 0; wet = 0; stage = 0; fps = 60; parkBay: Bay | null = null;
  /** current step of the guided introduction, -1 = off */ tour = -1; private tourT = 0;
  clutch: ClutchLesson | null = null;
  parked: ParkedCar[] = []; note = '';
  private lookYaw = 0; private lookPitch = 0; private fov = 68; private bob = { x: 0, z: 0, vx: 0, vz: 0 };
  private clusterC = document.createElement('canvas'); private screenC = document.createElement('canvas'); private clusterT!: THREE.CanvasTexture; private screenT!: THREE.CanvasTexture;
  private rts: THREE.WebGLRenderTarget[] = []; private mcam = new THREE.PerspectiveCamera(20, 1, 0.1, 900); private mi = 0;
  private spot = new THREE.SpotLight(0xfff1dc, 0, 110, 0.62, 0.75, 1.6); private lampsL: THREE.PointLight[] = [];
  private marker: THREE.Group; private bayMark: THREE.Mesh; private ball: THREE.Mesh; private wsMat = windscreenMaterial();
  private frame = 0; private wipePh = 0; private lastBlinkOn = false; private absT = 0; private beltT = 0; private sigT = -1; private blinkTurned = 0; private jolt = 0;
  private finishT = 0; private spec: { t: number; step: number; n: number; from: number; react: number; dists: number[]; kid: Person | null; bx: number; bz: number; ba: number } = { t: 0, step: 0, n: 0, from: 0, react: 0, dists: [], kid: null, bx: 0, bz: 0, ba: 0 };
  private overlapping = false; private show: Showroom; private raf = rng(Date.now() & 0xffff); private wasSiren = false;

  constructor(public canvas: HTMLCanvasElement, public net: Network, public town: Town, public input: Input, public sound: Sound, public ui: GameUI, first: CarId, color: string) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.sky = new Sky(this.renderer, this.scene); this.fleet = new Fleet();
    this.scene.add(town.group, this.fleet.group, this.rain.mesh, this.spot, this.spot.target);
    for (let i = 0; i < 3; i++) { const l = new THREE.PointLight(0xffc98a, 0, 26, 1.7); this.lampsL.push(l); this.scene.add(l); }
    this.camera.layers.enable(1);
    this.marker = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 3.2, 40, 1, true), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'varying float y; void main(){ y=uv.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying float y; void main(){ gl_FragColor=vec4(.12,.45,1.,.55*pow(1.-y,2.)); }' })); ring.position.y = 1.6;
    const pin = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.3, 4).rotateX(Math.PI), new THREE.MeshBasicMaterial({ color: 0xe0392b })); pin.position.y = 4.6; pin.name = 'pin'; this.marker.add(ring, pin); this.marker.visible = false;
    this.bayMark = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 2.15).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x2f7dff, transparent: true, opacity: 0.45, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 })); this.bayMark.visible = false;
    this.ball = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), new THREE.MeshStandardMaterial({ color: 0xe03a2e, roughness: 0.4 })); this.ball.castShadow = true; this.ball.visible = false;
    this.scene.add(this.marker, this.bayMark, this.ball);
    this.clusterC.width = 768; this.screenC.width = 640;
    this.show = new Showroom(canvas, () => this.mode === 'menu'); this.resetParked(); void this.setCar(first, color); this.resize(); addEventListener('resize', () => this.resize());
    this.applyWeather(0, 0);
  }

  // ------------------------------------------------------------------ set-up
  resize() {
    const q = this.opt.quality; this.renderer.setPixelRatio(Math.min(devicePixelRatio, [0.75, 1, 1.6][q])); this.renderer.setSize(innerWidth, innerHeight, false);
    this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix();
    const sm = [1024, 2048, 3072][q]; const s = this.sky.sun.shadow; if (s.mapSize.x !== sm) { s.mapSize.set(sm, sm); s.map?.dispose(); s.map = null; }
    for (const r of this.rts) r.dispose();
    const k = [0.6, 1, 1.5][q]; this.rts = [[560, 154], [300, 198], [300, 198]].map(([w, h]) => new THREE.WebGLRenderTarget(w * k, h * k, { samples: q ? 2 : 0 }));
    if (this.pit) this.bindMirrors();
  }
  private bindMirrors() { if (!this.rts.length) return; const m = this.pit.mirrors; [m.inner, m.left, m.right].forEach((mesh, i) => { const mat = mesh.material as THREE.MeshBasicMaterial; mat.map = this.rts[i].texture; mat.color.set(0xffffff); mat.needsUpdate = true; }); }

  /** set while a chosen car is still on its way */ loading: Promise<boolean> | null = null;
  /** Puts the car there, at once if its model is loaded; until then the present one stays. False: could not be loaded. */
  setCar(id: CarId, color: string): Promise<boolean> {
    this.color = color; this.want = id; if (models.has(id)) { this.loading = null; this.place(id); return Promise.resolve(true); }
    const p: Promise<boolean> = loadModel(id).then(() => true, () => false).then((ok) => { if (this.loading !== p) return true; this.loading = null; if (ok) this.place(id); else { this.want = this.carId; this.color = this.shownColor; } return ok; });
    return (this.loading = p);
  }
  private want: CarId = 'kiebitz'; private shownColor = '';
  private place(id: CarId) {
    this.carId = id; this.shownColor = this.color;
    if (this.hero) { this.scene.remove(this.hero.root); this.hero.dispose(); this.pit.root.traverse((o) => (o as THREE.Mesh).geometry?.dispose()); }
    this.hero = new HeroCar(id, this.color); this.scene.add(this.hero.root);
    this.car = new Car(carById(id)); this.car.autoClutch = this.opt.autoClutch; this.pit = createCockpit(id, this.car.spec.drive === 'manual'); this.hero.root.add(this.pit.root); this.hero.root.traverse((o) => o.layers.set(1));
    const [cw, ch] = this.pit.clusterSize; this.clusterC.height = Math.round((768 * ch) / cw); const [sw, sh] = this.pit.screenSize; this.screenC.height = Math.round((640 * sh) / sw);
    this.clusterT?.dispose(); this.screenT?.dispose();
    this.clusterT = new THREE.CanvasTexture(this.clusterC); this.screenT = new THREE.CanvasTexture(this.screenC);
    for (const [t, m] of [[this.clusterT, this.pit.cluster], [this.screenT, this.pit.screen]] as const) { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; m.material = new THREE.MeshBasicMaterial({ map: t, toneMapped: false }); }
    this.pit.windscreen.material = this.wsMat; this.bindMirrors();
    this.sound.setCar(this.car.spec);
    if (this.mode === 'menu') this.showroom();
  }
  setColor(c: string) { this.color = c; if (this.want === this.carId) { this.shownColor = c; this.hero.setColor(c); } }

  showroom() {
    this.mode = 'menu'; this.traffic = null; this.examiner = null; this.mission = null; this.marker.visible = this.bayMark.visible = this.ball.visible = false; this.resetParked();
    const r = this.net.edges.find((e) => e.def.a === 'C3' && e.def.b === 'C4')!; const p = r.center.at(r.center.length * 0.42, 9.5 + r.outer - 4); // in front of the town hall
    this.car.x = p.x - 14; this.car.z = p.z; this.car.a = p.a + 2.5; this.car.v = 0; this.car.steer = 0.25; this.applyWeather(0, 0);
    const life = { cars: 26, bikes: 3, people: 60, trams: 2, seed: 5 }; Object.assign(this.player, { x: this.car.x, z: this.car.z, length: 0.1, width: 0.1, v: 0, a: 0 }); this.traffic = new Traffic(this.net, life, this.player);
  }

  private resetParked() {
    const c = [0xf2f2f0, 0x1a1c20, 0x8d9298, 0x55595f, 0x274b86, 0xa3231f, 0x2f5d46, 0xb9b3a4]; const k = CARS.map((q) => q.id);
    this.parked = this.net.bays.filter((b) => b.taken).map((b) => ({ x: b.x, z: b.z, a: b.a, kind: k[b.seed % 6], color: c[(b.seed >> 4) % 8] }));
  }

  applyWeather(dark: number, wet: number) { this.dark = dark; this.wet = wet; this.sky.set({ dark, wet, sunAz: 2.2 }); this.town.setLight(dark, wet); this.rain.mesh.visible = wet > 0.05; }

  begin(m: Mission) {
    this.mission = m; this.stage = 0; this.tour = m.id === 'start' && this.opt.hints ? 0 : -1; this.tourT = 0; this.note = ''; this.finishT = 0; this.wasSiren = false;
    const free = m.special === 'free'; const dark = free ? this.opt.dark : m.dark; const wet = free ? this.opt.wet : m.wet; const dens = free ? this.opt.density : 1;
    this.car = new Car(carById(this.carId)); this.car.autoClutch = this.opt.autoClutch; this.car.wet = wet;
    Object.assign(this.state, { blink: 0, hazard: false, low: false, high: false, belt: false, lookL: 99, lookR: 99 }); this.wiper = 0; this.lookYaw = this.lookPitch = 0; this.view = 'inside'; this.overlapping = false;
    this.resetParked(); this.parkBay = null; this.bayMark.visible = false; this.ball.visible = false;
    const from = parseSpot(this.net, m.from); const p = spotPose(from); this.car.x = p.x; this.car.z = p.z; this.car.a = p.a;
    if (m.to.includes('BAY')) this.chooseBay(m);
    this.applyWeather(dark, wet); this.input.reset(); this.input.foot = this.car.spec.ps < 90 ? 0.45 : 0.34; this.input.mouseSteer = this.opt.mouseSteer;
    Object.assign(this.player, { x: p.x, z: p.z, a: p.a, v: 0, length: this.car.spec.length, width: this.car.spec.width, blink: 0 });
    this.traffic = new Traffic(this.net, { cars: Math.round(m.cars * dens), bikes: Math.round(m.bikes * dens), people: Math.round(m.people * Math.min(1, dens + 0.2)), trams: m.trams, seed: Math.floor(Math.random() * 1e6) }, this.player);
    this.examiner = new Examiner(this.net, this.traffic, this.car, this.state, { shoulder: this.opt.shoulder, dark, wet });
    this.clutch = m.special === 'clutch' ? new ClutchLesson(() => this.state.belt, (id) => { if (this.opt.coach) this.sound.say(id, true); }, () => this.sound.goodTone()) : null; this.examiner.muted = !!this.clutch || (free && !this.opt.rules); if (this.clutch) this.car.autoClutch = false;
    this.examiner.onFault = (e) => { this.ui.fault(e); const heavy = e.points >= 8; this.sound.faultTone(heavy); if (this.opt.coach && !free && (m.special !== 'exam' || heavy)) this.sound.say('f_' + e.id, heavy); };
    this.examiner.onUpdate = (e) => this.ui.updateFault(e);
    this.examiner.onGood = (t) => { if (free) return; this.ui.toast('good', t); this.sound.goodTone(); };
    this.navi = new Navi(this.net); this.navi.onSay = (k) => { if (!free || (this.opt.naviVoice && k !== 'neu')) this.sound.say('n_' + k); };
    this.spec = { t: 0, step: 0, n: 0, from: 0, react: 0, dists: [], kid: null, bx: 0, bz: 0, ba: 0 };
    this.mode = 'drive'; this.input.enabled = true;
    if (this.opt.coach && !this.clutch && !free) this.sound.say(m.special === 'exam' ? 'c_pruefung' : m.special === 'brake' ? 'c_beschleunigen' : 'c_hallo');
    this.nextTarget();
  }

  private chooseBay(m: Mission) {
    const spot = parseSpot(this.net, [...m.to].reverse().find((t) => t !== 'BAY') ?? m.from); const side = spot.dir;
    const row = this.net.bays.filter((b) => b.edge === spot.edge && b.side === side).sort((a, b) => (a.s - b.s) * spot.dir);
    const ok = row.filter((b, i) => i > 1 && i < row.length - 1 && Math.abs(row[i - 1].s - b.s) < 7 && Math.abs(row[i + 1].s - b.s) < 7 && (spot.dir === 1 ? b.s : spot.edge.center.length - b.s) > spot.s + 32);
    const b = ok[Math.floor(this.raf() * Math.min(ok.length, 6))]; this.parkBay = b; const i = row.indexOf(b);
    const near = (q: ParkedCar, t: Bay) => Math.hypot(q.x - t.x, q.z - t.z) < 1;
    this.parked = this.parked.filter((q) => !near(q, b));
    for (const n of [row[i - 1], row[i + 1]]) { const k = this.parked.find((q) => near(q, n)); if (k) k.kind = 'kiebitz'; else this.parked.push({ x: n.x, z: n.z, a: n.a, kind: 'kiebitz', color: 0x274b86 }); }
  }

  target(): Spot | null { return this.navi?.target ?? null; }
  private nextTarget() {
    const m = this.mission!; const code = m.to[this.stage] ?? null; const navi = this.navi!;
    const from = this.examiner!.edge ? { edge: this.examiner!.edge, dir: this.examiner!.dir, along: this.examiner!.along } : (() => { const s = parseSpot(this.net, m.from); return { edge: s.edge, dir: s.dir, along: s.s }; })();
    this.marker.visible = false;
    if (!code) { navi.clear(); return; }
    if (code === 'BAY') { const b = this.parkBay!; const L = b.edge.center.length; this.bayMark.visible = true; this.bayMark.position.set(b.x, 0.03, b.z); this.bayMark.rotation.y = -b.a; navi.setTarget({ edge: b.edge, dir: b.side, s: b.side === 1 ? b.s : L - b.s }, from); if (this.opt.coach) this.sound.say('c_parken'); return; }
    this.route(parseSpot(this.net, code), from);
    if (this.stage === 0) this.sound.say('n_start');
  }
  private route(spot: Spot, from: { edge: Edge; dir: 1 | -1; along: number }) { this.navi!.setTarget(spot, from); const p = spotPose(spot); this.marker.position.set(p.x, isBab(spot.edge) ? -50 : 0, p.z); this.marker.visible = true; }
  /** Destination picked on the map in free driving; null = just drive. */
  setDestination(spot: Spot | null): boolean {
    const navi = this.navi!; const ex = this.examiner!; this.finishT = 0; if (!spot) { navi.clear(); this.marker.visible = false; return true; }
    const here = this.net.locate(this.car.x, this.car.z, 60); if (!here) return false; const e = ex.edge ?? here.edge; const from = ex.edge ? { edge: e, dir: ex.dir, along: ex.along } : { edge: e, dir: (Math.cos(e.center.at(here.s).a - this.car.a) >= 0 || e.prof.oneway ? 1 : -1) as 1 | -1, along: 1 };
    this.route(spot, from); if (navi.reachable) { this.sound.say('n_start'); return true; } navi.clear(); this.marker.visible = false; return false;
  }

  // ------------------------------------------------------------------ controls
  key(code: string) {
    if (this.mode !== 'drive') return;
    const { car, state, sound } = this; const n = /^(?:Digit|Numpad)(\d)$/.exec(code);
    if (n && car.spec.drive === 'manual') { this.shift(Number(n[1])); return; }
    switch (code) {
      case 'Escape': this.ui.escape(); break; // gamepad start button
      case 'Enter': this.tour = -1; break;
      case 'KeyT': { const was = car.running; const manualStart = car.spec.drive === 'manual' && !was; if (manualStart && car.clutchPedal < 0.5 && !car.autoClutch) this.ui.toast('info', 'Kupplung treten zum Starten', 'Umschalt links halten, dann T.'); car.toggleEngine(); if (!was && car.cranking > 0) sound.starter(true); break; }
      case 'KeyU': state.belt = !state.belt; sound.belt(state.belt); break;
      case 'Space': car.toggleHandbrake(); break;
      case 'KeyQ': this.blink(-1); break; case 'KeyE': this.blink(1); break;
      case 'KeyX': state.hazard = !state.hazard; sound.switch(); break;
      case 'KeyB': state.low = !state.low; if (!state.low) state.high = false; sound.switch(); break;
      case 'KeyG': if (state.low) { state.high = !state.high; sound.switch(); } else this.ui.toast('info', 'Erst Abblendlicht einschalten (B)'); break;
      case 'KeyO': this.wiper = (this.wiper + 1) % 3; sound.switch(); break;
      case 'KeyC': this.view = this.view === 'inside' ? 'outside' : 'inside'; break;
      case 'KeyM': this.ui.map(); break;
      case 'Comma': this.zoom = this.zoom === 1 ? 0.55 : this.zoom < 1 ? 1.8 : 1; break;
      case 'KeyR': if (car.spec.drive === 'manual') this.shift(-1); else this.select('R'); break;
      case 'KeyN': if (car.spec.drive === 'manual') this.shift(0); else this.select('N'); break;
      case 'KeyF': if (car.spec.drive !== 'manual') this.select('D'); break;
      case 'KeyP': if (car.spec.drive !== 'manual') this.select('P'); break;
      case 'PageUp': if (car.spec.drive === 'manual') this.shift(Math.min(car.gear + 1, car.spec.ratios.length)); else this.select((['P', 'R', 'N', 'D', 'D'] as Selector[])['PRND'.indexOf(car.selector) + 1]); break;
      case 'PageDown': if (car.spec.drive === 'manual') this.shift(Math.max(car.gear - 1, -1)); else this.select((['P', 'P', 'R', 'N'] as Selector[])['PRND'.indexOf(car.selector)]); break;
      case 'KeyH': this.examiner?.horn(); break;
      case 'Backspace': this.recover(); break;
    }
  }
  private blink(d: -1 | 1) { const s = this.state; s.blink = s.blink === d ? 0 : d; this.blinkTurned = 0; this.sound.switch(); }
  private shift(g: number) { const { car } = this; if (g > car.spec.ratios.length) return; car.setGear(g); }
  private select(s: Selector) { const c = this.car; if (c.setSelector(s)) return; if (c.selector !== 'P') this.ui.toast('info', 'Erst ganz anhalten', `Mit S bremsen, dann ${s === 'D' ? 'F für vorwärts' : s === 'R' ? 'R für rückwärts' : 'P für Parken'} drücken.`); else if (c.brake < 0.15) this.ui.toast('info', 'Bremse treten zum Einlegen', 'Halte S gedrückt und wähle dann die Fahrstufe.'); }
  /** Back to the nearest lane after getting stuck. */
  recover() { const e = this.examiner; const spot = e?.edge ? { edge: e.edge, dir: e.dir, s: clamp(e.along, 5, e.edge.center.length - 12) } : parseSpot(this.net, this.mission!.from); if (spot.edge.prof.oneway) spot.dir = 1; if (!spot.edge.lanes.some((l) => !l.tram)) return; const p = spotPose(spot as Spot); this.car.x = p.x; this.car.z = p.z; this.car.a = p.a; this.car.v = 0; this.car.steer = 0; this.overlapping = false; }

  /** Introduction in the first lesson: every control is tried once while the car stands still. */
  private tourSteps(): Hint[] {
    const { car, state, input } = this; const man = car.spec.drive === 'manual';
    return [
      { key: 'U', text: 'Anschnallen', sub: 'Drücke die Taste, die hier steht.', done: state.belt },
      { key: 'J', text: 'Halten: nach links schauen', sub: 'So machst du den Schulterblick, bevor du links abbiegst.', done: state.lookL < 0.2 },
      { key: 'L', text: 'Halten: nach rechts schauen', sub: 'Dasselbe vor dem Rechtsabbiegen. Mit gezogener Maus schaust du frei umher.', done: state.lookR < 0.2 },
      { key: 'I', text: 'Halten: in den Innenspiegel schauen', sub: 'Mit K drehst du dich ganz nach hinten um.', done: input.has('KeyI') && this.fov < 48 },
      { key: 'Q', text: 'Links blinken', sub: 'Vor jedem Abbiegen und Spurwechsel.', done: state.blink === -1 },
      { key: 'E', text: 'Rechts blinken', sub: 'Dieselbe Taste noch einmal schaltet den Blinker aus.', done: state.blink === 1 },
      { key: 'E', text: 'Blinker wieder aus', sub: 'Nach dem Abbiegen geht er meist von allein aus.', done: state.blink === 0 },
      { key: 'A  D', text: 'Lenken', sub: 'Probier das Lenkrad aus. Die Pfeiltasten gehen auch.', done: Math.abs(car.steer) > 0.12 },
      { key: 'S', text: 'Halten: bremsen', sub: 'Je länger du hältst, desto stärker bremst du.', done: car.brake > 0.6 },
      ...(man && !car.autoClutch ? [{ key: 'Umschalt links', text: 'Halten: Kupplung treten', sub: 'Zum Schalten und Anhalten immer die Kupplung treten.', done: input.clutch > 0.9 }] : []),
    ];
  }

  /** Reminders with the matching key, just before something has to be done. */
  private roadHint(): Hint | null {
    const { car, state } = this; const ex = this.examiner!; const navi = this.navi!; const g = navi.guide; const e = ex.edge; const v = Math.abs(car.v); const half = car.spec.length / 2; const j = ex.junction;
    const side = (d: -1 | 1, why: string, steer: boolean): Hint | null => state.blink !== d ? { key: d < 0 ? 'Q' : 'E', text: `${d < 0 ? 'Links' : 'Rechts'} blinken`, sub: why } : this.opt.shoulder && (d < 0 ? state.lookL : state.lookR) > 6 ? { key: d < 0 ? 'J' : 'L', text: `Halten: Schulterblick nach ${d < 0 ? 'links' : 'rechts'}`, sub: why } : steer ? { key: d < 0 ? 'A' : 'D', text: `Nach ${d < 0 ? 'links' : 'rechts'} lenken`, sub: why } : null;
    if (j) {
      const l = navi.current; if (!l || l.node !== j.node) return null;
      if (j.node.def.kind === 'roundabout') { const c = l.armOut.edge.center; const p = c.at(l.armOut.end === 0 ? 0 : c.length); return Math.hypot(p.x - car.x, p.z - car.z) < 19 ? side(1, `Hier aus dem Kreisverkehr heraus (${l.exit}. Ausfahrt)`, true) : { key: 'A', text: 'Dem Kreis folgen', sub: `Du nimmst die ${l.exit}. Ausfahrt.` }; }
      return l.turn === 'straight' ? null : { key: l.turn === 'left' ? 'A' : 'D', text: `Nach ${l.turn === 'left' ? 'links' : 'rechts'} abbiegen`, sub: 'Lenkung loslassen, sobald du gerade in der Straße stehst.' };
    }
    if (!e) return null;
    const L = e.center.length; const arm = ex.dir === 1 ? e.armB : e.armA; const lane = e.lanes.find((q) => q.dir === ex.dir && !q.tram); const gap = (lane ? lane.stop : L) - ex.along - half; const near = 9 + (v * v) / 5;
    for (const c of e.crossings) { const d = (ex.dir === 1 ? c.s : L - c.s) - c.width / 2 - ex.along - half; if (c.kind === 'zebra' && d > 0 && d < near + 4 && [...c.users].some((u) => u.state === 'cross' || u.wait > 0.3)) return { key: 'S', text: v > 0.5 ? 'Halten: bremsen' : 'Weiter halten', sub: 'Fußgänger am Zebrastreifen haben Vorrang.' }; }
    if (gap > -0.5 && gap < near) {
      if (arm.ctrl === 'signal' && this.traffic!.signals.state(arm) !== 'green') return v > 0.5 ? { key: 'S', text: 'Halten: bremsen', sub: 'Die Ampel ist nicht grün. Vor der Haltelinie stehen bleiben.' } : { key: 'S', text: 'Warten, bis es grün wird', sub: 'Bremse gedrückt halten.' };
      if (arm.ctrl === 'stop' && !this.stoppedAt(arm, v, gap)) return { key: 'S', text: 'Halten: ganz anhalten', sub: 'Stoppschild: an der Haltelinie auf 0 km/h, dann schauen.' };
    }
    const gate = ex.dir === 1 ? this.traffic!.gateFor(e) : undefined;
    if (gate) {
      const d = gate.s0 - ex.along - half; if (d > -1 && d < 32) {
        const queue = this.traffic!.vehicles.some((o) => o.lane?.edge === e && o.lane.dir === 1 && o.s > ex.along && o.s < gate.s0 + 4);
        if (queue) return { key: 'S', text: 'Hinter der Schlange warten', sub: 'Baustelle: Es passt nur eine Seite durch. Gleich seid ihr dran.' };
        if (gate.oncoming) return { key: 'S', text: v > 0.5 ? 'Halten: vor der Baustelle anhalten' : 'Warten', sub: 'Der Gegenverkehr hat hier Vorrang.' };
        return { key: 'A', text: 'Frei: links am Bagger vorbei', sub: 'Langsam über die linke Seite fahren, danach mit D zurück nach rechts.' };
      }
      if (ex.along + half > gate.s0 && ex.along < gate.s1) return { key: 'W', text: 'Links an der Baustelle vorbei', sub: 'Danach mit D wieder auf die rechte Seite.' };
    }
    if (v * 3.6 > ex.limit + 4) return { key: 'S', text: 'Bremsen', sub: `Hier sind ${ex.limit} km/h erlaubt.` };
    { const h = this.motorwayHint(e, v, side); if (h !== undefined) return h; }
    const lh = navi.laneHint(e, ex.dir, ex.lane); if (lh && gap > 25) return side(lh.startsWith('links') ? -1 : 1, 'Auf die andere Spur wechseln', true);
    if (g && g.dist < 75) {
      if (g.turn === 'left' || g.turn === 'right') { const d = g.turn === 'left' ? -1 : 1; const h = side(d, `Gleich ${d < 0 ? 'links' : 'rechts'} abbiegen: ${g.street}`, false); if (h && (h.key === 'Q' || h.key === 'E' || g.dist < 32)) return h; if (v * 3.6 > 28 && g.dist < 30) return { key: 'S', text: 'Abbremsen vor dem Abbiegen', sub: 'Mit 15 bis 20 km/h kommst du gut um die Kurve.' }; }
      if (g.turn === 'exit' && g.dist < 45) { if (state.blink) return { key: state.blink < 0 ? 'Q' : 'E', text: 'Blinker aus', sub: 'Beim Einfahren in den Kreisverkehr wird nicht geblinkt.' }; if (v * 3.6 > 28) return { key: 'S', text: 'Abbremsen', sub: 'Wer im Kreisverkehr ist, hat Vorfahrt.' }; }
      if (g.turn === 'arrive' && g.dist < 12 + (v * v) / 4 && this.mission!.to[this.stage] !== 'BAY') return { key: 'S', text: 'Halten: am Ziel anhalten', sub: 'Im blauen Kreis stehen bleiben.' };
    }
    if (state.blink && !lh && !(g && g.dist < 90 && g.turn !== 'arrive')) return { key: state.blink < 0 ? 'Q' : 'E', text: 'Blinker ausschalten' };
    return null;
  }
  /** undefined = nothing special here, go on with the usual hints */
  private motorwayHint(e: Edge, v: number, side: (d: -1 | 1, why: string, steer: boolean) => Hint | null): Hint | null | undefined {
    const { car, state } = this; const ex = this.examiner!; const g = this.navi!.guide; const left = e.center.length - ex.along; const off = (): Hint => ({ key: state.blink < 0 ? 'Q' : 'E', text: 'Blinker ausschalten' });
    if (e.def.cls === 'rampe') return isBab(e.lanes[0]?.out[0]?.to.edge) && ex.dir === 1 ? (left < 130 && state.blink !== -1 ? { key: 'Q', text: 'Links blinken', sub: 'Gleich beginnt der Beschleunigungsstreifen.' } : null) : left < 150 ? undefined : state.blink ? off() : null;
    if (!isBab(e) || ex.dir !== 1) return undefined;
    if (ex.lane === 2 && e.def.extra === 'auf') {
      if (state.blink !== -1) return side(-1, 'Du willst nach links auf die Autobahn.', false);
      if (v < 22 && left > 90) return { key: 'W', text: 'Halten: kräftig Gas geben', sub: 'Auf dem Beschleunigungsstreifen auf etwa 100 km/h kommen.' };
      const lane = e.lanes.find((l) => l.idx === 1)!; const free = this.traffic!.gapFree(this.traffic!.onLane(lane, lane.path.project(car.x, car.z).s, this.player), v, car.spec.length / 2, true);
      return free ? side(-1, 'Neben dir ist frei: zügig einfädeln.', true) : left < 60 ? { key: 'S', text: 'Bremsen und Lücke abwarten', sub: 'Der Streifen ist gleich zu Ende. Die anderen haben Vorfahrt.' } : { key: 'W', text: 'Lücke suchen, noch nicht rüber', sub: 'Neben dir fährt jemand. Tempo halten und dahinter oder davor einfädeln.' };
    }
    const exit = !!g && g.turn === 'right'; // the next manoeuvre is an exit
    if (exit && g.dist < 290) {
      if (ex.lane < 2) return e.def.extra === 'ab' ? side(1, 'Auf den Ausfahrstreifen wechseln.', true) : ex.lane === 0 ? side(1, 'Gleich kommt deine Ausfahrt.', true) : null;
      return v * 3.6 > 64 && (v * v - 277) / 5 > left - 45 ? { key: 'S', text: 'Jetzt bremsen', sub: 'In der Ausfahrt sind 60 km/h erlaubt, und sie macht eine Kurve.' } : null;
    }
    if (exit && g.dist < 900 && ex.lane === 0 && ex.rightFree) return side(1, 'Früh nach rechts, deine Ausfahrt kommt bald.', true);
    if (ex.lane === 2) return side(-1, 'Dieser Streifen führt von der Autobahn herunter.', true);
    if (ex.rightFree) return side(1, 'Rechts ist frei: Die linke Spur ist nur zum Überholen.', true);
    const mine = e.lanes.find((l) => l.idx === ex.lane); const slow = mine && this.traffic!.onLane(mine, mine.path.project(car.x, car.z).s, this.player).find(([d, ov]) => d > 0 && d < 30 + v * 1.8 && ov < 31);
    if (slow && ex.lane === 1 && v > slow[1] - 1) {
      const lane = e.lanes.find((l) => l.idx === 0)!; if (this.traffic!.gapFree(this.traffic!.onLane(lane, lane.path.project(car.x, car.z).s, this.player), v, car.spec.length / 2)) return side(-1, 'Vor dir fährt jemand langsamer. Links ist frei zum Überholen.', true);
      return { key: 'S', text: 'Abstand halten', sub: 'Mindestens der halbe Tacho in Metern. Links ist gerade besetzt.' };
    }
    return state.blink ? off() : v < 25 && !slow ? { key: 'W', text: 'Halten: Gas geben', sub: 'Auf der Autobahn sind 130 km/h erlaubt.' } : null;
  }
  private stopArm: unknown = null;
  private stoppedAt(arm: unknown, v: number, gap: number) { if (v < 0.15 && gap < 3) this.stopArm = arm; return this.stopArm === arm; }

  /** Where the car is relative to the marked bay: u forward, w to the right, ang turned to the right. */
  private bayPose() {
    const b = this.parkBay!; const { car } = this; const dx = car.x - b.x; const dz = car.z - b.z;
    const u = dx * Math.cos(b.a) + dz * Math.sin(b.a); const w = -dx * Math.sin(b.a) + dz * Math.cos(b.a); const ang = wrap(car.a - b.a);
    const secured = car.handbrake || (car.spec.drive === 'manual' ? !car.running && car.gear !== 0 : car.selector === 'P'); // engine off with a gear in holds the car, too
    return { u, w, ang, good: Math.abs(u) < 1.1 && Math.abs(w) < 0.5 && Math.abs(ang) < 0.13, secured };
  }

  /** Reverse parking step by step. */
  private parkHint(): Hint | null {
    if (!this.parkBay || this.mission!.to[this.stage] !== 'BAY') return null;
    const { car, state, input } = this; const { u, w, ang, good, secured } = this.bayPose(); const man = car.spec.drive === 'manual'; const v = Math.abs(car.v); const back = man ? car.gear < 0 : car.selector === 'R';
    if (good) return v > 0.05 ? { key: 'S', text: 'Halten: anhalten', sub: 'Du stehst richtig in der Lücke.' } : secured ? null : man ? { key: 'Leertaste', text: 'Steht gut! Handbremse anziehen', sub: 'Damit ist das Einparken geschafft.' } : { key: 'P', text: 'Steht gut! P einlegen', sub: 'Die Bremse (S) dabei halten. Damit ist das Einparken geschafft.' };
    if (!car.running || Math.abs(w) > 7 || u < -28 || u > 16 || Math.abs(ang) > 1.3) return null;
    const gearBack: Hint = v > 0.3 ? { key: 'S', text: 'Halten: anhalten', sub: 'Von hier aus geht es rückwärts in die Lücke.' } : man ? (input.clutch < 0.6 && !car.autoClutch ? { key: 'Umschalt links', text: 'Halten: Kupplung treten', sub: 'Danach mit R den Rückwärtsgang einlegen.' } : { key: 'R', text: 'Rückwärtsgang einlegen', sub: 'Gleich geht es langsam rückwärts in die blaue Lücke.' }) : car.brake < 0.15 ? { key: 'S', text: 'Bremse treten und halten', sub: 'Danach mit R den Rückwärtsgang einlegen.' } : { key: 'R', text: 'Rückwärtsgang einlegen', sub: 'Gleich geht es langsam rückwärts in die blaue Lücke.' };
    const inside = w > -0.8;
    if (car.handbrake) return { key: 'Leertaste', text: 'Handbremse lösen' };
    if (!back) {
      if (inside && Math.abs(u) < 4) return u > 0.9 ? gearBack : { key: ang < -0.06 ? 'D' : ang > 0.06 ? 'A' : 'W', text: 'Langsam ein Stück vor', sub: 'Stell das Auto gerade und mittig in die blaue Fläche.' };
      if (u < 4.6) return state.blink !== 1 && u > -22 ? { key: 'E', text: 'Rechts blinken', sub: 'Du willst rechts in die blaue Lücke.' } : { key: 'W', text: 'Langsam an der Lücke vorbeifahren', sub: 'Halte neben dem Auto, das vor der Lücke steht.' };
      return man && car.gear === 0 && v < 0.3 && input.clutch > 0.6 ? { key: 'R', text: 'Rückwärtsgang einlegen', sub: 'Die Kupplung weiter halten.' } : gearBack;
    }
    if (u < -1.2) return v > 0.3 ? { key: 'S', text: 'Halten: anhalten', sub: 'Weit genug zurück.' } : man ? { key: '1', text: 'Vorwärtsgang einlegen', sub: 'Umschalt links halten, dann 1. Ein Stück vor und gerade stellen.' } : { key: 'F', text: 'Vorwärtsgang D einlegen', sub: 'Die Bremse (S) dabei halten. Ein Stück vor und gerade stellen.' };
    if (u > 5.6) return { key: 'W', text: 'Langsam rückwärts', sub: 'W ist Gas, auch rückwärts. Mit K schaust du nach hinten.' };
    // where the car would end up if it straightened out from here at full lock
    const sp = car.spec; const R = sp.wheelbase / Math.tan(sp.maxSteer); const end = w + (R * (1 - Math.cos(ang)) + (sp.wheelbase / 2) * Math.sin(Math.abs(ang))) * 1.05;
    if (end < (car.steer < -0.05 ? -0.5 : -0.08) && w < -0.7 && ang > -0.8) return { key: 'D', text: 'Rückwärts und nach rechts lenken', sub: 'Ganz langsam: Das Heck schwenkt in die Lücke.' };
    if (end < -0.5 && w < -0.7) return { key: 'W', text: 'Lenkung gerade, langsam zurück', sub: 'Noch nicht gegenlenken.' };
    if (ang < -0.08) return { key: 'A', text: 'Gegenlenken: nach links', sub: 'Weiter langsam rückwärts, bis das Auto gerade steht.' };
    return { key: 'S', text: 'Langsam zurück, dann anhalten', sub: 'Die Fläche wird grün, wenn du richtig stehst.' };
  }

  /** What the learner should do next. */
  hint(): Hint | null {
    const { car, state, input } = this; const man = car.spec.drive === 'manual'; if (this.clutch) return this.clutch.hint(car, input); if (this.mission?.special === 'exam' || !this.opt.hints) return null;
    const v = Math.abs(car.v);
    if (this.tour >= 0) {
      const steps = this.tourSteps(); const st = steps[this.tour];
      if (st && v < 1) { if (st.done && this.time - this.tourT > 0.5) { this.tour++; this.tourT = this.time; this.sound.goodTone(); } return { ...st, step: `${this.tour + (st.done ? 0 : 1)} von ${steps.length}` }; }
      this.tour = -1; this.ui.toast('info', 'Alle Tasten stehen links', 'Mit Tab blendest du die Übersicht aus und ein.');
    }
    if (!state.belt) return { key: 'U', text: 'Anschnallen' };
    { const r = this.parkHint(); if (r) return r; if (this.parkBay && this.mission!.to[this.stage] === 'BAY' && this.bayPose().good) return null; }
    if (!car.running) { if (car.cranking > 0) return null; if (man && !car.autoClutch) return input.clutch < 0.6 ? { key: 'Umschalt links', text: 'Halten: Kupplung treten', sub: 'Nur mit getretener Kupplung lässt sich der Motor starten.' } : { key: 'T', text: 'Motor starten', sub: 'Die Kupplung weiter halten.' }; if (!man && car.spec.drive === 'auto' && car.selector !== 'P' && car.selector !== 'N') return car.brake < 0.15 ? { key: 'S', text: 'Bremse treten und halten', sub: 'Danach mit P die Parkstufe einlegen, dann starten.' } : { key: 'P', text: 'Parkstufe einlegen', sub: 'Die Bremse (S) weiter halten.' }; return { key: 'T', text: car.spec.drive === 'ev' ? 'Fahrbereitschaft einschalten' : 'Motor starten' }; }
    if ((this.dark > 0.33 || this.wet > 0.5) && !state.low) return { key: 'B', text: 'Abblendlicht einschalten' };
    if (this.wet > 0.4 && this.wiper === 0) return { key: 'O', text: 'Scheibenwischer einschalten' };
    if (!man && car.selector === 'R') return v > 0.5 ? { key: 'S', text: 'Halten: bremsen', sub: 'Du fährst rückwärts. Für vorwärts erst anhalten, dann F drücken.' } : { key: 'F', text: 'Wieder vorwärts fahren', sub: 'Rückwärtsgang ist drin. W fährt jetzt rückwärts.' };
    if (man && car.gear < 0) return v > 0.5 ? { key: 'S', text: 'Halten: bremsen', sub: 'Du fährst rückwärts. Für vorwärts anhalten, Umschalt links halten, dann 1.' } : { key: '1', text: 'Wieder vorwärts fahren', sub: 'Umschalt links halten, 1 drücken. W fährt jetzt rückwärts.' };
    if (v > 2) { if (car.handbrake) return { key: 'Leertaste', text: 'Handbremse lösen' }; if (man && !car.autoClutch && car.gear > 0 && input.clutch < 0.5 && (car.rpm < 1000 || (car.brake > 0.1 && car.rpm < 1300))) return { key: 'Umschalt links', text: 'Halten: Kupplung treten', sub: 'Sonst geht der Motor aus.' }; const r = this.roadHint(); if (r) return r; if (man && !car.autoClutch && car.gear > 0 && car.gear < car.spec.ratios.length && car.rpm > car.spec.redline * 0.62) return { key: String(car.gear + 1), text: `In den ${car.gear + 1}. Gang schalten`, sub: 'Vom Gas, Umschalt links halten, Zahl drücken, Umschalt loslassen.' }; if (man && car.gear > 1 && car.rpm < 1150 && input.clutch < 0.1) return { key: String(car.gear - 1), text: `Zurück in den ${car.gear - 1}. Gang`, sub: 'Umschalt links halten, Zahl drücken, Umschalt loslassen.' }; return null; }
    { const r = this.roadHint(); if (r && r.key !== 'A' && r.key !== 'D' && this.examiner!.time > 5 && !(man && car.gear === 0 && !r.text.startsWith('W'))) return r; }
    if (man) { if (car.gear === 0) return input.clutch < 0.6 && !car.autoClutch ? { key: 'Umschalt links', text: 'Halten: Kupplung treten', sub: 'Danach mit 1 den ersten Gang einlegen.' } : { key: '1', text: 'Ersten Gang einlegen', sub: 'Umschalt links dabei weiter halten.' }; if (car.handbrake) return { key: 'Leertaste', text: 'Handbremse lösen' }; if (input.clutch > 0.6) return { key: 'W', text: 'Halten: etwas Gas', sub: 'Dann Umschalt links loslassen, das Auto rollt an.' }; return this.examiner && this.examiner.time < 60 ? { key: 'W', text: 'Gas geben' } : null; }
    if (car.selector === 'P' || car.selector === 'N') return car.brake < 0.15 ? { key: 'S', text: 'Bremse treten und halten', sub: 'Erst mit getretener Bremse lässt sich ein Gang einlegen.' } : { key: 'F', text: 'Vorwärtsgang D einlegen', sub: 'Die Bremse (S) dabei weiter halten.' };
    if (car.handbrake) return { key: 'Leertaste', text: 'Parkbremse lösen' };
    return this.examiner && this.examiner.time < 40 ? { key: 'W', text: 'Losfahren' } : null;
  }

  // ------------------------------------------------------------------ frame
  update(dt: number) {
    this.frame++; this.time += dt; this.fps += (1 / Math.max(dt, 0.001) - this.fps) * 0.03;
    if (this.mode === 'drive' || this.mode === 'done') this.drive(dt); else if (this.mode === 'menu') { this.traffic?.step(Math.min(dt, 0.05)); this.show.step(dt); }
    this.picture(dt);
  }

  private drive(dt: number) {
    const { car, input, state, sound } = this; const traffic = this.traffic!; const ex = this.examiner!;
    input.step(dt, Math.abs(car.gear) === 1 && Math.abs(car.v) < 2.5);
    const px = car.x; const pz = car.z; const pa = car.a; const clutchWas = car.clutchPedal; const done = this.mode === 'done';
    car.autoClutch = this.opt.autoClutch && !this.clutch;
    car.step(dt, { gas: done ? 0 : input.gas, brake: done ? 0.6 : input.brake, clutch: done ? 1 : input.clutch, steer: done || this.clutch ? 0 : input.steer, analogSteer: input.analog });
    if (car.spec.drive === 'manual') { if (clutchWas < 0.5 && car.clutchPedal >= 0.5) sound.clutch(true); if (clutchWas > 0.15 && car.clutchPedal <= 0.15) sound.clutch(false); }
    this.collide(px, pz, pa, dt);
    Object.assign(this.player, { x: car.x, z: car.z, a: car.a, v: car.v, blink: state.hazard ? 0 : state.blink });
    traffic.step(Math.min(dt, 0.05));
    if (!done) { ex.step(dt); this.navi!.step(dt, ex.edge && !ex.junction ? ex.edge : ex.edge, ex.dir, ex.along, !!ex.junction || !this.net.locate(car.x, car.z, 8)); if (this.clutch) this.practise(dt, car.events.includes('stall'), car.events.includes('grind')); this.progress(dt); }
    for (const e of car.events) switch (e) {
      case 'stall': sound.stall(); this.jolt = 1; break; case 'grind': sound.grind(); break; case 'shift': sound.gear(car.spec.id === 'falke'); break; case 'clunk': sound.selector(); break; case 'autoshift': sound.autoshift(); break;
      case 'start': if (car.spec.drive === 'ev') sound.evStart(); break; case 'stop': if (car.spec.drive === 'ev') sound.evStop(); else sound.engineOff(); break; case 'startfail': this.ui.toast('info', 'Motor startet nur in P oder N'); break; case 'handbrake': sound.handbrake(car.handbrake, car.spec.drive !== 'manual'); break;
    }
    car.events.length = 0;
    // indicator cancels itself when the wheel comes back
    if (state.blink) { if (car.steer * state.blink > 0.12 && Math.abs(car.v) > 0.5) this.blinkTurned = 1; else if (this.blinkTurned && Math.abs(car.steer) < 0.03) { state.blink = 0; this.blinkTurned = 0; sound.switch(); } }
    const on = this.flash() && (state.blink !== 0 || state.hazard); if (on !== this.lastBlinkOn) { sound.tick(on); this.lastBlinkOn = on; }
    if (car.abs) { this.absT -= dt; if (this.absT < 0) { sound.abs(); this.absT = 0.07; } }
    if (!state.belt && car.running && Math.abs(car.v) > 2) { this.beltT -= dt; if (this.beltT < 0) { sound.beltWarn(); this.beltT = 0.9; } }
    for (const v of traffic.vehicles) if (v.kind === 'tram' && v.dwell > 0 && v.dwell < 2.05 && v.dwell + dt >= 2.05 && v.served) sound.tramDoors(v.x, v.z);
    const e = ex.edge; const lat = e ? e.center.project(car.x, car.z) : null;
    sound.outside = this.view === 'outside';
    sound.update({ rpm: car.rpm, load: car.load, on: car.running, v: car.v, slip: car.slip, spin: car.wheelspin * 0.7, brake: car.brake, wet: this.wet, x: car.x, z: car.z, a: car.a, lookA: car.a - this.lookYaw, traffic, horn: input.has('KeyH') && !done, rough: lat && e && Math.abs(lat.lat) > e.hw + 0.4 ? 0.7 : 0, cobble: !!e && (e.def.cls === 'tramstr' || e.def.cls === 'einbahn') });
  }

  flash() { return this.time % 0.74 < 0.38; }

  private box(): Box2 { const c = this.car; return { x: c.x, z: c.z, a: c.a, hl: c.spec.length / 2 - 0.05, hw: c.spec.width / 2 - 0.03 }; }
  private collide(px: number, pz: number, pa: number, dt: number) {
    const { car } = this; const b = this.box(); const ca = Math.cos(b.a); const sa = Math.sin(b.a);
    const inside = (x: number, z: number, r: number) => { const dx = x - b.x; const dz = z - b.z; const u = Math.abs(dx * ca + dz * sa) - b.hl; const w = Math.abs(-dx * sa + dz * ca) - b.hw; return Math.hypot(Math.max(u, 0), Math.max(w, 0)) < r && !(u > r || w > r); };
    let what: 'car' | 'thing' | null = null;
    const near = this.town.near(car.x, car.z);
    if (near.discs.some((d) => inside(d.x, d.z, d.r)) || near.boxes.some((q) => overlap(b, q))) what = 'thing';
    const test = (x: number, z: number, a: number, l: number, w: number) => Math.hypot(x - b.x, z - b.z) < l / 2 + b.hl + 0.5 && overlap(b, { x, z, a, hl: l / 2 - 0.08, hw: w / 2 - 0.06 });
    if (!what) for (const p of this.parked) if (test(p.x, p.z, p.a, SIZES[p.kind][0], SIZES[p.kind][1])) { what = 'car'; break; }
    let moving = 0;
    if (!what) for (const v of this.traffic!.vehicles) { if (v.kind === 'tram') { for (const d of [-10, 0, 10]) { const p = this.traffic!.ahead(v, d, 0, { x: 0, z: 0, a: 0 }); if (test(p.x, p.z, p.a, 10, 2.4)) { what = 'car'; moving = v.v; } } } else if (test(v.x, v.z, v.a, v.length, v.width)) { what = v.kind === 'bike' && Math.abs(car.v) > 1 ? 'car' : 'car'; moving = v.v; if (v.kind === 'bike' && Math.abs(car.v) > 2.5) this.hitPerson(); } if (what) break; }
    for (const p of this.traffic!.people) if (inside(p.x, p.z, 0.22)) { if (Math.abs(car.v) > 1.4) { this.hitPerson(); p.v = 0; } else if (Math.abs(car.v) > 0.1) { car.x = px; car.z = pz; car.a = pa; car.v = 0; } }
    if (what && !this.overlapping) {
      const v = Math.abs(car.v); car.x = px; car.z = pz; car.a = pa; car.v *= -0.18; car.yawRate = 0; this.jolt = clamp(v / 5, 0.2, 1.6);
      if (v > 0.35) { if (v > 2.2 || moving > 2) this.sound.crash(clamp((v + moving) / 9, 0.25, 1.2)); else this.sound.bump(0.9); if (this.mode === 'drive') { const id = what === 'car' && (v > 1.2 || moving > 1) ? 'unfall' : 'rempler'; this.examiner!.fault(id, `mit ${Math.round(v * 3.6)} km/h`); if (v > 8 && this.mission!.special !== 'free') this.end(false, 'Schwerer Unfall'); } }
    }
    if (what) { const o = this.box(); void o; this.overlapping = false; const b2 = this.box(); if (near.boxes.some((q) => overlap(b2, q))) this.overlapping = true; else for (const v of this.traffic!.vehicles) if (v.kind !== 'tram' && Math.hypot(v.x - b2.x, v.z - b2.z) < 9 && overlap(b2, { x: v.x, z: v.z, a: v.a, hl: v.length / 2 - 0.08, hw: v.width / 2 - 0.06 })) this.overlapping = true; } else this.overlapping = false;
    void dt;
  }
  private hitPerson() { if (this.mode !== 'drive') return; this.sound.bump(1); this.examiner!.fault('personenschaden'); this.end(false, 'Du hast eine Person angefahren'); }

  private progress(dt: number) {
    const { car, mission, spec } = this; const m = mission!; const navi = this.navi!; const ex = this.examiner!;
    if (m.special === 'exam') { if (ex.entries.some((e) => GRAVE.includes(e.id))) return this.end(false, 'Schwerer Fahrfehler'); if (ex.points > m.max) return this.end(false, 'Zu viele Fehlerpunkte'); }
    const code = m.to[this.stage];
    if (this.parkBay && code === 'BAY') {
      const { w, good, secured } = this.bayPose(); (this.bayMark.material as THREE.MeshBasicMaterial).color.set(good ? 0x35c464 : 0x2f7dff);
      if (good && Math.abs(car.v) < 0.05) { this.finishT += dt; if (this.finishT > 0.6 && !secured && this.finishT % 6 < 0.6 + dt && this.finishT % 6 >= 0.6) this.ui.toast('info', 'Steht gut! Jetzt sichern.', car.spec.drive === 'manual' ? 'Handbremse anziehen (Leertaste)' : 'P einlegen'); if (secured && this.finishT > 0.5) { this.note = `Abstand zur Mitte der Lücke: ${Math.round(Math.abs(w) * 100)} cm`; this.end(true, 'Eingeparkt'); } } else this.finishT = 0;
    } else if (navi.target && this.marker.visible) {
      const d = Math.hypot(car.x - this.marker.position.x, car.z - this.marker.position.z); const tg = navi.target;
      if (isBab(tg.edge)) { // nobody stops on a motorway: passing by is enough
        if (ex.edge === tg.edge && ex.along > tg.s) { this.sound.goodTone(); if (m.special === 'free') { this.ui.toast('good', 'Ziel erreicht', 'Mit M suchst du dir ein neues aus.'); this.setDestination(null); } else { this.stage++; if (this.stage >= m.to.length) this.end(true, 'Ziel erreicht'); else { this.ui.toast('good', 'Gut eingefädelt', 'Bleib rechts, überhole links. Die Ausfahrt kommt in knapp zwei Kilometern.'); this.nextTarget(); } } }
      } else
      if (d < 9 && Math.abs(car.v) < 0.15) { this.finishT += dt; if (this.finishT > 0.6) { this.finishT = 0; this.stage++; this.sound.say('n_ziel'); if (m.special === 'free') { this.ui.toast('good', 'Ziel erreicht', 'Mit M suchst du dir ein neues aus.'); this.sound.goodTone(); this.setDestination(null); } else if (this.stage >= m.to.length) this.end(true, 'Ziel erreicht'); else { this.ui.toast('good', `Ziel ${this.stage} von ${m.to.length} erreicht`, 'Weiter geht es zum nächsten Ziel.'); this.sound.goodTone(); this.nextTarget(); } } } else this.finishT = 0;
    }
    spec.t += dt;
    if (m.special === 'brake') this.brakeDrill(dt);
    if (m.special === 'ball') this.ballEvent(dt);
    if (m.special === 'ambulance') {
      const a = this.traffic!.vehicles.find((v) => v.siren);
      if (!this.wasSiren && ex.time > 9 && Math.abs(car.v) > 5 && !ex.junction && this.traffic!.callAmbulance()) { this.wasSiren = true; if (this.opt.coach) this.sound.say('c_rettung', true); this.ui.toast('info', 'Rettungswagen von hinten', 'Rechts heranfahren, langsam werden, vorbeilassen.'); }
      if (a && this.spec.step === 0) { const f = (a.x - car.x) * Math.cos(car.a) + (a.z - car.z) * Math.sin(car.a); if (f > 14) { this.spec.step = 1; this.ui.toast('good', 'Gut Platz gemacht'); if (this.opt.coach) this.sound.say('c_rettunggut'); } }
    }
  }

  /** The clutch lesson runs on one straight street that starts over near its end. */
  private practise(dt: number, stalled: boolean, grind: boolean) {
    const { car, clutch } = this; const s = parseSpot(this.net, this.mission!.from); const c = s.edge.center; const k = c.project(car.x, car.z); const along = s.dir === 1 ? k.s : c.length - k.s; const p = spotPose(s);
    if (along > c.length - 30 || Math.abs(k.lat) > s.edge.hw + 0.5 || Math.cos(p.a - car.a) < 0.5) { const straight = along > c.length - 30; car.x = p.x; car.z = p.z; car.a = p.a; car.steer = 0; if (!straight) car.v = 0; this.examiner!.edge = null; this.examiner!.junction = null; }
    // the car keeps its lane by itself, so that hands and head are free for the pedals
    const here = spotPose({ ...s, s: clamp(s.dir === 1 ? c.project(car.x, car.z).s : c.length - c.project(car.x, car.z).s, 1, c.length - 1) }); const q = Math.min(1, dt * 3) * Math.min(1, Math.abs(car.v)); car.a += wrap(here.a - car.a) * q; car.x += (here.x - car.x) * q; car.z += (here.z - car.z) * q;
    clutch!.step(dt, car, this.input, stalled, grind);
    if (clutch!.finished) { this.note = clutch!.stalls ? `Abgewürgt: ${clutch!.stalls}-mal. Mit jeder Übung wird es weniger.` : 'Kein einziges Mal abgewürgt. Stark!'; this.end(true, 'Du kannst jetzt schalten'); }
  }

  private brakeDrill(_dt: number) {
    const s = this.spec; const { car } = this; const kmh = car.v * 3.6;
    if (s.step === 0) { if (kmh > 45) { s.step = 1; s.t = -0.8 - this.raf() * 1.6; } } else if (s.step === 1) { if (kmh < 40) s.step = 0; else if (s.t > 0) { s.step = 2; s.t = 0; s.from = car.v; s.react = 0; s.bx = car.odometer; this.ui.big('BREMSEN!', 1100); this.sound.say('c_bremsen', true); this.sound.chime(); } } else if (s.step === 2) {
      if (!s.react && car.brake > 0.2) s.react = s.t;
      if (car.v < 0.1) { const d = car.odometer - s.bx; const ok = s.react > 0 && s.react < 1.1 && d < (s.from * 3.6) ** 2 / 100 + s.from * 1.1; const line = `Reaktion ${s.react.toFixed(2).replace('.', ',')} s · Anhalteweg ${d.toFixed(1).replace('.', ',')} m aus ${Math.round(s.from * 3.6)} km/h`; this.ui.toast(ok ? 'good' : 'info', ok ? `Gute Bremsung (${s.n + 1} von 3)` : 'Das geht schneller', line); if (ok) { s.n++; s.dists.push(d); if (this.opt.coach) this.sound.say('c_bremsgut'); } s.step = s.n >= 3 ? 9 : 0; if (s.n >= 3) { this.note = `Kürzester Anhalteweg: ${Math.min(...s.dists).toFixed(1).replace('.', ',')} m`; this.end(true, 'Drei gute Bremsungen'); } } else if (s.t > 5) { s.step = 0; this.ui.toast('info', 'Nicht gebremst', 'Auf Kommando voll auf die Bremse (S halten).'); }
    }
  }
  private ballEvent(dt: number) {
    const s = this.spec; const { car } = this; const ex = this.examiner!; const e = ex.edge;
    if (s.step === 0 && e?.def.school && !ex.junction && ex.along > 34 && ex.along < e.center.length - 60 && car.v > 4) {
      const S = ex.along + car.spec.length / 2 + clamp(car.v * 2.1, 14, 24); const at = ex.dir === 1 ? S : e.center.length - S; const side = ex.dir; const lat = e.outer - 1;
      const a = e.center.at(at, side * lat); const b = e.center.at(at, -side * lat); s.step = 1; s.t = 0; s.bx = a.x; s.bz = a.z; s.ba = Math.atan2(b.z - a.z, b.x - a.x); this.ball.visible = true; s.kid = null; s.from = at; s.n = side;
    } else if (s.step === 1) {
      const v = Math.max(1.2, 5 - s.t * 0.7); s.bx += Math.cos(s.ba) * v * dt; s.bz += Math.sin(s.ba) * v * dt; this.ball.position.set(s.bx, 0.14 + Math.abs(Math.sin(s.t * 5)) * 0.35 * Math.exp(-s.t), s.bz); this.ball.rotation.x += dt * 9;
      if (s.t > 1.0 && !s.kid) { const lat = e ? e.outer - 1 : 6; const ed = this.net.edges.find((q) => q.def.school)!; s.kid = this.traffic!.addRunner(new Path([ed.center.at(s.from, s.n * lat), ed.center.at(s.from, -s.n * lat)])); if (this.opt.coach) this.sound.say('c_kind', true); }
      if (s.t > 5.5) { s.step = 2; this.ball.visible = false; this.ui.toast('good', 'Gut reagiert', 'Rollt ein Ball auf die Straße, kommt meist ein Kind hinterher.'); if (this.opt.coach) this.sound.say('c_kindgut'); }
    }
  }

  end(passed: boolean, reason: string) {
    if (this.mode !== 'drive') return; const m = this.mission!; const ex = this.examiner!;
    const ok = passed && ex.points <= m.max; this.mode = 'done'; this.input.enabled = false;
    this.ui.finish({ mission: m, passed: ok, points: ex.points, entries: ex.entries, good: ex.good, km: this.car.odometer / 1000, seconds: ex.time, reason: passed && !ok ? 'Zu viele Fehlerpunkte' : reason, note: this.note });
    if (ok) this.sound.success(); else this.sound.fail(); if (this.opt.coach && m.special !== 'free') this.sound.say(ok ? (m.special === 'exam' ? 'c_bestanden' : 'c_gut') : 'c_durchgefallen');
  }

  // ------------------------------------------------------------------ picture
  private picture(dt: number) {
    const { car, hero, pit, camera, state, input } = this; const inside = this.mode !== 'menu' && this.view === 'inside';
    // springy body
    const b = this.bob; this.jolt = Math.max(0, this.jolt - dt * 3); const k = 70; const dmp = 9;
    b.vz += (clamp(car.accel, -9, 6) * 0.0045 * k - b.z * k - b.vz * dmp) * dt; b.z += b.vz * dt; b.vx += (clamp(car.lateral, -8, 8) * 0.0042 * k - b.x * k - b.vx * dmp) * dt; b.x += b.vx * dt;
    const shake = this.jolt * Math.sin(this.time * 60) * 0.012 + (car.running && car.spec.drive !== 'ev' ? Math.sin(this.time * car.rpm * 0.05) * 0.0006 * clamp(1.4 - car.rpm / 1500, 0, 1) : 0);
    hero.root.position.set(car.x, this.mode === 'menu' ? 0.12 : Math.abs(car.v) > 3 && this.examiner?.edge?.def.cls === 'tramstr' ? Math.sin(this.time * 47) * 0.0022 : 0, car.z); hero.root.rotation.set(b.z + shake, yawOf(car.a), b.x * 0.9, 'YXZ');
    hero.steer.forEach((s) => (s.rotation.y = -car.steer)); hero.wheels.forEach((w) => (w.rotation.x -= (car.v / car.spec.wheelR) * dt));
    hero.setInside(inside); pit.root.visible = inside;
    const fl = this.flash(); hero.setLights({ low: state.low, high: state.high, brake: car.brake > 0.05, reverse: car.reversing && car.running, left: fl && (state.blink === -1 || state.hazard), right: fl && (state.blink === 1 || state.hazard) });

    // moving parts of the cockpit
    if (inside) {
      if (hero.wheel) hero.wheel.rotation.z = -car.steer * car.spec.steerRatio * 0.62; pit.stalk.rotation.z = lerp(pit.stalk.rotation.z, state.blink * -0.16, Math.min(1, dt * 14));
      const man = car.spec.drive === 'manual'; if (man) { const g = car.gear; const col = g <= 0 ? (g < 0 ? -1.6 : 0) : Math.floor((g - 1) / 2) - 1; const row = g === 0 ? 0 : g < 0 ? -1 : g % 2 ? -1 : 1; pit.lever.rotation.z = lerp(pit.lever.rotation.z, -col * 0.17, Math.min(1, dt * 12)); pit.lever.rotation.x = lerp(pit.lever.rotation.x, row * 0.2, Math.min(1, dt * 12)); } else pit.lever.rotation.x = lerp(pit.lever.rotation.x, ('PRND'.indexOf(car.selector) - 1.5) * 0.12, Math.min(1, dt * 10));
      if (pit.pedals.clutch) pit.pedals.clutch.rotation.x = car.clutchPedal * 0.4; pit.pedals.brake.rotation.x = car.brake * 0.3; pit.pedals.gas.rotation.x = car.gas * 0.3;
      if (pit.handbrake) pit.handbrake.rotation.x = lerp(pit.handbrake.rotation.x, car.handbrake ? 0.42 : 0, Math.min(1, dt * 14));
      // wipers
      const rate = [0, 0.42, 0.85][this.wiper]; if (this.wiper || this.wipePh > 0) { const was = this.wipePh; this.wipePh += dt * (rate || 0.6) * (this.wiper === 1 && this.wipePh >= 1 ? 0 : 1.4); if (was === 0) this.sound.wiper(); if (this.wipePh >= 1) { this.wipePh = this.wiper === 1 ? this.wipePh : 0; if (this.wiper === 1) { this.wipePh += dt * 0.45; if (this.wipePh > 1.5) this.wipePh = 0; } } }
      const w = this.wipePh > 0 && this.wipePh < 1 ? Math.sin(this.wipePh * Math.PI) : 0; pit.wipers.forEach((q) => (q.rotation.z = -w * 1.85));
      const u = this.wsMat.uniforms; u.time.value = this.time; u.wet.value = this.wet; u.dark.value = this.dark; if (w > 0.5) u.since.value = 0; else u.since.value += dt;
      if (this.frame % 2 === 0) { const cc = this.clusterC; drawCluster(cc.getContext('2d')!, cc.width, cc.height, pit.theme, { car, state, flash: fl, limit: this.examiner?.limit ?? 0, dist: 0, clock: this.clock(), temp: this.wet ? 9 : this.dark > 0.5 ? 12 : 21 }); this.clusterT.needsUpdate = true; }
      if (this.frame % 5 === 0 && this.navi) { const sc = this.screenC; drawNavi(sc.getContext('2d')!, sc.width, sc.height, this.net, this.navi, car, this.examiner!.limit, this.dark > 0.4, this.zoom, this.dark > 0.4 ? '#5a9bff' : '#4b8ff5'); this.screenT.needsUpdate = true; }
    }

    // camera
    hero.root.updateMatrixWorld(true);
    if (this.mode === 'menu') {
      const wide = innerWidth > 900; const r0 = car.spec.length * 2.1; const R = Math.hypot(r0, 1.28) * this.show.zoom; const el = Math.max(Math.atan2(1.28, r0) + this.show.tilt, Math.asin(-0.4 / R)); const r = R * Math.cos(el); const h = 0.72 + R * Math.sin(el); const o = this.show.yaw; camera.fov = 38; const tx = car.x; const tz = car.z; camera.position.set(tx + Math.cos(o) * r, h, tz + Math.sin(o) * r); camera.up.set(0, 1, 0); camera.lookAt(tx, 0.72, tz); if (wide) camera.setViewOffset(innerWidth, innerHeight, 0, innerHeight * 0.04, innerWidth, innerHeight); camera.near = 0.2; camera.updateProjectionMatrix();
    } else if (inside) {
      if (camera.view?.enabled) camera.clearViewOffset(); let y = 0; let p = -0.075; let f = 68;
      if (input.has('KeyJ')) { y = 1.12; p = -0.1; } else if (input.has('KeyL')) { y = -1.2; p = -0.1; } else if (input.has('KeyK')) { y = car.reversing || true ? -2.62 : 0; p = -0.08; } else if (input.has('KeyI')) { y = -0.5; p = 0.13; f = 38; }
      const s = Math.min(1, dt * 9); this.lookYaw += (y + input.mouseYaw - this.lookYaw) * (input.dragging ? 1 : s); this.lookPitch += (p + input.mousePitch - this.lookPitch) * (input.dragging ? 1 : s); this.fov += (f - this.fov) * s;
      if (this.lookYaw > 0.75) state.lookL = 0; if (this.lookYaw < -0.8) state.lookR = 0;
      const lean = Math.max(0, Math.abs(this.lookYaw) - 1.6) * 0.14; const e = pit.eye; const head = new THREE.Vector3(e.x + lean * 1.2 - b.x * 0.35, e.y + shake * 0.4 - b.z * 0.1, e.z - b.z * 0.55); camera.position.copy(head.applyMatrix4(hero.root.matrixWorld));
      camera.quaternion.copy(hero.root.quaternion).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(this.lookPitch - b.z * 0.4, this.lookYaw, 0, 'YXZ'))); camera.fov = innerWidth < innerHeight ? this.fov * 1.25 : this.fov; camera.near = 0.03; camera.updateProjectionMatrix();
    } else {
      if (camera.view?.enabled) camera.clearViewOffset(); const y = car.a + Math.PI - input.mouseYaw + (input.has('KeyJ') ? 1.4 : input.has('KeyL') ? -1.4 : input.has('KeyK') ? Math.PI : 0); const d = car.spec.length * 1.5; camera.position.set(car.x + Math.cos(y) * d, 2.5 + car.spec.height * 0.3, car.z + Math.sin(y) * d); camera.lookAt(car.x, 1.1, car.z); camera.fov = 55; camera.near = 0.1; camera.updateProjectionMatrix();
    }
    this.sky.follow(hero.root.position); this.sky.dome.material.uniforms.time.value = this.time;
    this.fleet.update(this.traffic, this.parked, camera.position, this.time, this.dark, this.wet);
    if (this.traffic) { const t = Math.floor(this.traffic.signals.time * 4); if (t !== this.sigT) { this.sigT = t; this.town.updateSignals(this.traffic.signals); } }
    if (this.marker.visible) { const pin = this.marker.getObjectByName('pin')!; pin.position.y = 4.6 + Math.sin(this.time * 3) * 0.25; pin.rotation.y = this.time * 1.4; }
    this.rain.mesh.position.set(camera.position.x, 0, camera.position.z); const rm = this.rain.mesh.material as THREE.ShaderMaterial; rm.uniforms.time.value = this.time; rm.uniforms.op.value = 0.34 * this.wet * (1 - this.dark * 0.6); rm.uniforms.vel.value.set(Math.cos(car.a) * car.v, 0, Math.sin(car.a) * car.v);
    // headlights and street lamps
    const lit = state.low && this.mode !== 'menu'; this.spot.intensity = lit ? (state.high ? 1500 : 560) * clamp(this.dark * 1.3, 0.05, 1) : 0; this.spot.angle = state.high ? 0.5 : 0.62;
    const fx = Math.cos(car.a); const fz = Math.sin(car.a); this.spot.position.set(car.x + fx * 1.9, 0.75, car.z + fz * 1.9); this.spot.target.position.set(car.x + fx * 20 - fz * 0.8, state.high ? 0.7 : -0.6, car.z + fz * 20 + fx * 0.8);
    if (this.frame % 10 === 0) { const l = this.dark > 0.4 ? [...this.town.lamps].sort((p, q) => (p.x - car.x - fx * 8) ** 2 + (p.z - car.z - fz * 8) ** 2 - (q.x - car.x - fx * 8) ** 2 - (q.z - car.z - fz * 8) ** 2) : []; this.lampsL.forEach((q, i) => { if (l[i]) { q.position.copy(l[i]); q.position.y -= 0.4; q.intensity = 90 * this.dark; } else q.intensity = 0; }); }

    if (inside) this.mirrors();
    const undo = this.opt.quality === 2 ? null : this.cull(this.opt.quality ? 480 : 260); this.renderer.shadowMap.autoUpdate = true; this.renderer.render(this.scene, camera); undo?.();
  }

  /** Hides town chunks beyond `far` metres; returns a function that shows them again. */
  private cull(far: number): () => void {
    const c = new THREE.Vector3(); const off: THREE.Object3D[] = [];
    this.town.group.traverse((o) => { const g = (o as THREE.Mesh).geometry; if (!g || !o.visible || o.name === 'grass' || (o as THREE.InstancedMesh).isInstancedMesh) return; if (!g.boundingSphere) g.computeBoundingSphere(); c.copy(g.boundingSphere!.center).applyMatrix4(o.matrixWorld); if (Math.hypot(c.x - this.car.x, c.z - this.car.z) - g.boundingSphere!.radius > far) { o.visible = false; off.push(o); } });
    return () => { for (const o of off) o.visible = true; };
  }
  private mirrors() {
    const { pit, hero, renderer } = this; const list = [pit.mirrors.inner, pit.mirrors.left, pit.mirrors.right]; const vis = list.map((m, i) => { const p = m.getWorldPosition(new THREE.Vector3()).project(this.camera); return p.z < 1 && Math.abs(p.x) < 1.15 && Math.abs(p.y) < 1.15 ? i : -1; }).filter((i) => i >= 0);
    if (!vis.length || (this.opt.quality === 0 && this.frame % 2)) return;
    const i = vis[this.mi++ % vis.length]; const m = list[i]; const c = this.mcam; const s = i === 0 ? 0 : i === 1 ? -1 : 1;
    m.getWorldPosition(c.position); if (i === 0) c.position.y += 0; c.quaternion.copy(hero.root.quaternion).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(i === 0 ? -0.035 : -0.075, Math.PI + s * 0.2 + (i === 0 ? 0.0 : 0), 0, 'YXZ')));
    const rt = this.rts[i]; c.aspect = rt.width / rt.height; c.fov = i === 0 ? 13.5 : 25; c.updateProjectionMatrix(); c.layers.set(0);
    const undo = this.cull(this.opt.quality === 2 ? 320 : 170); renderer.shadowMap.autoUpdate = false; renderer.setRenderTarget(rt); renderer.render(this.scene, c); renderer.setRenderTarget(null); undo();
  }
  private clock() { const h = this.dark > 0.7 ? 22 : this.dark > 0.2 ? 19 : 10; const t = h * 60 + 12 + Math.floor((this.examiner?.time ?? 0) / 60); return `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; }
}
void approach;
