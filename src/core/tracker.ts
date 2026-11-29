/**
 * 检测器封装与节流（§3 / §5）
 *
 * - MediaPipe Hand Landmarker（21 关键点），runningMode = VIDEO；
 * - 检测按 PERF.detectFps 节流（15–20fps 区间），渲染仍是满帧；
 * - 只输出 RawHand（视频归一化坐标），归一化/镜像交给 normalizer；
 * - 不落盘、不上传任何帧（§11 隐私红线）。
 */

import { FilesetResolver, HandLandmarker, type HandLandmarkerResult } from '@mediapipe/tasks-vision';
import { PERF } from '../config/constants';
import type { RawHand } from './normalizer';
import { SimHand } from './simHand';

export type TrackerStatus =
  | 'idle'
  | 'loading'
  | 'requesting'
  | 'running'
  | 'simulated'
  | 'denied'
  | 'error';

export type InputSource = 'camera' | 'simulated';

export interface TrackerHandlers {
  onHands(hands: RawHand[], ts: number): void;
  onStatus(status: TrackerStatus, detail?: string): void;
  onVideoReady(video: HTMLVideoElement | null): void;
}

const MODEL_URL = './models/hand_landmarker.task';
const WASM_URL = './wasm';

export class HandTracker {
  status: TrackerStatus = 'idle';
  source: InputSource = 'camera';
  /** 摄像头视频元素（画中画复用；不上传、不录制）。 */
  video: HTMLVideoElement | null = null;
  /** 最近一次检测耗时，调试面板展示。 */
  lastDetectMs = 0;

  private landmarker: HandLandmarker | null = null;
  private raf = 0;
  private lastDetect = 0;
  private lastVideoTime = -1;
  private sim = new SimHand();
  private stream: MediaStream | null = null;
  private running = false;

  constructor(private handlers: TrackerHandlers) {}

  get simHand(): SimHand {
    return this.sim;
  }

  private setStatus(s: TrackerStatus, detail?: string): void {
    this.status = s;
    this.handlers.onStatus(s, detail);
  }

  /** 启动（默认真实摄像头 + 模型）。失败时由上层决定是否切触摸兜底。 */
  async start(source: InputSource): Promise<void> {
    this.source = source;
    this.running = true;

    if (source === 'simulated') {
      this.setStatus('simulated');
      this.startLoop();
      return;
    }

    try {
      if (!this.landmarker) {
        this.setStatus('loading');
        const fileset = await FilesetResolver.forVisionTasks(WASM_URL);
        const create = (delegate: 'GPU' | 'CPU') =>
          HandLandmarker.createFromOptions(fileset, {
            baseOptions: { modelAssetPath: MODEL_URL, delegate },
            runningMode: 'VIDEO',
            numHands: 2,
            minHandDetectionConfidence: 0.5,
            minHandPresenceConfidence: 0.5,
            minTrackingConfidence: 0.5,
          });
        try {
          this.landmarker = await create('GPU');
        } catch {
          // 部分安卓机 GPU delegate 初始化失败，回落 CPU
          this.landmarker = await create('CPU');
        }
      }

      this.setStatus('requesting');
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: 'user',
          width: { ideal: 720 },
          height: { ideal: 960 },
          frameRate: { ideal: 30, max: 30 },
        },
      });
      this.stream = stream;

      const video = document.createElement('video');
      video.playsInline = true;
      video.muted = true;
      video.autoplay = true;
      video.setAttribute('playsinline', 'true');
      video.setAttribute('webkit-playsinline', 'true');
      video.srcObject = stream;
      await video.play().catch(() => undefined);
      this.video = video;
      this.handlers.onVideoReady(video);
      this.lastVideoTime = -1;

      this.setStatus('running');
      this.startLoop();
    } catch (err) {
      const name = (err as DOMException)?.name ?? 'Error';
      const denied = name === 'NotAllowedError' || name === 'SecurityError' || name === 'NotFoundError';
      this.setStatus(denied ? 'denied' : 'error', (err as Error)?.message);
      this.stop();
    }
  }

  stop(): void {
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    if (this.stream) {
      for (const t of this.stream.getTracks()) t.stop();
      this.stream = null;
    }
    if (this.video) {
      this.video.srcObject = null;
    }
    this.video = null;
    this.handlers.onVideoReady(null);
  }

  /** 页面隐藏时释放摄像头（§11），恢复时重建。 */
  async pause(): Promise<void> {
    if (!this.running) return;
    const src = this.source;
    this.stop();
    if (src === 'camera') {
      // 恢复由 main 的 visibilitychange 触发 start()，这里只保留状态
      this.setStatus('idle');
    }
  }

  /** 切换到模拟源（调试面板）。 */
  switchTo(source: InputSource): void {
    this.stop();
    void this.start(source);
  }

  private startLoop(): void {
    if (this.raf) cancelAnimationFrame(this.raf);
    const interval = 1000 / PERF.detectFps;
    const tick = (now: number) => {
      if (!this.running) return;
      this.raf = requestAnimationFrame(tick);
      if (now - this.lastDetect < interval) return;
      this.lastDetect = now;

      if (this.source === 'simulated') {
        const hands = this.sim.update(now);
        this.emit(hands, now);
        return;
      }

      const video = this.video;
      if (!video || video.readyState < 2) return;
      // 视频帧未更新则跳过（iOS 上重复喂同一帧会拖慢流水线）
      if (video.currentTime === this.lastVideoTime) return;
      this.lastVideoTime = video.currentTime;

      const t0 = performance.now();
      try {
        const result = this.landmarker?.detectForVideo(video, now);
        if (result) this.emit(this.toRaw(result), now);
      } catch {
        // 检测偶发失败不应中断链路
      }
      this.lastDetectMs = performance.now() - t0;
    };
    this.raf = requestAnimationFrame(tick);
  }

  private emit(hands: RawHand[], ts: number): void {
    this.handlers.onHands(hands, ts);
  }

  private toRaw(result: HandLandmarkerResult): RawHand[] {
    const out: RawHand[] = [];
    const n = result.landmarks?.length ?? 0;
    for (let i = 0; i < n; i++) {
      const lm = result.landmarks[i];
      if (!lm || lm.length < 21) continue;
      const cat = result.handedness?.[i]?.[0];
      const pts = new Float32Array(63);
      for (let j = 0; j < 21; j++) {
        pts[j * 3] = lm[j].x;
        pts[j * 3 + 1] = lm[j].y;
        pts[j * 3 + 2] = lm[j].z ?? 0;
      }
      // MediaPipe 的 handedness 以「镜像前」图像为准；前置摄像头未镜像时，
      // 标签与实际左右相反。此处仅用于左右手命名（§9.1 要求按掌心 x 排序），
      // 因此不依赖标签准确性，渲染层会再按 x 位置重排。
      out.push({
        handedness: cat?.categoryName === 'Left' ? 'Left' : 'Right',
        score: cat?.score ?? 0.8,
        pts,
      });
    }
    return out;
  }
}
