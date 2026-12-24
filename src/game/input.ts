import { approach, clamp } from '../sim/path';

/** Keyboard (physical keys, so QWERTZ and QWERTY both work), mouse and gamepad. */
export class Input {
  down = new Set<string>();
  onKey: (code: string) => void = () => {};
  gas = 0; brake = 0; clutch = 0; steer = 0; analog = false;
  mouseYaw = 0; mousePitch = 0; dragging = false; mouseX = 0; mouseSteer = false;
  enabled = false; /** throttle while W is held */ foot = 0.34;
  private padPrev: boolean[] = [];
  constructor(el: HTMLElement) {
    addEventListener('keydown', (e) => {
      if ((e.target as HTMLElement).closest?.('input,select')) return;
      if (this.enabled && (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Tab'].includes(e.code))) e.preventDefault();
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (!e.repeat && e.code !== 'Escape') { this.down.add(e.code); this.onKey(e.code); }
    });
    addEventListener('keyup', (e) => this.down.delete(e.code));
    addEventListener('blur', () => this.down.clear());
    el.addEventListener('pointerdown', (e) => { this.dragging = true; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointerup', () => { this.dragging = false; });
    el.addEventListener('pointermove', (e) => { this.mouseX = (e.clientX / innerWidth) * 2 - 1; if (this.dragging) { this.mouseYaw = clamp(this.mouseYaw - e.movementX * 0.0045, -2.6, 2.6); this.mousePitch = clamp(this.mousePitch - e.movementY * 0.003, -0.9, 0.6); } });
  }
  has(...c: string[]) { return c.some((k) => this.down.has(k)); }
  /** creep: slow clutch release near the biting point while setting off */
  step(dt: number, creep: boolean) {
    if (!this.dragging) { this.mouseYaw = approach(this.mouseYaw, 0, dt * 4); this.mousePitch = approach(this.mousePitch, 0, dt * 3); }
    const g = this.has('KeyW', 'ArrowUp'); const b = this.has('KeyS', 'ArrowDown'); const k = this.has('ShiftLeft', 'KeyZ', 'IntlBackslash');
const full = this.has('KeyV'); const goal = full ? 1 : g ? this.foot : 0; // W is a gentle foot, V floors it
    this.gas = this.gas < goal ? Math.min(goal, this.gas + dt * (full ? 1.6 : 0.55)) : Math.max(goal, this.gas - dt * (goal ? 1.5 : 5));
    this.brake = b ? Math.min(1, Math.max(this.brake, 0.12) + dt * (this.brake < 0.35 ? 1.0 : 1.7)) : Math.max(0, this.brake - dt * 5);
    if (k) this.clutch = Math.min(1, this.clutch + dt * 9);
    else { const p = this.clutch; const rate = p > 0.72 ? 5 : p > 0.22 ? (creep ? 0.42 : 2.2) : 4; this.clutch = Math.max(0, p - rate * dt); }
    const s = (this.has('KeyD', 'ArrowRight') ? 1 : 0) - (this.has('KeyA', 'ArrowLeft') ? 1 : 0);
    this.steer = s; this.analog = false;
    if (this.mouseSteer && !s && !this.dragging) { const m = this.mouseX; this.steer = Math.sign(m) * Math.max(0, Math.abs(m) - 0.03) ** 1.4; this.analog = true; }
    const pad = navigator.getGamepads?.().find((p) => p?.connected);
    if (pad) {
      const x = pad.axes[0] ?? 0; if (Math.abs(x) > 0.06 && !s) { this.steer = Math.sign(x) * Math.abs(x) ** 1.5; this.analog = true; }
      const v = (i: number) => pad.buttons[i]?.value ?? 0;
      if (v(7) > 0.03) this.gas = v(7); if (v(6) > 0.03) this.brake = v(6); if (v(4) > 0.03) this.clutch = Math.max(this.clutch, v(4));
      const map: Record<number, string> = { 5: 'PageUp', 2: 'PageDown', 0: 'Space', 14: 'KeyQ', 15: 'KeyE', 3: 'KeyT', 1: 'KeyH', 8: 'KeyC', 9: 'Escape', 12: 'KeyB', 13: 'KeyU' };
      pad.buttons.forEach((q, i) => { if (q.pressed && !this.padPrev[i] && map[i]) this.onKey(map[i]); this.padPrev[i] = q.pressed; });
      if (Math.abs(pad.axes[2] ?? 0) > 0.15) this.mouseYaw = -(pad.axes[2]) * 1.8;
    }
  }
  reset() { this.gas = this.brake = this.clutch = this.steer = 0; this.down.clear(); }
}
