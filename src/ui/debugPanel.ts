/**
 * 调试面板（PALM-01 §5 / §8.3 / §12.1 + PINCH-02 §13.5 / §9）
 *
 * 展示：状态 / 三类手势相位与置信度 / 仲裁结果 / 充能 / 帧率 / 检测耗时 / 实时读数。
 * 操作：手动派发手势、进出沙盒、换报告、保存卡片、切输入源、切性能档、切文案档、导出埋点、静音。
 * 打开方式：URL 加 ?debug=1，或长按右上角热区 600ms。
 */

import { COPY_TIERS, COPY_TIER_LABEL, type CopyTier, type PerfTier } from '../config/constants';
import type { GestureArbiter } from '../core/arbiter';
import type { EventBus } from '../core/eventBus';
import type { FistRecognizer } from '../core/gestureFist';
import type { PalmRecognizer } from '../core/gesturePalm';
import type { PinchRecognizer } from '../core/gesturePinch';
import type { WaveRecognizer } from '../core/gestureWave';
import type { HandMetrics } from '../core/metrics';
import type { StateMachine } from '../core/stateMachine';
import type { HandTracker, InputSource } from '../core/tracker';
import type { GestureCapability } from '../play/types';
import type { FallbackController } from './fallback';

export interface DebugDeps {
  bus: EventBus;
  sm: StateMachine;
  palm: PalmRecognizer;
  pinch: PinchRecognizer;
  fist: FistRecognizer;
  wave: WaveRecognizer;
  arbiter: GestureArbiter;
  tracker: HandTracker;
  metrics: HandMetrics;
  fallback: FallbackController;
  getFps(): number;
  getPerf(): PerfTier;
  setPerf(t: PerfTier): void;
  getCopyTier(): CopyTier;
  setCopyTier(t: CopyTier): void;
  getHandCount(): number;
  getCaps(): GestureCapability[];
  getPlays(): { id: string; title: string; required: GestureCapability[] }[];
  getActivePlay(): string;
  enterPlay(id: string): void;
  exitPlay(): void;
  reroll(): void;
  saveCard(): void;
  exportTrack(): string;
  getMute(): boolean;
  setMute(m: boolean): void;
  getWebgl(): boolean;
}

export class DebugPanel {
  private rows: Record<string, HTMLElement> = {};
  private lastPaint = 0;
  private simTimer = 0;

  constructor(
    private root: HTMLElement,
    private hot: HTMLElement,
    private deps: DebugDeps,
  ) {
    this.root.innerHTML = `
      <h4>STATE</h4>
      <div class="row"><span>state / palm</span><span id="d-state">-</span></div>
      <div class="row"><span>pinch phase / dist</span><span id="d-pinch">-</span></div>
      <div class="row"><span>fist phase / charge</span><span id="d-fist">-</span></div>
      <div class="row"><span>wave rev / swing</span><span id="d-wave">-</span></div>
      <div class="row"><span>arbitration</span><span id="d-arb">-</span></div>
      <div class="row"><span>confidence / ext</span><span id="d-conf">-</span></div>
      <div class="row"><span>charge</span><span id="d-charge">-</span></div>
      <div class="row"><span>perf / fps</span><span id="d-perf">-</span></div>
      <div class="row"><span>detect ms / hands</span><span id="d-detect">-</span></div>
      <div class="row"><span>hold / jitter</span><span id="d-hold">-</span></div>
      <div class="row"><span>source / render</span><span id="d-src">-</span></div>
      <h4>DISPATCH</h4>
      <div class="btns" id="d-dispatch"></div>
      <h4>SANDBOX</h4>
      <div class="btns" id="d-play"></div>
      <h4>REPORT</h4>
      <div class="btns" id="d-report"></div>
      <h4>INPUT</h4>
      <div class="btns" id="d-input"></div>
      <h4>PERF TIER</h4>
      <div class="btns" id="d-perfbtn"></div>
      <h4>COPY TIER（语气）</h4>
      <div class="btns" id="d-copy"></div>
      <h4>TRACK / MUTE / SIM</h4>
      <div class="btns" id="d-sim"></div>
    `;

    const q = (id: string) => this.root.querySelector<HTMLElement>(`#${id}`)!;
    for (const k of ['state', 'pinch', 'fist', 'wave', 'arb', 'conf', 'charge', 'perf', 'detect', 'hold', 'src']) {
      this.rows[k] = q(`d-${k}`);
    }

    const btn = (host: HTMLElement, label: string, fn: () => void) => {
      const b = document.createElement('button');
      b.textContent = label;
      b.onclick = fn;
      host.appendChild(b);
      return b;
    };

    // 手势派发
    const dispatch = q('d-dispatch');
    btn(dispatch, 'pinch.tap', () => this.deps.pinch.debugTap(performance.now()));
    btn(dispatch, 'pinch.hold 满', () => this.deps.pinch.debugHold(performance.now()));
    btn(dispatch, 'fist', () => this.deps.bus.emit('fist.start', performance.now()));
    btn(dispatch, 'fist.end', () => this.deps.bus.emit('fist.end', performance.now()));
    btn(dispatch, 'wave → EXIT', () => this.deps.wave.debugFire(performance.now()));

    // 沙盒
    const play = q('d-play');
    for (const p of this.deps.getPlays()) {
      btn(play, p.title, () => this.deps.enterPlay(p.id));
    }
    btn(play, '退出沙盒', () => this.deps.exitPlay());

    // 报告
    const rep = q('d-report');
    btn(rep, '换一份（溶解）', () => this.deps.reroll());
    btn(rep, '保存 PNG', () => this.deps.saveCard());

    // 输入源
    const input = q('d-input');
    for (const [label, src] of [
      ['摄像头', 'camera'],
      ['模拟手', 'simulated'],
    ] as [string, InputSource][]) {
      btn(input, label, () => this.deps.tracker.switchTo(src));
    }

    // 性能档
    const perf = q('d-perfbtn');
    for (const t of ['high', 'mid', 'low'] as PerfTier[]) {
      btn(perf, t, () => {
        this.deps.setPerf(t);
        this.paintTier();
      });
    }

    // 文案档（语气切换，CONTENT-03 §6）
    const copy = q('d-copy');
    for (const t of COPY_TIERS) {
      const b = btn(copy, COPY_TIER_LABEL[t], () => {
        this.deps.setCopyTier(t);
        this.paintTier();
      });
      b.dataset.tier = t;
    }

    // 埋点导出 / 静音 / 模拟 / 兜底
    const sim = q('d-sim');
    btn(sim, '导出埋点 JSON', () => {
      const json = this.deps.exportTrack();
      void navigator.clipboard?.writeText(json).catch(() => undefined);
      console.log(json);
      this.deps.fallback.toast('埋点已复制到剪贴板（仅本地）');
    });
    const muteBtn = btn(sim, '静音', () => {
      const next = !this.deps.getMute();
      this.deps.setMute(next);
      muteBtn.textContent = next ? '取消静音' : '静音';
    });
    muteBtn.textContent = this.deps.getMute() ? '取消静音' : '静音';
    btn(sim, '模拟张手 2s', () => {
      this.deps.tracker.simHand.manualCurl = 0.1;
      window.clearTimeout(this.simTimer);
      this.simTimer = window.setTimeout(() => {
        this.deps.tracker.simHand.manualCurl = null;
      }, 2000);
    });
    btn(sim, '切触摸兜底', () => {
      this.deps.fallback.fallbackMode = true;
      this.deps.fallback.toast('已切到触摸兜底：按住屏幕即可');
    });
    btn(sim, '关闭面板', () => this.toggle(false));

    this.paintTier();

    // 长按热区打开
    let holdTimer = 0;
    this.hot.addEventListener('pointerdown', () => {
      holdTimer = window.setTimeout(() => this.toggle(), 600);
    });
    this.hot.addEventListener('pointerup', () => window.clearTimeout(holdTimer));
    this.hot.addEventListener('pointercancel', () => window.clearTimeout(holdTimer));

    if (new URLSearchParams(location.search).get('debug') === '1') this.toggle(true);
  }

  get visible(): boolean {
    return !this.root.hidden;
  }

  toggle(force?: boolean): void {
    const next = force ?? this.root.hidden;
    this.root.hidden = !next;
  }

  /** 每帧调用，内部节流到 ~8fps。 */
  update(now: number): void {
    if (this.root.hidden) return;
    if (now - this.lastPaint < 125) return;
    this.lastPaint = now;

    const { sm, palm, pinch, fist, wave, arbiter, tracker, metrics, getFps, getPerf, getHandCount, getWebgl } = this.deps;
    this.rows.state.textContent = `${sm.state} / ${palm.phase}`;
    this.rows.pinch.textContent = `${pinch.phase} / ${pinch.distance.toFixed(2)}`;
    this.rows.fist.textContent = `${fist.phase} / ${(fist.progress * 100).toFixed(0)}%`;
    this.rows.wave.textContent = `${wave.reversals} / ${wave.lastSwing.toFixed(2)}`;
    const a = arbiter.last;
    this.rows.arb.textContent = a.winner ? `${a.winner}${a.losers.length ? ` (压掉 ${a.losers.length})` : ''}` : '—';
    this.rows.conf.textContent = `${palm.confidence ? palm.confidence.toFixed(2) : '—'} / ${palm.extension.toFixed(2)}`;
    this.rows.charge.textContent = `${(palm.progress * 100).toFixed(0)}%`;
    this.rows.perf.textContent = `${getPerf()} / ${getFps().toFixed(0)}fps`;
    this.rows.detect.textContent = `${tracker.lastDetectMs.toFixed(1)}ms / ${getHandCount()}`;
    this.rows.hold.textContent = `${metrics.lastHoldSec.toFixed(1)}s / ${metrics.lastJitter.toFixed(3)}`;
    this.rows.src.textContent = `${tracker.status} / ${getWebgl() ? 'webgl' : '2d'}`;
  }

  private paintTier(): void {
    const perf = this.deps.getPerf();
    this.root.querySelectorAll<HTMLButtonElement>('#d-perfbtn button').forEach((b) => {
      b.classList.toggle('on', b.textContent === perf);
    });
    const copy = this.deps.getCopyTier();
    this.root.querySelectorAll<HTMLButtonElement>('#d-copy button').forEach((b) => {
      b.classList.toggle('on', b.dataset.tier === copy);
    });
  }
}
