/**
 * 握拳判定器（PINCH-02 §4）
 *
 * 特征：五指伸展度均值 < 0.28，持续 8 帧确认；滞回释放 > 0.36。
 * 事件：fist.start / fist.end（优先级最低，只在沙盒能量球里被消费）。
 *
 * 关于阈值空间：伸展度沿用归一化层 0~1 标定（张开 ≈ 1.0，握拳 ≈ 0.17），
 * 因此 0.28 / 0.36 正好落在「明显蜷起」与「半开」之间，与 §4 的意图一致。
 * 该映射关系与真机复核方式见 IMPLEMENTATION_NOTES 问题 11。
 */

import { FIST } from '../config/constants';
import type { GestureArbiter } from './arbiter';
import type { EventBus } from './eventBus';
import type { HandFrame } from './normalizer';

export type FistPhase = 'OPEN' | 'CLOSING' | 'CLOSED';

/** 蓄力从 0 到 1 的时长（表现层，仅用于能量球视觉，不参与判定）。 */
const CHARGE_MS = 1200;

export class FistRecognizer {
  phase: FistPhase = 'OPEN';
  /** 最近一帧伸展度。 */
  extension = 1;
  confidence = 0;
  /** 握拳蓄力进度 0~1（松开或退出沙盒即归零）。 */
  progress = 0;

  private closeCount = 0;
  private openCount = 0;

  constructor(
    private bus: EventBus,
    private arbiter: GestureArbiter,
  ) {}

  get closed(): boolean {
    return this.phase === 'CLOSED';
  }

  update(hands: HandFrame[], ts: number, dtMs: number): void {
    const h = pickFistHand(hands);
    if (!h) {
      this.extension = 1;
      this.confidence = 0;
      this.openCount++;
      if (this.phase === 'CLOSED' && this.openCount >= FIST.confirmFrames) this.end(ts);
      else if (this.phase === 'CLOSING') this.phase = 'OPEN';
      this.progress = 0;
      return;
    }

    this.extension = h.extension;
    this.confidence = h.score;

    if (this.extension < FIST.closeThreshold) {
      this.openCount = 0;
      this.closeCount++;
      if (this.phase === 'OPEN') this.phase = 'CLOSING';
      if (this.phase === 'CLOSING' && this.closeCount >= FIST.confirmFrames) {
        this.phase = 'CLOSED';
        this.progress = 0;
        this.arbiter.claim('fist', this.confidence, 'fist.start', () => this.bus.emit('fist.start', ts));
      }
      if (this.phase === 'CLOSED') {
        this.progress = Math.min(1, this.progress + Math.max(0, dtMs) / CHARGE_MS);
      }
    } else if (this.extension > FIST.openThreshold) {
      this.closeCount = 0;
      this.openCount++;
      if (this.phase === 'CLOSED' && this.openCount >= FIST.confirmFrames) this.end(ts);
      else if (this.phase === 'CLOSING') {
        this.phase = 'OPEN';
        this.progress = 0;
      }
    } else {
      // 滞回带内：维持当前相位，不清零计数（避免临界值抖动导致反复 start/end）
    }
  }

  private end(ts: number): void {
    this.phase = 'OPEN';
    this.openCount = 0;
    this.closeCount = 0;
    this.progress = 0;
    this.arbiter.claim('fist', this.confidence, 'fist.end', () => this.bus.emit('fist.end', ts));
  }

  reset(): void {
    this.phase = 'OPEN';
    this.progress = 0;
    this.closeCount = 0;
    this.openCount = 0;
  }
}

/** 取伸展度最低（最像拳）的那只手。 */
function pickFistHand(hands: HandFrame[]): HandFrame | null {
  if (hands.length === 0) return null;
  let best = hands[0];
  for (let i = 1; i < hands.length; i++) {
    if (hands[i].extension < best.extension) best = hands[i];
  }
  return best;
}
