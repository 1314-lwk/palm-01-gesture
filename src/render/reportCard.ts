/**
 * 适配报告卡（PALM-01 §9.5 + PINCH-02 §6）
 *
 * 内容：适配率（大字号）+ 2–3 个天赋标签 + 三段式（观察/推论/祝福）+ 三项数据 + 破功小字。
 * 交互：
 *   捏合 tap  → 换一份（旧卡 400ms 溶解，新卡浮现，数据不变）
 *   捏合 hold → 保存卡片（离屏渲染 PNG，本地下载，不含任何隐私信息）
 *   张开手掌  → 重新扫描（由状态机处理）
 *   挥手      → 退出
 * 数据项全部来自 metrics 的真实计算（§12.8：断网、无后端仍可生成）。
 */

import { REPORT_UI } from '../config/constants';
import type { ReportData } from '../core/metrics';
import type { ReportCopy } from '../copy/reportPool';

export interface ReportCardHandlers {
  onAgain(): void;
  onReroll(): void;
  onSave(): void;
  onSandbox(): void;
}

export interface ReportCardEls {
  rate: HTMLElement;
  tags: HTMLElement;
  obs: HTMLElement;
  inf: HTMLElement;
  bless: HTMLElement;
  data: HTMLElement;
  foot: HTMLElement;
  run: HTMLElement;
}

export class ReportCard {
  private countRaf = 0;
  private dissolveTimer = 0;
  private last: { data: ReportData; copy: ReportCopy; runIndex: number; frames: number } | null = null;

  constructor(
    private root: HTMLElement,
    private els: ReportCardEls,
    private handlers: ReportCardHandlers,
  ) {
    const bind = (id: string, fn: () => void) => {
      this.root.querySelector<HTMLButtonElement>(`#${id}`)?.addEventListener('click', fn);
    };
    bind('reportAgain', () => {
      this.hide();
      this.handlers.onAgain();
    });
    bind('reportReroll', () => this.handlers.onReroll());
    bind('reportSave', () => this.handlers.onSave());
    bind('reportSandbox', () => this.handlers.onSandbox());
  }

  get visible(): boolean {
    return !this.root.hidden;
  }

  show(data: ReportData, copy: ReportCopy, runIndex: number, frames: number): void {
    this.last = { data, copy, runIndex, frames };
    this.root.hidden = false;
    this.root.classList.remove('dissolving');
    this.paint(data, copy, runIndex, frames);
  }

  /** 换一份：旧内容先溶解（CSS 动画 REPORT_UI.dissolveMs），再换文案浮现（§6）。 */
  reroll(data: ReportData, copy: ReportCopy, runIndex: number, frames: number): void {
    if (this.root.hidden) {
      this.show(data, copy, runIndex, frames);
      return;
    }
    window.clearTimeout(this.dissolveTimer);
    this.root.classList.add('dissolving');
    this.dissolveTimer = window.setTimeout(() => {
      this.root.classList.remove('dissolving');
      this.root.classList.add('reappearing');
      this.paint(data, copy, runIndex, frames);
      window.setTimeout(() => this.root.classList.remove('reappearing'), 320);
    }, REPORT_UI.dissolveMs);
  }

  private paint(data: ReportData, copy: ReportCopy, runIndex: number, frames: number): void {
    // 标签（2–3 个）
    this.els.tags.innerHTML = '';
    for (const tag of copy.tags) {
      const chip = document.createElement('span');
      chip.className = 'tag-chip';
      chip.textContent = tag;
      this.els.tags.appendChild(chip);
    }

    this.els.obs.textContent = copy.observation;
    this.els.inf.textContent = copy.inference;
    this.els.bless.textContent = copy.blessing;
    this.els.foot.textContent = copy.foot;
    this.els.run.textContent = `SEQ ${String(runIndex).padStart(2, '0')} · ${frames} 帧`;

    // 三项数据（全部真实读数）
    this.els.data.innerHTML = '';
    for (const item of data.items) {
      const li = document.createElement('li');
      const label = document.createElement('span');
      label.className = 'd-label';
      label.textContent = item.label;
      const value = document.createElement('span');
      value.className = 'd-value';
      value.textContent = item.value;
      const src = document.createElement('span');
      src.className = 'd-src';
      src.textContent = item.source;
      li.append(label, value, src);
      this.els.data.appendChild(li);
    }

    // 适配率数字上滚（表现层，不影响数据）
    this.cancelCount();
    const target = data.rate;
    const start = performance.now();
    const dur = 900;
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - k, 3);
      this.els.rate.textContent = String(Math.round(target * eased)).padStart(2, '0');
      if (k < 1) this.countRaf = requestAnimationFrame(tick);
    };
    this.countRaf = requestAnimationFrame(tick);
  }

  hide(): void {
    this.cancelCount();
    window.clearTimeout(this.dissolveTimer);
    this.root.classList.remove('dissolving', 'reappearing');
    this.root.hidden = true;
  }

  private cancelCount(): void {
    if (this.countRaf) cancelAnimationFrame(this.countRaf);
    this.countRaf = 0;
  }

  /**
   * 保存卡片：离屏渲染 720×960 PNG（§6 / §13.8）。
   * 只画报告文字 + 可选的骨架剪影，**不含视频帧、不含任何身份信息**。
   * @returns PNG Blob；失败返回 null
   */
  async exportPng(silhouette: HTMLCanvasElement | null): Promise<Blob | null> {
    const snapshot = this.last;
    if (!snapshot) return null;
    const W = REPORT_UI.cardW;
    const H = REPORT_UI.cardH;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d');
    if (!g) return null;

    // 背景
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#070c16');
    bg.addColorStop(0.55, '#0a1424');
    bg.addColorStop(1, '#05070d');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    // 边框与角标
    g.strokeStyle = 'rgba(120,220,255,0.35)';
    g.lineWidth = 2;
    g.strokeRect(20, 20, W - 40, H - 40);
    g.fillStyle = 'rgba(120,220,255,0.75)';
    g.font = '600 22px ui-monospace, monospace';
    g.textAlign = 'left';
    g.fillText('义体适配报告 / PALM-01', 44, 72);
    g.textAlign = 'right';
    g.fillStyle = 'rgba(150,190,220,0.6)';
    g.font = '18px ui-monospace, monospace';
    g.fillText(`SEQ ${String(snapshot.runIndex).padStart(2, '0')}`, W - 44, 72);

    // 适配率
    g.textAlign = 'left';
    g.fillStyle = '#eaf8ff';
    g.font = '700 148px ui-monospace, monospace';
    g.fillText(String(snapshot.data.rate), 44, 240);
    const rateW = g.measureText(String(snapshot.data.rate)).width;
    g.font = '400 44px ui-monospace, monospace';
    g.fillStyle = 'rgba(150,220,255,0.8)';
    g.fillText('%', 44 + rateW + 8, 240);
    g.font = '20px ui-monospace, monospace';
    g.fillStyle = 'rgba(140,180,210,0.85)';
    g.fillText('适配度 / 由保持时长、伸展度、抖幅三项加权', 44, 282);

    // 标签
    let tx = 44;
    g.font = '600 22px system-ui, sans-serif';
    for (const tag of snapshot.copy.tags) {
      const w = g.measureText(tag).width + 28;
      g.strokeStyle = 'rgba(120,220,255,0.55)';
      g.lineWidth = 1.5;
      roundRect(g, tx, 306, w, 40, 20);
      g.stroke();
      g.fillStyle = 'rgba(210,245,255,0.95)';
      g.fillText(tag, tx + 14, 334);
      tx += w + 12;
    }

    // 骨架剪影（可选）：只画关节点连线，作为「这只手」的记号，放右上角不占正文
    if (silhouette && silhouette.width > 0) {
      const box = { x: 392, y: 96, w: 284, h: 200 };
      g.save();
      g.globalAlpha = 0.42;
      g.strokeStyle = '#7fe4ff';
      g.lineWidth = 2;
      try {
        g.drawImage(silhouette, box.x, box.y, box.w, box.h);
      } catch {
        /* 跨画布绘制失败：忽略剪影，不影响导出 */
      }
      g.restore();
    }

    // 三段式（行距按测量结果推进，标签不再压上一段正文）
    let y = 404;
    const paras: [string, string][] = [
      ['观察', snapshot.copy.observation],
      ['推论', snapshot.copy.inference],
      ['祝福', snapshot.copy.blessing],
    ];
    for (const [label, text] of paras) {
      g.fillStyle = 'rgba(120,220,255,0.85)';
      g.font = '600 15px ui-monospace, monospace';
      g.fillText(label, 44, y);
      y += 30;
      g.fillStyle = 'rgba(228,244,255,0.94)';
      g.font = '21px system-ui, -apple-system, sans-serif';
      const lines = wrapText(g, text, W - 88);
      for (const line of lines) {
        g.fillText(line, 44, y);
        y += 30;
      }
      y += 14;
    }

    // 分隔线
    y += 6;
    g.strokeStyle = 'rgba(120,220,255,0.18)';
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(44, y);
    g.lineTo(W - 44, y);
    g.stroke();
    y += 30;

    // 三项数据
    g.font = '17px ui-monospace, monospace';
    for (const item of snapshot.data.items) {
      if (y > H - 120) break;
      g.fillStyle = 'rgba(150,190,220,0.7)';
      g.fillText(item.label, 44, y);
      g.fillStyle = 'rgba(235,250,255,0.95)';
      g.textAlign = 'right';
      g.fillText(item.value, W - 44, y);
      g.textAlign = 'left';
      y += 30;
    }

    // 页脚（红线声明）
    g.fillStyle = 'rgba(120,160,190,0.7)';
    g.font = '15px system-ui, sans-serif';
    const footLines = wrapText(g, snapshot.copy.foot || '读数全部在本机计算，没有一帧画面离开这台设备。', W - 88);
    let fy = H - 40 - (footLines.length - 1) * 22;
    for (const line of footLines) {
      g.fillText(line, 44, fy);
      fy += 22;
    }

    return await new Promise<Blob | null>((resolve) => {
      if (typeof c.toBlob !== 'function') {
        resolve(null);
        return;
      }
      c.toBlob((b) => resolve(b), 'image/png');
    });
  }
}

function roundRect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

function wrapText(g: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const out: string[] = [];
  let line = '';
  for (const ch of text) {
    if (ch === '\n') {
      out.push(line);
      line = '';
      continue;
    }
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
