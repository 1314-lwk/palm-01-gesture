/**
 * 表现层特效（§10 T+1600ms 引爆瞬间）
 *
 * 白闪 1 帧 + 顿帧 80ms + 震动 + 色差脉冲 + 音爆（限流一次）。
 * 全部时间常量来自 constants.ts，仅影响观感，不推进流程。
 * 顿帧通过「把本帧的 dt 归零」实现，不阻塞主线程（不用 sleep/setTimeout）。
 */

import { AUDIO, PALM } from '../config/constants';

export class Fx {
  /** 减弱特效：关闭高频闪烁与震动，仅保留溶解（§11 / prefers-reduced-motion）。 */
  reduced = false;

  private flashFrames = 0;
  private stopMs = 0;
  private audio: AudioContext | null = null;
  private lastBoomAt = 0;
  private humGain: GainNode | null = null;
  private humOsc: OscillatorNode | null = null;

  constructor(
    private app: HTMLElement,
    private flashEl: HTMLElement,
  ) {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) this.reduced = true;
    mq.addEventListener('change', (e) => {
      if (e.matches) this.reduced = true;
    });
  }

  setReduced(v: boolean): void {
    this.reduced = v;
    this.app.classList.toggle('reduced', v);
    if (v) this.stopHum();
  }

  /** 引爆瞬间的整套打击反馈。 */
  impact(): void {
    if (this.reduced) {
      // 仅保留溶解：不闪、不震、顿帧减半
      this.stopMs = PALM.hitStopMs * 0.5;
      return;
    }
    this.flashFrames = PALM.whiteFlashFrames;
    this.flashEl.style.opacity = '0.92';
    this.stopMs = PALM.hitStopMs;

    this.app.classList.remove('fx-split');
    // 强制重排以重启动画
    void this.app.offsetWidth;
    this.app.classList.add('fx-split');

    this.vibrate([18, 40, 26]);
    this.boom();
  }

  /** 每帧读取：返回应使用的时间步长（顿帧期间为 0）。 */
  consumeDt(dtMs: number): number {
    if (this.flashFrames > 0) {
      this.flashFrames--;
      if (this.flashFrames === 0) {
        this.flashEl.style.transition = 'none';
        this.flashEl.style.opacity = '0';
        void this.flashEl.offsetWidth;
        this.flashEl.style.transition = '';
      }
    }
    if (this.stopMs > 0) {
      this.stopMs -= dtMs;
      return 0;
    }
    return dtMs;
  }

  vibrate(pattern: number | number[]): void {
    if (this.reduced) return;
    try {
      navigator.vibrate?.(pattern);
    } catch {
      /* 部分浏览器不支持 */
    }
  }

  /** 音爆：WebAudio 合成，无外部音频资源，单次限流。 */
  boom(): void {
    if (!AUDIO.enabled || this.reduced) return;
    const now = performance.now();
    if (now - this.lastBoomAt < 1000) return;
    this.lastBoomAt = now;

    const ctx = this.ensureAudio();
    if (!ctx) return;
    if (ctx.state === 'suspended') void ctx.resume();

    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(AUDIO.boomHzFrom, t);
    osc.frequency.exponentialRampToValueAtTime(AUDIO.boomHzTo, t + AUDIO.boomMs / 1000);
    gain.gain.setValueAtTime(AUDIO.gain, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + AUDIO.boomMs / 1000);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + AUDIO.boomMs / 1000 + 0.02);

    // 噪声层：白噪爆炸感
    const len = Math.floor((ctx.sampleRate * AUDIO.boomMs) / 1000);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = Math.pow(1 - i / len, 2.6);
      data[i] = (Math.random() * 2 - 1) * env * 0.6;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const ng = ctx.createGain();
    ng.gain.value = AUDIO.gain * 0.8;
    src.connect(ng).connect(ctx.destination);
    src.start(t);
  }

  /** VOID 期间的低频嗡鸣。 */
  startHum(): void {
    if (this.reduced || !AUDIO.enabled) return;
    const ctx = this.ensureAudio();
    if (!ctx || this.humOsc) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = AUDIO.humHz;
    gain.gain.value = 0;
    gain.gain.linearRampToValueAtTime(AUDIO.gain * 0.25, ctx.currentTime + 0.4);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    this.humOsc = osc;
    this.humGain = gain;
  }

  stopHum(): void {
    if (!this.humOsc || !this.humGain || !this.audio) return;
    const now = this.audio.currentTime;
    this.humGain.gain.cancelScheduledValues(now);
    this.humGain.gain.linearRampToValueAtTime(0, now + 0.25);
    this.humOsc.stop(now + 0.3);
    this.humOsc = null;
    this.humGain = null;
  }

  private ensureAudio(): AudioContext | null {
    if (this.audio) return this.audio;
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    try {
      this.audio = new Ctor();
    } catch {
      return null;
    }
    return this.audio;
  }
}
