/**
 * 真实读数采集（§9.3 / §9.5 / §12.8）
 *
 * 报告卡里的三项数据必须来自骨架数据，禁止随机数、禁止后端。
 * 本模块只做「采集 + 归档」，不做文案、不做渲染。
 *
 * 三项数据（§9.5 先做项）：
 *   1. 左右手伸展度差值 —— 需同屏出现两只手；单手场景退化为「伸展度极差」，
 *      标签与说明同步变更，绝不编造（见 IMPLEMENTATION_NOTES.md 问题 3）；
 *   2. 保持时长 —— 从 palm.start 到 palm.chargeDone 的连续张开累计时长；
 *   3. 抖幅均值 —— 保持期间的相邻帧伸展度变化绝对值均值。
 */

import { REPORT } from '../config/constants';
import type { HandFrame } from './normalizer';

export interface ReportData {
  /** 适配率（大字号），由真实读数映射而来，非随机。 */
  rate: number;
  /** 三项数据。 */
  items: { label: string; value: string; source: string }[];
  /** 天赋标签的选择依据（真实读数分档）。 */
  tagTier: number;
  /** 用于「破功小字」的事实描述。 */
  internal: {
    holdSec: number;
    jitter: number;
    peakExt: number;
    handDiff: number | null;
    span: number;
    aborted: boolean;
    abortedAt: number;
  };
}

const n2 = (v: number) => v.toFixed(2);

export class HandMetrics {
  // —— 保持期间采样 ——
  private holdStartTs = 0;
  private holdMs = 0;
  private holding = false;

  private sampleCount = 0;
  private extSum = 0;
  private extMin = 1;
  private extMax = 0;
  private peakExt = 0;
  private prevExt = -1;
  private jitterSum = 0;
  private jitterCount = 0;

  // —— 左右手 ——
  private leftSum = 0;
  private leftCount = 0;
  private rightSum = 0;
  private rightCount = 0;

  // —— 中断状态 ——
  private aborted = false;
  private abortedAt = 0;

  /** 最近一次刷新（供调试面板展示实时读数）。 */
  lastHoldSec = 0;
  lastJitter = 0;

  reset(): void {
    this.holdStartTs = 0;
    this.holdMs = 0;
    this.holding = false;
    this.sampleCount = 0;
    this.extSum = 0;
    this.extMin = 1;
    this.extMax = 0;
    this.peakExt = 0;
    this.prevExt = -1;
    this.jitterSum = 0;
    this.jitterCount = 0;
    this.leftSum = 0;
    this.leftCount = 0;
    this.rightSum = 0;
    this.rightCount = 0;
    this.aborted = false;
    this.abortedAt = 0;
    this.lastHoldSec = 0;
    this.lastJitter = 0;
  }

  beginHold(ts: number): void {
    this.holding = true;
    this.holdStartTs = ts;
    this.prevExt = -1;
  }

  endHold(ts: number): void {
    if (!this.holding) return;
    this.holding = false;
    this.holdMs += Math.max(0, ts - this.holdStartTs);
    this.lastHoldSec = this.holdMs / 1000;
  }

  markAborted(ts: number): void {
    this.aborted = true;
    this.abortedAt = ts;
  }

  /** 每个检测帧调用：累积伸展度与抖幅，同时统计左右手均值。 */
  ingest(hands: HandFrame[], ts: number): void {
    let leftSum = 0;
    let leftN = 0;
    let rightSum = 0;
    let rightN = 0;

    for (let i = 0; i < hands.length; i++) {
      const h = hands[i];
      if (h.handedness === 'Left') {
        leftSum += h.extension;
        leftN++;
      } else {
        rightSum += h.extension;
        rightN++;
      }
    }
    if (leftN) {
      this.leftSum += leftSum / leftN;
      this.leftCount++;
    }
    if (rightN) {
      this.rightSum += rightSum / rightN;
      this.rightCount++;
    }

    if (!this.holding) return;

    // 保持期间以「伸展度最大的那只手」为采样对象，与判定器一致
    let ext = 0;
    for (let i = 0; i < hands.length; i++) if (hands[i].extension > ext) ext = hands[i].extension;

    this.sampleCount++;
    this.extSum += ext;
    if (ext < this.extMin) this.extMin = ext;
    if (ext > this.extMax) this.extMax = ext;
    if (ext > this.peakExt) this.peakExt = ext;

    if (this.prevExt >= 0) {
      this.jitterSum += Math.abs(ext - this.prevExt);
      this.jitterCount++;
    }
    this.prevExt = ext;

    const liveHold = this.holdMs + Math.max(0, ts - this.holdStartTs);
    this.lastHoldSec = liveHold / 1000;
    this.lastJitter = this.jitterCount ? this.jitterSum / this.jitterCount : 0;
  }

  /** 保持期间的有效采样帧数（报告「破功小字」用真实值，不估算）。 */
  get samples(): number {
    return this.sampleCount;
  }

  /**
   * 即时适配率预估（弹幕里的 {rate} 用它，与报告同一套公式，保证前后一致）。
   * 只用当前实时读数，不涉及任何随机项。
   */
  estimateRate(): number {
    const holdSec = this.lastHoldSec;
    const jitterNorm = Math.min(1, this.lastJitter / REPORT.jitterRef);
    let rate =
      REPORT.base +
      REPORT.holdWeight * Math.min(1, holdSec / REPORT.holdFullSec) +
      REPORT.extWeight * (this.peakExt || 0) -
      REPORT.jitterPenalty * jitterNorm;
    rate += (1 - jitterNorm) * 6;
    return Math.max(REPORT.rateMin, Math.min(REPORT.rateMax, rate));
  }

  /**
   * 归档为报告数据。必须在 palm.chargeDone 时调用一次（采样仅一次）。
   * 数值全部来自上面累积的采样，公式集中在 constants.ts 的 REPORT 段。
   */
  commit(): ReportData {
    const holdSec = this.holdMs / 1000;
    const jitter = this.jitterCount ? this.jitterSum / this.jitterCount : 0;
    const peakExt = this.peakExt;
    const span = this.extMax - this.extMin;

    const leftAvg = this.leftCount ? this.leftSum / this.leftCount : 0;
    const rightAvg = this.rightCount ? this.rightSum / this.rightCount : 0;
    // 同屏两手出现过的帧数不足则视为单手场景
    const bothHands = this.leftCount > 0 && this.rightCount > 0 && Math.min(this.leftCount, this.rightCount) >= 3;
    const handDiff = bothHands ? Math.abs(leftAvg - rightAvg) : null;

    // 抖动归一化 0~1
    const jitterNorm = Math.min(1, jitter / REPORT.jitterRef);

    let rate =
      REPORT.base +
      REPORT.holdWeight * Math.min(1, holdSec / REPORT.holdFullSec) +
      REPORT.extWeight * peakExt -
      REPORT.jitterPenalty * jitterNorm;
    // 越稳越高：抖幅小再加成（同一批数据，非随机）
    rate += (1 - jitterNorm) * 6;
    if (this.aborted) rate -= 4;
    rate = Math.round(Math.max(REPORT.rateMin, Math.min(REPORT.rateMax, rate)));

    // 天赋标签分档：只用真实读数，不涉及外貌/身材/感情/收入
    const tier = Math.min(3, Math.floor(rate / 26));

    const items: { label: string; value: string; source: string }[] = [];
    if (handDiff !== null) {
      items.push({
        label: '左右手伸展差',
        value: `${n2(handDiff)}`,
        source: '同屏两手伸展度均值之差',
      });
    } else {
      items.push({
        label: '伸展度极差',
        value: `${n2(span)}`,
        source: '保持期间伸展度最大-最小',
      });
    }
    items.push({
      label: '保持时长',
      value: `${holdSec.toFixed(1)}s`,
      source: 'palm.start → chargeDone 累计',
    });
    items.push({
      label: '抖幅均值',
      value: n2(jitter),
      source: `相邻帧伸展度变化均值 · ${this.jitterCount} 帧采样`,
    });

    return {
      rate,
      items,
      tagTier: tier,
      internal: {
        holdSec,
        jitter,
        peakExt,
        handDiff,
        span,
        aborted: this.aborted,
        abortedAt: this.abortedAt,
      },
    };
  }
}
