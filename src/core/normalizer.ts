/**
 * 关键点归一化层（§4 / §5）
 *
 * 唯一职责：
 *  1. 把检测器输出的**视频归一化坐标**（未镜像）转换为**屏幕归一化坐标**（已镜像、
 *     cover 适配当前视口）——镜像处理只允许出现在这一层（§4 硬性规则第 3 条）；
 *  2. 计算手势判定所需的派生量：掌心尺寸、五指伸展度、置信度、手中心。
 *
 * 画中画（pipCamera）与骨架（skeleton）共用本层的镜像约定：
 * 本层输出已镜像坐标，画中画视频元素也做 scaleX(-1)，两者朝向一致。
 */

import { EXT_RATIO, HAND, PALM_SIZE, SKELETON } from '../config/constants';

export interface Vec2 {
  x: number;
  y: number;
}

/** 检测器原始输出（视频归一化坐标，x/y ∈ [0,1]，未镜像）。 */
export interface RawHand {
  handedness: 'Left' | 'Right';
  score: number;
  /** 长度 21；x/y 为视频归一化坐标，z 为相对深度。 */
  pts: Float32Array;
}

/** 归一化后的手部帧（屏幕空间，已镜像）。 */
export interface HandFrame {
  handedness: 'Left' | 'Right';
  score: number;
  /** 21 个关节点的屏幕归一化坐标（0~1，原点左上，已镜像）。 */
  joints: Vec2[];
  /** 掌心尺寸（屏幕归一化单位，用于骨架半径缩放）。 */
  palmSize: number;
  /** 五指伸展度均值 0~1（按掌心尺寸归一化）。 */
  extension: number;
  /** 中/无名/小指平均伸展度（0~1），用于区分「捏合」与「比心/握拳」（PINCH-02 §3.1）。 */
  otherExt: number;
  /** 捏合距离：|拇指尖4 - 食指尖8| / 掌心尺寸（PINCH-02 §3.1），捏合 ≈ 0.05~0.15，张开 ≈ 0.8+。 */
  pinch: number;
  /** 未映射前的原始比值，供调试面板标定阈值。 */
  rawRatio: number;
  centerX: number;
  centerY: number;
  /** 屏幕空间包围盒，用于「手出框」判断。 */
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

/** 归一化器：有状态（持有视口尺寸），每帧调用 normalize()。 */
export class Normalizer {
  private vw = 1;
  private vh = 1;
  private videoAspect = 4 / 3;

  setViewport(w: number, h: number): void {
    this.vw = Math.max(1, w);
    this.vh = Math.max(1, h);
  }

  setVideoAspect(aspect: number): void {
    if (isFinite(aspect) && aspect > 0) this.videoAspect = aspect;
  }

  /**
   * cover 映射：视频按「铺满视口」缩放后居中裁切。
   * 返回缩放系数 s 与镜像开关（供画中画复用同一套几何）。
   */
  coverScale(): number {
    const viewAspect = this.vw / this.vh;
    return Math.max(viewAspect / this.videoAspect, 1);
  }

  /**
   * @param raw 检测器输出的单只手（视频归一化坐标，未镜像）
   */
  normalize(raw: RawHand): HandFrame {
    const av = this.videoAspect;
    const s = this.coverScale();
    const viewAspect = this.vw / this.vh;
    // 视频在「高度=1」单位下的宽度
    const videoWUnit = av * s;
    const scale = SKELETON.zoom;

    const joints: Vec2[] = new Array(HAND.jointCount);
    let minX = 1e9;
    let minY = 1e9;
    let maxX = -1e9;
    let maxY = -1e9;
    let cx = 0;
    let cy = 0;

    for (let i = 0; i < HAND.jointCount; i++) {
      const px = raw.pts[i * 3];
      const py = raw.pts[i * 3 + 1];
      // 镜像只在此处发生一次
      const mx = 1 - px;
      // 视频归一化 → 「高度=1」单位 → 屏幕归一化
      const ux = (mx - 0.5) * videoWUnit * scale;
      const uy = (py - 0.5) * s * scale;
      const nx = 0.5 + ux / viewAspect;
      const ny = 0.5 + uy;

      joints[i] = { x: nx, y: ny };
      if (nx < minX) minX = nx;
      if (nx > maxX) maxX = nx;
      if (ny < minY) minY = ny;
      if (ny > maxY) maxY = ny;
      cx += nx;
      cy += ny;
    }

    // —— 掌心尺寸：用拉伸前的视频比例空间计算，避免竖屏裁切带来的形变影响比值 ——
    const w = raw.pts[HAND.wrist * 3];
    const h = raw.pts[HAND.wrist * 3 + 1];
    const mw = raw.pts[HAND.middleMcp * 3];
    const mh = raw.pts[HAND.middleMcp * 3 + 1];
    const dx = (w - mw) * av;
    const dy = h - mh;
    const palmUnit = Math.max(Math.hypot(dx, dy), PALM_SIZE.minClamp);

    // —— 五指伸展度：|tip - mcp| / 掌心尺寸，线性映射到 0~1 ——
    let sum = 0;
    let otherSum = 0;
    for (let f = 0; f < 5; f++) {
      const tip = HAND.tips[f];
      const mcp = HAND.mcps[f];
      const tdx = (raw.pts[tip * 3] - raw.pts[mcp * 3]) * av;
      const tdy = raw.pts[tip * 3 + 1] - raw.pts[mcp * 3 + 1];
      const ratio = Math.hypot(tdx, tdy) / palmUnit;
      const norm = (ratio - EXT_RATIO.min) / (EXT_RATIO.max - EXT_RATIO.min);
      const clamped = norm < 0 ? 0 : norm > 1 ? 1 : norm;
      sum += clamped;
      // 中指(12) / 无名指(16) / 小指(20) 的伸展度，捏合时这三指通常仍张开
      if (f >= 2) otherSum += clamped;
    }
    const extension = sum / 5;
    const otherExt = otherSum / 3;
    const rawRatio = sum === 0 ? 0 : extension; // 调试用：归一化后均值

    // —— 捏合距离：拇指尖 4 与食指尖 8，按同一掌心尺寸归一（§3.1）——
    const pdx = (raw.pts[HAND.tips[0] * 3] - raw.pts[HAND.tips[1] * 3]) * av;
    const pdy = raw.pts[HAND.tips[0] * 3 + 1] - raw.pts[HAND.tips[1] * 3 + 1];
    const pinch = Math.hypot(pdx, pdy) / palmUnit;

    // 屏幕空间的掌心尺寸（用于骨架节点半径）
    const palmScreen = Math.hypot(
      joints[HAND.wrist].x - joints[HAND.middleMcp].x,
      joints[HAND.wrist].y - joints[HAND.middleMcp].y,
    );

    return {
      handedness: raw.handedness,
      score: raw.score,
      joints,
      palmSize: palmScreen,
      extension,
      otherExt,
      pinch,
      rawRatio,
      centerX: cx / HAND.jointCount,
      centerY: cy / HAND.jointCount,
      minX,
      minY,
      maxX,
      maxY,
    };
  }
}
