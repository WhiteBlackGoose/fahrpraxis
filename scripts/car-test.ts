/** Physics check for the drivetrains: starting, stalling, 0-100 and braking distance. */
import { Car, type Controls } from '../src/sim/car';
import { CARS } from '../src/sim/cars';
let bad = 0;
const check = (ok: boolean, msg: string) => { console.log((ok ? 'ok   ' : 'FAIL ') + msg); if (!ok) bad++; };
const dt = 1 / 60;
for (const spec of CARS) {
  const car = new Car(spec);
  const c: Controls = { gas: 0, brake: 1, clutch: 1, steer: 0, analogSteer: false };
  const run = (s: number, f?: (t: number) => void) => { for (let t = 0; t < s; t += dt) { f?.(t); car.step(dt, c); } };
  if (spec.drive === 'manual') { car.toggleEngine(); check(car.cranking <= 0, `${spec.id}: does not start without the clutch`); car.clutchPedal = 1; }
  car.toggleEngine(); run(1.5);
  check(car.running, `${spec.id}: starts, idle ${car.rpm.toFixed(0)}`);
  car.handbrake = false;
  if (spec.drive === 'manual') {
    car.setGear(1); c.brake = 0; c.clutch = 0; run(1);
    check(!car.running, `${spec.id}: stalls when the clutch is dumped without gas`);
    car.v = 0; c.clutch = 1; car.step(dt, c); car.toggleEngine(); run(1.5); car.events.length = 0;
    run(3, (t) => { c.gas = 0; c.clutch = Math.max(0, 1 - t / 2.4); });
    check(car.running, `${spec.id}: pulls away on idle with a slow clutch, ${(car.v * 3.6).toFixed(1)} km/h`);
    car.v = 0; c.clutch = 1; car.step(dt, c); if (!car.running) car.toggleEngine(); run(1.5);
    run(1.2, (t) => { c.gas = 0.35; c.clutch = Math.max(0, 1 - t / 0.9); });
    check(car.running && car.v > 1, `${spec.id}: normal start with gas ${(car.v * 3.6).toFixed(1)} km/h at ${car.rpm.toFixed(0)}/min`);
    c.clutch = 0; check(car.setGear(2) === false, `${spec.id}: grinds without clutch`);
  } else { car.setSelector('D'); c.brake = 0; run(4); check(car.v > 0.8 && car.v < 3, `${spec.id}: creeps ${(car.v * 3.6).toFixed(1)} km/h`); }
  car.v = 0; c.gas = 1; let t100 = 0;
  if (spec.drive === 'manual') { c.clutch = 1; run(0.1); car.setGear(1); run(0.5, () => { c.clutch = Math.max(0, c.clutch - dt / 0.5); }); }
  for (let t = 0; t < 40 && car.v < 27.8; t += dt) {
    if (spec.drive === 'manual' && car.rpm > spec.redline * 0.96 && car.gear < spec.ratios.length) { c.clutch = 1; c.gas = 0; run(0.15); t += 0.3; car.setGear(car.gear + 1); c.clutch = 0; c.gas = 1; run(0.15); }
    car.step(dt, c); t100 = t;
  }
  const g = car.gear;
  c.gas = 0; c.brake = 1; c.clutch = 1; const x0 = car.odometer; run(6, () => { if (car.v === 0) c.brake = 1; });
  check(car.v === 0 && t100 < 17 && t100 > 4, `${spec.id}: 0-100 ${t100.toFixed(1)} s (gear ${g}), braking 100-0 ${(car.odometer - x0).toFixed(1)} m`);
  if (spec.drive !== 'manual') { c.brake = 0; c.clutch = 0; for (const kmh of [30, 50, 70]) { run(25, () => { c.gas = Math.min(1, Math.max(0, (kmh / 3.6 - car.v) * 0.3 + 0.1)); }); console.log(`     ${kmh} km/h: gear ${car.gear} ${car.rpm.toFixed(0)}/min`); } }
}
process.exit(bad ? 1 : 0);
