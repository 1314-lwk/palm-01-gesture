/**
 * 张手判定器（§8.1 / §8.2）
 *
 * 语义：press-and-hold，不是一次性触发。
 * 相位：NONE → CANDIDATE → ACTIVE → COOLDOWN
 *   NONE       未检测到张手
 *   CANDIDATE  已越过进入阈值，等待 14 帧确认（去抖）
 *   ACTIVE     确认张开，开始累计充能；期间按滞回下限 0.52 判定中断
 *   COOLDOWN   报告弹出后的 1500ms 冷却，期间丢弃张手事件
 *
 * 本判定器是「关键点 → 语义事件」的唯一转换点；渲染层与状态机都不读关键点（§4）。
 */

import { CHARGE_MS, PALM } from '../config/constants';
import type { GestureArbiter } from './arbiter';
import type { EventBus } from './eventBus';
import type { HandMetrics } from './metrics';
import type { HandFrame } from './normalizer';

export type PalmPhase = 'NONE' | 'CANDIDATE' | 'ACTIVE' | 'COOLDOWN';

export class PalmRecognizer {
  phase: PalmPhase = 'NONE';
  /** 0~1，仅用于进度表现（§8.2：palm.progress 不参与判定）。 */
  progress = 0;
  /** 最近一帧主手伸展度。 */
  extension = 0;
  /** 最近一帧主手置信度。 */
  confidence = 0;

  private enterCount = 0;
  private breakCount = 0;
  private lowCount = 0;
  private charged = false;
  private locked = false;
  private cooldownUntil = 0;
  private lastTs = 0;
  /** 互斥校验回调（PINCH-02 §3.2：捏合占用时不判张手）。 */
  private excluded: (() => boolean) | null = null;

  constructor(
    private bus: EventBus,
    private metrics: HandMetrics,
    private arbiter: GestureArbiter,
  ) {}

  /** 互斥校验：返回 true 时不判定张手（PINCH-02 §3.2 与捏合互斥）。 */
  setExclusion(fn: (() => boolean) | null): void {
    this.excluded = fn;
  }

  /** 所有张手事件都经仲裁器派发（PINCH-02 §2：状态机只收唯一事件）。 */
  private emit(type: 'palm.start' | 'palm.progress' | 'palm.chargeDone' | 'palm.break', ts: number, value = 0): void {
    this.arbiter.claim('palm', this.confidence, type, () => this.bus.emit(type, ts, value), value);
  }

  /** BURST 期间锁定张手事件（§8.1 lockUntilBurstEnd）。 */
  setLocked(v: boolean): void {
    this.locked = v;
    if (v) this.resetAttempt(false);
  }

  /** 报告弹出后开始冷却（§8.1 cooldownMs）。 */
  beginCooldown(ts: number): void {
    this.cooldownUntil = ts + PALM.cooldownMs;
    this.phase = 'COOLDOWN';
    this.resetAttempt(false);
  }

  /**
   * 触摸兜底：直接派发语义事件，不改玩法代码（§7.3 / §12.13）。
   * @returns 是否被接受（冷却期内返回 false）
   */
  fallbackStart(ts: number): boolean {
    if (ts < this.cooldownUntil) return false;
    this.phase = 'ACTIVE';
    this.charged = false;
    this.progress = 0;
    this.enterCount = 0;
    this.breakCount = 0;
    this.metrics.beginHold(ts);
    this.emit('palm.start', ts);
    return true;
  }

  fallbackProgress(ts: number, value: number): void {
    if (this.charged) return;
    this.progress = value < 0 ? 0 : value > 1 ? 1 : value;
    this.emit('palm.progress', ts, this.progress);
    if (this.progress >= 1) {
      this.charged = true;
      this.metrics.endHold(ts);
      this.emit('palm.chargeDone', ts);
    }
  }

  fallbackBreak(ts: number): void {
    if (this.phase === 'ACTIVE') {
      this.metrics.markAborted(ts);
      this.metrics.endHold(ts);
      this.emit('palm.break', ts);
    }
    this.resetAttempt(false);
    this.phase = 'NONE';
  }

  private resetAttempt(emitBreak: boolean): void {
    this.progress = 0;
    this.enterCount = 0;
    this.breakCount = 0;
    this.lowCount = 0;
    this.charged = false;
    if (emitBreak) this.metrics.endHold(this.lastTs);
  }

  /** 每个检测帧调用一次（与检测器同频，15–20fps）。 */
  update(hands: HandFrame[], ts: number): void {
    this.lastTs = ts;

    // —— 主手：伸展度最大的那只（左右手都可能是操作手）——
    let primary: HandFrame | null = null;
    for (let i = 0; i < hands.length; i++) {
      if (!primary || hands[i].extension > primary.extension) primary = hands[i];
    }

    if (primary) {
      this.extension = primary.extension;
      this.confidence = primary.score;
    } else {
      this.extension = 0;
      this.confidence = 0;
    }

    const now = ts;

    // —— 冷却期：忽略张手事件 ——
    if (now < this.cooldownUntil) {
      this.phase = 'COOLDOWN';
      this.progress = 0;
      return;
    }

    // —— 锁定 / 无手 ——
    if (this.locked || !primary) {
      if (this.phase === 'ACTIVE' || this.phase === 'CANDIDATE') {
        // 中途松手 / 手出框：立即中断，进度清零（§7.3）
        if (!this.locked) {
          this.metrics.markAborted(ts);
          this.metrics.endHold(ts);
          this.emit('palm.break', ts);
        }
      }
      this.resetAttempt(false);
      this.phase = this.locked ? 'COOLDOWN' : 'NONE';
      return;
    }

    const ext = primary.extension;

    switch (this.phase) {
      case 'NONE':
      case 'COOLDOWN': {
        this.phase = 'NONE';
        if (ext >= PALM.enterThreshold) {
          this.enterCount++;
          this.phase = 'CANDIDATE';
          if (this.enterCount >= PALM.enterConfirmFrames) {
            if (this.enter()) this.phase = 'ACTIVE';
          }
        } else {
          this.enterCount = 0;
        }
        break;
      }

      case 'CANDIDATE': {
        if (ext >= PALM.enterThreshold) {
          this.enterCount++;
          this.lowCount = 0;
          if (this.enterCount >= PALM.enterConfirmFrames) {
            if (this.enter()) this.phase = 'ACTIVE';
          }
        } else {
          // 去抖计数器必须严格连续：跌回进入阈值以下即清零，
          // 但不立刻退回 NONE（避免 0.55–0.65 临界抖动导致状态反复切换，§12.2）
          this.enterCount = 0;
          this.lowCount++;
          if (ext < PALM.holdThreshold) {
            if (this.lowCount >= PALM.breakConfirmFrames) {
              this.phase = 'NONE';
              this.lowCount = 0;
            }
          }
        }
        break;
      }

      case 'ACTIVE': {
        if (ext >= PALM.holdThreshold) {
          this.breakCount = 0;
          if (!this.charged) {
            const dt = this.lastFrameDt(ts);
            this.progress += dt / CHARGE_MS;
            if (this.progress > 1) this.progress = 1;
            this.emit('palm.progress', ts, this.progress);
            if (this.progress >= 1) {
              this.charged = true;
              this.metrics.endHold(ts);
              // 充能达标 → 唯一的进入 BURST 条件
              this.emit('palm.chargeDone', ts);
            }
          }
        } else {
          this.breakCount++;
          if (this.breakCount >= PALM.breakConfirmFrames) {
            // 中途松手：立即中断，进度清零回 IDLE
            this.metrics.markAborted(ts);
            this.metrics.endHold(ts);
            this.emit('palm.break', ts);
            this.resetAttempt(false);
            this.phase = 'NONE';
          }
        }
        break;
      }
    }
  }

  private prevTs = 0;
  private lastFrameDt(ts: number): number {
    const dt = this.prevTs ? Math.min(120, Math.max(0, ts - this.prevTs)) : 1000 / 18;
    this.prevTs = ts;
    return dt;
  }

  private enter(): boolean {
    // 与捏合互斥：捏合占用中不进入（§3.2）
    if (this.excluded?.()) return false;
    this.charged = false;
    this.progress = 0;
    this.metrics.beginHold(this.lastTs);
    this.emit('palm.start', this.lastTs);
    return true;
  }

  /** 调试面板手动派发（挥手已迁到 WaveRecognizer，见 debugPanel）。 */
  debugDispatch(type: 'fist.start' | 'fist.end' | 'shake.start', ts: number): void {
    this.bus.emit(type, ts);
  }
}
