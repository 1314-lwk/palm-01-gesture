/**
 * 状态机（§7）—— 流程的唯一所有者
 *
 * IDLE → SCAN → BURST → VOID → REPORT
 *  · 只有本类可以改变流程；
 *  · 渲染层只读状态（订阅 state.changed），不得反向修改；
 *  · 本类内部**没有任何计时器**：BURST/VOID 的结束由表现层在动作做完后回报
 *    burst.end / void.end 事件（§10 注）。
 */

import type { AppEventType, EventBus, StateId } from './eventBus';

type Table = Partial<Record<AppEventType, StateId>>;

/**
 * §7.2 转移表，逐行落地。表里没有的组合一律忽略（例如 BURST 期间的 palm.start）。
 *
 * PINCH-02 §5 的沙盒入口/出口是**通用**的（play.enter / play.exit，id 走事件 text）：
 * 状态机不认识任何具体玩法，新增玩法只需注册，不需要改这张表（§13.7）。
 */
const TRANSITIONS: Record<StateId, Table> = {
  IDLE: { 'palm.start': 'SCAN', 'play.enter': 'SANDBOX' },
  SCAN: { 'palm.chargeDone': 'BURST', 'palm.break': 'IDLE' },
  BURST: { 'burst.end': 'VOID' },
  VOID: { 'void.end': 'REPORT' },
  REPORT: { 'palm.start': 'SCAN', 'play.enter': 'SANDBOX' },
  SANDBOX: { 'play.exit': 'IDLE' },
  EXIT: {},
};

export class StateMachine {
  state: StateId = 'IDLE';
  /** 从 REPORT 再次张手进入 SCAN 时置 true，文案档位更离谱（§7.2）。 */
  deepScan = false;
  /** 进入当前状态的时间戳（表现层用，不参与流转）。 */
  enteredAt = 0;
  /** 已完成的报告次数。 */
  runCount = 0;
  /** 当前沙盒玩法 id（由 play.enter 的 text 带入，状态机不解释其含义）。 */
  activePlay = '';

  private offs: (() => void)[] = [];

  constructor(private bus: EventBus) {
    const watch: AppEventType[] = [
      'palm.start',
      'palm.break',
      'palm.chargeDone',
      'burst.end',
      'void.end',
      'wave',
      'play.enter',
      'play.exit',
    ];
    for (const t of watch) {
      this.offs.push(
        bus.on(t, (e) => {
          this.handle(e.type, e.ts, e.text);
        }),
      );
    }
  }

  private handle(type: AppEventType, ts: number, text = ''): void {
    // 挥手：任何状态最高优先级退出（§7.3）
    if (type === 'wave') {
      if (this.state !== 'EXIT') this.go('EXIT', ts);
      return;
    }
    const next = TRANSITIONS[this.state][type];
    if (!next || next === this.state) return;
    if (type === 'play.enter') this.activePlay = text;
    this.go(next, ts);
  }

  private go(next: StateId, ts: number): void {
    const from = this.state;
    this.state = next;
    this.enteredAt = ts;

    if (next === 'SCAN') {
      this.deepScan = from === 'REPORT';
    }
    if (next === 'REPORT') {
      this.runCount++;
    }
    if (next === 'IDLE' && from === 'SANDBOX') {
      this.activePlay = '';
    }

    // 广播给渲染层（只读）
    this.bus.emitState(from, next, ts);
  }

  /** 重新开始（EXIT 后回到入口，属于 UI 操作，不是流程自动推进）。 */
  restart(ts: number): void {
    if (this.state === 'EXIT') {
      this.deepScan = false;
      this.go('IDLE', ts);
    }
  }

  /** UI 主动重置到入口（例如报告卡的「再测一次」），不是自动流转。 */
  resetToIdle(ts: number): void {
    this.deepScan = false;
    if (this.state !== 'IDLE') this.go('IDLE', ts);
    else this.enteredAt = ts;
  }

  dispose(): void {
    for (const off of this.offs) off();
    this.offs.length = 0;
  }
}
