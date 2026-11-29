/**
 * 音频层（PINCH-02 §8）
 *
 * 全部程序化生成：振荡器 + 白噪声 + 滤波，**不加载任何外部音频文件**
 * （避免首屏阻塞与跨域问题，也满足 §15「禁止加载外部音频」）。
 *
 * 约束：
 *  - AudioContext 只在**首次用户交互后**创建（浏览器自动播放策略）；
 *  - 同类音效同帧只播一次（`beginFrame` 每 rAF 调用一次）；
 *  - 引爆音爆全局节流 1500ms；
 *  - 静音开关默认跟随系统（调用方传 muted），减弱特效时音量降为 0；
 *  - 不支持 WebAudio 时静默运行，不抛错、不产生控制台警告。
 */

import { AUDIO } from '../config/constants';

type Sfx = 'scan' | 'tick' | 'boom' | 'hum' | 'report' | 'charge';

export class AudioLayer {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private humOsc: OscillatorNode | null = null;
  private humGain: GainNode | null = null;
  private muted = false;
  private reduced = false;
  private lastBoom = 0;
  private frame = 0;
  private playedThisFrame = new Set<Sfx>();
  /** 初始化失败（无 AudioContext / 被策略拦截）时置 true，之后所有调用静默返回。 */
  failed = false;

  get supported(): boolean {
    return !this.failed && typeof window !== 'undefined' && !!(window.AudioContext ?? (window as any).webkitAudioContext);
  }

  get ready(): boolean {
    return !!this.ctx;
  }

  /**
   * 首次用户交互时调用（pointerdown / keydown / 手势确认）。
   * 重复调用安全；失败不抛错。
   */
  unlock(): void {
    if (this.ctx || this.failed) return;
    if (!this.supported) {
      this.failed = true;
      return;
    }
    try {
      const Ctor = window.AudioContext ?? (window as any).webkitAudioContext;
      const ctx: AudioContext = new Ctor();
      const master = ctx.createGain();
      master.gain.value = this.effectiveGain();
      master.connect(ctx.destination);
      this.ctx = ctx;
      this.master = master;
      this.noise = makeNoise(ctx);
      void ctx.resume?.();
    } catch {
      this.failed = true;
    }
  }

  private effectiveGain(): number {
    if (this.muted || this.reduced) return 0;
    return AUDIO.enabled ? AUDIO.gain : 0;
  }

  setMuted(m: boolean): void {
    this.muted = m;
    if (this.master) this.master.gain.value = this.effectiveGain();
  }

  get isMuted(): boolean {
    return this.muted;
  }

  setReduced(r: boolean): void {
    this.reduced = r;
    if (this.master) this.master.gain.value = this.effectiveGain();
  }

  /** 每 rAF 调用一次，重置「同帧只播一次」计数器。 */
  beginFrame(): void {
    this.frame++;
    this.playedThisFrame.clear();
  }

  private gate(kind: Sfx): boolean {
    if (!this.ctx || !this.master || this.effectiveGain() === 0) return false;
    if (this.playedThisFrame.has(kind)) return false;
    this.playedThisFrame.add(kind);
    return true;
  }

  // —— 具体音效 ——

  /** 扫描上升音：锯齿波 220→660Hz，短促。 */
  scan(): void {
    if (!this.gate('scan')) return;
    const ctx = this.ctx!;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(AUDIO.scanHzFrom, t);
    osc.frequency.exponentialRampToValueAtTime(AUDIO.scanHzTo, t + AUDIO.scanMs / 1000);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.5, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + AUDIO.scanMs / 1000);
    osc.connect(g).connect(this.master!);
    osc.start(t);
    osc.stop(t + AUDIO.scanMs / 1000 + 0.02);
  }

  /** 数据跳动咔哒：高通白噪脉冲。 */
  tick(): void {
    if (!this.gate('tick') || !this.noise) return;
    const ctx = this.ctx!;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 2400;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.35, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + AUDIO.tickMs / 1000);
    src.connect(hp).connect(g).connect(this.master!);
    src.start(t, Math.random() * 0.4, AUDIO.tickMs / 1000);
  }

  /** 引爆音爆：低频冲击 + 白噪，全局节流 1500ms。 */
  boom(ts = performance.now()): void {
    if (!this.ctx || !this.master || this.effectiveGain() === 0) return;
    if (ts - this.lastBoom < AUDIO.boomThrottleMs) return;
    if (!this.gate('boom')) return;
    this.lastBoom = ts;

    const ctx = this.ctx;
    const t = ctx.currentTime;
    const dur = AUDIO.boomMs / 1000;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(AUDIO.boomHzFrom, t);
    osc.frequency.exponentialRampToValueAtTime(AUDIO.boomHzTo, t + dur);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.9, t);
    og.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(og).connect(this.master);
    osc.start(t);
    osc.stop(t + dur + 0.02);

    if (this.noise) {
      const src = ctx.createBufferSource();
      src.buffer = this.noise;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(6000, t);
      lp.frequency.exponentialRampToValueAtTime(300, t + dur * 0.7);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.5, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.8);
      src.connect(lp).connect(g).connect(this.master);
      src.start(t, 0, dur * 0.8);
    }
  }

  /** 空场嗡鸣：低频持续音（循环 oscillator）。 */
  humStart(): void {
    if (!this.ctx || !this.master || this.humOsc || this.effectiveGain() === 0) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = AUDIO.humHz;
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.28, ctx.currentTime + 0.4);
    osc.connect(g).connect(this.master);
    osc.start();
    this.humOsc = osc;
    this.humGain = g;
  }

  humStop(): void {
    const osc = this.humOsc;
    const g = this.humGain;
    this.humOsc = null;
    this.humGain = null;
    if (!osc || !g || !this.ctx) return;
    const t = this.ctx.currentTime;
    try {
      g.gain.cancelScheduledValues(t);
      g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
      osc.stop(t + 0.3);
    } catch {
      /* 已停止：忽略 */
    }
  }

  /** 报告浮现音：两段纯音上行。 */
  report(): void {
    if (!this.gate('report')) return;
    const ctx = this.ctx!;
    const t = ctx.currentTime;
    [0, 0.12].forEach((off, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = AUDIO.reportHz * (i === 0 ? 1 : 1.5);
      g.gain.setValueAtTime(0.0001, t + off);
      g.gain.exponentialRampToValueAtTime(0.4, t + off + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + off + AUDIO.reportMs / 1000);
      osc.connect(g).connect(this.master!);
      osc.start(t + off);
      osc.stop(t + off + AUDIO.reportMs / 1000 + 0.02);
    });
  }

  /** 蓄力音：频率随进度上升（沙盒能量球）。同帧只播一次，故用短音。 */
  charge(v: number): void {
    if (!this.gate('charge')) return;
    const ctx = this.ctx!;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'square';
    const hz = AUDIO.chargeHzFrom + (AUDIO.chargeHzTo - AUDIO.chargeHzFrom) * Math.max(0, Math.min(1, v));
    osc.frequency.value = hz;
    g.gain.setValueAtTime(0.12, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
    osc.connect(g).connect(this.master!);
    osc.start(t);
    osc.stop(t + 0.1);
  }

  dispose(): void {
    this.humStop();
    void this.ctx?.close().catch(() => undefined);
    this.ctx = null;
    this.master = null;
    this.noise = null;
  }
}

function makeNoise(ctx: AudioContext): AudioBuffer {
  const len = Math.floor(ctx.sampleRate * 0.5);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  return buf;
}
