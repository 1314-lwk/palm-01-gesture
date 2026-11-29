/**
 * 故障弹幕文案池（CONTENT-03 §1 / §3）
 *
 * 三层：故障日志 log / 真实读数 data / 系统吐槽 quip
 * 三档：正经 formal / 毒舌 savage / 离谱 absurd（运行时可切，入口在调试面板）
 *
 * 所有文案**原样录入**（§0：不得增删改写）。占位符语法与降级规则由 `template.ts` 实现，
 * 本文件只负责「资产 + 加权抽取 + 缺失补位」。
 *
 * 抽取规则：
 *  - weight 默认 1，按权重随机；
 *  - 解析失败（字段缺失且无兜底）→ 整句跳过，**从同档同层再补一条**（§2.3）；
 *  - 同一 tier 内避免连续重复同一句由渲染层负责（池层不做全局状态，便于测试）。
 *
 * 红线（§5）：不出现外貌/身材/脸型/身高/感情/收入/家庭/健康诊断，
 * 不出现加微信/邀请好友/扫码/分享得奖励，不采集或暗示读取人脸、身份、位置。
 */

import type { CopyTier } from '../config/constants';
import { templates, type CopyValues } from './template';

export type Tone = 'formal' | 'savage' | 'absurd';
export type DanmakuLayer = 'log' | 'data' | 'quip';
/** 渲染层使用的字号档位（log 小 / data 中 / quip 大）。 */
export type DanmakuKind = 'log' | 'metric' | 'sass';

export interface DanmakuEntry {
  text: string;
  layer: DanmakuLayer;
  tone: Tone;
  weight?: number;
}

export interface DanmakuLine {
  kind: DanmakuKind;
  text: string;
  weight: number;
  layer: DanmakuLayer;
}

const LAYER_TO_KIND: Record<DanmakuLayer, DanmakuKind> = {
  log: 'log',
  data: 'metric',
  quip: 'sass',
};

export const TONE_BY_TIER: Record<CopyTier, Tone> = {
  plain: 'formal',
  sassy: 'savage',
  absurd: 'absurd',
};

export const TIER_BY_TONE: Record<Tone, CopyTier> = {
  formal: 'plain',
  savage: 'sassy',
  absurd: 'absurd',
};

// ---------------------------------------------------------------------------
// §3.1 formal 正经档
// ---------------------------------------------------------------------------
const FORMAL: DanmakuEntry[] = [
  // log
  { tone: 'formal', layer: 'log', text: '[SCAN] 手部拓扑重建中…' },
  { tone: 'formal', layer: 'log', text: '[SCAN] 关节节点校验 {nodeLit}/21' },
  { tone: 'formal', layer: 'log', text: '[DATA] 伸展度差值 {spreadDiff}' },
  { tone: 'formal', layer: 'log', text: '[DATA] 稳定时长 {holdSec}s' },
  { tone: 'formal', layer: 'log', text: '[DATA] 抖动方差 {jitter}' },
  { tone: 'formal', layer: 'log', text: '[MESH] 骨架网格对齐完成' },
  { tone: 'formal', layer: 'log', text: '[AUTH] 授权信号已接收' },
  // data
  { tone: 'formal', layer: 'data', text: '左右手差值 {spreadDiff}' },
  { tone: 'formal', layer: 'data', text: '保持 {holdSec} 秒' },
  { tone: 'formal', layer: 'data', text: '抖动 {jitter}' },
  { tone: 'formal', layer: 'data', text: '已点亮 {nodeLit} 个节点' },
  // quip
  { tone: 'formal', layer: 'quip', text: '正在读取掌纹数据' },
  { tone: 'formal', layer: 'quip', text: '请勿移动手掌' },
  { tone: 'formal', layer: 'quip', text: '扫描进度 {pinchCharge}%' },
  { tone: 'formal', layer: 'quip', text: '检测到稳定握持' },
];

// ---------------------------------------------------------------------------
// §3.2 savage 毒舌档
// ---------------------------------------------------------------------------
const SAVAGE: DanmakuEntry[] = [
  // log
  { tone: 'savage', layer: 'log', text: '[SCAN] 这手有点飘啊' },
  { tone: 'savage', layer: 'log', text: '[SCAN] 节点 {nodeLit}/21，剩下的在摸鱼' },
  { tone: 'savage', layer: 'log', text: '[DATA] 左右手差 {spreadDiff}，偏科明显' },
  { tone: 'savage', layer: 'log', text: '[DATA] 坚持了 {holdSec} 秒，勉强' },
  { tone: 'savage', layer: 'log', text: '[DATA] 抖动 {jitter}，紧张？' },
  { tone: 'savage', layer: 'log', text: '[MESH] 骨架勉强对上' },
  { tone: 'savage', layer: 'log', text: '[AUTH] 授权确认，勉强通过' },
  // data
  { tone: 'savage', layer: 'data', text: '差值 {spreadDiff}，左手不服' },
  { tone: 'savage', layer: 'data', text: '{holdSec} 秒，手在抖' },
  { tone: 'savage', layer: 'data', text: '抖动 {jitter}，比想象中晃' },
  { tone: 'savage', layer: 'data', text: '{nodeLit} 个节点亮了' },
  // quip
  { tone: 'savage', layer: 'quip', text: '别晃，我在算' },
  { tone: 'savage', layer: 'quip', text: '手再稳一点行不行' },
  { tone: 'savage', layer: 'quip', text: '就这？再撑 {holdSec} 秒' },
  { tone: 'savage', layer: 'quip', text: '检测到你在装淡定' },
];

// ---------------------------------------------------------------------------
// §3.3 absurd 离谱档
// ---------------------------------------------------------------------------
const ABSURD: DanmakuEntry[] = [
  // log
  { tone: 'absurd', layer: 'log', text: '[SCAN] 正在连接义体中枢' },
  { tone: 'absurd', layer: 'log', text: '[SCAN] 节点 {nodeLit}/21 已唤醒，其余休眠' },
  { tone: 'absurd', layer: 'log', text: '[DATA] 灵能差值 {spreadDiff}' },
  { tone: 'absurd', layer: 'log', text: '[DATA] 能量维持 {holdSec} 秒' },
  { tone: 'absurd', layer: 'log', text: '[DATA] 气场波动 {jitter}' },
  { tone: 'absurd', layer: 'log', text: '[MESH] 全息义肢已挂载' },
  { tone: 'absurd', layer: 'log', text: '[AUTH] 血脉认证通过' },
  // data
  { tone: 'absurd', layer: 'data', text: '灵能差 {spreadDiff}' },
  { tone: 'absurd', layer: 'data', text: '气场维持 {holdSec} 秒' },
  { tone: 'absurd', layer: 'data', text: '波动 {jitter}，有东西在动' },
  { tone: 'absurd', layer: 'data', text: '{nodeLit} 个封印已开' },
  // quip
  { tone: 'absurd', layer: 'quip', text: '你手上有东西别动，它在看你' },
  { tone: 'absurd', layer: 'quip', text: '第 {scanRound} 次扫描，它记住了' },
  { tone: 'absurd', layer: 'quip', text: '能量 {pinchCharge}%，快满了' },
];

export const DANMAKU_ENTRIES: DanmakuEntry[] = [...FORMAL, ...SAVAGE, ...ABSURD];

const toLine = (e: DanmakuEntry): DanmakuLine => ({
  kind: LAYER_TO_KIND[e.layer],
  text: e.text,
  weight: e.weight ?? 1,
  layer: e.layer,
});

/** 按档位分组的渲染用池（保持向后兼容的导出形状）。 */
export const DANMAKU_POOL: Record<CopyTier, DanmakuLine[]> = {
  plain: FORMAL.map(toLine),
  sassy: SAVAGE.map(toLine),
  absurd: ABSURD.map(toLine),
};

function groupByLayer(lines: DanmakuLine[]): Record<DanmakuLayer, DanmakuLine[]> {
  const out: Record<DanmakuLayer, DanmakuLine[]> = { log: [], data: [], quip: [] };
  for (const l of lines) out[l.layer].push(l);
  return out;
}

/** 按「档位 + 层」建索引，供缺失补位时同层重抽。 */
const BY_LAYER: Record<CopyTier, Record<DanmakuLayer, DanmakuLine[]>> = {
  plain: groupByLayer(DANMAKU_POOL.plain),
  sassy: groupByLayer(DANMAKU_POOL.sassy),
  absurd: groupByLayer(DANMAKU_POOL.absurd),
};

function weightedPick(list: DanmakuLine[]): DanmakuLine | null {
  if (list.length === 0) return null;
  let total = 0;
  for (const l of list) total += l.weight;
  let r = Math.random() * total;
  for (const l of list) {
    r -= l.weight;
    if (r <= 0) return l;
  }
  return list[list.length - 1];
}

/** 可读窗口优先展示的「结论型」句子（quip 层，取前 4 字做匹配）。 */
export const READABLE_PRIORITY: Record<CopyTier, string[]> = {
  plain: ['正在读取掌纹数据', '请勿移动手掌', '检测到稳定握持'],
  sassy: ['别晃，我在算', '手再稳一点行不行', '检测到你在装淡定'],
  absurd: ['你手上有东西别动，它在看你', '第 {scanRound} 次扫描，它记住了', '能量 {pinchCharge}%，快满了'],
};

/** 解析失败时最多重抽几次（同层优先）。 */
const REFILL_TRIES = 8;

/**
 * 抽一条可用弹幕。
 * @returns null 表示池内暂时没有可解析的句子（调用方跳过本次生成，不渲染 undefined）
 */
export function pickDanmakuLine(tier: CopyTier, values: CopyValues): DanmakuLine | null {
  const byLayer = BY_LAYER[tier];
  const first = weightedPick(DANMAKU_POOL[tier]);
  if (!first) return null;

  for (let i = 0; i < REFILL_TRIES; i++) {
    // 前 3 次在同层补位，之后全池兜底（避免某层整层被禁用时死循环）
    const cand = i < 3 ? weightedPick(byLayer[first.layer]) : weightedPick(DANMAKU_POOL[tier]);
    if (!cand) continue;
    const text = templates.resolve(cand.text, values);
    if (text !== null) return { ...cand, text };
  }
  return null;
}

/** 兼容旧调用：替换占位符，返回空串表示该条应跳过。 */
export function fillCopy(tpl: string, v: CopyValues): string {
  const out = templates.resolve(tpl, v);
  return out ?? '';
}
