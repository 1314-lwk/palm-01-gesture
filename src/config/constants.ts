/**
 * PALM-01 · 全局常量
 *
 * 约束（说明书 §0.2 / §0.3）：
 *  1. 所有数值常量集中在本文件，业务代码中禁止散落魔法数字；
 *  2. 时序常量（`PALM` 下半段、`FX`、`COPY`）属于表现层，只影响观感，
 *     **不得用于推进流程**。流程推进只允许由语义事件驱动（§7 / §14）。
 */

// ---------------------------------------------------------------------------
// 6. 核心常量（说明书原文，原样落地；允许调参但必须在此注释理由）
// ---------------------------------------------------------------------------

/**
 * 张手判定 + 表现层时序。
 * 前 7 项参与判定逻辑（属于行为层）；后 6 项纯表现层，仅渲染层读取。
 */
export const PALM = {
  // —— 判定（归一化伸展度，按掌心尺寸归一）——
  enterThreshold: 0.62, // 进入阈值
  holdThreshold: 0.52, // 滞回下限（保持）
  enterConfirmFrames: 14, // 进入去抖帧数（检测帧，@detectFps）
  breakConfirmFrames: 9, // 中断确认帧数
  chargeFrames: 50, // 充能达标帧数（约 0.8s @60fps）
  cooldownMs: 1500, // 报告弹出后冷却
  lockUntilBurstEnd: true, // 引爆至粒子散尽期间锁定张手事件

  // —— 表现层时序（不得用于推进流程）——
  danmakuFillMs: 900, // 弹幕铺满
  readableWindowMs: 700, // 可读窗口（弹幕静止+高亮）
  whiteFlashFrames: 1, // 白闪仅 1 帧
  hitStopMs: 80, // 顿帧
  particleLifeMs: 2200, // 粒子存活
  voidMs: 400, // 空场静默
  guideHintAtMs: 5000, // 无手势加强引导
  guideBtnAtMs: 15000, // 无手势显示按钮兜底
} as const;

/** 性能分级与节流。 */
export const PERF = {
  pixelRatioCap: 2, // 中低端降至 1.5
  renderScale: { high: 1.0, mid: 0.8, low: 0.65 },
  particleCount: { high: 1200, mid: 600, low: 300 },
  danmakuMax: 18, // 同屏弹幕上限
  detectFps: 18, // 检测节流
  pipFps: 24, // 画中画隔帧更新
} as const;

export type PerfTier = keyof typeof PERF.renderScale;

// ---------------------------------------------------------------------------
// 扩展常量（说明书未定义，为可编译/可调参而必须集中在此；理由见注释）
// ---------------------------------------------------------------------------

/** 充能时长：由 chargeFrames 按 60fps 反推，保证检测被节流到 18fps 时手感仍是 §8.1 的「约 0.8s」。 */
export const CHARGE_MS = (PALM.chargeFrames / 60) * 1000;

/**
 * 五指伸展度标定区间（比值 = |tip - mcp| / 掌心尺寸，掌心 = |wrist - middle_mcp|）。
 * 依据：MediaPipe 21 点模型 + 成人手部几何 ——
 *   完全张开：四指 |tip-mcp| ≈ 0.85 掌心长，拇指 ≈ 0.62，均值 ≈ 0.80；
 *   握拳：四指 ≈ 0.47，拇指 ≈ 0.39，均值 ≈ 0.45。
 * 取 (0.38, 0.80) 线性映射到 0~1，使 §8.1 的 0.62 / 0.52 阈值落在
 * 「明显摊开」与「半开」之间，滞回带宽 ≈ 0.05 比值。
 * ⚠️ 这是纯离线推算值，真机首测请用调试面板的 extension 复核（见 IMPLEMENTATION_NOTES 问题 1）。
 */
export const EXT_RATIO = {
  min: 0.38,
  max: 0.80,
} as const;

/** 掌心尺寸基准：腕点 0 到中指根 9 的三维距离，用于抵消手远近差异。 */
export const PALM_SIZE = {
  minClamp: 0.02, // 防止极小尺寸导致除零放大抖动
} as const;

/** 关节位置指数平滑系数（§9.1 建议 0.35，按检测帧递推）。 */
export const SMOOTH_ALPHA = 0.35;

/** 手部骨架拓扑（§9.1：21 关节点、15 条骨骼）。 */
export const HAND = {
  jointCount: 21,
  /** 15 条骨骼：五根手指各 3 段。掌心轮廓属于手掌多边形，不重复计入骨骼。 */
  bones: [
    [1, 2], [2, 3], [3, 4], // 拇指
    [5, 6], [6, 7], [7, 8], // 食指
    [9, 10], [10, 11], [11, 12], // 中指
    [13, 14], [14, 15], [15, 16], // 无名指
    [17, 18], [18, 19], [19, 20], // 小指
  ] as const,
  /** 手掌多边形顶点索引（腕点 + 五指根部），用于半透明填充与轮廓。 */
  palmPolygon: [0, 1, 5, 9, 13, 17] as const,
  /** 指尖索引，用于判定与读取展示。 */
  tips: [4, 8, 12, 16, 20] as const,
  /** 指根索引（与 tips 一一对应）。 */
  mcps: [2, 5, 9, 13, 17] as const,
  wrist: 0,
  middleMcp: 9,
} as const;

/** 骨架视觉参数（表现层）。 */
export const SKELETON = {
  /** 画中画与骨架共用同一套 cover 映射，此缩放让骨架略大于真实手，增强「全息」观感。 */
  zoom: 1.12,
  jointRadiusRatio: 0.055, // 相对掌心尺寸
  jointRadiusPx: { min: 2.2, max: 10 },
  pulseRingScale: 2.6,
  revealFadeMs: 420, // 松手后骨架平滑淡出时长（禁止突然消失）
  breathePeriodMs: 2600,
  scanLineMs: 1200,
} as const;

/** 弹幕层参数（表现层）。 */
export const DANMAKU = {
  fontPx: { small: 12, mid: 16, big: 22 } as const,
  readablePx: 28, // 可读窗口高亮字号下限
  speedPxPerSec: { log: 150, metric: 105, sass: 78 } as const,
  spawnPerSecFill: 26, // 铺满阶段的生成速率
  itemPoolSize: 32,
  readableCount: 3, // 可读窗口高亮 2–3 条
  dimAlpha: 0.22,
} as const;

/** 引爆/溶解参数（表现层 + 性能）。 */
export const BURST = {
  sampleStepPx: 5, // 像素采样步长（§9.4：每 4–6px 取一点）
  fragmentCount: { high: 36, mid: 26, low: 16 }, // 20–40 片文字残片
  noiseMaskLevels: 12, // 预生成的噪声阈值档位（避免每帧 getImageData）
  displacementPx: 26, // 溶解时的整体位移
  shakeMs: 260,
  shockwaveMs: 520,
} as const;

/** 动态分辨率调节。 */
export const ADAPTIVE = {
  sampleWindow: 45, // 连续统计帧数
  dropFps: 46, // 低于该帧率视为掉帧
  degradeAfterWindows: 2, // 连续 2 个窗口掉帧则降档
  recoverAfterWindows: 6, // 连续 6 个窗口正常则升档
  lowRatio: 1.5, // pixelRatio 上限降到 1.5
} as const;

/** 文案池档位。 */
export type CopyTier = 'plain' | 'sassy' | 'absurd';
export const COPY_TIERS: CopyTier[] = ['plain', 'sassy', 'absurd'];
export const COPY_TIER_LABEL: Record<CopyTier, string> = {
  plain: '正经',
  sassy: '毒舌',
  absurd: '离谱',
};

/** 报告数值映射（适配率必须来自真实读数，禁止随机）。 */
export const REPORT = {
  /** 适配率 = 基准 + 保持时长贡献 + 伸展度贡献 - 抖幅惩罚，clamp 到 [21, 99]。 */
  base: 46,
  holdWeight: 22,
  holdFullSec: 2.4,
  extWeight: 20,
  jitterPenalty: 60,
  rateMin: 21,
  rateMax: 99,
  /** 抖动归一化基准（伸展度/帧），超过该值视为明显手抖。 */
  jitterRef: 0.02,
} as const;

/**
 * 挥手（§7.3 / §12.6 要求「任何状态优先响应、直接退出」，因此必须真检测；
 * §8.3 虽把 wave 列为预留接口，但与 §7.3/§12.6 冲突，按后者实现，见 IMPLEMENTATION_NOTES 问题 2）。
 * PINCH-02 §12 收紧了窗口与幅度（600ms / 0.18），此处按 PINCH-02 覆盖。
 */
export const WAVE = {
  windowMs: 600, // 判定窗口（PINCH-02 §12）
  minReversals: 2, // 窗口内水平方向反转次数
  minAmplitude: 0.18, // 单次摆幅下限（屏幕归一化宽度）
  cooldownMs: 2000,
} as const;

/**
 * 捏合判定（PINCH-02 §3 / §12）。
 * 主特征：|拇指尖4 - 食指尖8| / 掌心尺寸；辅助特征：其余三指伸展度（互斥校验用）。
 * tap 与 hold 共用进入阈值，释放走 0.26 滞回；tap 与 hold 互斥（先到者占用本轮）。
 */
export const PINCH = {
  tapThreshold: 0.18,
  releaseThreshold: 0.26,
  tapConfirmFrames: 6,
  tapReleaseFrames: 6,
  tapCooldownMs: 600,
  holdChargeFrames: 45,
  holdCooldownMs: 1200,
  /** 互斥校验：张手伸展度高于该值时不算捏合（§3.2「与张手互斥」）。 */
  palmExclusiveExt: 0.52,
  /** 辅助特征下限：其余三指（中/无名/小指）平均伸展度需低于该值，排除「比心」。 */
  otherFingersMax: 0.72,
} as const;

/** 握拳判定（PINCH-02 §4 / §12），伸展度沿用归一化层 0~1 标定空间。 */
export const FIST = {
  closeThreshold: 0.28,
  openThreshold: 0.36,
  confirmFrames: 8,
} as const;

/** 沙盒玩法（PINCH-02 §7 / §12）。 */
export const SANDBOX = {
  decayFactor: 0.5, // 已玩过权重衰减
  energyBallParticles: 400,
  atlasThemes: 3,
  /** 能量球跟随手掌的平滑系数（§7.1 α 0.3）。 */
  followAlpha: 0.3,
  /** 掌纹解锁：张开保持时长（§7.3 1s）。 */
  unlockHoldMs: 1000,
  /** 玩法登场/退场淡入淡出（表现层）。 */
  fadeMs: 260,
} as const;

/** 埋点（PINCH-02 §9）：仅本地内存队列，不上报。 */
export const TRACK = {
  queueLimit: 500,
} as const;

/** 玩法声明（注册表按此做前置校验；缺手势能力时玩法不可选）。 */
export const PLAY = {
  /** 抬手无操作后自动退出沙盒的时长（避免卡在沙盒里不知道怎么办）。 */
  idleExitMs: 45000,
} as const;

/** 报告卡交互（PINCH-02 §6）。 */
export const REPORT_UI = {
  /** 换报告：旧卡溶解时长（复用溶解着色器思路，缩短至 400ms）。 */
  dissolveMs: 400,
  /** 保存卡片：离屏画布尺寸（竖版 3:4，够微信预览）。 */
  cardW: 720,
  cardH: 960,
} as const;

/** 兜底与调试。 */
export const FALLBACK = {
  /** 触摸兜底的充能时长与张手判定一致，保证同一手感。 */
  holdChargeMs: CHARGE_MS,
  /** 检测置信度长期低于该值 → 提示切触摸兜底。 */
  lowConfidence: 0.45,
  lowConfidenceFrames: 45,
} as const;

/** 音效（WebAudio 合成，无外部资源；默认音量很低）。 */
export const AUDIO = {
  enabled: true,
  gain: 0.12,
  boomHzFrom: 180,
  boomHzTo: 32,
  boomMs: 520,
  humHz: 58,
  /** PINCH-02 §8：引爆音爆全局节流 1500ms；同类音效同帧只播一次。 */
  boomThrottleMs: 1500,
  /** 扫描上升音：时长与起止频率。 */
  scanMs: 420,
  scanHzFrom: 220,
  scanHzTo: 660,
  /** 数据跳动咔哒（短噪声脉冲）。 */
  tickMs: 38,
  /** 报告浮现音。 */
  reportMs: 360,
  reportHz: 520,
  /** 玩法内能量球蓄力音（随蓄力升调）。 */
  chargeHzFrom: 180,
  chargeHzTo: 620,
} as const;

/** 视口基准（§3）。 */
export const VIEWPORT = {
  designWidth: 375,
  designHeight: 812,
  minWidth: 320,
  maxWidth: 430,
} as const;
