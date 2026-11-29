/**
 * 语义事件总线（§4 / §5）
 *
 * 设计要点：
 *  - 发布订阅、**零分配**：事件对象按派发深度复用（环形槽位），派发过程中不 new 对象；
 *  - 订阅者拿到的事件对象只在回调期间有效，禁止持有引用（需要留存请立即拷贝字段）；
 *  - 只有「语义事件」走总线。关键点/检测器状态不允许上总线（§4 硬性规则）。
 */

export type StateId = 'IDLE' | 'SCAN' | 'BURST' | 'VOID' | 'REPORT' | 'SANDBOX' | 'EXIT';

export type AppEventType =
  // —— §8.2 张手输出事件 ——
  | 'palm.start'
  | 'palm.progress'
  | 'palm.chargeDone'
  | 'palm.break'
  // —— PINCH-02 §3 捏合事件 ——
  | 'pinch.tap'
  | 'pinch.holdStart'
  | 'pinch.progress'
  | 'pinch.release'
  // —— PINCH-02 §4 握拳 / 挥手 ——
  | 'fist.start'
  | 'fist.end'
  | 'shake.start'
  | 'wave'
  // —— PINCH-02 §5 玩法生命周期（text = 玩法 id）——
  | 'play.enter'
  | 'play.exit'
  | 'play.blocked'
  // —— 状态机 / 表现层回报 ——
  | 'state.changed'
  | 'burst.ignite'
  | 'burst.end'
  | 'void.end'
  // —— 输入与 UI ——
  | 'hand.found'
  | 'hand.lost'
  | 'input.fallback'
  | 'input.lowConfidence'
  | 'render.reduced'
  | 'copy.tier';

export interface BusEvent {
  type: AppEventType;
  ts: number;
  /** 数值负载：palm.progress / pinch.progress 为 0~1；其余事件为 0。 */
  value: number;
  /** state.changed 专用。 */
  from: StateId | '';
  to: StateId | '';
  /** 可选字符串负载（copy.tier 档位名 / play.enter 玩法 id / pinch.release 的 charged|aborted）。 */
  text: string;
}

type Handler = (e: BusEvent) => void;

const POOL_DEPTH = 8;

export class EventBus {
  private map = new Map<AppEventType, Handler[]>();
  private anyHandlers: Handler[] = [];
  /** 按派发深度复用的槽位，保证同步派发过程零分配。 */
  private slots: BusEvent[] = Array.from({ length: POOL_DEPTH }, () => ({
    type: 'hand.found' as AppEventType,
    ts: 0,
    value: 0,
    from: '',
    to: '',
    text: '',
  }));
  private depth = 0;

  on(type: AppEventType, fn: Handler): () => void {
    let list = this.map.get(type);
    if (!list) {
      list = [];
      this.map.set(type, list);
    }
    list.push(fn);
    return () => {
      const i = list!.indexOf(fn);
      if (i >= 0) list!.splice(i, 1);
    };
  }

  onAny(fn: Handler): () => void {
    this.anyHandlers.push(fn);
    return () => {
      const i = this.anyHandlers.indexOf(fn);
      if (i >= 0) this.anyHandlers.splice(i, 1);
    };
  }

  /** 派发一个语义事件。 */
  emit(type: AppEventType, ts: number, value = 0, text = ''): void {
    const slot = this.slots[Math.min(this.depth, POOL_DEPTH - 1)];
    slot.type = type;
    slot.ts = ts;
    slot.value = value;
    slot.from = '';
    slot.to = '';
    slot.text = text;

    this.depth++;
    try {
      const list = this.map.get(type);
      if (list) for (let i = 0; i < list.length; i++) list[i](slot);
      for (let i = 0; i < this.anyHandlers.length; i++) this.anyHandlers[i](slot);
    } finally {
      this.depth--;
    }
  }

  /** 派发状态变更事件。 */
  emitState(from: StateId, to: StateId, ts: number): void {
    const slot = this.slots[Math.min(this.depth, POOL_DEPTH - 1)];
    slot.type = 'state.changed';
    slot.ts = ts;
    slot.value = 0;
    slot.from = from;
    slot.to = to;
    slot.text = '';

    this.depth++;
    try {
      const list = this.map.get('state.changed');
      if (list) for (let i = 0; i < list.length; i++) list[i](slot);
      for (let i = 0; i < this.anyHandlers.length; i++) this.anyHandlers[i](slot);
    } finally {
      this.depth--;
    }
  }

  dispose(): void {
    this.map.clear();
    this.anyHandlers.length = 0;
  }
}
