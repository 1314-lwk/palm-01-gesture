/**
 * 埋点层（PINCH-02 §9）——**纯本地，不上报**
 *
 * 队列存内存，上限 TRACK.queueLimit（500），溢出丢弃最旧。
 * 可导出 JSON 供调试面板复制；不含任何视频帧、关键点原始数据、设备标识。
 */

import { TRACK } from '../config/constants';

export type TrackEvent =
  | { type: 'session.start'; ts: number }
  | { type: 'gesture.detect'; gesture: string; confidence: number; ts: number }
  | { type: 'state.change'; from: string; to: string; ts: number }
  | { type: 'play.enter'; id: string; ts: number }
  | { type: 'play.exit'; id: string; duration: number; ts: number }
  | { type: 'error'; code: string; message: string; ts: number };

export class TrackLog {
  private q: TrackEvent[] = [];
  /** 溢出丢弃计数（调试面板可见，证明没有静默增长）。 */
  dropped = 0;

  get size(): number {
    return this.q.length;
  }

  get events(): readonly TrackEvent[] {
    return this.q;
  }

  push(e: TrackEvent): void {
    if (this.q.length >= TRACK.queueLimit) {
      this.q.shift();
      this.dropped++;
    }
    this.q.push(e);
  }

  /** 导出 JSON（仅本地：调用方负责复制到剪贴板或下载）。 */
  export(now: number): string {
    return JSON.stringify(
      {
        exportedAt: new Date(now).toISOString(),
        note: 'local only / no upload / no frames / no landmarks / no device id',
        dropped: this.dropped,
        count: this.q.length,
        events: this.q,
      },
      null,
      2,
    );
  }

  clear(): void {
    this.q.length = 0;
    this.dropped = 0;
  }
}

/** 全局单例（状态机、玩法、错误边界都往这里写）。 */
export const trackLog = new TrackLog();
