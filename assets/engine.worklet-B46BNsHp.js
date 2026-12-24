// Combustion engine and electric motor synthesis, sample by sample.
class Engine extends AudioWorkletProcessor {
  static get parameterDescriptors() {
    return ['rpm', 'load', 'on', 'speed'].map((name) => ({ name, defaultValue: 0, minValue: -1, maxValue: 20000, automationRate: 'k-rate' }));
  }
  constructor(o) {
    super();
    const p = o.processorOptions;
    this.cyl = p.cylinders; this.kind = p.kind; this.sport = p.sport;
    this.ph = 0; this.r = 0; this.l = 0; this.o = 0; this.s = 0;
    this.f = Array.from({ length: 4 }, () => [0, 0]);
    this.lp = 0; this.lp2 = 0; this.n = 0; this.e = [0, 0, 0, 0, 0]; this.jit = 1; this.seed = 1;
  }
  noise() { this.seed = (this.seed * 16807) % 2147483647; return this.seed / 1073741823.5 - 1; }
  res(i, x, f, q) { // state variable band-pass
    const s = this.f[i]; const g = 2 * Math.sin((Math.PI * Math.min(f, 7000)) / sampleRate); s[0] += g * s[1]; s[1] += g * (x - s[0] - s[1] / q); return s[1];
  }
  process(_, out, P) {
    const y = out[0][0]; const N = y.length;
    const rpm = P.rpm[0]; const load = P.load[0]; const on = P.on[0]; const speed = P.speed[0];
    for (let i = 0; i < N; i++) {
      this.r += (rpm - this.r) * 0.0012; this.l += (load - this.l) * 0.0009; this.o += (on - this.o) * 0.0006; this.s += (speed - this.s) * 0.0006;
      const hz = this.r / 60;
      let v = 0;
      if (this.kind === 'ev') {
        const L = Math.abs(this.l); const amp = this.o * (0.02 + L * 0.09) * Math.min(1, hz / 12);
        const k = [6, 12, 18, 24, 33]; const w = this.sport ? [0.8, 0.5, 0.3, 0.1, 0.06] : [0.5, 0.7, 0.2, 0.2, 0.08];
        for (let j = 0; j < 5; j++) { this.e[j] = (this.e[j] + (hz * k[j]) / sampleRate) % 1; v += Math.sin(this.e[j] * 6.28318) * w[j]; }
        v *= amp * Math.min(1, 9000 / (this.r + 3000));
        this.ph = (this.ph + (110 + this.s * 9) / sampleRate) % 1; // pedestrian warning hum
        const avas = this.o * Math.max(0, 1 - this.s / 8) * Math.min(1, this.s / 0.6 + 0.12) * 0.035;
        v += avas * (Math.sin(this.ph * 6.28318) + 0.6 * Math.sin(this.ph * 9.42478 * 2) + 0.35 * Math.sin(this.ph * 6.28318 * 4));
        this.n = this.n * 0.98 + this.noise() * 0.02; v += this.n * amp * 0.6;
      } else {
        const prev = this.ph; this.ph += hz / 2 / sampleRate; if (this.ph >= 1) this.ph -= 1;
        const c = this.ph * this.cyl; const idx = Math.floor(c); const t = c - idx;
        if (Math.floor(prev * this.cyl) !== idx) this.jit = 0.86 + 0.14 * (this.noise() + 1) + (this.cyl === 3 && idx === 0 ? 0.25 : 0) + (idx % 2 ? 0 : 0.12);
        const power = (0.22 + 0.78 * Math.max(0, this.l)) * this.o;
        const sharp = 5 + 9 * Math.max(0, this.l) + (this.kind === 'diesel' ? 8 : 0);
        const pulse = (Math.exp(-t * sharp) * (1 - Math.exp(-t * 60)) * 1.6 - 0.18) * this.jit;
        const nz = this.noise();
        let x = pulse * power + nz * 0.05 * power * Math.exp(-t * 4);
        const rev = Math.min(1, this.r / 6500);
        let m = this.res(0, x, 95 + 40 * rev, 2.2) * 1.3 + this.res(1, x, 210 + 150 * rev, 2.6) * 0.8 + this.res(2, x, 520 + 420 * rev, 2.2) * (0.22 + 0.5 * this.l * (this.sport ? 1.3 : 0.7));
        if (this.kind === 'diesel') { const knock = Math.exp(-t * 26) * nz * this.jit; m += this.res(3, knock * this.o, 1750, 3) * (0.16 + 0.12 * (1 - rev)); } else m += this.res(3, nz * this.o * this.l * rev, 1300 + 900 * rev, 1.2) * 0.05;
        const cut = 0.05 + 0.13 * Math.max(0, this.l) + 0.1 * rev + (this.sport ? 0.06 : 0);
        this.lp += (m - this.lp) * cut * 1.6; this.lp2 += (this.lp - this.lp2) * 0.55;
        v = Math.tanh(this.lp2 * 2.2 + m * 0.2) * 0.55;
      }
      y[i] = v;
    }
    return true;
  }
}
registerProcessor('engine', Engine);
