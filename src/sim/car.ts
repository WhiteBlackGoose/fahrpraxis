/** The player's car: engine, clutch, gearbox / converter / electric motor, brakes and a grip-limited single-track model. */
import type { CarSpec } from './cars';
import { approach, clamp, lerp } from './path';

export type Selector = 'P' | 'R' | 'N' | 'D';
export interface Controls {
  gas: number; brake: number; clutch: number; /** -1 left .. 1 right */ steer: number; analogSteer: boolean;
}
export type CarEvent = 'stall' | 'grind' | 'shift' | 'start' | 'stop' | 'startfail' | 'clunk' | 'limiter' | 'handbrake' | 'autoshift';

export class Car {
  x = 0; z = 0; a = 0;
  v = 0; // m/s along the car, negative when reversing
  yawRate = 0;
  steer = 0; // front wheel angle, right positive
  accel = 0; lateral = 0; slip = 0; wheelspin = 0; abs = false;
  rpm = 0;
  running = false;
  cranking = 0;
  gear = 0; // manual: -1 R, 0 N, 1..n; automatic: internal gear
  selector: Selector = 'P';
  handbrake = true;
  clutchPedal = 0; gas = 0; brake = 0;
  autoClutch = false;
  soc = 0.82; // battery
  power = 0; // kW, negative = recuperation
  odometer = 0;
  load = 0;
  wet = 0;
  events: CarEvent[] = [];
  private shifting = 0;
  private hold = 0;
  private acceleration = 0;

  constructor(public spec: CarSpec) {
    this.gear = 0;
  }

  get reversing() { return this.spec.drive === 'manual' ? this.gear === -1 : this.selector === 'R'; }

  torqueAt(rpm: number): number {
    const c = this.spec.torque;
    if (rpm <= c[0][0]) return c[0][1] * (this.spec.drive === 'ev' ? 1 : clamp(rpm / c[0][0], 0, 1));
    for (let i = 1; i < c.length; i++) if (rpm < c[i][0]) return lerp(c[i - 1][1], c[i][1], (rpm - c[i - 1][0]) / (c[i][0] - c[i - 1][0]));
    return Math.max(0, c[c.length - 1][1] * (1 - (rpm - c[c.length - 1][0]) / 600));
  }

  toggleEngine() {
    if (this.running) { this.running = false; this.events.push('stop'); return; }
    if (this.spec.drive === 'ev') { this.running = true; this.events.push('start'); return; }
    if (this.spec.drive === 'auto' && this.selector !== 'P' && this.selector !== 'N') { this.events.push('startfail'); return; }
    if (this.spec.drive === 'manual' && !this.autoClutch && this.clutchPedal < 0.5) { this.events.push('startfail'); return; } // the starter is locked until the clutch is down
    if (this.cranking <= 0) this.cranking = 0.85;
  }

  /** Gear stick. Returns false when the gear did not go in. */
  setGear(g: number): boolean {
    const n = this.spec.ratios.length;
    if (this.spec.drive !== 'manual' || g < -1 || g > n) return false;
    if (g === this.gear) return true;
    if (g !== 0 && this.clutchPedal < 0.6 && !this.autoClutch && (this.running || Math.abs(this.v) > 0.5)) { this.events.push('grind'); return false; }
    if (g === -1 && this.v > 1.2) { this.events.push('grind'); return false; }
    this.gear = g;
    this.shifting = this.autoClutch ? 0.45 : 0;
    this.events.push('shift');
    return true;
  }

  setSelector(s: Selector): boolean {
    if (this.spec.drive === 'manual' || s === this.selector) return true;
    const moving = Math.abs(this.v);
    if (s === 'P' && moving > 0.8) { this.events.push('grind'); return false; }
    if ((s === 'R' && this.v > 1.5) || (s === 'D' && this.v < -1.5)) { this.events.push('grind'); return false; }
    if (this.selector === 'P' && this.brake < 0.15) return false; // shift lock: foot on the brake
    this.selector = s;
    this.gear = s === 'R' ? -1 : 1;
    this.events.push('clunk');
    return true;
  }

  /** the clutch was let go in one go */ private dumped = false;
  toggleHandbrake() { this.handbrake = !this.handbrake; this.events.push('handbrake'); }

  step(dt: number, c: Controls) {
    const { spec } = this;
    if (c.clutch > 0.8) this.dumped = false; else if ((this.clutchPedal > 0.72 && c.clutch < 0.22) || (this.clutchPedal < 0.72 && c.clutch > 0.2 && this.clutchPedal - c.clutch > 1.3 * dt)) this.dumped = true;
    this.clutchPedal = c.clutch;
    this.gas = c.gas;
    this.brake = c.brake;
    const n = Math.max(1, Math.ceil(dt / (1 / 480)));
    const h = dt / n;
    const v0 = this.v;
    for (let i = 0; i < n; i++) this.drive(h);
    this.acceleration = (this.v - v0) / dt;
    this.accel += (this.acceleration - this.accel) * Math.min(1, dt * 9);

    // steering
    const sp = Math.abs(this.v);
    const grip = spec.grip * 9.81 * (1 - 0.3 * this.wet);
    const lim = Math.min(spec.maxSteer, Math.atan((spec.wheelbase * grip * (c.analogSteer ? 1.05 : 0.8)) / Math.max(sp * sp, 1)));
    const target = c.steer * lim;
    if (c.analogSteer) this.steer += (target - this.steer) * Math.min(1, dt * 12);
    else {
      const back = Math.abs(target) < Math.abs(this.steer) || target * this.steer < 0;
      const rate = back ? clamp(lim / 0.25, 0.3, 2.2) : clamp(lim / 0.45, 0.1, 1.2); // full lock in about half a second at any speed
      this.steer = approach(this.steer, target, rate * dt * (c.steer === 0 && sp < 0.3 ? 0 : 1));
    }
    let yaw = (this.v / spec.wheelbase) * Math.tan(this.steer) / (1 + 0.0022 * sp * sp);
    const lat = Math.abs(yaw * this.v);
    const maxLat = grip * (this.brake > 0.7 ? 0.8 : 1);
    this.slip = clamp((lat - maxLat * 0.82) / (maxLat * 0.3), 0, 1);
    if (lat > maxLat) yaw *= maxLat / lat;
    this.yawRate += (yaw - this.yawRate) * Math.min(1, dt * 14);
    if (sp < 0.02) this.yawRate = 0;
    this.lateral += (this.yawRate * this.v - this.lateral) * Math.min(1, dt * 8);
    // integrate about the rear axle: origin is the middle of the wheelbase
    const rear = spec.wheelbase / 2;
    let rx = this.x - Math.cos(this.a) * rear;
    let rz = this.z - Math.sin(this.a) * rear;
    const mid = this.a + (this.yawRate * dt) / 2;
    rx += Math.cos(mid) * this.v * dt;
    rz += Math.sin(mid) * this.v * dt;
    this.a += this.yawRate * dt;
    this.x = rx + Math.cos(this.a) * rear;
    this.z = rz + Math.sin(this.a) * rear;
    this.odometer += sp * dt;
  }

  private drive(h: number) {
    const { spec } = this;
    const R = spec.wheelR;
    const sp = Math.abs(this.v);
    const toRpm = 30 / Math.PI;
    let force = 0; // at the wheels, forward positive
    this.load = 0;

    if (spec.drive === 'ev') {
      const dir = this.selector === 'D' ? 1 : this.selector === 'R' ? -1 : 0;
      const w = Math.abs(this.v / R) * spec.ratios[0];
      this.rpm = w * toRpm;
      this.power = 0;
      if (this.running && dir) {
        const along = this.v * dir;
        let f = (this.torqueAt(this.rpm) * this.gas * spec.ratios[0] * 0.95) / R;
        f = Math.min(f, (spec.ps * 735) / Math.max(sp, 1));
        if (this.gas < 0.04 && along > 0.3) f = -spec.mass * spec.regen! * clamp(along / 3, 0, 1) * (1 - this.gas / 0.04);
        if (this.gas < 0.02 && this.brake < 0.05 && !this.handbrake && along < 1.9) f += spec.mass * 1.4 * clamp((1.9 - along) / 1.9, 0, 1); // creep
        if (dir === -1 && along > 7 && f > 0) f = 0;
        force = f * dir;
        this.power = (f * along) / 1000 + 0.4;
        this.load = clamp(f / ((this.torqueAt(0) * spec.ratios[0]) / R), -1, 1);
        this.soc = clamp(this.soc - (this.power * h) / 3600 / spec.battery!, 0, 1);
      }
    } else {
      force = this.combustion(h);
    }

    // without gas the car only creeps off gently
    if (spec.drive !== 'manual' && this.gas < 0.1 && sp < 3 && force * this.v >= 0) { const soft = spec.mass * (0.42 * clamp((2.1 - sp) / 0.6, 0, 1) + this.gas * 30); force = clamp(force, -soft, soft); }

    // brakes and rolling resistance oppose the motion
    const grip = spec.grip * 9.81 * (1 - 0.3 * this.wet);
    let stop = this.brake * 10.5 * spec.brakeFeel;
    this.abs = stop > grip && sp > 2;
    if (this.handbrake) stop = Math.max(stop, 4.5);
    if (this.selector === 'P' && spec.drive !== 'manual') stop = 12;
    stop = Math.min(stop, grip);
    const maxDrive = grip * 0.62 * spec.mass;
    this.wheelspin = Math.abs(force) > maxDrive ? clamp((Math.abs(force) - maxDrive) / maxDrive, 0, 1) : 0;
    force = clamp(force, -maxDrive, maxDrive);
    const drag = 0.6 * spec.cda * this.v * sp + (sp > 0.05 ? Math.sign(this.v) * 0.011 * spec.mass * 9.81 : 0);
    this.v += ((force - drag) / spec.mass) * h;
    const dv = stop * h;
    if (Math.abs(this.v) <= dv + 1e-4) { if (stop > 0 && Math.abs(force) < stop * spec.mass) this.v = 0; else this.v -= Math.sign(this.v) * Math.min(dv, Math.abs(this.v)); } else this.v -= Math.sign(this.v) * dv;
    if (stop === 0 && Math.abs(force) < 60 && sp < 0.04) this.v = 0;
  }

  private combustion(h: number): number {
    const { spec } = this;
    const R = spec.wheelR;
    const toRpm = 30 / Math.PI;
    let we = this.rpm / toRpm;
    if (this.cranking > 0) {
      this.cranking -= h;
      we = Math.max(we, 24 + 6 * Math.sin(this.cranking * 40));
      if (this.cranking <= 0) {
        const engaged = spec.drive === 'manual' && this.gear !== 0 && this.clutchPedal < 0.6 && !this.autoClutch;
        if (engaged) { this.events.push('stall'); we = 0; } else { this.running = true; we = (spec.idle * 1.35) / toRpm; this.events.push('start'); }
      }
    }
    // engine torque
    const rpm = we * toRpm;
    let throttle = this.running ? this.gas : 0;
    if (this.running && rpm < spec.idle * 1.05) throttle = Math.max(throttle, clamp((spec.idle * 1.05 - rpm) / 120, 0, 1));
    if (rpm > spec.redline) { throttle = 0; if (this.gas > 0.5 && this.running) this.hold += h; if (this.hold > 0.12) { this.hold = 0; this.events.push('limiter'); } }
    if (this.shifting > 0) { this.shifting -= h; if (spec.drive === 'manual') throttle *= 0.15; }
    const full = this.torqueAt(rpm);
    const friction = rpm > 5 ? full * 0.05 + 8 + (rpm / spec.redline) * spec.torque[2][1] * 0.17 : 0;
    const te = full * throttle * 1.06 - friction * (this.running ? 1 - throttle * 0.6 : 1.6);
    this.load = clamp(throttle, 0, 1);

    let force = 0;
    let load = 0; // torque taken from the crank
    if (spec.drive === 'manual') {
      const ratio = this.gear === 0 ? 0 : this.gear < 0 ? -spec.reverse : spec.ratios[this.gear - 1];
      let engage = 1 - this.clutchPedal;
      if (this.autoClutch) {
        const wg = Math.abs((this.v / R) * ratio * spec.final) * toRpm;
        engage = this.shifting > 0 ? 0 : wg > spec.idle * 1.05 ? 1 : this.gas < 0.02 ? 0 : clamp(0.32 + 0.35 * clamp((rpm - spec.idle) / spec.idle, 0, 1.4) + 0.2 * (wg / spec.idle), 0, 0.9);
      }
      // bite point between 25 % and 70 % of pedal travel
      const bite = clamp((engage - 0.3) / 0.45, 0, 1);
      if (ratio !== 0 && bite > 0) {
        const total = ratio * spec.final;
        const wg = (this.v / R) * total;
        let cap = spec.clutchNm! * bite * bite * bite * 1.3;
        // released gently and without gas: let it slip, so that the car creeps off slowly
        if (!this.dumped && this.gas < 0.1 && this.brake < 0.05 && Math.abs(this.gear) === 1 && we > wg && wg > -5) cap = Math.min(cap, (spec.mass * (0.42 + this.gas * 30) * R) / Math.abs(total) / 0.93);
        const eq = spec.mass * (R / total) * (R / total); // car mass seen by the crank
        const red = (spec.inertia * eq) / (spec.inertia + eq);
        const t = clamp(((we - wg) * red) / h * 0.35 + te * 0.5, -cap, cap);
        load = t;
        force = (t * total * 0.93) / R;
      }
    } else {
      this.automatic(h);
      const dir = this.selector === 'D' ? 1 : this.selector === 'R' ? -1 : 0;
      if (dir) {
        const total = (dir > 0 ? spec.ratios[this.gear - 1] : spec.reverse) * spec.final;
        const wt = (this.v / R) * total * dir;
        const ref = (spec.idle * 2.6) / toRpm;
        const peak = spec.torque[2][1];
        const slip = we > 1 ? clamp(1 - wt / we, -0.4, 1) : 0;
        let t = peak * (we / ref) * (we / ref) * clamp(slip * 6, -0.8, 1) * 0.95;
        const lock = clamp((Math.abs(this.v) - 5) / 2, 0, 1) * (this.shifting > 0 ? 0.25 : 1);
        if (lock > 0) t = lerp(t, clamp((we - wt) * 9, -peak * 1.4, peak * 1.4), lock);
        load = t;
        const boost = 1 + 0.9 * clamp((slip - 0.15) / 0.85, 0, 1) * (1 - lock);
        force = (t * boost * total * 0.93 * dir) / R;
      }
    }
    we += ((te - load) / spec.inertia) * h;
    if (we < 0) we = 0;
    if (this.running && we * toRpm < 420) {
      this.running = false;
      this.events.push('stall');
    }
    if (!this.running && this.cranking <= 0 && load === 0) we = Math.max(0, we - 90 * h);
    this.rpm = we * toRpm;
    return force;
  }

  private automatic(h: number) {
    void h;
    if (this.selector !== 'D') return;
    const { spec } = this;
    if (this.shifting > 0) return;
    const wheel = (Math.max(0, this.v) / spec.wheelR) * spec.final * (30 / Math.PI);
    const span = spec.redline - spec.idle;
    const up = spec.idle + span * (spec.fuel === 'Diesel' ? 0.24 + 0.6 * this.gas : 0.2 + 0.72 * this.gas * this.gas + 0.05 * this.gas);
    const down = spec.idle + span * (spec.fuel === 'Diesel' ? 0.09 + 0.3 * this.gas * this.gas : 0.06 + 0.42 * this.gas * this.gas);
    const g = this.gear;
    if (g < spec.ratios.length && wheel * spec.ratios[g - 1] > up && wheel * spec.ratios[g] > down * 1.08) { this.gear++; this.shifting = 0.32; this.events.push('autoshift'); } else if (g > 1 && wheel * spec.ratios[g - 1] < down && wheel * spec.ratios[g - 2] < up) { this.gear--; this.shifting = 0.28; this.events.push('autoshift'); }
  }
}
