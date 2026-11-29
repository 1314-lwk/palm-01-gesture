/**
 * 2D 骨架兜底（PINCH-02 §10：WebGL 不可用时的降级矩阵）
 *
 * 用 Canvas2D 画线段 + 圆点，保留弹幕与报告（它们本来就是 2D / DOM）。
 * 与 SkeletonView 共用同一份 HandFrame 数据与状态语义，因此主链路行为完全一致：
 * 张手 → 充能 → 引爆 → 报告 都可以在无 WebGL 的机器上走完（§13.10）。
 */

import { HAND, PALM, SKELETON } from '../config/constants';
import type { StateId } from '../core/eventBus';
import type { HandFrame } from '../core/normalizer';

interface SmoothedHand {
  x: Float32Array;
  y: Float32Array;
  active: boolean;
  alpha: number;
}

export class Skeleton2D {
  private g: CanvasRenderingContext2D;
  private w = 1;
  private h = 1;
  private hands: HandFrame[] = [];
  private slots: SmoothedHand[] = [
    { x: new Float32Array(HAND.jointCount), y: new Float32Array(HAND.jointCount), active: false, alpha: 0 },
    { x: new Float32Array(HAND.jointCount), y: new Float32Array(HAND.jointCount), active: false, alpha: 0 },
  ];
  private state: StateId = 'IDLE';
  private progress = 0;
  private t = 0;

  constructor(private canvas: HTMLCanvasElement) {
    this.g = canvas.getContext('2d')!;
  }

  get is2D(): boolean {
    return true;
  }

  resize(w: number, h: number, dpr = window.devicePixelRatio || 1): void {
    this.w = w;
    this.h = h;
    this.canvas.width = Math.max(1, Math.round(w * dpr));
    this.canvas.height = Math.max(1, Math.round(h * dpr));
    this.g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  setHands(hands: HandFrame[]): void {
    this.hands = hands;
  }

  setState(s: StateId): void {
    this.state = s;
  }

  setProgress(p: number): void {
    this.progress = p;
  }

  update(dtMs: number): void {
    this.t += dtMs;
    const g = this.g;
    g.clearRect(0, 0, this.w, this.h);

    const alphaTarget = this.state === 'BURST' ? 0.42 : this.state === 'VOID' ? 0.55 : this.state === 'EXIT' ? 0 : 0.9;
    if (this.hands.length === 0) {
      for (const s of this.slots) s.alpha = Math.max(0, s.alpha - dtMs / SKELETON.revealFadeMs);
    }

    for (let i = 0; i < this.slots.length; i++) {
      const slot = this.slots[i];
      const hand = this.hands[i];
      if (hand) {
        for (let j = 0; j < HAND.jointCount; j++) {
          const tx = hand.joints[j].x * this.w;
          const ty = hand.joints[j].y * this.h;
          if (!slot.active) {
            slot.x[j] = tx;
            slot.y[j] = ty;
          } else {
            slot.x[j] += (tx - slot.x[j]) * 0.35;
            slot.y[j] += (ty - slot.y[j]) * 0.35;
          }
        }
        slot.active = true;
        slot.alpha = Math.min(alphaTarget, slot.alpha + dtMs / 220);
      } else {
        slot.active = false;
        slot.alpha = Math.max(0, slot.alpha - dtMs / SKELETON.revealFadeMs);
      }
      if (slot.alpha > 0.02) this.drawHand(slot);
    }

    // 充能进度环（画在画面底部中央，移动端直观）
    if (this.progress > 0.01 && this.state === 'SCAN') {
      g.strokeStyle = 'rgba(120,235,255,0.85)';
      g.lineWidth = 3;
      g.beginPath();
      g.arc(this.w / 2, this.h - 84, 22, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * this.progress);
      g.stroke();
    }
  }

  private drawHand(slot: SmoothedHand): void {
    const g = this.g;
    g.save();
    g.globalAlpha = slot.alpha;

    // 掌心轮廓
    g.beginPath();
    HAND.palmPolygon.forEach((idx, k) => {
      const x = slot.x[idx];
      const y = slot.y[idx];
      if (k === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    });
    g.closePath();
    g.fillStyle = 'rgba(70,180,255,0.10)';
    g.fill();
    g.strokeStyle = 'rgba(120,225,255,0.45)';
    g.lineWidth = 1.2;
    g.stroke();

    // 骨骼
    g.strokeStyle = 'rgba(140,235,255,0.9)';
    g.lineWidth = 2.2;
    g.beginPath();
    for (const [a, b] of HAND.bones) {
      g.moveTo(slot.x[a], slot.y[a]);
      g.lineTo(slot.x[b], slot.y[b]);
    }
    g.stroke();

    // 关节点
    for (let j = 0; j < HAND.jointCount; j++) {
      const tip = (HAND.tips as readonly number[]).includes(j);
      g.fillStyle = tip ? 'rgba(235,255,255,0.95)' : 'rgba(120,225,255,0.85)';
      g.beginPath();
      g.arc(slot.x[j], slot.y[j], tip ? 3.6 : 2.4, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  }

  /** 供保存卡片用的骨架剪影画布（只含线条，不含视频帧）。 */
  get silhouette(): HTMLCanvasElement {
    return this.canvas;
  }

  /** 与 SkeletonView 对齐的空实现（2D 层不需要场景图）。 */
  dispose(): void {
    this.g.clearRect(0, 0, this.w, this.h);
  }
}

/** 张手阈值文案（沙盒/引导提示共用）。 */
export const PALM_ENTER = PALM.enterThreshold;
