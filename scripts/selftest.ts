/**
 * 验收自测（纯核心层，无 DOM）—— PALM-01 §12 + PINCH-02 §13 + CONTENT-03 §6
 * 运行：npx tsx scripts/selftest.ts
 *
 * 覆盖：
 *   A 张手主链路：1 确认帧 / 1b 不重复 / 2a 临界抖动（进入前）/ 2b 临界抖动（进入后）
 *                 3 中途松手 / 4 充能达标 / 5 引爆锁定 / 8 报告三项真实值 / 冷却
 *   B 扩展手势：6 挥手退出 / 7 捏合 tap 冷却 / 7b 捏合 hold 蓄力 / 9 握拳 start-end
 *                 10 同帧仲裁 / 11 玩法注册表幂等 / 12 沙盒状态转移
 *   C 内容资产：13 占位符三种语法 + 缺失跳过 + 3 次禁用 / 14 池子完整性 + 红线
 *   D 基础设施：15 埋点队列上限与导出
 */

import { CHARGE_MS, FIST, PALM, PINCH, TRACK } from '../src/config/constants';
import { GestureArbiter, GESTURE_PRIORITY } from '../src/core/arbiter';
import { EventBus } from '../src/core/eventBus';
import { FistRecognizer } from '../src/core/gestureFist';
import { PalmRecognizer } from '../src/core/gesturePalm';
import { PinchRecognizer } from '../src/core/gesturePinch';
import { WaveRecognizer } from '../src/core/gestureWave';
import { HandMetrics } from '../src/core/metrics';
import type { HandFrame } from '../src/core/normalizer';
import { StateMachine } from '../src/core/stateMachine';
import { DANMAKU_ENTRIES, pickDanmakuLine } from '../src/copy/danmakuPool';
import { pickReportCopy, REPORT_POOL } from '../src/copy/reportPool';
import { TemplateEngine } from '../src/copy/template';
import { PlayRegistry } from '../src/play/registry';
import type { PlayContext, PlayModule } from '../src/play/types';
import { trackLog, TrackLog } from '../src/telemetry/track';

const DETECT_MS = 1000 / 18;

/** 构造一帧：ext 伸展度、pinch 捏合距离、cx 水平中心、otherExt 其余三指伸展度。 */
function frame(ext: number, cx = 0.5, pinch = 0.9, otherExt = 0.6): HandFrame {
  return {
    handedness: 'Right',
    score: 0.95,
    joints: Array.from({ length: 21 }, () => ({ x: cx, y: 0.5 })),
    palmSize: 0.1,
    extension: ext,
    otherExt,
    pinch,
    rawRatio: ext,
    centerX: cx,
    centerY: 0.5,
    minX: cx - 0.1,
    minY: 0.3,
    maxX: cx + 0.1,
    maxY: 0.8,
  };
}

interface Ctx {
  bus: EventBus;
  sm: StateMachine;
  metrics: HandMetrics;
  arbiter: GestureArbiter;
  palm: PalmRecognizer;
  pinch: PinchRecognizer;
  fist: FistRecognizer;
  wave: WaveRecognizer;
  log: string[];
}

function setup(): Ctx {
  const bus = new EventBus();
  const metrics = new HandMetrics();
  const arbiter = new GestureArbiter();
  const palm = new PalmRecognizer(bus, metrics, arbiter);
  const pinch = new PinchRecognizer(bus, arbiter);
  const fist = new FistRecognizer(bus, arbiter);
  const wave = new WaveRecognizer(bus, arbiter);
  palm.setExclusion(() => pinch.active);
  const sm = new StateMachine(bus);
  const log: string[] = [];
  bus.onAny((e) => {
    if (e.type === 'palm.progress' || e.type === 'pinch.progress' || e.type === 'hand.found' || e.type === 'hand.lost') return;
    log.push(e.type === 'state.changed' ? `${e.from}→${e.to}` : e.type);
  });
  return { bus, sm, metrics, arbiter, palm, pinch, fist, wave, log };
}

let ts = 1000;
function step(c: Ctx, frames: HandFrame[], n = 1): void {
  for (let i = 0; i < n; i++) {
    ts += DETECT_MS;
    c.metrics.ingest(frames, ts);
    c.wave.update(frames, ts);
    c.palm.update(frames, ts);
    c.pinch.update(frames, ts, c.palm.phase === 'ACTIVE');
    c.fist.update(frames, ts, DETECT_MS);
    c.arbiter.flush(ts);
  }
}
function stepExt(c: Ctx, ext: number | number[], n: number): void {
  for (let i = 0; i < n; i++) {
    const e = Array.isArray(ext) ? ext[i % ext.length] : ext;
    step(c, [frame(e)]);
  }
}
/** 捏合帧：伸展度 0.5（不触发张手），pinch 距离可控。 */
function stepPinch(c: Ctx, pinched: boolean, n: number): void {
  for (let i = 0; i < n; i++) step(c, [frame(0.5, 0.5, pinched ? 0.1 : 0.5, 0.4)]);
}

const results: { name: string; pass: boolean; detail: string }[] = [];
function check(name: string, pass: boolean, detail: string): void {
  results.push({ name, pass, detail });
}

// ============================================================ A 张手主链路
{
  const c = setup();
  stepExt(c, 0.9, 13);
  const before = c.log.length;
  stepExt(c, 0.9, 1);
  const started = c.log.includes('palm.start');
  check('1. 张手 14 帧内进入 SCAN', started && c.sm.state === 'SCAN' && before === 0, `第 14 帧触发=${started}，state=${c.sm.state}`);
  stepExt(c, 0.9, 20);
  const starts = c.log.filter((l) => l === 'palm.start').length;
  check('1b. 不重复触发 palm.start', starts === 1, `palm.start 次数=${starts}`);
}
{
  const c = setup();
  stepExt(c, [0.58, 0.64, 0.6, 0.63], 60);
  check('2a. 临界抖动不误触发（进入前）', !c.log.includes('palm.start') && c.sm.state === 'IDLE', `state=${c.sm.state}`);

  const c2 = setup();
  stepExt(c2, 0.9, 15);
  stepExt(c2, [0.55, 0.6, 0.64, 0.56, 0.65], 10);
  const brokeEarly = c2.log.includes('palm.break');
  const changes = c2.log.filter((l) => l.includes('→')).length;
  check('2b. 临界抖动不反复切换（进入后）', !brokeEarly && changes === 1 && c2.sm.state === 'SCAN', `break=${brokeEarly}，切换=${changes}，state=${c2.sm.state}`);
}
{
  const c = setup();
  stepExt(c, 0.9, 15);
  const atScan = c.sm.state;
  stepExt(c, 0.9, 10);
  stepExt(c, 0.2, PALM.breakConfirmFrames);
  check('3. 中途松手回 IDLE 且进度清零', atScan === 'SCAN' && c.sm.state === 'IDLE' && c.palm.progress === 0, `state=${c.sm.state}，progress=${c.palm.progress}`);
}
{
  const c = setup();
  stepExt(c, 0.9, 14);
  stepExt(c, 0.9, Math.ceil(CHARGE_MS / DETECT_MS) + 2);
  check('4. 充能达标 → chargeDone → BURST', c.log.includes('palm.chargeDone') && c.sm.state === 'BURST', `state=${c.sm.state}，充能 ${CHARGE_MS.toFixed(0)}ms`);
}
{
  const c = setup();
  stepExt(c, 0.9, 14);
  stepExt(c, 0.9, Math.ceil(CHARGE_MS / DETECT_MS) + 2);
  c.palm.setLocked(PALM.lockUntilBurstEnd);
  const before = c.log.length;
  const stateBefore = c.sm.state;
  stepExt(c, 0.9, 60);
  check('5. BURST 期间再次张手无状态变化', c.sm.state === stateBefore && c.log.length === before, `新事件=${c.log.length - before}，state=${c.sm.state}`);
}
{
  const c = setup();
  stepExt(c, 0.9, 14);
  stepExt(c, 0.9, Math.ceil(CHARGE_MS / DETECT_MS) + 2);
  const data = c.metrics.commit();
  const ok =
    data.items.length === 3 &&
    data.rate >= 21 &&
    data.rate <= 99 &&
    data.internal.holdSec > 0 &&
    data.items.every((i) => i.value !== '' && i.source !== '');
  check('8. 报告三项均为真实计算值', ok, `rate=${data.rate}，${data.items.map((i) => `${i.label}=${i.value}`).join(' / ')}`);
}
{
  const c = setup();
  stepExt(c, 0.9, 14);
  stepExt(c, 0.9, Math.ceil(CHARGE_MS / DETECT_MS) + 2);
  c.palm.setLocked(false);
  c.bus.emit('burst.end', ts);
  c.bus.emit('void.end', ts);
  const inReport = c.sm.state === 'REPORT';
  c.palm.beginCooldown(ts);
  const early = c.palm.fallbackStart(ts + 200);
  const c2 = setup();
  stepExt(c2, 0.9, 15);
  const later = c2.palm.fallbackStart(ts);
  check('8b. 报告后 1500ms 冷却生效', inReport && !early && later, `REPORT=${inReport}，200ms 后=${early}，新实例=${later}`);
}

// ============================================================ B 扩展手势
{
  const c = setup();
  stepExt(c, 0.9, 14);
  for (let i = 0; i < 40; i++) {
    ts += DETECT_MS;
    const x = i % 4 < 2 ? 0.28 : 0.52; // 摆幅 0.24 > 0.18，600ms 内多次掉头
    const f = frame(0.9, x);
    c.metrics.ingest([f], ts);
    c.wave.update([f], ts);
    c.palm.update([f], ts);
    c.arbiter.flush(ts);
  }
  check('6. 挥手在任意状态可退出（EXIT）', c.sm.state === 'EXIT', `state=${c.sm.state}，摆幅=${c.wave.lastSwing.toFixed(2)}`);
}
{
  const c = setup();
  stepPinch(c, true, 7); // 6 帧确认 + 1 帧（进度 0.07 < 0.12）
  stepPinch(c, false, PINCH.tapReleaseFrames);
  const taps = c.log.filter((l) => l === 'pinch.tap').length;
  // 冷却内连打 20 帧：不应再触发
  stepPinch(c, true, 20);
  stepPinch(c, false, PINCH.tapReleaseFrames);
  const taps2 = c.log.filter((l) => l === 'pinch.tap').length;
  check('7. 捏合 tap 每次只发一次且 600ms 内不重复', taps === 1 && taps2 === 1, `首次=${taps}，连打后=${taps2}`);
}
{
  const c = setup();
  stepPinch(c, true, 4);
  const released = c.log.includes('pinch.release');
  stepPinch(c, false, PINCH.tapReleaseFrames);
  check('7b. 未达确认帧即松开不触发任何事件', !released && !c.log.includes('pinch.tap'), `log=${c.log.join(',') || '(空)'}`);
}
{
  const c = setup();
  // 6 帧确认 + 蓄满所需帧数 + 余量
  const holdFrames = PINCH.tapConfirmFrames + Math.ceil((PINCH.holdChargeFrames / 60) * 1000 / DETECT_MS) + 3;
  stepPinch(c, true, holdFrames);
  const charged = c.log.includes('pinch.release');
  check('7c. 捏合 hold 蓄满派发 release(charged)', charged && c.pinch.progress >= 0, `progress=${c.pinch.progress.toFixed(2)}，release=${charged}`);
}
{
  // 蓄力到一半松手：不得派发 charged
  const c = setup();
  stepPinch(c, true, 7);
  stepPinch(c, false, PINCH.tapReleaseFrames);
  const releases = c.log.filter((l) => l === 'pinch.release').length;
  check('7d. 未蓄满松手不触发释放', releases === 0, `release 次数=${releases}`);
}
{
  const c = setup();
  for (let i = 0; i < FIST.confirmFrames + 2; i++) step(c, [frame(0.15, 0.5, 0.9, 0.1)]);
  const started = c.log.includes('fist.start');
  const charge = c.fist.progress;
  for (let i = 0; i < FIST.confirmFrames + 2; i++) step(c, [frame(0.95)]);
  const ended = c.log.includes('fist.end');
  check('9. 握拳 start → 蓄力 → 张开 end 链路完整', started && ended && charge > 0, `start=${started}，蓄力=${charge.toFixed(2)}，end=${ended}`);
}
{
  // 同帧仲裁：挥手(4) 与 捏合(2) 同时申领 → 只派发挥手
  const bus = new EventBus();
  const arbiter = new GestureArbiter();
  const seen: string[] = [];
  bus.onAny((e) => seen.push(e.type));
  arbiter.claim('pinch', 0.99, 'pinch.tap', () => bus.emit('pinch.tap', ts));
  arbiter.claim('wave', 0.55, 'wave', () => bus.emit('wave', ts));
  const res = arbiter.flush(ts);
  check(
    '10. 同帧多命中按优先级仲裁（挥手 > 捏合）',
    res.winner === 'wave' && seen.length === 1 && seen[0] === 'wave' && res.losers.length === 1,
    `winner=${res.winner}，派发=${seen.join(',')}，被压=${res.losers.map((l) => l.event).join(',')}，优先级 wave=${GESTURE_PRIORITY.wave} > pinch=${GESTURE_PRIORITY.pinch}`,
  );
}
{
  // 玩法注册表：enter/exit 幂等，反复进出 10 次不泄漏
  const reg = new PlayRegistry();
  let enters = 0;
  let exits = 0;
  const fake: PlayModule = {
    id: 'fake',
    title: '测试玩法',
    requiredGestures: ['palm'],
    enter: () => {
      enters++;
    },
    exit: () => {
      exits++;
    },
  };
  reg.register(fake);
  const ctx = {} as PlayContext;
  for (let i = 0; i < 10; i++) {
    reg.enter('fake', ctx, i * 1000, ['palm', 'pinch', 'fist', 'wave']);
    reg.exit(ctx, i * 1000 + 500);
  }
  const extraExit = reg.exit(ctx, 99999); // 幂等：没有活动玩法时返回 0
  check(
    '11. 玩法进出 10 次成对且 exit 幂等',
    enters === 10 && exits === 10 && extraExit === 0 && reg.active === null,
    `enter=${enters}，exit=${exits}，空 exit 时长=${extraExit}`,
  );
  check('11b. 缺手势能力时玩法不可选', !reg.canEnter('fake', ['pinch']) && reg.canEnter('fake', ['palm']), `['pinch'] 可选=${reg.canEnter('fake', ['pinch'])}`);
}
{
  // 沙盒状态转移：状态机不认识具体玩法，只看 play.enter/play.exit
  const bus = new EventBus();
  const sm = new StateMachine(bus);
  bus.emit('play.enter', ts, 0, 'energy-ball');
  const inSandbox = sm.state === 'SANDBOX' && sm.activePlay === 'energy-ball';
  bus.emit('play.exit', ts);
  check('12. play.enter/exit 驱动 SANDBOX（状态机无玩法分支）', inSandbox && sm.state === 'IDLE' && sm.activePlay === '', `进入=${inSandbox}，退出后=${sm.state}`);
}

{
  // 挥手在引爆中立即退出（§13.4 含引爆中）
  const c = setup();
  stepExt(c, 0.9, 14);
  stepExt(c, 0.9, Math.ceil(CHARGE_MS / DETECT_MS) + 2);
  const wasBurst = c.sm.state === 'BURST';
  for (let i = 0; i < 30; i++) {
    ts += DETECT_MS;
    const f = frame(0.3, i % 4 < 2 ? 0.26 : 0.52);
    c.metrics.ingest([f], ts);
    c.wave.update([f], ts);
    c.arbiter.flush(ts);
  }
  check('6b. 引爆中（BURST）挥手立即退出', wasBurst && c.sm.state === 'EXIT', `引爆中=${wasBurst}，退出后=${c.sm.state}`);
}

// ============================================================ C 内容资产
{
  const t = new TemplateEngine();
  const direct = t.resolve('保持 {holdSec} 秒', { holdSec: 1.234 });
  const cond = t.resolve('{?spreadDiff>0.1|左右手不太对称}', { spreadDiff: 0.2 });
  const condFalse = t.resolve('{?spreadDiff>0.1|左右手不太对称}', { spreadDiff: 0.05 });
  const fallback = t.resolve('抖动 {jitter|0.00}', {});
  const missing = t.resolve('抖动 {jitter}', {});
  t.resetRound();
  let nulls = 0;
  for (let i = 0; i < 3; i++) if (t.resolve('x {jitter}', {}) === null) nulls++;
  const disabled = t.resolve('抖动 {jitter|0.77}', { jitter: 0.5 });
  check(
    '13. 占位符：直接 / 条件块 / 兜底 / 缺失跳过 / 3 次禁用',
    direct === '保持 1.2 秒' && cond === '左右手不太对称' && condFalse === '' && fallback === '抖动 0.00' && missing === null && nulls === 3 && disabled === '抖动 0.77',
    `direct=${direct}；cond=${cond}；condFalse='${condFalse}'；fallback=${fallback}；missing=${missing}；禁用后走兜底=${disabled}`,
  );
}
{
  const tones = new Set(DANMAKU_ENTRIES.map((e) => e.tone));
  const layers = new Set(DANMAKU_ENTRIES.map((e) => e.layer));
  const perToneLayer = new Map<string, number>();
  for (const e of DANMAKU_ENTRIES) perToneLayer.set(`${e.tone}/${e.layer}`, (perToneLayer.get(`${e.tone}/${e.layer}`) ?? 0) + 1);
  const complete = [...perToneLayer.values()].every((n) => n >= 3) && perToneLayer.size === 9;
  check(
    '14. 弹幕池三档 × 三层齐备',
    tones.size === 3 && layers.size === 3 && complete,
    `档=${[...tones].join('/')}，层=${[...layers].join('/')}，组合=${perToneLayer.size}`,
  );

  const poolOk =
    REPORT_POOL.formal.length >= 3 &&
    REPORT_POOL.savage.length >= 3 &&
    REPORT_POOL.absurd.length >= 3 &&
    [...REPORT_POOL.formal, ...REPORT_POOL.savage, ...REPORT_POOL.absurd].every((e) => e.tags.length >= 2 && e.tags.length <= 3);
  check('14b. 报告池三档各 ≥3 条且每条 2–3 个标签', poolOk, `formal=${REPORT_POOL.formal.length}，savage=${REPORT_POOL.savage.length}，absurd=${REPORT_POOL.absurd.length}`);

  // 红线扫描（§5）：只扫正文，不扫「本报告不含…」这类声明性页脚
  const forbidden = ['加微信', '邀请好友', '扫码', '分享得奖励', '长相', '身材', '脸型', '身高', '感情状况', '收入', '家庭', '健康诊断'];
  const texts: string[] = [
    ...DANMAKU_ENTRIES.map((e) => e.text),
    ...[...REPORT_POOL.formal, ...REPORT_POOL.savage, ...REPORT_POOL.absurd].flatMap((e) => [e.observation, e.inference, e.blessing, ...e.tags]),
  ];
  const hits = texts.filter((s) => forbidden.some((w) => s.includes(w)));
  check('14c. 文案红线扫描无命中', hits.length === 0, hits.length ? `命中：${hits.slice(0, 3).join(' | ')}` : `扫描 ${texts.length} 条，无命中`);
}
{
  // 真实读数会出现在文案里，且不出现 undefined
  const t = new TemplateEngine();
  const v = { spreadDiff: 0.24, holdSec: 2.3, jitter: 0.012, nodeLit: 18, pinchCharge: 60, scanRound: 2, adaptRate: 81, frames: 42 };
  const all = [
    ...DANMAKU_ENTRIES.map((e) => t.resolve(e.text, v)),
    ...Object.values(REPORT_POOL)
      .flat()
      .flatMap((e) => [t.resolve(e.observation, v), t.resolve(e.inference, v), t.resolve(e.blessing, v)]),
  ];
  const bad = all.filter((s) => s !== null && (s.includes('undefined') || s.includes('{') || s.includes('NaN')));
  check('14d. 全字段齐备时无 undefined / 残花括号', bad.length === 0, bad.length ? `异常：${bad[0]}` : `${all.length} 条全部可解析`);

  // 单手场景（无 spreadDiff）：含该字段的整句被跳过，且能补到别的句子
  const single: typeof v = { ...v };
  delete (single as Partial<typeof v>).spreadDiff;
  let picks = 0;
  for (let i = 0; i < 40; i++) if (pickDanmakuLine('plain', single)) picks++;
  const report = pickReportCopy('plain', single, { rate: 71, frames: 40, seq: 1, round: 1 });
  check(
    '14e. 单手缺 spreadDiff 时降级不渲染 undefined',
    picks === 40 && !report.observation.includes('undefined') && !report.observation.includes('{'),
    `弹幕成功 ${picks}/40，报告观察句=${report.observation}`,
  );
}
{
  const log = new TrackLog();
  for (let i = 0; i < TRACK.queueLimit + 20; i++) log.push({ type: 'session.start', ts: i });
  const json = JSON.parse(log.export(0)) as { count: number; dropped: number; events: unknown[] };
  check(
    '15. 埋点队列上限 500、溢出丢弃最旧、可导出',
    log.size === TRACK.queueLimit && json.count === TRACK.queueLimit && json.dropped === 20 && json.events.length === TRACK.queueLimit,
    `size=${log.size}，dropped=${json.dropped}`,
  );
  const keys = new Set(json.events.flatMap((e) => Object.keys(e as object)));
  const banned = ['userAgent', 'deviceId', 'landmark', 'landmarks', 'frame', 'video', 'ip'];
  const leaked = [...keys].filter((k) => banned.includes(k));
  check('15b. 导出字段不含设备标识/关键点', leaked.length === 0, `字段=${[...keys].join('/')}`);
  void trackLog;
}

// ============================================================ 汇总
let failed = 0;
for (const r of results) {
  if (!r.pass) failed++;
  console.log(`${r.pass ? 'PASS' : 'FAIL'}  ${r.name}\n      ${r.detail}`);
}
console.log(`\n${results.length - failed}/${results.length} 通过`);
process.exit(failed ? 1 : 0);
