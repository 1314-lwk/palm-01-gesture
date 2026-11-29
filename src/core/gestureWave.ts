/**
 * 挥手判定器（PALM-01 §7.3 + PINCH-02 §4 / §12）
 *
 * 特征：腕部水平位移在 600ms 窗口内出现 ≥2 次方向反转，且单次摆幅 > 归一化 0.18。
 * 确认：单次命中即触发（退出通道需低延迟，不做多帧去抖）。
 * 冷却：2000ms。
 * 优先级：全局最高，任何状态（含引爆中）立即进入 EXIT。
 *
 * 与 PALM-01 的差异：判定逻辑从 `gesturePalm` 抽出，独立成判定器，走仲裁链路；
 * 幅度阈值按 PINCH-02 §12 由 0.075 改为 0.18（真机摆幅通常 0.2–0.4，手小/远时可通过
 * 调试面板观察 `wave` 幅度并调参，见 IMPLEMENTATION_NOTES 问题 9）。
 */

import { WAVE } from '../config/constants';
import type { GestureArbiter } from './arbiter';
import type { EventBus } from './eventBus';
import type { HandFrame } from './normalizer';

/** 环形窗口长度：600ms @18fps ≈ 11 帧，取 24 留余量。 */
const RING = 24;

export class WaveRecognizer {
  /** 最近一次命中的最大摆幅（调试用）。 */
  lastSwing = 0;
  /** 当前窗口内的反转次数（调试用）。 */
  reversals = 0;
  /** 是否在冷却。 */
  inCooldown = false;

  private wx = new Float32Array(RING);
  private wt = new Float32Array(RING);
  private count = 0;
  private head = 0;
  private cooldownUntil = 0;

  constructor(
    private bus: EventBus,
    private arbiter: GestureArbiter,
  ) {}

  /** 每个检测帧调用一次；只有主手参与（取中心最靠中间的那只，避免双手互抵）。 */
  update(hands: HandFrame[], ts: number): void {
    this.inCooldown = ts < this.cooldownUntil;
    if (hands.length === 0) return;
    if (this.inCooldown) return;

    const h = pickPrimary(hands);
    this.wx[this.head] = h.centerX;
    this.wt[this.head] = ts;
    this.head = (this.head + 1) % RING;
    if (this.count < RING) this.count++;

    const { reversals, maxSwing } = this.scan(ts);
    this.reversals = reversals;
    this.lastSwing = maxSwing;

    if (reversals >= WAVE.minReversals && maxSwing >= WAVE.minAmplitude) {
      this.count = 0;
      this.cooldownUntil = ts + WAVE.cooldownMs;
      this.inCooldown = true;
      // 置信度用摆幅/阈值归一，便于仲裁同优先级比较
      const conf = Math.min(1, maxSwing / (WAVE.minAmplitude * 1.5));
      this.arbiter.claim('wave', conf, 'wave', () => this.bus.emit('wave', ts));
    }
  }

  /** 时间窗口内重新扫描（不做跨帧累加，避免窗口过期后计数残留）。 */
  private scan(ts: number): { reversals: number; maxSwing: number } {
    let reversals = 0;
    let prevDir = 0;
    let turnX = 0;
    let maxSwing = 0;
    let prevX = 0;
    let hasPrev = false;

    const n = this.count;
    for (let i = 0; i < n; i++) {
      const idx = (this.head - n + i + RING) % RING;
      if (ts - this.wt[idx] > WAVE.windowMs) {
        hasPrev = false;
        prevDir = 0;
        continue;
      }
      const x = this.wx[idx];
      if (!hasPrev) {
        prevX = x;
        turnX = x;
        hasPrev = true;
        continue;
      }
      const dx = x - prevX;
      prevX = x;
      if (Math.abs(dx) < 0.0015) continue;
      const dir = dx > 0 ? 1 : -1;
      if (prevDir !== 0 && dir !== prevDir) {
        reversals++;
        const swing = Math.abs(x - turnX);
        if (swing > maxSwing) maxSwing = swing;
        turnX = x;
      } else if (prevDir === 0) {
        turnX = x;
      }
      prevDir = dir;
    }
    return { reversals, maxSwing };
  }

  /** 调试面板手动触发（会进入冷却，避免连点刷屏）。 */
  debugFire(ts: number): void {
    this.cooldownUntil = ts + WAVE.cooldownMs;
    this.count = 0;
    this.reversals = 0;
    this.lastSwing = WAVE.minAmplitude;
    this.bus.emit('wave', ts);
  }
}

function pickPrimary(hands: HandFrame[]): HandFrame {
  if (hands.length === 1) return hands[0];
  // 双手时取离画面中线更近的一只，避免两只手反向抵消
  let best = hands[0];
  let bestD = Math.abs(best.centerX - 0.5);
  for (let i = 1; i < hands.length; i++) {
    const d = Math.abs(hands[i].centerX - 0.5);
    if (d < bestD) {
      best = hands[i];
      bestD = d;
    }
  }
  return best;
}
