/**
 * 报告文案池（CONTENT-03 §1 / §4）
 *
 * 结构固定三段式：可验证观察 → 半真推论 → 正向祝福，外加 2–3 个天赋标签。
 * 三档：正经 formal / 毒舌 savage / 离谱 absurd；重扫（deepScan）时自动上浮一档。
 *
 * 文案原样录入（§0）。所有数字由 `template.ts` 从真实读数替换，
 * 缺字段的整条会被跳过并顺延到下一条（例：单手时没有 spreadDiff）。
 *
 * 红线（§5）：禁止外貌/身材/脸型/身高/感情状况/收入/家庭/健康诊断；
 * 禁止导流字样；禁止断言式负面结论；数字不得硬编码冒充。
 */

import type { CopyTier } from '../config/constants';
import { templates, type CopyValues } from './template';
import type { Tone } from './danmakuPool';

export interface ReportEntry {
  tone: Tone;
  observation: string;
  inference: string;
  blessing: string;
  tags: string[];
}

export interface ReportCopy {
  /** 观察 / 推论 / 祝福 三段，已替换占位符。 */
  observation: string;
  inference: string;
  blessing: string;
  /** 天赋标签（2–3 个，§4）。 */
  tags: string[];
  /** 破功小字（PALM-01 §9.5 的表现层补充，数据来源不变）。 */
  foot: string;
}

const TONE_OF: Record<CopyTier, Tone> = {
  plain: 'formal',
  sassy: 'savage',
  absurd: 'absurd',
};

export const REPORT_POOL: Record<Tone, ReportEntry[]> = {
  // —— §4.1 formal 正经档 ——
  formal: [
    {
      tone: 'formal',
      observation: '你的双手伸展度差值为 {spreadDiff}，稳定保持 {holdSec} 秒。',
      inference: '这说明你的左右侧控制力并不完全对称——通常出现在长期专注某一侧动作的人身上。',
      blessing: '适配度 {adaptRate}%。你适合需要精确控制的场合，稳住就好。',
      tags: ['稳定型', '高精度'],
    },
    {
      tone: 'formal',
      observation: '扫描期间抖动均值 {jitter}，关节点亮 {nodeLit} 个。',
      inference: '轻微抖动往往来自注意力高度集中，而非紧张。',
      blessing: '适配度 {adaptRate}%。你的专注力是稀缺资源。',
      tags: ['专注', '高响应'],
    },
    {
      tone: 'formal',
      observation: '第 {scanRound} 轮扫描，数据一致性良好。',
      inference: '重复确认的行为，通常对应较强的风险意识。',
      blessing: '适配度 {adaptRate}%。谨慎不是缺点，是护城河。',
      tags: ['审慎', '可靠'],
    },
  ],

  // —— §4.2 savage 毒舌档 ——
  savage: [
    {
      tone: 'savage',
      observation: '左右手差值 {spreadDiff}，保持 {holdSec} 秒。',
      inference: '一边强一边弱，典型的“嘴上说平衡，身体很诚实”。',
      blessing: '适配度 {adaptRate}%。不过差一点也没关系，反正你本来就不追求完美。',
      tags: ['偏科', '有主见'],
    },
    {
      tone: 'savage',
      observation: '抖动均值 {jitter}，比平均值高一点。',
      inference: '别装了，你刚才心里在打鼓。',
      blessing: '适配度 {adaptRate}%。紧张说明你在乎，在乎说明还有救。',
      tags: ['嘴硬', '心软'],
    },
    {
      tone: 'savage',
      observation: '你扫了 {scanRound} 次。',
      inference: '第一次不信，第二次不服，第三次才认。',
      blessing: '适配度 {adaptRate}%。较真是优点，别用在人身上就行。',
      tags: ['较真', '不服输'],
    },
  ],

  // —— §4.3 absurd 离谱档 ——
  absurd: [
    {
      tone: 'absurd',
      observation: '灵能差值 {spreadDiff}，气场维持 {holdSec} 秒。',
      inference: '你的右手比左手更早觉醒，这是被选中者的常见特征。',
      blessing: '适配度 {adaptRate}%。封印已松，近期注意别在夜里照镜子。',
      tags: ['觉醒中', '灵能偏高'],
    },
    {
      tone: 'absurd',
      observation: '已唤醒 {nodeLit} 个节点，波动 {jitter}。',
      inference: '有东西跟着你的手一起亮了，它很安静，暂时不会动。',
      blessing: '适配度 {adaptRate}%。它认可你了，别辜负。',
      tags: ['已被标记', '共生'],
    },
    {
      tone: 'absurd',
      observation: '第 {scanRound} 次扫描，中枢已记住你的纹路。',
      inference: '重复访问会让它更熟悉你，但也意味着它更舍不得你走。',
      blessing: '适配度 {adaptRate}%。欢迎回来，随时。',
      tags: ['常客', '高契合'],
    },
  ],
};

/** 破功小字（PALM-01 §9.5 保留项；只写事实，不含隐私）。 */
const FOOT: Record<CopyTier, string[]> = {
  plain: [
    '读数来自 21 个关节点与 {frames} 帧采样，全部在本机计算，没有一帧画面离开这台手机。',
    '适配率由保持时长、伸展度、抖幅三项算出，公式就写在代码里。',
    '本报告不含任何关于你长相、身材、感情或收入的判断——它只看手。',
  ],
  sassy: [
    '以上数字都是你自己用手挣来的，共 {frames} 帧，没有一帧是编的。',
    '它没看见你的脸，也没打算看见；摄像头只找了手掌。',
    '适配率是本机算的，不满意可以再张一次手，它不会记仇。',
  ],
  absurd: [
    '这份报告由 21 个关节点、{frames} 帧采样和一点点恶意生成；数字全真，结论全假。',
    '义体没有名字，也没有你的任何照片；它连你是不是人类都不确定。',
    '破功小字：{frames} 帧里没有一帧离开这台手机，所以你可以放心地不信它。',
  ],
};

export interface PickOptions {
  /** 适配率（真实计算）。 */
  rate: number;
  /** 采样帧数（真实计算）。 */
  frames: number;
  /** 第几次「换一份」（捏合 tap），用于轮换文案，保证连点不重复。 */
  seq: number;
  /** 是否深度扫描（轮次文案用）。 */
  round: number;
}

/**
 * 取一份报告文案。
 * 轮换规则：`(seq + floor(rate)) % 3` 决定起始条目，保证「换一份」必定换一条；
 * 起始条目缺字段（如单手无 spreadDiff）时顺延到下一条，最多试满整个档位。
 */
export function pickReportCopy(tier: CopyTier, v: CopyValues, opt: PickOptions): ReportCopy {
  const tone = TONE_OF[tier];
  const pool = REPORT_POOL[tone];
  const start = (opt.seq + Math.floor(opt.rate)) % pool.length;

  let chosen: ReportEntry | null = null;
  let observation = '';
  let inference = '';
  let blessing = '';
  for (let i = 0; i < pool.length; i++) {
    const e = pool[(start + i) % pool.length];
    const o = templates.resolve(e.observation, v);
    const n = templates.resolve(e.inference, v);
    const b = templates.resolve(e.blessing, v);
    if (o === null || n === null || b === null) continue;
    chosen = e;
    observation = o;
    inference = n;
    blessing = b;
    break;
  }
  if (!chosen) {
    // 全部条目都缺字段（理论上只在极端情况下发生）：用不倒数的兜底句，绝不渲染 undefined
    chosen = pool[0];
    observation = `第 ${opt.round} 轮扫描完成。`;
    inference = '本轮读数不足以支撑更细的推断。';
    blessing = `适配度 ${Math.round(opt.rate)}%。数据在手，随时可以再来一次。`;
  }

  const footTpl = FOOT[tier][(opt.seq + opt.frames) % FOOT[tier].length];
  const foot = templates.resolve(footTpl, { ...v, frames: opt.frames }) ?? '';

  return {
    observation,
    inference,
    blessing,
    tags: chosen.tags.slice(0, 3),
    foot,
  };
}
