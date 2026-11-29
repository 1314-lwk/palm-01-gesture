/**
 * 捏合判定器（PINCH-02 §3）
 *
 * 主特征：拇指尖与食指尖距离（按掌心尺寸归一化）；
 * 辅助特征：其余三指伸展度（区分「捏合」与「比心 / 握拳」）。
 *
 * 双模式（§3.2）：
 *   tap   归一化距离 < 0.18，连续 6 帧进入、6 帧离开 → REPORT 页「换一份」
 *   hold  同一阈值，持续累计至 holdChargeFrames（45 帧 ≈ 750ms @60fps，按时间积分）
 * 滞回：释放阈值 0.26；冷却：tap 600ms，hold 1200ms；与张手互斥（§3.2 最后一条）。
 *
 * 事件（§3.3）：pinch.tap / pinch.holdStart / pinch.progress / pinch.release{charged}
 * 说明：`pinch.release` 在「蓄满瞬间」即派发（charged=true），不要求用户再松手——
 * 松手才生效会让 REPORT 的「保存卡片」多一次无意义操作；提前松手派发 charged=false。
 * 该取舍已写入 IMPLEMENTATION_NOTES 问题 10。
 */

import { PINCH } from '../config/constants';
import type { GestureArbiter } from './arbiter';
import type { EventBus } from './eventBus';
import type { HandFrame } from './normalizer';

export type PinchPhase = 'NONE' | 'CANDIDATE' | 'HOLD' | 'COOLDOWN';

/** holdChargeFrames 按 60fps 反推的时长，保证检测被节流到 18fps 时手感一致。 */
const HOLD_MS = (PINCH.holdChargeFrames / 60) * 1000;
/** holdStart 的派发点：进度超过该值才认为「真的在捏」，避免 tap 也被判成 hold。 */
const HOLD_START_PROGRESS = 0.12;

export class PinchRecognizer {
  phase: PinchPhase = 'NONE';
  /** 主手捏合距离（归一化），调试面板展示。 */
  distance = 1;
  /** 0~1 蓄力进度（hold 模式）。 */
  progress = 0;
  confidence = 0;
  /** 本帧捏合点（屏幕归一化坐标），沙盒压缩环用。 */
  pointX = 0.5;
  pointY = 0.5;

  private confirmCount = 0;
  private releaseCount = 0;
  private charged = false;
  private holdStartEmitted = false;
  private cooldownUntil = 0;
  private prevTs = 0;

  constructor(
    private bus: EventBus,
    private arbiter: GestureArbiter,
  ) {}

  /** 是否处于「捏合占用」状态（张手判定据此做互斥校验）。 */
  get active(): boolean {
    return this.phase === 'CANDIDATE' || this.phase === 'HOLD';
  }

  /**
   * @param palmActive 张手判定是否处于 ACTIVE（§3.2 互斥：张手时伸展度必然高，不能同帧双发）
   */
  update(hands: HandFrame[], ts: number, palmActive: boolean): void {
    const dt = this.prevTs ? Math.min(120, Math.max(0, ts - this.prevTs)) : 1000 / 18;
    this.prevTs = ts;

    const h = pickPinchedHand(hands);
    if (h) {
      this.distance = h.pinch;
      this.confidence = h.score;
      this.pointX = (h.joints[4].x + h.joints[8].x) * 0.5;
      this.pointY = (h.joints[4].y + h.joints[8].y) * 0.5;
    } else {
      this.distance = 1;
      this.confidence = 0;
    }

    if (ts < this.cooldownUntil) {
      this.phase = 'COOLDOWN';
      this.progress = 0;
      return;
    }

    // —— 是否满足进入条件 ——
    const pinched =
      !!h &&
      h.pinch < PINCH.tapThreshold &&
      h.otherExt < PINCH.otherFingersMax &&
      !palmActive &&
      // 辅助校验：食指尖不能贴着掌心（握拳时拇指也会靠近食指）
      h.extension < 0.9;

    switch (this.phase) {
      case 'NONE':
      case 'COOLDOWN': {
        this.phase = 'NONE';
        this.progress = 0;
        this.charged = false;
        this.holdStartEmitted = false;
        this.releaseCount = 0;
        if (pinched) {
          this.confirmCount = 1;
          this.phase = 'CANDIDATE';
        } else {
          this.confirmCount = 0;
        }
        break;
      }

      case 'CANDIDATE': {
        if (pinched) {
          this.confirmCount++;
          this.releaseCount = 0;
          if (this.confirmCount >= PINCH.tapConfirmFrames) {
            this.phase = 'HOLD';
            this.progress = 0;
            this.releaseCount = 0;
          }
        } else {
          // 未达确认帧就松开 → 什么都不发生（防误触）
          this.confirmCount = 0;
          this.phase = 'NONE';
        }
        break;
      }

      case 'HOLD': {
        if (h && h.pinch > PINCH.releaseThreshold) {
          this.releaseCount++;
          if (this.releaseCount >= PINCH.tapReleaseFrames) {
            this.finish(false, ts);
            break;
          }
        } else if (pinched) {
          this.releaseCount = 0;
          this.progress = Math.min(1, this.progress + dt / HOLD_MS);

          if (!this.holdStartEmitted && this.progress >= HOLD_START_PROGRESS) {
            this.holdStartEmitted = true;
            this.arbiter.claim('pinch', this.confidence, 'pinch.holdStart', () =>
              this.bus.emit('pinch.holdStart', ts),
            );
          }
          if (this.holdStartEmitted) {
            const p = this.progress;
            this.arbiter.claim(
              'pinch',
              this.confidence,
              'pinch.progress',
              () => this.bus.emit('pinch.progress', ts, p),
              p,
            );
          }
          if (this.progress >= 1 && !this.charged) {
            this.charged = true;
            this.finish(true, ts);
          }
        } else {
          // 手丢了：按提前松手处理
          this.finish(false, ts);
        }
        break;
      }
    }
  }

  /** @param charged 是否蓄满 */
  private finish(charged: boolean, ts: number): void {
    const conf = this.confidence;
    if (charged) {
      this.arbiter.claim('pinch', conf, 'pinch.release', () => this.bus.emit('pinch.release', ts, 1, 'charged'));
      this.cooldownUntil = ts + PINCH.holdCooldownMs;
    } else if (this.holdStartEmitted) {
      this.arbiter.claim('pinch', conf, 'pinch.release', () => this.bus.emit('pinch.release', ts, 0, 'aborted'));
      this.cooldownUntil = ts + PINCH.holdCooldownMs;
    } else {
      // 确认后、蓄力前就松开 → 点击型
      this.arbiter.claim('pinch', conf, 'pinch.tap', () => this.bus.emit('pinch.tap', ts));
      this.cooldownUntil = ts + PINCH.tapCooldownMs;
    }
    this.phase = 'COOLDOWN';
    this.progress = 0;
    this.confirmCount = 0;
    this.releaseCount = 0;
    this.charged = false;
    this.holdStartEmitted = false;
  }

  /** 调试面板：强制派发一次 tap / hold 蓄满（用于无摄像头的链路验证）。 */
  debugTap(ts: number): void {
    this.bus.emit('pinch.tap', ts);
  }

  debugHold(ts: number): void {
    this.bus.emit('pinch.holdStart', ts);
    this.bus.emit('pinch.progress', ts, 1);
    this.bus.emit('pinch.release', ts, 1, 'charged');
  }

  reset(): void {
    this.phase = 'NONE';
    this.progress = 0;
    this.confirmCount = 0;
    this.releaseCount = 0;
    this.charged = false;
    this.holdStartEmitted = false;
  }
}

/** 取「捏得最紧」的那只手；双手时以更小距离者为主。 */
function pickPinchedHand(hands: HandFrame[]): HandFrame | null {
  if (hands.length === 0) return null;
  let best = hands[0];
  for (let i = 1; i < hands.length; i++) {
    if (hands[i].pinch < best.pinch) best = hands[i];
  }
  return best;
}
