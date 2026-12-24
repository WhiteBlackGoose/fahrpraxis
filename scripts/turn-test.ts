/** Keyboard steering: time and radius of a 90° turn at town speeds, and how calm the car stays at high speed. */
import { Car } from '../src/sim/car';
import { CARS } from '../src/sim/cars';
let ok = true;
for (const spec of CARS) {
  const out: string[] = [];
  for (const kmh of [15, 25, 35]) {
    const c = new Car(spec); c.v = kmh / 3.6; c.handbrake = false; let t = 0; const v = c.v;
    while (Math.abs(c.a) < Math.PI / 2 && t < 9) { c.v = v; c.step(1 / 60, { gas: 0, brake: 0, clutch: 1, steer: 1, analogSteer: false }); t += 1 / 60; }
    out.push(`${kmh} km/h: ${t.toFixed(1)} s, ${Math.max(Math.abs(c.x), Math.abs(c.z)).toFixed(1)} m`); if (kmh === 25 && t > 2.4) ok = false;
  }
  const c = new Car(spec); c.v = 27.8; c.handbrake = false; for (let i = 0; i < 60; i++) { c.v = 27.8; c.step(1 / 60, { gas: 0, brake: 0, clutch: 1, steer: i < 6 ? 1 : 0, analogSteer: false }); }
  const tap = (c.a * 180) / Math.PI; if (tap > 3) ok = false; console.log(`${spec.id}: ${out.join(' | ')} | 0.1 s tap at 100 km/h: ${tap.toFixed(2)}°`);
}
if (!ok) { console.error('steering out of range'); process.exit(1); }
