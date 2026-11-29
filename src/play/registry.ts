/**
 * 玩法注册表（PINCH-02 §5.2）
 *
 * 规则：
 *  - 注册即声明所需手势，状态机/入口据此做前置校验（缺手势能力时玩法不可选）；
 *  - enter/exit 必须成对，exit 幂等（重复调用安全）；
 *  - 抽取按 weight 加权随机，已玩过的权重衰减 SANDBOX.decayFactor（0.5）；
 *  - 玩法之间禁止互相引用（注册表只持有 PlayModule，不暴露给其他玩法）。
 *
 * 新增玩法只需 `registry.register(xxxPlay)`，状态机与主循环都不需要改（§13.7）。
 */

import { SANDBOX } from '../config/constants';
import type { GestureCapability, PlayContext, PlayModule } from './types';

interface Entry {
  mod: PlayModule;
  baseWeight: number;
  weight: number;
  plays: number;
}

export class PlayRegistry {
  private entries: Entry[] = [];
  private current: Entry | null = null;
  /** 当前玩法的进入时间（退出时算时长，写入埋点）。 */
  private enteredAt = 0;

  get active(): PlayModule | null {
    return this.current?.mod ?? null;
  }

  get activeId(): string {
    return this.current?.mod.id ?? '';
  }

  get activeSince(): number {
    return this.enteredAt;
  }

  register(mod: PlayModule): void {
    if (this.entries.some((e) => e.mod.id === mod.id)) return;
    const base = Math.max(0.01, mod.weight ?? 1);
    this.entries.push({ mod, baseWeight: base, weight: base, plays: 0 });
  }

  list(): { id: string; title: string; required: GestureCapability[]; weight: number; plays: number }[] {
    return this.entries.map((e) => ({
      id: e.mod.id,
      title: e.mod.title,
      required: e.mod.requiredGestures,
      weight: e.weight,
      plays: e.plays,
    }));
  }

  /** 该玩法在当前手势能力下是否可选（§5.2 前置校验）。 */
  canEnter(id: string, caps: GestureCapability[]): boolean {
    const e = this.entries.find((x) => x.mod.id === id);
    if (!e) return false;
    return e.mod.requiredGestures.every((g) => caps.includes(g));
  }

  /** 加权随机抽一个可选玩法；全部不可选时返回 null。 */
  pick(caps: GestureCapability[]): string | null {
    const avail = this.entries.filter((e) => this.canEnter(e.mod.id, caps));
    if (avail.length === 0) return null;
    // 权重过低时整体回正，避免长期只推同一个玩法
    const max = Math.max(...avail.map((e) => e.weight));
    if (max < 0.15) for (const e of avail) e.weight = e.baseWeight;

    let total = 0;
    for (const e of avail) total += e.weight;
    let r = Math.random() * total;
    for (const e of avail) {
      r -= e.weight;
      if (r <= 0) return e.mod.id;
    }
    return avail[avail.length - 1].mod.id;
  }

  /**
   * 进入玩法。会把上一个玩法安全退出（exit 幂等）。
   * @returns 是否成功进入
   */
  enter(id: string, ctx: PlayContext, now: number, caps: GestureCapability[]): boolean {
    if (!this.canEnter(id, caps)) return false;
    const next = this.entries.find((e) => e.mod.id === id)!;
    this.exit(ctx, now);
    this.current = next;
    this.enteredAt = now;
    next.plays++;
    next.weight *= SANDBOX.decayFactor;
    next.mod.enter(ctx);
    return true;
  }

  /**
   * 退出当前玩法（幂等）。重复调用不会重复执行 exit，也不会报错。
   * @returns 退出时长（ms）；没有活动玩法时返回 0
   */
  exit(ctx: PlayContext, now: number): number {
    const cur = this.current;
    if (!cur) return 0;
    this.current = null;
    const dur = Math.max(0, now - this.enteredAt);
    this.enteredAt = 0;
    try {
      cur.mod.exit(ctx);
    } finally {
      // exit 抛错也不能阻塞退出（错误边界）
    }
    return dur;
  }

  /** 进程退出/热更新时的兜底清理。 */
  dispose(ctx: PlayContext, now: number): void {
    this.exit(ctx, now);
    this.entries.length = 0;
  }
}
