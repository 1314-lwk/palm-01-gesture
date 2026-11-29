/**
 * 沙盒控制器（PINCH-02 §5 / §7）
 *
 * 职责：把「状态机状态」翻译成「玩法生命周期」，并给玩法提供只读输入。
 *  - 只认状态，不认具体玩法：SANDBOX 进入时向注册表要一个 id（或取状态机带入的 id）；
 *  - 离开 SANDBOX（任何原因：挥手退出、UI 退出、超时）一律走 registry.exit（幂等）；
 *  - 玩法画布独立于 WebGL 层，WebGL 不可用时沙盒照常可玩。
 */

import { PALM, PLAY } from '../config/constants';
import type { AudioLayer } from '../audio/audioLayer';
import type { BusEvent, EventBus } from '../core/eventBus';
import type { HandFrame } from '../core/normalizer';
import type { CopyValues } from '../copy/template';
import { trackLog } from '../telemetry/track';
import { PlayRegistry } from './registry';
import { PLAY_EVENTS, type GestureCapability, type PlayContext } from './types';

export interface PlayControllerDeps {
  bus: EventBus;
  audio: AudioLayer;
  canvas: HTMLCanvasElement;
  primaryHand(): HandFrame | null;
  values(): CopyValues;
  /** 状态机带入的玩法 id（play.enter 的 text）。 */
  activePlayId(): string;
  toast(msg: string): void;
  exitSandbox(reason: string): void;
}

export class PlayController {
  readonly registry = new PlayRegistry();
  /** 全部手势能力可用（PINCH-02 全量实现）；后续若要按设备降级，只改这里。 */
  private caps: GestureCapability[] = ['palm', 'pinch', 'fist', 'wave'];

  private g: CanvasRenderingContext2D;
  private w = 1;
  private h = 1;
  private lastGestureAt = 0;
  private ctx: PlayContext;
  private offs: (() => void)[] = [];

  constructor(private deps: PlayControllerDeps) {
    this.g = deps.canvas.getContext('2d')!;
    this.ctx = {
      g: this.g,
      width: 1,
      height: 1,
      bus: deps.bus,
      audio: deps.audio,
      primaryHand: () => deps.primaryHand(),
      exit: (reason = 'user') => deps.exitSandbox(reason),
      toast: (m) => deps.toast(m),
      values: () => deps.values(),
    };

    for (const t of PLAY_EVENTS) {
      this.offs.push(
        deps.bus.on(t, (e) => {
          this.lastGestureAt = e.ts;
          const mod = this.registry.active;
          if (!mod?.onEvent) return;
          try {
            mod.onEvent(e as BusEvent, this.ctx);
          } catch (err) {
            reportPlayError('event', err);
          }
        }),
      );
    }
  }

  get activeId(): string {
    return this.registry.activeId;
  }

  get activeTitle(): string {
    return this.registry.active?.title ?? '';
  }

  get options(): { id: string; title: string; required: GestureCapability[] }[] {
    return this.registry.list().filter((p) => this.registry.canEnter(p.id, this.caps)).map((p) => ({
      id: p.id,
      title: p.title,
      required: p.required,
    }));
  }

  /** 加权抽一个（状态机进入 SANDBOX 且没有指定 id 时用）。 */
  pickPlay(): string | null {
    return this.registry.pick(this.caps);
  }

  canEnter(id: string): boolean {
    return this.registry.canEnter(id, this.caps);
  }

  resize(w: number, h: number, dpr: number): void {
    this.w = w;
    this.h = h;
    this.ctx.width = w;
    this.ctx.height = h;
    const c = this.deps.canvas;
    c.width = Math.max(1, Math.round(w * dpr));
    c.height = Math.max(1, Math.round(h * dpr));
    this.g.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.g.lineCap = 'round';
    this.g.lineJoin = 'round';
  }

  /** 状态机状态变化（唯一入口）。 */
  onState(state: string, ts: number): void {
    if (state === 'SANDBOX') {
      const id = this.deps.activePlayId() || this.pickPlay() || '';
      if (!id) {
        this.deps.toast('暂无可用玩法');
        this.deps.exitSandbox('no-play');
        return;
      }
      const ok = this.registry.enter(id, this.ctx, ts, this.caps);
      if (!ok) {
        this.deps.toast('该玩法需要的手势当前不可用');
        this.deps.exitSandbox('blocked');
        return;
      }
      this.lastGestureAt = ts;
      trackLog.push({ type: 'play.enter', id, ts });
      this.deps.toast(`${this.registry.active?.title ?? id} · 挥手退出`);
    } else {
      const leavingId = this.registry.activeId;
      const dur = this.registry.exit(this.ctx, ts);
      if (dur > 0) {
        this.g.clearRect(0, 0, this.w, this.h);
        trackLog.push({ type: 'play.exit', id: leavingId, duration: Math.round(dur), ts });
      }
    }
  }

  /** 沙盒内每帧：推进 + 绘制；超时无手势自动退出（不卡死）。 */
  update(dtMs: number, now: number): void {
    const mod = this.registry.active;
    if (!mod) return;
    if (now - this.lastGestureAt > PLAY.idleExitMs) {
      this.deps.toast('太久没动，已退出沙盒');
      this.deps.exitSandbox('idle');
      return;
    }
    try {
      mod.update?.(this.ctx, dtMs, now);
    } catch (err) {
      reportPlayError('update', err);
      this.deps.exitSandbox('error');
    }
  }

  draw(): void {
    const mod = this.registry.active;
    if (!mod) return;
    this.g.clearRect(0, 0, this.w, this.h);
    try {
      mod.draw?.(this.ctx);
    } catch (err) {
      reportPlayError('draw', err);
      this.deps.exitSandbox('error');
    }
  }

  /** 每帧读取当前手部伸展度阈值，供热区提示用。 */
  get palmHint(): boolean {
    const h = this.deps.primaryHand();
    return !!h && h.extension >= PALM.enterThreshold;
  }

  dispose(): void {
    for (const off of this.offs) off();
    this.offs.length = 0;
    this.registry.dispose(this.ctx, performance.now());
  }
}

function reportPlayError(stage: string, err: unknown): void {
  const msg = err instanceof Error ? err.message : String(err);
  trackLog.push({ type: 'error', code: `play.${stage}`, message: msg.slice(0, 200), ts: performance.now() });
}
