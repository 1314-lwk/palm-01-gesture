/**
 * 手势仲裁（PINCH-02 §2 仲裁规则）
 *
 * 同一帧内多个判定器都想派发事件时，只让**一个**语义事件出去：
 *   1. 优先级：挥手 > 张手 > 捏合 > 握拳（§2 表格）；
 *   2. 同优先级取置信度高者；
 *   3. 仲裁在判定器层完成，状态机只收唯一事件。
 *
 * 实现方式：判定器不直接 `bus.emit`，而是 `arbiter.claim(...)` 把事件挂到本帧的申领队列，
 * 帧末由 main 调用 `flush()` 统一裁决。这样「同帧多命中」是可观测、可断言的事实，
 * 而不是靠调用顺序碰巧对。
 */

import type { AppEventType } from './eventBus';

export type GestureId = 'wave' | 'palm' | 'pinch' | 'fist';

/** §2 优先级：数字大者优先。 */
export const GESTURE_PRIORITY: Record<GestureId, number> = {
  wave: 4,
  palm: 3,
  pinch: 2,
  fist: 1,
};

interface Claim {
  gesture: GestureId;
  confidence: number;
  type: AppEventType;
  value: number;
  text: string;
  run: (() => void) | null;
}

export interface ArbitrationResult {
  ts: number;
  winner: GestureId | '';
  event: AppEventType | '';
  confidence: number;
  /** 同帧被压掉的申领（调试面板可见，§13.5）。 */
  losers: { gesture: GestureId; event: AppEventType }[];
  /** 本帧是否有过竞争（>1 条申领）。 */
  contested: boolean;
}

/** 申领队列容量：一帧内最多 8 条，超出丢弃（正常不会发生）。 */
const CAP = 8;

export class GestureArbiter {
  private claims: Claim[] = [];
  private count = 0;
  /** 复用数组：申领只在事件帧出现，仍避免每次 flush 分配。 */
  private winners: Claim[] = [];
  readonly last: ArbitrationResult = {
    ts: 0,
    winner: '',
    event: '',
    confidence: 0,
    losers: [],
    contested: false,
  };

  /**
   * 申领一次派发。
   * @param run 真正派发事件的回调（由判定器提供，内部调用 bus.emit）
   */
  claim(
    gesture: GestureId,
    confidence: number,
    type: AppEventType,
    run: () => void,
    value = 0,
    text = '',
  ): void {
    if (this.count >= CAP) return;
    const slot = this.claims[this.count] ?? (this.claims[this.count] = {
      gesture: 'palm',
      confidence: 0,
      type: 'palm.start',
      value: 0,
      text: '',
      run: null,
    });
    slot.gesture = gesture;
    slot.confidence = confidence;
    slot.type = type;
    slot.value = value;
    slot.text = text;
    slot.run = run;
    this.count++;
  }

  /** 帧末裁决并派发；无申领时保持上一次结果（调试面板要能看见最近一次仲裁）。 */
  flush(ts: number): ArbitrationResult {
    const last = this.last;
    if (this.count === 0) return last;

    last.ts = ts;
    last.winner = '';
    last.event = '';
    last.confidence = 0;
    if (last.losers.length) last.losers.length = 0;

    // —— 1. 先按手势选出胜者（优先级 > 置信度）——
    let bestGesture: GestureId = this.claims[0].gesture;
    let bestPrio = GESTURE_PRIORITY[bestGesture];
    let bestConf = this.claims[0].confidence;
    for (let i = 1; i < this.count; i++) {
      const c = this.claims[i];
      const prio = GESTURE_PRIORITY[c.gesture];
      if (prio > bestPrio || (prio === bestPrio && c.confidence > bestConf)) {
        bestGesture = c.gesture;
        bestPrio = prio;
        bestConf = c.confidence;
      }
    }

    // —— 2. 胜者手势的**全部**申领按提交顺序派发 ——
    // 同一判定器一帧内可能连续产生多个语义事件（palm.start → palm.progress → palm.chargeDone），
    // 它们是同一手势的先后事实，不应互相淘汰；只有**跨手势**才需要二选一。
    const winners = this.winners;
    winners.length = 0;
    let distinct = 0;
    let lastGesture: GestureId | '' = '';
    for (let i = 0; i < this.count; i++) {
      const c = this.claims[i];
      if (c.gesture !== lastGesture) {
        distinct++;
        lastGesture = c.gesture;
      }
      if (c.gesture === bestGesture) winners.push(c);
      else last.losers.push({ gesture: c.gesture, event: c.type });
    }

    last.winner = bestGesture;
    last.event = winners[winners.length - 1]?.type ?? '';
    last.confidence = bestConf;
    last.contested = distinct > 1;

    this.count = 0;
    for (let i = 0; i < winners.length; i++) winners[i].run?.();
    return last;
  }

  /** 反手清空（例如重置到 IDLE 时），避免残留申领跨帧生效。 */
  clear(): void {
    this.count = 0;
  }
}
