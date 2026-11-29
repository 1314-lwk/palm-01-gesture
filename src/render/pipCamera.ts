/**
 * 画中画：仅手部（§9.2）
 *
 * - 左上角，距边 12–16px（避开安全区），宽 88–110px，竖版 3:4，圆角 12–16px；
 * - 前置摄像头镜像显示，cover 裁切，按 pipFps 隔帧更新（用 canvas 自绘以真正控频）；
 * - 状态灯：未识别（灰 + 把手举起来）/ 识别中（描边呼吸）/ 成功（脉冲一次）/ 异常；
 * - 默认不拍脸：摄像头固定前置广角，UI 只做手部取景框提示，不做人脸相关处理；
 * - 可折叠为小圆点。
 */

import { PERF } from '../config/constants';

export type PipStatus = 'idle' | 'detecting' | 'success' | 'error';

const W = 96;
const H = 128;
const SCALE = 2;

export class PipCamera {
  private ctx: CanvasRenderingContext2D;
  private video: HTMLVideoElement | null = null;
  private acc = 0;
  private interval = 1000 / PERF.pipFps;
  private collapsed = false;
  private successUntil = 0;

  constructor(
    private root: HTMLDivElement,
    canvas: HTMLCanvasElement,
    private statusText: HTMLElement,
    collapseBtn: HTMLButtonElement,
  ) {
    canvas.width = W * SCALE;
    canvas.height = H * SCALE;
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    this.ctx = canvas.getContext('2d')!;
    this.ctx.scale(SCALE, SCALE);
    this.setStatus('idle');

    collapseBtn.addEventListener('click', () => {
      this.collapsed = !this.collapsed;
      this.root.classList.toggle('collapsed', this.collapsed);
    });

    this.drawPlaceholder();
  }

  attach(video: HTMLVideoElement | null): void {
    this.video = video;
    if (!video) {
      this.drawPlaceholder();
      this.setStatus('idle');
    }
  }

  setStatus(status: PipStatus, text?: string): void {
    this.root.dataset.state = status;
    const label =
      text ??
      (status === 'idle'
        ? '把手举起来'
        : status === 'detecting'
          ? '识别中…'
          : status === 'success'
            ? '已识别'
            : '识别异常 · 可点按兜底');
    this.statusText.textContent = label;
    if (status === 'success') this.successUntil = performance.now() + 900;
  }

  /** 每渲染帧调用，内部按 pipFps 节流。 */
  update(dtMs: number): void {
    if (this.collapsed) return;
    this.acc += dtMs;
    if (this.acc < this.interval) return;
    this.acc = 0;

    const v = this.video;
    const ctx = this.ctx;
    if (!v || v.readyState < 2 || !v.videoWidth) {
      this.drawPlaceholder();
      return;
    }

    // cover 裁切
    const vw = v.videoWidth;
    const vh = v.videoHeight;
    const targetAspect = W / H;
    const srcAspect = vw / vh;
    let sw = vw;
    let sh = vh;
    let sx = 0;
    let sy = 0;
    if (srcAspect > targetAspect) {
      sw = vh * targetAspect;
      sx = (vw - sw) / 2;
    } else {
      sh = vw / targetAspect;
      sy = (vh - sh) * 0.34; // 偏向画面上部：手通常举在中上部
    }

    // 清屏后绘制（镜像由 CSS scaleX(-1) 负责，与 normalizer 的镜像约定一致）
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(v, sx, sy, sw, sh, 0, 0, W, H);

    // 取景框
    ctx.strokeStyle = 'rgba(95,240,255,0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(10.5, 26.5, W - 21, H - 46);
    ctx.fillStyle = 'rgba(95,240,255,0.09)';
    ctx.fillRect(10.5, 26.5, W - 21, H - 46);
  }

  private drawPlaceholder(): void {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(10,18,26,0.9)';
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = 'rgba(95,240,255,0.22)';
    ctx.setLineDash([3, 4]);
    ctx.strokeRect(12.5, 26.5, W - 25, H - 48);
    ctx.setLineDash([]);

    ctx.strokeStyle = 'rgba(95,240,255,0.5)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    // 手部剪影
    ctx.moveTo(34, 104);
    ctx.lineTo(32, 76);
    ctx.lineTo(33, 62);
    ctx.lineTo(37, 62);
    ctx.lineTo(38, 70);
    ctx.lineTo(38, 50);
    ctx.lineTo(42, 50);
    ctx.lineTo(43, 68);
    ctx.lineTo(43, 46);
    ctx.lineTo(47, 46);
    ctx.lineTo(48, 68);
    ctx.lineTo(48, 54);
    ctx.lineTo(52, 54);
    ctx.lineTo(53, 70);
    ctx.lineTo(57, 64);
    ctx.lineTo(60, 66);
    ctx.lineTo(58, 82);
    ctx.lineTo(56, 104);
    ctx.stroke();

    ctx.fillStyle = 'rgba(95,240,255,0.42)';
    ctx.font = '8px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('NO SIGNAL', W / 2, 118);
  }

  get isSuccessFlash(): boolean {
    return performance.now() < this.successUntil;
  }
}
