/**
 * 掌纹全息图鉴（PINCH-02 §7.2，必做）
 *
 * 进入：掌纹被重绘为电路板线条，沿掌纹路径流动光点。
 * 捏合（tap）：切换线路主题（三套配色）。
 * 张开保持：线条密度上升，形成「深度解析」效果。
 * 性能：线段一次成型（Path2D 批处理），流动用 lineDashOffset 代替逐帧重建几何。
 */

import { PALM, SANDBOX } from '../config/constants';
import type { PlayContext, PlayModule } from './types';

interface Theme {
  name: string;
  line: string;
  node: string;
  glow: string;
}

const THEMES: Theme[] = [
  { name: '青蓝', line: 'rgba(120,225,255,0.85)', node: 'rgba(220,255,255,0.95)', glow: 'rgba(80,180,255,0.22)' },
  { name: '琥珀', line: 'rgba(255,196,110,0.85)', node: 'rgba(255,240,210,0.95)', glow: 'rgba(255,150,60,0.22)' },
  { name: '品红', line: 'rgba(255,140,220,0.85)', node: 'rgba(255,225,250,0.95)', glow: 'rgba(220,60,180,0.22)' },
];

/** 掌纹分叉（电路板「走线」）：以指根为起点的额外支线，静态拓扑，不随帧重建。 */
const BRANCHES: [number, number, number, number][] = [
  [0, 2, 5, 1],
  [0, 17, 13, 14],
  [5, 9, 1, 2],
  [9, 13, 17, 18],
  [2, 5, 6, 7],
  [13, 17, 16, 15],
];

export class PalmAtlasPlay implements PlayModule {
  id = 'palm-atlas';
  title = '掌纹全息图鉴';
  requiredGestures: ('palm' | 'pinch' | 'fist' | 'wave')[] = ['palm', 'pinch'];

  private theme = 0;
  private dash = 0;
  private density = 0.35;
  private reveal = 0;

  enter(_ctx: PlayContext): void {
    this.theme = 0;
    this.dash = 0;
    this.density = 0.35;
    this.reveal = 0;
  }

  /** 幂等。 */
  exit(_ctx: PlayContext): void {
    this.reveal = 0;
    this.density = 0.35;
  }

  onEvent(e: { type: string }, ctx: PlayContext): void {
    if (e.type === 'pinch.tap') {
      this.theme = (this.theme + 1) % Math.max(1, Math.min(SANDBOX.atlasThemes, THEMES.length));
      ctx.toast(`线路主题：${THEMES[this.theme].name}`);
      ctx.audio.tick();
    }
  }

  update(ctx: PlayContext, dtMs: number, _now: number): void {
    this.reveal = Math.min(1, this.reveal + dtMs / SANDBOX.fadeMs);
    this.dash -= dtMs * 0.09;
    const hand = ctx.primaryHand();
    // 张开保持 → 密度上升（「深度解析」）
    const target = hand ? 0.35 + Math.max(0, (hand.extension - PALM.holdThreshold) / (1 - PALM.holdThreshold)) * 0.65 : 0.35;
    this.density += (target - this.density) * Math.min(1, dtMs / 220);
  }

  draw(ctx: PlayContext): void {
    const g = ctx.g;
    const hand = ctx.primaryHand();
    const t = THEMES[this.theme];
    g.globalAlpha = this.reveal;

    if (!hand) {
      g.fillStyle = 'rgba(200,235,255,0.55)';
      g.font = '13px ui-monospace, monospace';
      g.textAlign = 'center';
      g.fillText('把手举起来，读取掌纹线路', ctx.width / 2, ctx.height * 0.5);
      g.globalAlpha = 1;
      return;
    }

    const W = ctx.width;
    const H = ctx.height;
    const J = hand.joints;
    const px = (i: number) => J[i].x * W;
    const py = (i: number) => J[i].y * H;

    // 掌心辉光
    const cx = px(9);
    const cy = py(9);
    const r = Math.max(60, hand.palmSize * W * 2.6);
    const grad = g.createRadialGradient(cx, cy, 0, cx, cy, r);
    grad.addColorStop(0, t.glow);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.fillRect(cx - r, cy - r, r * 2, r * 2);

    // 主线路（15 条骨骼，Path2D 一次成型）
    const path = new Path2D();
    const bones = [
      [1, 2], [2, 3], [3, 4],
      [5, 6], [6, 7], [7, 8],
      [9, 10], [10, 11], [11, 12],
      [13, 14], [14, 15], [15, 16],
      [17, 18], [18, 19], [19, 20],
      [0, 1], [0, 5], [0, 9], [0, 13], [0, 17],
    ] as const;
    for (const [a, b] of bones) {
      path.moveTo(px(a), py(a));
      // 折线中点做一点偏移，看起来像「走线」而不是骨架
      const mx = (px(a) + px(b)) / 2;
      const my = (py(a) + py(b)) / 2;
      const nx = py(b) - py(a);
      const ny = px(a) - px(b);
      const len = Math.hypot(nx, ny) || 1;
      const off = 3;
      path.quadraticCurveTo(mx + (nx / len) * off, my + (ny / len) * off, px(b), py(b));
    }

    // 分叉走线：密度越高画越多
    const branchCount = Math.round(BRANCHES.length * this.density);
    for (let i = 0; i < branchCount; i++) {
      const [a, b, c, d] = BRANCHES[i];
      path.moveTo(px(a), py(a));
      path.lineTo((px(a) + px(c)) / 2, (py(a) + py(c)) / 2);
      path.lineTo(px(b), py(b));
      path.lineTo((px(c) + px(d)) / 2, (py(c) + py(d)) / 2);
    }

    // 外发光
    g.strokeStyle = t.line;
    g.lineWidth = 3.5;
    g.shadowColor = t.line;
    g.shadowBlur = 14;
    g.stroke(path);

    // 流动光点：lineDash 偏移（UV 偏移等价物，不重建几何）
    g.lineWidth = 1.6;
    g.setLineDash([6, 22]);
    g.lineDashOffset = this.dash;
    g.shadowBlur = 6;
    g.strokeStyle = t.node;
    g.stroke(path);
    g.setLineDash([]);
    g.shadowBlur = 0;

    // 节点
    for (let i = 0; i < 21; i++) {
      const big = i === 0 || i === 9;
      g.fillStyle = t.node;
      g.beginPath();
      g.arc(px(i), py(i), big ? 3.4 : 2.2, 0, Math.PI * 2);
      g.fill();
    }

    // 读数 HUD
    g.fillStyle = 'rgba(210,240,255,0.75)';
    g.font = '11px ui-monospace, monospace';
    g.textAlign = 'left';
    // HUD 放左下角：顶部让给沙盒玩法条（避免文字叠压）
    g.fillText(`ATLAS · ${THEMES[this.theme].name} · 密度 ${(this.density * 100).toFixed(0)}%`, 16, ctx.height - 24);
    g.globalAlpha = 1;
  }
}
