/**
 * 模拟输入源（仅调试/演示用，不属于说明书 In Scope 功能，见 IMPLEMENTATION_NOTES 问题 5）
 *
 * 目的：在无摄像头（桌面预览、权限被拒、真机联调前）也能跑通 M1–M5 全链路，
 * 并输出与真实检测完全同构的 RawHand 数据（视频归一化坐标），
 * 因此依旧要经过 normalizer → gesturePalm，不允许绕过判定层。
 */

import type { RawHand } from './normalizer';

const AV = 4 / 3;

/** 生成一只参数化手：curl 0=完全张开，1=握拳。 */
function buildHand(curl: number, out: Float32Array, noise: number): void {
  const wristU = 0.667;
  const wristV = 0.84;

  const setP = (i: number, u: number, v: number) => {
    out[i * 3] = u / AV; // 回到视频归一化 x
    out[i * 3 + 1] = v;
    out[i * 3 + 2] = 0;
  };

  // 0 腕
  setP(0, wristU + noise * 0.5, wristV + noise);

  // 1 拇指根
  setP(1, wristU - 0.062 + noise, wristV - 0.035 + noise);

  // 五指 [mcpU, mcpV, dirU, dirV, 长度缩放]
  const fingers = [
    { tip: 4, joints: [2, 3, 4], u: -0.062, v: -0.035, dirU: -0.62, dirV: -0.78, len: 0.078, thumb: true },
    { tip: 8, joints: [5, 6, 7, 8], u: -0.039, v: -0.088, dirU: -0.18, dirV: -0.98, len: 0.088, thumb: false },
    { tip: 12, joints: [9, 10, 11, 12], u: 0, v: -0.10, dirU: 0, dirV: -1, len: 0.092, thumb: false },
    { tip: 16, joints: [13, 14, 15, 16], u: 0.037, v: -0.088, dirU: 0.18, dirV: -0.98, len: 0.086, thumb: false },
    { tip: 20, joints: [17, 18, 19, 20], u: 0.07, v: -0.065, dirU: 0.36, dirV: -0.93, len: 0.074, thumb: false },
  ];

  for (const f of fingers) {
    const segCount = f.joints.length - 1;
    const segLen = f.thumb ? [0.5, 0.5] : [0.44, 0.3, 0.26];
    const base = f.joints[0];
    let u = wristU + f.u;
    let v = wristV + f.v;
    setP(base, u + noise, v + noise);
    const bend = f.thumb ? 0.9 : 1.5;
    for (let s = 0; s < segCount; s++) {
      const a = curl * bend * (s + 1);
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      const du = f.dirU * cos - f.dirV * sin;
      const dv = f.dirU * sin + f.dirV * cos;
      u += du * f.len * segLen[s];
      v += dv * f.len * segLen[s];
      setP(f.joints[s + 1], u + noise, v + noise);
    }
  }
}

export class SimHand {
  /** 手动覆盖的 curl（null 表示走脚本）。 */
  manualCurl: number | null = null;
  /** 是否允许脚本自动演示。 */
  scriptEnabled = true;
  private buf = new Float32Array(63);
  private curl = 0.9;
  private startedAt = 0;

  /** 脚本：静息 → 张开保持 → 松手，循环 9s。 */
  private scriptCurl(elapsed: number): number {
    const t = elapsed % 9000;
    if (t < 1800) return 0.88;
    if (t < 3000) return 0.88 - (0.78 * (t - 1800)) / 1200;
    if (t < 6200) return 0.1;
    if (t < 7400) return 0.1 + (0.78 * (t - 6200)) / 1200;
    return 0.88;
  }

  update(ts: number): RawHand[] {
    if (!this.startedAt) this.startedAt = ts;
    const elapsed = ts - this.startedAt;
    if (this.manualCurl !== null) this.curl = this.manualCurl;
    else if (this.scriptEnabled) this.curl = this.scriptCurl(elapsed);
    else this.curl = 0.88;

    const noise = Math.sin(elapsed * 0.013) * 0.0016 + (Math.random() - 0.5) * 0.0012;
    buildHand(this.curl, this.buf, noise);

    const out: RawHand[] = [
      { handedness: 'Right', score: 0.96, pts: this.buf },
    ];
    return out;
  }
}
