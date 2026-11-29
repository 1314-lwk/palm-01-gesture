/**
 * 文案占位符解析器（CONTENT-03 §2）
 *
 * 三种语法：
 *   直接书写   {holdSec}秒
 *   条件块     {?spreadDiff>0.1|左右手不太对称}   —— 条件成立才渲染
 *   兜底       {jitter|0.00}                       —— 字段缺失时用默认值
 *
 * 降级（§2.3）：
 *   字段不可用且没有兜底 → **整句跳过**（返回 null），由调用方从同档同层补一条；
 *   同一字段连续 3 次缺失 → 本轮全局禁用该字段（resetRound() 清除）。
 *
 * 红线（§5）：本文件只做替换，不产生任何文案；所有数字必须来自真实读数，
 * 因此这里**不提供任何随机数**，缺失就是缺失，绝不用假数据填空。
 */

export type FieldKey =
  | 'spreadDiff'
  | 'holdSec'
  | 'jitter'
  | 'nodeLit'
  | 'pinchCharge'
  | 'scanRound'
  | 'adaptRate'
  /** 采样帧数（PALM-01 破功小字用，CONTENT-03 未列出，属同源真实读数）。 */
  | 'frames';

/** 真实读数集合；缺项即为 undefined（不是 0，0 是合法读数）。 */
export type CopyValues = Partial<Record<FieldKey, number>>;

const PRECISION: Record<FieldKey, number> = {
  spreadDiff: 2,
  holdSec: 1,
  jitter: 2,
  nodeLit: 0,
  pinchCharge: 0,
  scanRound: 0,
  adaptRate: 0,
  frames: 0,
};

const FIELD_KEYS = Object.keys(PRECISION) as FieldKey[];

const isFieldKey = (s: string): s is FieldKey => (FIELD_KEYS as string[]).includes(s);

/** 连续缺失达到该次数即禁用字段（§2.3）。 */
export const MISS_DISABLE_AFTER = 3;

export function formatField(key: FieldKey, value: number): string {
  if (!isFinite(value)) return '';
  return value.toFixed(PRECISION[key]);
}

type Op = '>' | '<' | '>=' | '<=' | '==' | '!=';

const CMP: Record<Op, (a: number, b: number) => boolean> = {
  '>': (a, b) => a > b,
  '<': (a, b) => a < b,
  '>=': (a, b) => a >= b,
  '<=': (a, b) => a <= b,
  '==': (a, b) => a === b,
  '!=': (a, b) => a !== b,
};

const COND_RE = /^\?([A-Za-z]+)\s*(>=|<=|==|!=|>|<)\s*(-?\d+(?:\.\d+)?)\|([\s\S]*)$/;

export class TemplateEngine {
  /** 本轮已禁用的字段（连续缺失 3 次）。 */
  private disabled = new Set<FieldKey>();
  private miss = new Map<FieldKey, number>();
  /** 供调试面板展示：本轮被禁用/缺失统计。 */
  readonly stats = { skipped: 0, resolved: 0 };

  /** 每轮扫描开始时调用（§2.3「本轮」的边界）。 */
  resetRound(): void {
    this.disabled.clear();
    this.miss.clear();
    this.stats.skipped = 0;
    this.stats.resolved = 0;
  }

  isDisabled(key: FieldKey): boolean {
    return this.disabled.has(key);
  }

  get disabledFields(): FieldKey[] {
    return [...this.disabled];
  }

  /**
   * 解析一条模板。
   * @returns 可用文案；缺字段且无兜底时返回 null（调用方需整句替换）
   */
  resolve(tpl: string, values: CopyValues): string | null {
    let missing = false;
    const out = tpl.replace(/\{([^{}]*)\}/g, (_m, raw: string) => {
      // —— 条件块 ——
      if (raw.charCodeAt(0) === 63 /* ? */) {
        const m = COND_RE.exec(raw);
        if (!m) return '';
        const key = m[1];
        if (!isFieldKey(key)) return '';
        const v = values[key];
        if (v === undefined || !isFinite(v) || this.disabled.has(key)) {
          this.noteMiss(key, false);
          return '';
        }
        const ok = CMP[m[2] as Op](v, parseFloat(m[3]));
        return ok ? this.resolveInner(m[4], values) : '';
      }

      // —— 兜底 / 直接 ——
      const bar = raw.indexOf('|');
      const key = bar >= 0 ? raw.slice(0, bar) : raw;
      const fallback = bar >= 0 ? raw.slice(bar + 1) : null;
      if (!isFieldKey(key)) {
        missing = true;
        return '';
      }
      const v = values[key];
      const unusable = v === undefined || !isFinite(v) || this.disabled.has(key);
      if (unusable) {
        if (fallback !== null) return fallback;
        this.noteMiss(key, true);
        missing = true;
        return '';
      }
      this.miss.delete(key);
      return formatField(key, v);
    });

    if (missing) {
      this.stats.skipped++;
      return null;
    }
    this.stats.resolved++;
    return out;
  }

  /** 条件块内部允许嵌套直接占位符（不支持嵌套条件块，避免解析歧义）。 */
  private resolveInner(inner: string, values: CopyValues): string {
    return inner.replace(/\{([A-Za-z]+)\}/g, (_m, key: string) => {
      if (!isFieldKey(key)) return '';
      const v = values[key];
      if (v === undefined || !isFinite(v) || this.disabled.has(key)) return '';
      return formatField(key, v);
    });
  }

  private noteMiss(key: FieldKey, countForDisable: boolean): void {
    if (!countForDisable) return;
    const n = (this.miss.get(key) ?? 0) + 1;
    if (n >= MISS_DISABLE_AFTER) {
      this.disabled.add(key);
      this.miss.delete(key);
    } else {
      this.miss.set(key, n);
    }
  }
}

/** 全局实例：弹幕/报告共用同一份「本轮」状态。 */
export const templates = new TemplateEngine();
