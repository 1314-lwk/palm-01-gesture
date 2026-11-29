/**
 * 掌纹解锁新年签（PINCH-02 §7.3，可选项）
 *
 * 进入：掌心出现封签，需**张开保持 1s** 解锁。
 * 解锁后：封签碎裂，露出签文（复用报告文案池的「祝福」档，不新增内容资产）。
 *
 * 「张开保持」直接读归一化层的伸展度（只读，不改判定器状态），
 * 因此不会与主链路的 palm.chargeDone 抢事件（沙盒里该事件被状态机忽略）。
 */

import { PALM, SANDBOX } from '../config/constants';
import { REPORT_POOL } from '../copy/reportPool';
import type { PlayContext, PlayModule } from './types';

const SHARD_MAX = 28;

export class PalmUnlockPlay implements PlayModule {
  id = 'palm-unlock';
  title = '掌纹解锁新年签';
  requiredGestures: ('palm' | 'pinch' | 'fist' | 'wave')[] = ['palm'];

  private holdMs = 0;
  private unlocked = false;
  private revealMs = 0;
  private blessing = '';
  private sealGlow = 0;

  // 碎裂动画池
  private sx = new Float32Array(SHARD_MAX);
  private sy = new Float32Array(SHARD_MAX);
  private svx = new Float32Array(SHARD_MAX);
  private svy = new Float32Array(SHARD_MAX);
  private slife = new Float32Array(SHARD_MAX);

  enter(ctx: PlayContext): void {
    this.holdMs = 0;
    this.unlocked = false;
    this.revealMs = 0;
    this.sealGlow = 0;
    this.slife.fill(0);
    this.blessing = '';
    void ctx;
  }

  /** 幂等。 */
  exit(_ctx: PlayContext): void {
    this.slife.fill(0);
    this.holdMs = 0;
    this.unlocked = false;
    this.revealMs = 0;
  }

  update(ctx: PlayContext, dtMs: number, _now: number): void {
    const hand = ctx.primaryHand();

    if (!this.unlocked) {
      if (hand && hand.extension >= PALM.enterThreshold) {
        this.holdMs += dtMs;
        this.sealGlow = Math.min(1, this.holdMs / SANDBOX.unlockHoldMs);
        if (this.holdMs >= SANDBOX.unlockHoldMs) {
          this.unlock(ctx);
        }
      } else {
        this.holdMs = Math.max(0, this.holdMs - dtMs * 2);
        this.sealGlow = Math.min(1, this.holdMs / SANDBOX.unlockHoldMs);
      }
    } else {
      this.revealMs = Math.min(1, this.revealMs + dtMs / 520);
      for (let i = 0; i < SHARD_MAX; i++) {
        if (this.slife[i] <= 0) continue;
        this.slife[i] -= dtMs;
        this.sx[i] += this.svx[i] * (dtMs / 1000);
        this.sy[i] += this.svy[i] * (dtMs / 1000);
        this.svy[i] += 420 * (dtMs / 1000);
      }
    }
  }

  private unlock(ctx: PlayContext): void {
    this.unlocked = true;
    // 签文复用「报告祝福档」——取正经档祝福句（无占位符的那三句之一），不新增资产
    const pool = REPORT_POOL.formal.map((e) => e.blessing).filter((b) => !b.includes('{'));
    this.blessing = pool[Math.floor(Math.random() * pool.length)] ?? '稳定即天赋。';
    const cx = ctx.width * 0.5;
    const cy = ctx.height * 0.5;
    for (let i = 0; i < SHARD_MAX; i++) {
      const ang = Math.random() * Math.PI * 2;
      const sp = 90 + Math.random() * 320;
      this.sx[i] = cx + (Math.random() - 0.5) * 120;
      this.sy[i] = cy + (Math.random() - 0.5) * 160;
      this.svx[i] = Math.cos(ang) * sp;
      this.svy[i] = Math.sin(ang) * sp - 120;
      this.slife[i] = 700 + Math.random() * 700;
    }
    ctx.audio.report();
  }

  draw(ctx: PlayContext): void {
    const g = ctx.g;
    const W = ctx.width;
    const H = ctx.height;
    const cx = W * 0.5;
    const cy = H * 0.46;

    if (!this.unlocked) {
      // 封签
      const w = Math.min(150, W * 0.4);
      const h = w * 1.5;
      g.save();
      g.translate(cx, cy);
      g.rotate(Math.sin(performance.now() / 1400) * 0.02);
      g.strokeStyle = `rgba(255,205,120,${0.5 + this.sealGlow * 0.5})`;
      g.lineWidth = 2;
      g.shadowColor = 'rgba(255,190,90,0.8)';
      g.shadowBlur = 10 + this.sealGlow * 22;
      g.strokeRect(-w / 2, -h / 2, w, h);

      g.fillStyle = `rgba(255,225,170,${0.55 + this.sealGlow * 0.45})`;
      g.font = `${Math.round(w * 0.26)}px "Songti SC", serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('封', 0, 0);

      // 解封进度环
      g.shadowBlur = 0;
      g.strokeStyle = 'rgba(255,225,170,0.9)';
      g.lineWidth = 3;
      g.beginPath();
      g.arc(0, 0, w * 0.85, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * this.sealGlow);
      g.stroke();
      g.restore();

      g.fillStyle = 'rgba(220,235,255,0.7)';
      g.font = '12px ui-monospace, monospace';
      g.textAlign = 'center';
      g.textBaseline = 'alphabetic';
      g.fillText('张开手掌保持 1 秒，解封', cx, cy + h * 0.75);
      return;
    }

    // 碎屑
    for (let i = 0; i < SHARD_MAX; i++) {
      if (this.slife[i] <= 0) continue;
      const a = Math.min(1, this.slife[i] / 600);
      g.fillStyle = `rgba(255,215,150,${a * 0.9})`;
      g.fillRect(this.sx[i], this.sy[i], 3, 3);
    }

    // 签文
    g.globalAlpha = this.revealMs;
    const grad = g.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * 0.5);
    grad.addColorStop(0, 'rgba(255,210,130,0.16)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, W, H);

    g.textAlign = 'center';
    g.fillStyle = 'rgba(255,236,205,0.95)';
    g.font = '600 20px "Songti SC", serif';
    const lines = wrap(g, this.blessing, Math.min(300, W - 56));
    lines.forEach((line, i) => g.fillText(line, cx, cy - ((lines.length - 1) * 30) / 2 + i * 30));

    g.fillStyle = 'rgba(200,220,255,0.6)';
    g.font = '11px ui-monospace, monospace';
    g.fillText('SIGN UNLOCKED · 挥手退出', cx, H - 28);
    g.globalAlpha = 1;
  }
}

/** 按画布宽度折行（中文按字断行，够用且不依赖 DOM 测量）。 */
function wrap(g: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const out: string[] = [];
  let line = '';
  for (const ch of text) {
    const test = line + ch;
    if (g.measureText(test).width > maxW && line) {
      out.push(line);
      line = ch;
    } else {
      line = test;
    }
  }
  if (line) out.push(line);
  return out;
}
