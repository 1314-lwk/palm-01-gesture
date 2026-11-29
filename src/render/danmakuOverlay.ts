/**
 * 故障弹幕 overlay（§9.3）—— 2D 层，不进 3D 场景
 *
 * - 三层混排：故障日志 / 真实读数 / 系统吐槽；同屏 ≤ 18 条，字号三档 12 / 16 / 22；
 * - 真实读数来自骨架数据（伸展度 / 保持时长 / 抖幅 / 即时适配率预估）；
 * - 可读窗口：弹幕静止，2–3 条高亮放大到 28px+，其余压暗——此步骤不可省略；
 * - 溶解：引爆瞬间把当前弹幕快照成离屏图，再用预生成的噪声阈值遮罩做 alpha 溶解 + 位移。
 *   噪声遮罩在初始化时预生成（12 档），引爆时只做一次快照，**没有任何每帧 getImageData**（§14）。
 *
 * 本层只读状态，不 emit 流程事件；生成的对象全部来自对象池。
 */

import { BURST, DANMAKU, PERF } from '../config/constants';
import type { CopyTier } from '../config/constants';
import { pickDanmakuLine, READABLE_PRIORITY, type DanmakuKind } from '../copy/danmakuPool';
import type { CopyValues } from '../copy/template';

export type DanmakuPhase = 'idle' | 'fill' | 'readable' | 'dissolve' | 'done';

interface Item {
  active: boolean;
  text: string;
  kind: DanmakuKind;
  x: number;
  y: number;
  vx: number;
  size: number;
  alpha: number;
  alphaAim: number;
  highlight: boolean;
  glow: boolean;
  spawnT: number;
}

const MASK_SIZE = 96;

export class DanmakuOverlay {
  phase: DanmakuPhase = 'idle';

  private ctx: CanvasRenderingContext2D;
  private w = 375;
  private h = 812;
  private dpr = 1;

  private items: Item[] = [];
  private tier: CopyTier = 'plain';
  private values: CopyValues = {};
  /** 同屏上限（低端机降到 10 条，PINCH-02 §10）。 */
  private maxItems: number = PERF.danmakuMax;

  private elapsed = 0;
  private spawnAcc = 0;
  private lastIdx = -1;
  private dissolveT = 0;

  private ghost: HTMLCanvasElement | null = null;
  private ghostCtx: CanvasRenderingContext2D | null = null;
  private masks: HTMLCanvasElement[] = [];

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d', { alpha: true })!;
    for (let i = 0; i < DANMAKU.itemPoolSize; i++) {
      this.items.push({
        active: false,
        text: '',
        kind: 'log',
        x: 0,
        y: 0,
        vx: 0,
        size: 12,
        alpha: 0,
        alphaAim: 0,
        highlight: false,
        glow: false,
        spawnT: 0,
      });
    }
    this.buildMasks();
    this.resize(window.innerWidth, window.innerHeight, window.devicePixelRatio);
  }

  resize(w: number, h: number, dpr: number): void {
    this.w = w;
    this.h = h;
    this.dpr = Math.min(dpr, PERF.pixelRatioCap);
    this.canvas.width = Math.round(w * this.dpr);
    this.canvas.height = Math.round(h * this.dpr);
    this.canvas.style.width = `${w}px`;
    this.canvas.style.height = `${h}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  setTier(tier: CopyTier): void {
    this.tier = tier;
    // 换档后清空可读优先匹配，避免旧档文案残留高亮
    this.lastIdx = -1;
  }

  /** 低端机 / 减弱特效时降低同屏条数（§10 降级矩阵）。 */
  setMaxItems(n: number): void {
    this.maxItems = Math.max(4, Math.min(PERF.danmakuMax, Math.round(n)));
  }

  get liveCount(): number {
    let n = 0;
    for (const it of this.items) if (it.active) n++;
    return n;
  }

  /** 由主循环每帧灌入最新真实读数（只读，不影响流程）。 */
  setValues(v: CopyValues): void {
    this.values = v;
  }

  /** 进入 BURST：开始铺满。 */
  beginFill(): void {
    this.phase = 'fill';
    this.elapsed = 0;
    this.spawnAcc = 0;
    this.dissolveT = 0;
    for (const it of this.items) {
      it.active = false;
      it.alpha = 0;
    }
    this.ctx.clearRect(0, 0, this.w, this.h);
  }

  /** 可读窗口：静止 + 高亮 2–3 条 + 其余压暗。 */
  enterReadable(): void {
    if (this.phase !== 'fill') return;
    this.phase = 'readable';

    for (const it of this.items) {
      if (!it.active) continue;
      it.vx = 0;
      it.highlight = false;
      it.glow = false;
      it.alphaAim = DANMAKU.dimAlpha;
    }

    // 优先高亮「结论型」长句，否则按字号从大到小挑
    const priority = READABLE_PRIORITY[this.tier];
    const active = this.items.filter((i) => i.active);
    const chosen: Item[] = [];
    for (const p of priority) {
      const hit = active.find((i) => i.text.includes(p.slice(0, 4)) && !chosen.includes(i));
      if (hit) chosen.push(hit);
      if (chosen.length >= DANMAKU.readableCount) break;
    }
    const sorted = active.slice().sort((a, b) => b.size - a.size);
    for (const it of sorted) {
      if (chosen.length >= DANMAKU.readableCount) break;
      if (!chosen.includes(it)) chosen.push(it);
    }
    for (const it of chosen) {
      it.highlight = true;
      it.glow = true;
      it.alphaAim = 1;
    }
  }

  /** 引爆：快照 + 进入溶解。 */
  ignite(): void {
    this.phase = 'dissolve';
    this.dissolveT = 0;
    if (!this.ghost) {
      this.ghost = document.createElement('canvas');
      this.ghost.width = this.canvas.width;
      this.ghost.height = this.canvas.height;
      this.ghostCtx = this.ghost.getContext('2d');
    }
    if (this.ghostCtx && this.ghost) {
      this.ghostCtx.setTransform(1, 0, 0, 1, 0, 0);
      this.ghostCtx.clearRect(0, 0, this.ghost.width, this.ghost.height);
      this.ghostCtx.drawImage(this.canvas, 0, 0);
    }
    // 冻结条目（叠加溶解图后不再逐条绘制）
    for (const it of this.items) it.active = false;
  }

  stop(): void {
    this.phase = 'idle';
    this.dissolveT = 0;
    for (const it of this.items) {
      it.active = false;
      it.alpha = 0;
    }
    this.ctx.clearRect(0, 0, this.w, this.h);
  }

  /** 引爆前取走当前上屏文案，交给粒子层做文字残片。 */
  activeTexts(): string[] {
    const out: string[] = [];
    for (const it of this.items) if (it.active) out.push(it.text);
    return out;
  }

  get ghostCanvas(): HTMLCanvasElement | null {
    return this.ghost;
  }

  /** 每渲染帧调用。dtMs 为帧时长。 */
  update(dtMs: number): void {
    const ctx = this.ctx;
    this.elapsed += dtMs;

    if (this.phase === 'idle' || this.phase === 'done') {
      if (this.phase === 'idle') ctx.clearRect(0, 0, this.w, this.h);
      return;
    }

    if (this.phase === 'fill' || this.phase === 'readable') {
      if (this.phase === 'fill') {
        this.spawnAcc += (dtMs / 1000) * DANMAKU.spawnPerSecFill;
        while (this.spawnAcc >= 1) {
          this.spawnAcc -= 1;
          if (this.countActive() >= PERF.danmakuMax) break;
          this.spawnItem();
        }
      }
      this.step(dtMs);
      this.draw();
      return;
    }

    // —— 溶解 ——
    this.dissolveT += dtMs;
    const k = Math.min(1, this.dissolveT / (BURST.shakeMs + 1400));
    ctx.clearRect(0, 0, this.w, this.h);
    const ghost = this.ghost;
    if (ghost) {
      const dx = Math.sin(k * 9.4) * BURST.displacementPx * k;
      const dy = -BURST.displacementPx * 0.5 * k;
      const scale = 1 + 0.05 * k;
      ctx.save();
      ctx.globalAlpha = 1;
      ctx.drawImage(
        ghost,
        -this.w * (scale - 1) * 0.5 + dx,
        -this.h * (scale - 1) * 0.5 + dy,
        this.w * scale,
        this.h * scale,
      );
      // 噪声阈值遮罩：多档位切换实现「一块块消失」
      const level = Math.min(this.masks.length - 1, Math.floor(k * this.masks.length));
      ctx.globalCompositeOperation = 'destination-in';
      const mask = this.masks[level];
      if (mask) {
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(mask, 0, 0, this.w, this.h);
        ctx.imageSmoothingEnabled = true;
      }
      ctx.restore();
    }
    if (k >= 1) {
      this.phase = 'done';
      ctx.clearRect(0, 0, this.w, this.h);
    }
  }

  private countActive(): number {
    let n = 0;
    for (const it of this.items) if (it.active) n++;
    return n;
  }

  private step(dtMs: number): void {
    const dt = dtMs / 1000;
    for (const it of this.items) {
      if (!it.active) continue;
      it.x += it.vx * dt;
      it.alpha += (it.alphaAim - it.alpha) * Math.min(1, dt * 9);
      if (it.highlight) it.size += (DANMAKU.readablePx - it.size) * Math.min(1, dt * 8);
      // 出框回收
      if (it.vx < 0 && it.x < -420) it.active = false;
      if (it.vx > 0 && it.x > this.w + 420) it.active = false;
    }
  }

  private draw(): void {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);
    ctx.textBaseline = 'middle';
    for (const it of this.items) {
      if (!it.active || it.alpha <= 0.01) continue;
      ctx.globalAlpha = it.alpha;
      ctx.font = `${it.size}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      if (it.highlight) {
        ctx.shadowColor = 'rgba(120,245,255,0.9)';
        ctx.shadowBlur = 16;
        ctx.fillStyle = '#ffffff';
      } else if (it.kind === 'metric') {
        ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(130,240,255,0.9)';
      } else if (it.kind === 'sass') {
        ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(226,240,255,0.84)';
      } else {
        ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(150,185,205,0.62)';
      }
      ctx.fillText(it.text, it.x, it.y);
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
  }

  private spawnItem(): void {
    if (this.liveCount >= this.maxItems) return;
    // 加权抽取 + 字段缺失时同档同层补位（CONTENT-03 §2.3）
    const picked = pickDanmakuLine(this.tier, this.values);
    if (!picked) return;
    const line = picked;
    const text = picked.text;
    this.lastIdx = this.lastIdx + 1;

    let slot: Item | null = null;
    for (const it of this.items) {
      if (!it.active) {
        slot = it;
        break;
      }
    }
    if (!slot) return;

    const size =
      line.kind === 'sass' ? DANMAKU.fontPx.big : line.kind === 'metric' ? DANMAKU.fontPx.mid : DANMAKU.fontPx.small;
    const rtl = Math.random() < 0.72;
    const lane = this.pickLane(size);

    slot.active = true;
    slot.text = text;
    slot.kind = line.kind;
    slot.size = size;
    slot.highlight = false;
    slot.glow = false;
    slot.alpha = 0;
    slot.alphaAim = line.kind === 'log' ? 0.72 : 0.95;
    slot.vx = (DANMAKU.speedPxPerSec[line.kind] ?? 100) * (rtl ? -1 : 1);
    slot.x = rtl ? this.w + 16 : -260;
    slot.y = lane;
    slot.spawnT = this.elapsed;
  }

  /** 车道分配：选当前条目最少的横向带，避免文字重叠。 */
  private pickLane(size: number): number {
    const top = 96;
    const bottom = this.h - 130;
    const band = Math.max(size + 12, 30);
    const lanes = Math.max(3, Math.floor((bottom - top) / band));
    const counts = new Array<number>(lanes).fill(0);
    for (const it of this.items) {
      if (!it.active) continue;
      const li = Math.max(0, Math.min(lanes - 1, Math.floor((it.y - top) / band)));
      counts[li]++;
    }
    let best = 0;
    for (let i = 1; i < lanes; i++) if (counts[i] < counts[best]) best = i;
    const jitter = (Math.random() - 0.5) * band * 0.4;
    return top + best * band + band * 0.5 + jitter;
  }

  /**
   * 预生成 12 档噪声阈值遮罩（一次性，96×96）。
   * 绘制时用 imageSmoothingEnabled=false 拉伸，得到方块化溶解，成本仅 1 次 drawImage / 帧。
   */
  private buildMasks(): void {
    const noise = new Float32Array(MASK_SIZE * MASK_SIZE);
    for (let i = 0; i < noise.length; i++) {
      // 叠两层不同频率的伪随机，边界更碎
      const x = i % MASK_SIZE;
      const y = (i / MASK_SIZE) | 0;
      const a = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      noise[i] = a - Math.floor(a);
    }
    const levels = BURST.noiseMaskLevels;
    for (let l = 0; l < levels; l++) {
      const th = l / levels;
      const c = document.createElement('canvas');
      c.width = MASK_SIZE;
      c.height = MASK_SIZE;
      const g = c.getContext('2d')!;
      const img = g.createImageData(MASK_SIZE, MASK_SIZE);
      for (let i = 0; i < noise.length; i++) {
        const keep = noise[i] > th ? 255 : 0;
        img.data[i * 4 + 3] = keep;
        img.data[i * 4] = 255;
        img.data[i * 4 + 1] = 255;
        img.data[i * 4 + 2] = 255;
      }
      g.putImageData(img, 0, 0);
      this.masks.push(c);
    }
  }
}
