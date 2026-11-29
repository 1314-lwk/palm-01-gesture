/**
 * 触摸兜底与降级（§5 / §7.3 / §12.13）
 *
 * - 5s 无手势：提示剪影放大 + 呼吸动画；
 * - 15s 无手势：显示「也可以点这里」按钮，点击等价于 palm.start；
 * - 摄像头关闭 / 识别失败 / 置信度长期偏低：整屏「按住」兜底，走同一套语义事件，
 *   玩法代码不改（状态机与渲染层完全不知道输入来自触摸还是摄像头）；
 * - 超时只加强引导，**绝不自动进入下一状态**（§7.3 末条）。
 */

import { FALLBACK, PALM } from '../config/constants';
import type { EventBus } from '../core/eventBus';
import type { PalmRecognizer } from '../core/gesturePalm';
import type { StateMachine } from '../core/stateMachine';

export class FallbackController {
  /** 兜底模式：摄像头不可用时置 true，引导按钮常驻。 */
  fallbackMode = false;

  private idleSince = performance.now();
  private holdActive = false;
  private holdStart = 0;
  private autoHold = false;
  private hintOn = false;
  private btnOn = false;
  private toastHideAt = 0;

  constructor(
    private bus: EventBus,
    private sm: StateMachine,
    private recognizer: PalmRecognizer,
    private els: {
      app: HTMLElement;
      guide: HTMLElement;
      guideBtn: HTMLButtonElement;
      toast: HTMLElement;
    },
  ) {
    const { app, guideBtn } = els;

    app.addEventListener(
      'pointerdown',
      (e) => {
        const target = e.target as HTMLElement;
        if (target.closest('button') || target.closest('.debug')) return;
        if (this.sm.state !== 'IDLE' && this.sm.state !== 'REPORT') return;
        // 只在兜底模式下接管整屏按住（摄像头正常时不抢触摸，避免误触）
        if (!this.fallbackMode && !this.btnOn) return;
        const now = performance.now();
        if (!this.recognizer.fallbackStart(now)) {
          // 冷却中：给一句提示，不推进流程
          if (this.sm.state === 'REPORT') this.toast('冷却中，稍等一下');
          return;
        }
        this.holdActive = true;
        this.autoHold = false;
        this.holdStart = now;
        this.hideGuide();
      },
      { passive: true },
    );

    const end = () => {
      if (!this.holdActive) return;
      this.holdActive = false;
      if (!this.autoHold) this.recognizer.fallbackBreak(performance.now());
      this.autoHold = false;
    };
    app.addEventListener('pointerup', end, { passive: true });
    app.addEventListener('pointercancel', end, { passive: true });
    window.addEventListener('blur', end);

    guideBtn.addEventListener('click', () => {
      const now = performance.now();
      if (!this.recognizer.fallbackStart(now)) {
        this.toast('冷却中，稍等一下');
        return;
      }
      this.holdActive = true;
      this.autoHold = true;
      this.holdStart = now;
      this.hideGuide();
    });

    this.bus.on('hand.found', () => {
      if (this.hintOn || this.btnOn) this.hideGuide();
    });
    this.bus.on('palm.start', () => this.hideGuide());
  }

  onState(state: string): void {
    if (state === 'IDLE') {
      this.idleSince = performance.now();
      this.hintOn = false;
      this.btnOn = false;
      this.els.guide.classList.remove('hint', 'hidden');
      this.els.guideBtn.hidden = !this.fallbackMode;
    } else {
      this.hideGuide();
    }
    // 注意：进入 SCAN 时**不能**取消按住 —— 充能正是在 SCAN 期间推进的，
    // 一进 SCAN 就松手会导致兜底永远充不满（只能靠 pointerup 结束）。
    if (state === 'BURST' || state === 'VOID' || state === 'REPORT' || state === 'EXIT') {
      this.holdActive = false;
      this.autoHold = false;
    }
  }

  /** 每帧调用：推进兜底充能 + 超时引导。 */
  update(now: number): void {
    // 触摸兜底充能
    if (this.holdActive) {
      const elapsed = now - this.holdStart;
      const p = Math.min(1, elapsed / FALLBACK.holdChargeMs);
      this.recognizer.fallbackProgress(now, p);
      if (p >= 1) this.holdActive = false;
    }

    // 无手势引导（只影响引导强度，不推进状态）
    if (this.sm.state === 'IDLE') {
      const idle = now - this.idleSince;
      if (!this.hintOn && idle >= PALM.guideHintAtMs) {
        this.hintOn = true;
        this.els.guide.classList.add('hint');
      }
      if (!this.btnOn && idle >= PALM.guideBtnAtMs) {
        this.btnOn = true;
        this.els.guideBtn.hidden = false;
      }
    }

    if (this.toastHideAt && now >= this.toastHideAt) {
      this.toastHideAt = 0;
      this.els.toast.classList.remove('show');
    }
  }

  hideGuide(): void {
    this.els.guide.classList.add('hidden');
    this.els.guideBtn.hidden = true;
  }

  showGuide(): void {
    this.els.guide.classList.remove('hidden', 'hint');
    this.els.guideBtn.hidden = !this.fallbackMode;
  }

  toast(msg: string): void {
    const el = this.els.toast;
    el.textContent = msg;
    el.classList.add('show');
    this.toastHideAt = performance.now() + 2000;
  }
}
