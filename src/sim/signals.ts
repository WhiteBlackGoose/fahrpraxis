import type { Arm, Crossing, Node } from '../world/network';

export type SignalState = 'red' | 'redyellow' | 'green' | 'yellow';
export const CYCLE = 36;

/** Fixed-time German signal programme. Group 0 = avenue axis, group 1 = side streets. */
export class Signals {
  time = 0;
  private shift = new Map<Node, number>();
  private t(n: Node) { return (this.time + n.offset + (this.shift.get(n) ?? 0)) % CYCLE; }

  /** The player is coming up to a red light: cut the cross traffic short, so that it turns green a few seconds later. */
  request(arm: Arm, standing: boolean) {
    const st = this.state(arm); const t = this.t(arm.node); let to: number;
    if (st === 'yellow' && standing) to = arm.group === 0 ? 34 : 16; else if (st !== 'red') return; else if (arm.group === 0) { if (t >= 31 || t < 16) return; to = t < 18 ? 34 : 31; } else { if (t >= 13 && t < 18) return; to = t >= 34 ? 16 : 13; }
    this.shift.set(arm.node, (this.shift.get(arm.node) ?? 0) + ((to - t + CYCLE) % CYCLE));
  }

  state(arm: Arm): SignalState {
    const t = this.t(arm.node);
    if (arm.group === 0) return t < 13 ? 'green' : t < 16 ? 'yellow' : t < 35 ? 'red' : 'redyellow';
    return t < 17 ? 'red' : t < 18 ? 'redyellow' : t < 31 ? 'green' : t < 34 ? 'yellow' : 'red';
  }

  /** Seconds since the current state began (for "red for more than one second"). */
  age(arm: Arm): number {
    const t = this.t(arm.node);
    const starts = arm.group === 0 ? [0, 13, 16, 35] : [0, 17, 18, 31, 34];
    let b = 0;
    for (const s of starts) if (t >= s) b = s;
    return arm.group === 1 && t < 17 ? t + 2 : t - b;
  }

  walk(c: Crossing): boolean {
    if (!c.arm) return true;
    const t = this.t(c.arm.node);
    return c.arm.group === 0 ? t > 18.5 && t < 22 : t > 0.5 && t < 4.5;
  }
}
