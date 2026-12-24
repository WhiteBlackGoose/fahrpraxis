/** Everything you hear. All effects are synthesised; only the spoken lines are files (public/voice). */
import type { CarSpec } from '../sim/cars';
import { clamp } from '../sim/path';
import type { Traffic, Vehicle } from '../sim/traffic';
import workletUrl from './engine.worklet.js?url';

export interface Mix { master: number; engine: number; world: number; voice: number }
interface Loop { gain: GainNode; filter?: BiquadFilterNode }
interface Voice3 { gain: GainNode; pan: PannerNode; filter: BiquadFilterNode; osc: OscillatorNode; sub: GainNode; owner: Vehicle | null }

export class Sound {
  ctx: AudioContext | null = null;
  mix: Mix = { master: 0.9, engine: 0.8, world: 0.8, voice: 1 };
  private out!: GainNode; private eng!: GainNode; private world!: GainNode; private fx!: GainNode; private voice!: GainNode; /** relay clicks: past the compressor, so the engine cannot mask them */ private relay!: GainNode;
  private noise!: AudioBuffer;
  private engine: AudioWorkletNode | null = null; private engFilter: BiquadFilterNode | null = null;
  private loops: Record<string, Loop> = {};
  private cars: Voice3[] = [];
  private siren: { gain: GainNode; pan: PannerNode } | null = null;
  private horn: GainNode | null = null;
  private buffers = new Map<string, Promise<AudioBuffer | null>>();
  private queue: string[] = []; private speaking = false; private current: AudioBufferSourceNode | null = null;
  private spec: CarSpec | null = null;
  outside = false;

  /** Call from a click: browsers only start audio after a gesture. */
  async start() {
    if (this.ctx) { await this.ctx.resume(); return; }
    const c = (this.ctx = new AudioContext({ latencyHint: 'interactive' }));
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.connect(c.destination);
    const g = (v: number, to: AudioNode) => { const n = c.createGain(); n.gain.value = v; n.connect(to); return n; };
    this.out = g(this.mix.master, comp); this.eng = g(this.mix.engine, this.out); this.world = g(this.mix.world, this.out); this.fx = g(0.8, this.out); this.voice = g(this.mix.voice, this.out); this.relay = g(this.mix.master * 1.8, c.destination);
    const n = c.sampleRate * 3; this.noise = c.createBuffer(1, n, c.sampleRate); const d = this.noise.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const loop = (name: string, type: BiquadFilterType, f: number, q: number, to: AudioNode) => { const s = c.createBufferSource(); s.buffer = this.noise; s.loop = true; s.loopStart = Math.random(); const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const gn = g(0, to); s.connect(fl).connect(gn); s.start(0, Math.random() * 2); this.loops[name] = { gain: gn, filter: fl }; };
    loop('tyre', 'lowpass', 220, 0.6, this.eng); loop('wind', 'bandpass', 600, 0.4, this.eng); loop('rain', 'highpass', 1800, 0.3, this.world); loop('rainroof', 'bandpass', 420, 0.8, this.world); loop('spray', 'bandpass', 2600, 0.5, this.eng); loop('city', 'lowpass', 260, 0.4, this.world); loop('skid', 'bandpass', 950, 7, this.eng); loop('brake', 'bandpass', 2300, 14, this.eng); loop('rumble', 'lowpass', 90, 1, this.eng);
    for (let i = 0; i < 7; i++) {
      const pan = c.createPanner(); pan.panningModel = 'equalpower'; pan.distanceModel = 'inverse'; pan.refDistance = 4; pan.rolloffFactor = 1.5; pan.connect(this.world);
      const gain = g(0, pan); const s = c.createBufferSource(); s.buffer = this.noise; s.loop = true; const filter = c.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 400; s.connect(filter).connect(gain); s.start(0, Math.random() * 2);
      const osc = c.createOscillator(); osc.type = 'sawtooth'; const sub = g(0.12, filter); osc.connect(sub); osc.start();
      this.cars.push({ gain, pan, filter, osc, sub, owner: null });
    }
    { const pan = c.createPanner(); pan.refDistance = 9; pan.rolloffFactor = 1; pan.connect(this.world); const gain = g(0, pan); const o = c.createOscillator(); o.type = 'square'; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1500; o.connect(f).connect(gain); o.start(); this.siren = { gain, pan }; const t0 = c.currentTime; for (let i = 0; i < 1500; i++) o.frequency.setValueAtTime(i % 2 ? 580 : 435, t0 + i * 0.7); }
    this.horn = g(0, this.fx); for (const f of [415, 520]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; const l = c.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = 1900; o.connect(l).connect(this.horn); o.start(); }
    await c.audioWorklet.addModule(workletUrl);
    if (this.spec) this.setCar(this.spec);
    for (const k of ['c_hallo', 'n_start']) void this.load(k);
  }

  setMix(m: Partial<Mix>) { Object.assign(this.mix, m); if (!this.ctx) return; this.out.gain.value = this.mix.master; this.relay.gain.value = this.mix.master * 1.8; this.eng.gain.value = this.mix.engine; this.world.gain.value = this.mix.world; this.voice.gain.value = this.mix.voice; }

  setCar(spec: CarSpec) {
    this.spec = spec;
    if (!this.ctx) return;
    this.engine?.disconnect(); this.engFilter?.disconnect();
    try {
      this.engine = new AudioWorkletNode(this.ctx, 'engine', { outputChannelCount: [1], processorOptions: { cylinders: spec.cylinders || 1, kind: spec.drive === 'ev' ? 'ev' : spec.fuel === 'Diesel' ? 'diesel' : 'petrol', sport: spec.id === 'falke' || spec.id === 'albatros' } });
    } catch { this.engine = null; return; }
    this.engFilter = this.ctx.createBiquadFilter(); this.engFilter.type = 'lowpass'; this.engFilter.frequency.value = 1500;
    this.engine.connect(this.engFilter).connect(this.eng);
  }

  update(o: { rpm: number; load: number; on: boolean; v: number; slip: number; spin: number; brake: number; wet: number; x: number; z: number; a: number; lookA: number; traffic: Traffic | null; horn: boolean; rough: number; cobble: boolean }) {
    const c = this.ctx; if (!c || c.state !== 'running') return;
    const t = c.currentTime; const set = (p: AudioParam | undefined, v: number, k = 0.05) => p?.setTargetAtTime(v, t, k);
    const P = this.engine?.parameters;
    set(P?.get('rpm'), o.rpm, 0.02); set(P?.get('load'), o.load, 0.03); set(P?.get('on'), o.on || o.rpm > 60 ? 1 : 0, 0.05); set(P?.get('speed'), Math.abs(o.v), 0.05);
    set(this.engFilter?.frequency, this.outside ? 5200 : 1900 + 1700 * Math.max(0, o.load) + o.rpm * 0.12);
    const v = Math.abs(o.v); const L = this.loops; const inside = this.outside ? 1.6 : 1;
    set(L.tyre.gain.gain, clamp(v / 30, 0, 1) ** 1.2 * 0.5 * inside * (o.cobble ? 1.7 : 1)); set(L.tyre.filter!.frequency, 160 + v * 12 + (o.cobble ? 120 : 0));
    set(L.rumble.gain.gain, o.cobble ? clamp(v / 9, 0, 1) * 0.55 : o.rough * clamp(v / 4, 0, 1) * 0.9);
    set(L.wind.gain.gain, (v / 38) ** 2 * 0.35); set(L.wind.filter!.frequency, 350 + v * 22); set(L.spray.gain.gain, o.wet * clamp(v / 22, 0, 1) * 0.12);
    set(L.rain.gain.gain, o.wet * (this.outside ? 0.11 : 0.035), 0.4); set(L.rainroof.gain.gain, this.outside ? 0 : o.wet * 0.16, 0.4); set(L.city.gain.gain, 0.07, 0.5);
    const sk = Math.max(o.slip, o.spin); set(L.skid.gain.gain, sk * clamp(v / 4 + o.spin, 0, 1) * 0.55 * (1 - o.wet * 0.7), 0.03); set(L.skid.filter!.frequency, 780 + v * 14 + sk * 160);
    set(L.brake.gain.gain, o.brake > 0.15 && v > 0.3 && v < 3.5 ? o.brake * 0.035 : 0, 0.06);
    set(this.horn!.gain, o.horn ? 0.22 : 0, 0.012);
    const li = c.listener; const fx = Math.cos(o.lookA); const fz = Math.sin(o.lookA);
    if (li.forwardX) { li.positionX.value = o.x; li.positionZ.value = o.z; li.positionY.value = 1.2; li.forwardX.value = fx; li.forwardZ.value = fz; li.forwardY.value = 0; li.upX.value = 0; li.upY.value = 1; li.upZ.value = 0; } else { li.setPosition(o.x, 1.2, o.z); li.setOrientation(fx, 0, fz, 0, 1, 0); }
    // nearest vehicles get a voice
    const near = o.traffic ? o.traffic.vehicles.filter((q) => q.kind !== 'bike').map((q) => ({ q, d: Math.hypot(q.x - o.x, q.z - o.z) })).filter((q) => q.d < 75).sort((a, b) => a.d - b.d).slice(0, this.cars.length) : [];
    const wanted = new Set(near.map((q) => q.q));
    for (const s of this.cars) if (s.owner && !wanted.has(s.owner)) { s.owner = null; set(s.gain.gain, 0, 0.1); }
    for (const { q } of near) {
      let s = this.cars.find((k) => k.owner === q); if (!s) { s = this.cars.find((k) => !k.owner); if (!s) continue; s.owner = q; }
      const ev = q.kind === 'kolibri' || q.kind === 'albatros'; const big = q.kind === 'bus' || q.kind === 'truck'; const tram = q.kind === 'tram';
      s.pan.positionX.value = q.x; s.pan.positionZ.value = q.z; s.pan.positionY.value = 0.6;
      set(s.gain.gain, (0.1 + q.v * 0.045 + (big ? 0.12 : 0) + (tram ? q.v * 0.05 : 0)) * (this.outside ? 1.5 : 0.8), 0.12); set(s.filter.frequency, (tram ? 220 : 260) + q.v * (tram ? 60 : 45), 0.1); set(s.sub.gain, ev || tram ? 0.01 : big ? 0.5 : 0.28); set(s.osc.frequency, tram ? 60 + q.v * 22 : (big ? 24 : 32) + ((q.v * 9) % 60) + q.acc * 3, 0.1);
      if (q.honk > 0.98) { q.honk = 0.97; this.beepAt(q.x, q.z, tram); }
    }
    const amb = o.traffic?.vehicles.find((q) => q.siren); if (this.siren) { set(this.siren.gain.gain, amb ? 0.35 : 0, 0.1); if (amb) { this.siren.pan.positionX.value = amb.x; this.siren.pan.positionZ.value = amb.z; } }
    if (o.v < 25 && Math.random() < 0.0022 && !o.wet) this.bird(o.x + Math.random() * 30 - 15, o.z + Math.random() * 30 - 15);
  }
  silence() { for (const l of Object.values(this.loops)) l.gain.gain.value = 0; for (const s of this.cars) { s.gain.gain.value = 0; s.owner = null; } if (this.siren) this.siren.gain.gain.value = 0; if (this.horn) this.horn.gain.value = 0; this.engine?.parameters.get('on')!.setValueAtTime(0, this.ctx!.currentTime); this.engine?.parameters.get('rpm')!.setValueAtTime(0, this.ctx!.currentTime); }

  // ------------------------------------------------------------ one-shots
  private tone(f0: number, f1: number, dur: number, vol: number, type: OscillatorType = 'sine', at = 0, to: AudioNode = this.fx) { const c = this.ctx; if (!c) return; const t = c.currentTime + at; const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur); const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g).connect(to); o.start(t); o.stop(t + dur + 0.02); }
  private burst(f: number, q: number, dur: number, vol: number, at = 0, type: BiquadFilterType = 'bandpass', to: AudioNode = this.fx) { const c = this.ctx; if (!c) return; const t = c.currentTime + at; const s = c.createBufferSource(); s.buffer = this.noise; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(fl).connect(g).connect(to); s.start(t, Math.random() * 2); s.stop(t + dur + 0.02); }
  /** Indicator relay: a high "tick" when the lamp lights, a lower "tock" when it goes out. */
  tick(on: boolean) { const to = this.relay; this.burst(on ? 2400 : 1600, 2.5, 0.05, 1.5, 0, 'bandpass', to); this.tone(on ? 1150 : 760, on ? 850 : 560, 0.045, 0.34, 'triangle', 0, to); this.tone(on ? 330 : 250, 180, 0.04, 0.22, 'sine', 0, to); }
  gear(sport: boolean) { this.burst(320, 1.4, 0.07, 0.9); this.tone(150, 70, 0.08, 0.5, 'triangle'); this.burst(1700, 3, 0.03, sport ? 0.5 : 0.25, 0.055); this.tone(sport ? 260 : 190, 90, 0.06, 0.4, 'triangle', 0.06); }
  clutch(down: boolean) { this.burst(down ? 260 : 340, 1, down ? 0.09 : 0.06, 0.22); if (!down) this.tone(95, 60, 0.05, 0.12); }
  grind() { const c = this.ctx; if (!c) return; for (let i = 0; i < 16; i++) { this.burst(1500 + (i % 3) * 420, 7, 0.03, 0.75, i * 0.028); this.tone(210 + (i % 2) * 40, 160, 0.026, 0.2, 'sawtooth', i * 0.028); } }
  selector() { this.burst(900, 2, 0.03, 0.4); this.tone(210, 120, 0.05, 0.3, 'triangle', 0.02); }
  autoshift() { this.tone(70, 48, 0.09, 0.14); }
  starter(ok: boolean) { for (let i = 0; i < 9; i++) { this.tone(118 + (i % 2) * 12, 84, 0.085, 0.28, 'sawtooth', i * 0.09); this.burst(700, 1.4, 0.07, 0.22, i * 0.09); } if (ok) this.tone(60, 130, 0.35, 0.35, 'sawtooth', 0.82); }
  evStart() { [523, 659, 988].forEach((f, i) => this.tone(f, f, 0.5, 0.12, 'sine', i * 0.12)); }
  evStop() { [988, 659, 440].forEach((f, i) => this.tone(f, f, 0.4, 0.09, 'sine', i * 0.1)); }
  engineOff() { this.tone(80, 28, 0.4, 0.4, 'triangle'); this.burst(120, 1, 0.3, 0.4); }
  stall() { for (let i = 0; i < 4; i++) { this.tone(70 - i * 8, 30, 0.1, 0.7, 'triangle', i * 0.095); this.burst(130, 1.2, 0.09, 0.8, i * 0.095); } }
  handbrake(on: boolean, electric: boolean) { if (electric) { this.tone(on ? 190 : 260, on ? 260 : 170, 0.55, 0.09, 'sawtooth'); return; } if (on) for (let i = 0; i < 7; i++) this.burst(2300 + i * 90, 6, 0.018, 0.65, i * 0.04); else { this.burst(1500, 3, 0.025, 0.6); this.burst(300, 1.5, 0.08, 0.6, 0.07); } }
  belt(on: boolean) { this.burst(1100, 1.2, 0.25, 0.1); this.burst(2900, 4, 0.03, 0.7, on ? 0.27 : 0); this.tone(900, 500, 0.025, 0.2, 'square', on ? 0.27 : 0); }
  switch() { this.burst(1800, 4, 0.02, 0.4); }
  chime() { this.tone(880, 880, 0.4, 0.14); this.tone(660, 660, 0.5, 0.12, 'sine', 0.2); }
  beltWarn() { this.tone(1050, 1050, 0.13, 0.13, 'triangle'); }
  faultTone(heavy: boolean) { if (heavy) { this.tone(330, 320, 0.22, 0.3, 'square'); this.tone(220, 210, 0.4, 0.3, 'square', 0.2); } else this.tone(440, 330, 0.28, 0.26, 'triangle'); }
  goodTone() { this.tone(659, 659, 0.16, 0.14); this.tone(988, 988, 0.3, 0.14, 'sine', 0.1); }
  success() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, f, 0.5, 0.18, 'triangle', i * 0.13)); }
  fail() { [392, 349, 294].forEach((f, i) => this.tone(f, f * 0.98, 0.45, 0.2, 'triangle', i * 0.2)); }
  crash(k: number) { this.burst(180, 0.7, 0.4, 1.2 * k, 0, 'lowpass'); this.burst(2400, 0.7, 0.5, 0.8 * k, 0.02); this.tone(95, 35, 0.35, 1 * k, 'triangle'); if (k > 0.5) for (let i = 0; i < 12; i++) this.tone(2500 + Math.random() * 3500, 2000, 0.12, 0.05, 'sine', 0.06 + Math.random() * 0.4); }
  bump(k: number) { this.tone(75, 40, 0.12, 0.7 * k, 'triangle'); this.burst(200, 1, 0.08, 0.6 * k, 0, 'lowpass'); }
  abs() { this.tone(48, 40, 0.035, 0.6, 'square'); }
  wiper() { this.burst(520, 1.6, 0.45, 0.13); this.tone(120, 95, 0.4, 0.03, 'sawtooth'); }
  click() { this.tone(1400, 1100, 0.03, 0.08, 'triangle'); }
  private place(x: number, z: number) { const c = this.ctx!; const p = c.createPanner(); p.refDistance = 7; p.positionX.value = x; p.positionZ.value = z; p.connect(this.world); return p; }
  private beepAt(x: number, z: number, tram: boolean) { const p = this.place(x, z); if (tram) for (let i = 0; i < 4; i++) { this.tone(1480, 1470, 0.5, 0.5, 'sine', i * 0.17, p); this.tone(2950, 2940, 0.25, 0.2, 'sine', i * 0.17, p); } else { this.tone(405, 405, 0.55, 0.45, 'sawtooth', 0, p); this.tone(505, 505, 0.55, 0.35, 'sawtooth', 0, p); } }
  tramDoors(x: number, z: number) { const p = this.place(x, z); for (let i = 0; i < 3; i++) this.tone(1100, 1100, 0.12, 0.2, 'sine', i * 0.24, p); this.burst(900, 0.8, 0.5, 0.25, 0.7, 'bandpass', p); }
  private bird(x: number, z: number) { const p = this.place(x, z); const f = 2600 + Math.random() * 1600; const n = 2 + Math.floor(Math.random() * 5); for (let i = 0; i < n; i++) this.tone(f * (1 + Math.random() * 0.2), f * (0.8 + Math.random() * 0.5), 0.07 + Math.random() * 0.06, 0.14, 'sine', i * 0.13, p); }

  // ------------------------------------------------------------ speech
  private load(id: string) { let b = this.buffers.get(id); if (!b) { b = fetch(`${import.meta.env.BASE_URL}voice/${id}.mp3`).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status))))).then((a) => this.ctx!.decodeAudioData(a)).catch(() => null); this.buffers.set(id, b); } return b; }
  say(id: string, urgent = false) { if (!this.ctx || this.mix.voice <= 0) return; if (urgent) { this.queue.length = 0; this.current?.stop(); } if (this.queue.includes(id) || this.queue.length > 2) return; this.queue.push(id); void this.pump(); }
  private async pump() {
    if (this.speaking) return; this.speaking = true;
    while (this.queue.length) {
      const id = this.queue.shift()!; const b = await this.load(id); if (!b) continue;
      const c = this.ctx!; this.eng.gain.setTargetAtTime(this.mix.engine * 0.5, c.currentTime, 0.1); this.world.gain.setTargetAtTime(this.mix.world * 0.5, c.currentTime, 0.1);
      await new Promise<void>((done) => { const s = c.createBufferSource(); s.buffer = b; s.connect(this.voice); s.onended = () => done(); s.start(); this.current = s; });
      this.current = null; this.eng.gain.setTargetAtTime(this.mix.engine, c.currentTime, 0.25); this.world.gain.setTargetAtTime(this.mix.world, c.currentTime, 0.25);
    }
    this.speaking = false;
  }
  hush() { this.queue.length = 0; this.current?.stop(); }
}
