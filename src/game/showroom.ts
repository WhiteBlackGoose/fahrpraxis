/** Camera around the car in the menu: turns by itself; drag to turn and tilt, wheel or two fingers to zoom. */
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export class Showroom {
  yaw = 0.6; /** added to the usual height of the camera */ tilt = 0; zoom = 1;
  private goal = 1; private spin = 0; private idle = 9; private last = 0; private fingers = new Map<number, { x: number; y: number }>();
  constructor(private el: HTMLElement, private active: () => boolean) {
    // on narrow screens the menu lies over the picture, so listen on the window and take what does not hit a panel
    const free = (e: Event) => this.active() && (e.target === el || (e.target as HTMLElement).classList?.contains('menu'));
    addEventListener('pointerdown', (e) => { if (!free(e) || e.button) return; this.fingers.set(e.pointerId, { x: e.clientX, y: e.clientY }); this.spin = 0; this.last = e.timeStamp; this.cursor(); });
    addEventListener('pointermove', (e) => {
      const f = this.fingers.get(e.pointerId); if (!f) return; if (!this.active()) { this.fingers.clear(); return; }
      const dx = e.clientX - f.x; const dy = e.clientY - f.y; const gap = () => { const [a, b] = [...this.fingers.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
      if (this.fingers.size > 1) { const g = gap(); f.x = e.clientX; f.y = e.clientY; this.scale(g / Math.max(20, gap())); return; }
      f.x = e.clientX; f.y = e.clientY; const turn = dx * 0.0075; const dt = Math.max(0.004, (e.timeStamp - this.last) / 1000); this.last = e.timeStamp;
      this.yaw += turn; this.spin += (clamp(turn / dt, -5, 5) - this.spin) * 0.4; this.tilt = clamp(this.tilt + dy * 0.005, -0.3, 0.95);
    });
    const end = (e: PointerEvent) => { if (!this.fingers.delete(e.pointerId)) return; if (e.timeStamp - this.last > 80) this.spin = 0; this.idle = 0; this.cursor(); };
    addEventListener('pointerup', end); addEventListener('pointercancel', end);
    addEventListener('wheel', (e) => { if (e.target === el && this.active()) { this.scale(Math.exp(clamp(e.deltaY * (e.deltaMode ? 30 : 1), -150, 150) * 0.0012)); this.idle = 0; } }, { passive: true });
  }
  private scale(k: number) { this.goal = clamp(this.goal * k, 0.5, 1.3); }
  private cursor() { this.el.style.cursor = this.active() ? (this.fingers.size ? 'grabbing' : 'grab') : ''; }
  step(dt: number) {
    this.cursor(); this.zoom += (this.goal - this.zoom) * Math.min(1, dt * 10); if (this.fingers.size) return;
    this.idle += dt; this.yaw += this.spin * dt; this.spin *= Math.exp(-dt * 3.5);
    this.yaw += dt * 0.09 * clamp((this.idle - 4) / 2, 0, 1);
  }
  leave() { this.fingers.clear(); this.spin = 0; this.el.style.cursor = ''; }
}
