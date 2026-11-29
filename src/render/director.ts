/**
 * 表现层导演（§10 反馈时序）
 *
 * 只负责「引爆链路的观感节奏」：铺满 → 可读窗口 → 引爆 → 散尽 → 空场。
 * 所有时间推进由主循环的 dt 累加完成（rAF 驱动），**不使用 setTimeout/倒计时**；
 * 动作做完后回报 burst.end / void.end，由状态机决定下一步（§10 注）。
 */

import { PALM } from '../config/constants';
import type { EventBus, StateId } from '../core/eventBus';
import type { BurstView } from './burstParticles';
import type { DanmakuOverlay } from './danmakuOverlay';
import type { Fx } from './fx';

type Phase = 'none' | 'fill' | 'after' | 'void';

export class Director {
  private phase: Phase = 'none';
  private t = 0;
  private readableDone = false;
  private ignited = false;
  /** 引爆后等粒子散尽的宽限，用于 burst.end 的判定 */
  private afterEnded = false;

  constructor(
    private bus: EventBus,
    private danmaku: DanmakuOverlay,
    private burst: BurstView | null,
    private fx: Fx,
  ) {}

  onState(state: StateId, ts: number): void {
    switch (state) {
      case 'BURST': {
        this.phase = 'fill';
        this.t = 0;
        this.readableDone = false;
        this.ignited = false;
        this.afterEnded = false;
        this.danmaku.beginFill();
        break;
      }
      case 'VOID': {
        this.phase = 'void';
        this.t = 0;
        this.fx.startHum();
        break;
      }
      case 'REPORT':
      case 'EXIT': {
        this.phase = 'none';
        this.fx.stopHum();
        break;
      }
      case 'IDLE':
      case 'SCAN': {
        this.phase = 'none';
        this.danmaku.stop();
        this.burst?.reset();
        this.fx.stopHum();
        break;
      }
    }
    void ts;
  }

  /** 每渲染帧调用（dt 已扣除顿帧）。 */
  update(dtMs: number): void {
    this.burst?.update(dtMs);

    switch (this.phase) {
      case 'fill': {
        this.t += dtMs;
        if (!this.readableDone && this.t >= PALM.danmakuFillMs) {
          this.readableDone = true;
          this.danmaku.enterReadable();
        }
        if (!this.ignited && this.t >= PALM.danmakuFillMs + PALM.readableWindowMs) {
          this.ignited = true;
          this.ignite();
          this.phase = 'after';
          this.t = 0;
        }
        break;
      }
      case 'after': {
        this.t += dtMs;
        // 无 WebGL 时没有粒子：按粒子存活时长收尾，保证链路照样能走完（§10 降级）
        const settled = this.burst ? !this.burst.isRunning : this.t >= PALM.particleLifeMs;
        if (!this.afterEnded && settled && this.t > 80) {
          this.afterEnded = true;
          this.phase = 'none';
          this.bus.emit('burst.end', performance.now());
        }
        break;
      }
      case 'void': {
        this.t += dtMs;
        if (this.t >= PALM.voidMs) {
          this.phase = 'none';
          this.fx.stopHum();
          this.bus.emit('void.end', performance.now());
        }
        break;
      }
      case 'none':
        break;
    }
  }

  private ignite(): void {
    const w = this.burstWidth;
    const h = this.burstHeight;
    const texts = this.danmaku.activeTexts();
    const ghost = this.danmaku.ghostCanvas;
    this.fx.impact();
    this.danmaku.ignite();
    this.burst?.explode(ghost, texts, w, h);
    this.bus.emit('burst.ignite', performance.now());
  }

  private burstWidth = 375;
  private burstHeight = 812;

  setSize(w: number, h: number): void {
    this.burstWidth = w;
    this.burstHeight = h;
  }
}
