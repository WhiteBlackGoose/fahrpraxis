import type { Arm, Crossing, Node } from '../world/network';

export type SignalState = 'red' | 'redyellow' | 'green' | 'yellow';
export const CYCLE = 46;

/** Fixed-time German signal programme. Group 0 = avenue axis, group 1 = side streets. */
export class Signals {
  time = 0;
  private t(n: Node) { return (this.time + n.offset) % CYCLE; }

  state(arm: Arm): SignalState {
    const t = this.t(arm.node);
    if (arm.group === 0) return t < 18 ? 'green' : t < 21 ? 'yellow' : t < 45 ? 'red' : 'redyellow';
    return t < 22 ? 'red' : t < 23 ? 'redyellow' : t < 41 ? 'green' : t < 44 ? 'yellow' : 'red';
  }

  /** Seconds since the current state began (for "red for more than one second"). */
  age(arm: Arm): number {
    const t = this.t(arm.node);
    const starts = arm.group === 0 ? [0, 18, 21, 45] : [0, 22, 23, 41, 44];
    let b = 0;
    for (const s of starts) if (t >= s) b = s;
    return arm.group === 1 && t < 22 ? t + 2 : t - b;
  }

  walk(c: Crossing): boolean {
    if (!c.arm) return true;
    const t = this.t(c.arm.node);
    return c.arm.group === 0 ? t > 23.5 && t < 30 : t > 0.5 && t < 12;
  }
}
