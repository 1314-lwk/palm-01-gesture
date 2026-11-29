/**
 * 掌心能量球（PINCH-02 §7.1，必做）
 *
 * 进入：掌心位置生成光球，跟随手掌平滑移动（α 0.3）。
 * 握拳：蓄力，光球收缩 + 亮度上升 + 粒子内吸。
 * 张开：释放，光球弹出 + 粒子外爆 + 短暂辉光。
 * 捏合（hold）：压缩至极限后炸开成环形波。
 * 性能：粒子 ≤ 400，全部 TypedArray + 对象池复用，enter/exit 只改标记不重建。
 */

import { SANDBOX } from '../config/constants';
import type { PlayContext, PlayModule } from './types';

const MAX = SANDBOX.energyBallParticles;
const RING_MAX = 4;

export class EnergyBallPlay implements PlayModule {
  id = 'energy-ball';
  title = '掌心能量球';
  requiredGestures: ('palm' | 'fist' | 'pinch' | 'wave')[] = ['palm', 'fist', 'pinch'];

  // —— 粒子池（一次分配，终身复用）——
  private px = new Float32Array(MAX);
  private py = new Float32Array(MAX);
  private vx = new Float32Array(MAX);
  private vy = new Float32Array(MAX);
  private life = new Float32Array(MAX);
  private maxLife = new Float32Array(MAX);
  /** 1 = 内吸粒子（朝球心加速），0 = 外爆粒子。 */
  private inward = new Uint8Array(MAX);
  private cursor = 0;

  // —— 环形波池 ——
  private ringR = new Float32Array(RING_MAX);
  private ringA = new Float32Array(RING_MAX);
  private ringOn = new Uint8Array(RING_MAX);
  private ringCursor = 0;

  private bx = 0;
  private by = 0;
  private initialized = false;
  private radius = 46;
  private charge = 0;
  private glow = 0;
  private charging = false;
  private compress = 0;
  private spawnAcc = 0;

  enter(ctx: PlayContext): void {
    this.life.fill(0);
    this.ringOn.fill(0);
    this.cursor = 0;
    this.ringCursor = 0;
    this.charge = 0;
    this.glow = 0;
    this.compress = 0;
    this.charging = false;
    this.initialized = false;
    this.bx = ctx.width * 0.5;
    this.by = ctx.height * 0.5;
    this.radius = 46;
  }

  /** 幂等：只清标记，不释放（池子留着重用，避免 GC 尖峰）。 */
  exit(_ctx: PlayContext): void {
    this.life.fill(0);
    this.ringOn.fill(0);
    this.charging = false;
    this.charge = 0;
    this.compress = 0;
    this.glow = 0;
  }

  onEvent(e: { type: string; value: number }, ctx: PlayContext): void {
    switch (e.type) {
      case 'fist.start':
        this.charging = true;
        ctx.audio.charge(0);
        break;
      case 'fist.end':
        if (this.charging) this.release(ctx, 0.6);
        this.charging = false;
        break;
      case 'pinch.progress':
        // 捏合压缩：比握拳更狠，压缩到极限
        this.compress = Math.min(1, e.value);
        ctx.audio.charge(e.value);
        break;
      case 'pinch.release':
        if (e.value >= 1) {
          this.compress = 0;
          this.release(ctx, 1);
        }
        break;
      default:
        break;
    }
  }

  private release(ctx: PlayContext, power: number): void {
    const n = Math.floor(120 * power) + 40;
    for (let i = 0; i < n; i++) this.spawn(this.bx, this.by, power, true);
    this.ringOn[this.ringCursor] = 1;
    this.ringR[this.ringCursor] = this.radius;
    this.ringA[this.ringCursor] = 1;
    this.ringCursor = (this.ringCursor + 1) % RING_MAX;
    this.glow = 1;
    this.charge = 0;
    this.compress = 0;
    ctx.audio.boom();
  }

  private spawn(x: number, y: number, power: number, outward: boolean): void {
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % MAX;
    const ang = Math.random() * Math.PI * 2;
    const spread = outward ? 0.6 + Math.random() * 1.2 : 0.05;
    const speed = outward ? (90 + Math.random() * 260) * power : -(30 + Math.random() * 60);
    this.px[i] = x;
    this.py[i] = y;
    this.vx[i] = Math.cos(ang) * spread * speed;
    this.vy[i] = Math.sin(ang) * spread * speed;
    const l = outward ? 600 + Math.random() * 900 : 420 + Math.random() * 300;
    this.life[i] = l;
    this.maxLife[i] = l;
    this.inward[i] = outward ? 0 : 1;
  }

  update(ctx: PlayContext, dtMs: number, _now: number): void {
    const dt = Math.min(48, dtMs) / 1000;
    const hand = ctx.primaryHand();

    if (hand) {
      const tx = hand.joints[9].x * ctx.width;
      const ty = hand.joints[9].y * ctx.height;
      if (!this.initialized) {
        this.bx = tx;
        this.by = ty;
        this.initialized = true;
      } else {
        // α 0.3，按帧时长归一，避免不同刷新率手感不同
        const k = 1 - Math.pow(1 - SANDBOX.followAlpha, dtMs / 16.67);
        this.bx += (tx - this.bx) * k;
        this.by += (ty - this.by) * k;
      }
    } else if (!this.initialized) {
      this.bx = ctx.width * 0.5;
      this.by = ctx.height * 0.5;
    }

    // 蓄力 → 收缩 + 亮度上升 + 粒子内吸
    const targetCharge = this.charging ? Math.min(1, this.charge + dt / 1.2) : Math.max(0, this.charge - dt * 2);
    this.charge = targetCharge;
    const squeeze = Math.max(this.charge, this.compress);
    this.radius = 46 * (1 - squeeze * 0.55);

    this.spawnAcc += dtMs;
    if (squeeze > 0.05 && this.spawnAcc > 22) {
      this.spawnAcc = 0;
      this.spawn(this.bx + (Math.random() - 0.5) * 200, this.by + (Math.random() - 0.5) * 200, 1, false);
    }

    for (let i = 0; i < MAX; i++) {
      const l = this.life[i];
      if (l <= 0) continue;
      this.life[i] = l - dtMs;
      const drag = Math.pow(0.985, dtMs / 16.67);
      this.vx[i] *= drag;
      this.vy[i] *= drag;
      // 内吸粒子朝球心加速，视觉上是「被吸进去」
      if (this.inward[i]) {
        this.vx[i] += (this.bx - this.px[i]) * 3.2 * dt;
        this.vy[i] += (this.by - this.py[i]) * 3.2 * dt;
      }
      this.px[i] += this.vx[i] * dt;
      this.py[i] += this.vy[i] * dt;
    }

    this.glow = Math.max(0, this.glow - dt * 2.2);

    for (let i = 0; i < RING_MAX; i++) {
      if (!this.ringOn[i]) continue;
      this.ringR[i] += dt * 620;
      this.ringA[i] -= dt * 1.6;
      if (this.ringA[i] <= 0) this.ringOn[i] = 0;
    }
  }

  draw(ctx: PlayContext): void {
    const g = ctx.g;
    const { bx, by, radius } = this;
    const intensity = 0.35 + this.charge * 0.45 + this.compress * 0.5;

    // 辉光（radial gradient 代替 bloom）
    const glowR = radius * (3 + this.glow * 3);
    const grad = g.createRadialGradient(bx, by, 0, bx, by, glowR);
    grad.addColorStop(0, `rgba(120,240,255,${0.55 * intensity + this.glow * 0.35})`);
    grad.addColorStop(0.45, `rgba(70,150,255,${0.18 * intensity})`);
    grad.addColorStop(1, 'rgba(20,40,90,0)');
    g.globalCompositeOperation = 'lighter';
    g.fillStyle = grad;
    g.beginPath();
    g.arc(bx, by, glowR, 0, Math.PI * 2);
    g.fill();

    // 粒子
    for (let i = 0; i < MAX; i++) {
      const l = this.life[i];
      if (l <= 0) continue;
      const a = Math.min(1, l / this.maxLife[i]);
      g.fillStyle = `rgba(${160 + Math.floor(80 * a)},${230},255,${a * 0.85})`;
      const s = 1 + a * 1.6;
      g.fillRect(this.px[i], this.py[i], s, s);
    }

    // 核心
    const core = g.createRadialGradient(bx - radius * 0.3, by - radius * 0.3, 0, bx, by, radius);
    core.addColorStop(0, 'rgba(255,255,255,0.95)');
    core.addColorStop(0.55, `rgba(120,225,255,${0.7 + this.charge * 0.25})`);
    core.addColorStop(1, 'rgba(30,90,200,0.18)');
    g.fillStyle = core;
    g.beginPath();
    g.arc(bx, by, radius, 0, Math.PI * 2);
    g.fill();

    // 环形波
    for (let i = 0; i < RING_MAX; i++) {
      if (!this.ringOn[i]) continue;
      g.strokeStyle = `rgba(150,240,255,${Math.max(0, this.ringA[i]) * 0.8})`;
      g.lineWidth = 2 + this.ringA[i] * 3;
      g.beginPath();
      g.arc(bx, by, this.ringR[i], 0, Math.PI * 2);
      g.stroke();
    }

    // 蓄力刻度环
    if (this.charge > 0.02) {
      g.strokeStyle = 'rgba(180,255,255,0.9)';
      g.lineWidth = 3;
      g.beginPath();
      g.arc(bx, by, radius + 12, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * this.charge);
      g.stroke();
    }
    g.globalCompositeOperation = 'source-over';
  }
}
