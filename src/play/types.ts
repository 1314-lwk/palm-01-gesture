/**
 * 玩法接口（PINCH-02 §5.1）
 *
 * 硬性约束：
 *  - 玩法之间禁止互相引用，只能通过事件总线通信（§5.2 / §15）；
 *  - enter / exit 必须成对，**exit 必须幂等**（反复进出 10 次不泄漏，§13.6）；
 *  - 玩法只读状态，不得改流程：要退出请调用 ctx.exit()，由状态机决定。
 */

import type { AudioLayer } from '../audio/audioLayer';
import type { HandFrame } from '../core/normalizer';
import type { AppEventType, BusEvent, EventBus } from '../core/eventBus';
import type { CopyValues } from '../copy/template';

/** 玩法可用的手势能力（注册时声明，注册表据此做前置校验）。 */
export type GestureCapability = 'palm' | 'pinch' | 'fist' | 'wave';

export interface PlayContext {
  /** 玩法专用 2D 画布（尺寸 = 视口 CSS 像素，已按 dpr 缩放）。 */
  g: CanvasRenderingContext2D;
  width: number;
  height: number;
  bus: EventBus;
  audio: AudioLayer;
  /** 当前主手（屏幕归一化坐标，已镜像）；无手时为 null。 */
  primaryHand(): HandFrame | null;
  /** 请求退出沙盒（派发 play.exit）。 */
  exit(reason?: string): void;
  /** 轻提示。 */
  toast(msg: string): void;
  /** 本轮真实读数（与弹幕/报告同源，禁止编造）。 */
  values(): CopyValues;
}

export interface PlayModule {
  id: string;
  title: string;
  requiredGestures: GestureCapability[];
  /** 注册表权重基数（已玩过会衰减）。 */
  weight?: number;
  enter(ctx: PlayContext): void;
  exit(ctx: PlayContext): void;
  onEvent?(e: BusEvent, ctx: PlayContext): void;
  /** 沙盒内每帧推进（dt 已扣除顿帧）。 */
  update?(ctx: PlayContext, dtMs: number, now: number): void;
  /** 沙盒内每帧绘制。 */
  draw?(ctx: PlayContext): void;
}

/** 类型守卫：玩法关心的语义事件白名单。 */
export const PLAY_EVENTS: AppEventType[] = [
  'pinch.tap',
  'pinch.holdStart',
  'pinch.progress',
  'pinch.release',
  'fist.start',
  'fist.end',
  'palm.progress',
  'palm.chargeDone',
  'palm.break',
  'hand.found',
  'hand.lost',
];
