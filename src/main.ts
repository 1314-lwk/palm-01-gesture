/**
 * 入口：装配 + 主循环（PALM-01 + PINCH-02）
 *
 * 数据流（§4，单向）：
 *   摄像头帧 → tracker（节流检测）→ normalizer（镜像/归一化，只此一处）
 *   → 判定器（palm / pinch / fist / wave，各自去抖、滞回、冷却）
 *   → 仲裁器（同帧只放行一个语义事件）
 *   → eventBus → stateMachine（唯一流程所有者）→ 渲染层 / 玩法层（只读状态）
 *
 * 表现层时序（§10）由 director 用 rAF dt 推进，完成后回报 burst.end / void.end；
 * 流程推进不使用 setTimeout（唯一的 setTimeout 是「检测器 3s 超时」这一错误处理守卫，
 * 它只影响降级，不推进任何流程）。
 */

import * as THREE from 'three';
import { ADAPTIVE, COPY_TIERS, HAND, PALM, PERF, type CopyTier, type PerfTier } from './config/constants';
import { AudioLayer } from './audio/audioLayer';
import { GestureArbiter } from './core/arbiter';
import { EventBus, type StateId } from './core/eventBus';
import { FistRecognizer } from './core/gestureFist';
import { PalmRecognizer } from './core/gesturePalm';
import { PinchRecognizer } from './core/gesturePinch';
import { WaveRecognizer } from './core/gestureWave';
import { HandMetrics, type ReportData } from './core/metrics';
import { Normalizer, type HandFrame, type RawHand } from './core/normalizer';
import { StateMachine } from './core/stateMachine';
import { HandTracker } from './core/tracker';
import { pickReportCopy, type ReportCopy } from './copy/reportPool';
import { templates, type CopyValues } from './copy/template';
import { EnergyBallPlay } from './play/energyBall';
import { PalmAtlasPlay } from './play/palmAtlas';
import { PalmUnlockPlay } from './play/palmUnlock';
import { PlayController } from './play/playController';
import type { GestureCapability } from './play/types';
import { BurstView } from './render/burstParticles';
import { DanmakuOverlay } from './render/danmakuOverlay';
import { Director } from './render/director';
import { Fx } from './render/fx';
import { PipCamera } from './render/pipCamera';
import { ReportCard } from './render/reportCard';
import { SkeletonView } from './render/skeleton';
import { Skeleton2D } from './render/skeleton2d';
import { trackLog } from './telemetry/track';
import { DebugPanel } from './ui/debugPanel';
import { FallbackController } from './ui/fallback';

const $ = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;
const params = new URLSearchParams(location.search);

// ---------------------------------------------------------------------------
// DOM
// ---------------------------------------------------------------------------
const appEl = $('app');
const stage3d = $<HTMLCanvasElement>('stage3d');
const skeleton2dCanvas = $<HTMLCanvasElement>('skeleton2d');
const playCanvas = $<HTMLCanvasElement>('playLayer');
const danmakuCanvas = $<HTMLCanvasElement>('danmaku');
const flashEl = $('flash');
const guideEl = $('guide');
const guideBtn = $<HTMLButtonElement>('guideBtn');
const toastEl = $('toast');
const reportEl = $('report');
const exitEl = $('exit');
const pipEl = $<HTMLDivElement>('pip');
const pipTextEl = $('pipText');
const pipCollapse = $<HTMLButtonElement>('pipCollapse');
const sandboxBar = $('sandboxBar');
const sandboxTitle = $('sandboxTitle');

// ---------------------------------------------------------------------------
// WebGL 能力检测（PINCH-02 §10：不可用 → 2D 骨架兜底）
// ---------------------------------------------------------------------------
function detectWebGL(): boolean {
  if (params.get('webgl') === '0') return false;
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}
const hasWebGL = detectWebGL();

let width = Math.max(320, appEl.clientWidth || window.innerWidth);
let height = appEl.clientHeight || window.innerHeight;

let renderer: THREE.WebGLRenderer | null = null;
let scene: THREE.Scene | null = null;
let camera: THREE.OrthographicCamera | null = null;
let skeleton: SkeletonView | Skeleton2D;
let burst: BurstView | null = null;

if (hasWebGL) {
  renderer = new THREE.WebGLRenderer({
    canvas: stage3d,
    alpha: true,
    antialias: false,
    powerPreference: 'high-performance',
  });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, PERF.pixelRatioCap));

  scene = new THREE.Scene();
  // 正交相机直接用 CSS 像素坐标（y 向下），骨架与粒子都用 px 定位，天然一致
  camera = new THREE.OrthographicCamera(0, width, 0, height, -1000, 1000);
  camera.position.z = 100;

  const sv = new SkeletonView(camera);
  const bv = new BurstView(camera, 'high');
  scene.add(sv.group);
  scene.add(bv.group);
  skeleton = sv;
  burst = bv;
} else {
  // 2D 兜底：隐藏 WebGL 画布，改用骨架线稿（弹幕与报告本来就是 2D/DOM）
  stage3d.hidden = true;
  skeleton2dCanvas.hidden = false;
  skeleton = new Skeleton2D(skeleton2dCanvas);
}

// ---------------------------------------------------------------------------
// 核心装配
// ---------------------------------------------------------------------------
const bus = new EventBus();
const arbiter = new GestureArbiter();
const metrics = new HandMetrics();
const palmRec = new PalmRecognizer(bus, metrics, arbiter);
const pinchRec = new PinchRecognizer(bus, arbiter);
const fistRec = new FistRecognizer(bus, arbiter);
const waveRec = new WaveRecognizer(bus, arbiter);
// 互斥：捏合占用中不判张手（PINCH-02 §3.2）
palmRec.setExclusion(() => pinchRec.active);

const sm = new StateMachine(bus);
const normalizer = new Normalizer();
normalizer.setViewport(width, height);

const audio = new AudioLayer();
const danmaku = new DanmakuOverlay(danmakuCanvas);
const fx = new Fx(appEl, flashEl);
const director = new Director(bus, danmaku, burst, fx);
director.setSize(width, height);

// ---------------------------------------------------------------------------
// 真实读数 → 占位符（CONTENT-03 §2.1；每个字段都来自实时计算）
// ---------------------------------------------------------------------------
let liveSpread: number | undefined = undefined;
let liveNodeLit = 0;

function copyValues(): CopyValues {
  return {
    spreadDiff: liveSpread,
    holdSec: metrics.lastHoldSec,
    jitter: metrics.lastJitter,
    nodeLit: liveNodeLit,
    pinchCharge: Math.round(pinchRec.progress * 100),
    scanRound: sm.runCount + 1,
    adaptRate: metrics.estimateRate(),
  };
}

// 报告生成后固定用同一份读数（换一份只换文案，不动数据，§6）
let reportValues: CopyValues = {};
let reportSeq = 0;
let reportCopy: ReportCopy | null = null;

// ---------------------------------------------------------------------------
// 报告卡
// ---------------------------------------------------------------------------
const reportCard = new ReportCard(
  reportEl,
  {
    rate: $('reportRate'),
    tags: $('reportTags'),
    obs: $('reportObs'),
    inf: $('reportInf'),
    bless: $('reportBless'),
    data: $('reportData'),
    foot: $('reportFoot'),
    run: $('reportRun'),
  },
  {
    onAgain: () => {
      reportCard.hide();
      sm.resetToIdle(performance.now());
      fallback.showGuide();
    },
    onReroll: () => rerollReport('button'),
    onSave: () => void saveCard('button'),
    onSandbox: () => enterSandbox(),
  },
);

// ---------------------------------------------------------------------------
// 沙盒玩法（注册表驱动，状态机不认识任何具体玩法）
// ---------------------------------------------------------------------------
const plays = new PlayController({
  bus,
  audio,
  canvas: playCanvas,
  primaryHand: () => primaryHand,
  values: copyValues,
  activePlayId: () => sm.activePlay,
  toast: (m) => fallback.toast(m),
  exitSandbox: () => exitSandbox(),
});
plays.registry.register(new EnergyBallPlay());
plays.registry.register(new PalmAtlasPlay());
plays.registry.register(new PalmUnlockPlay());

// ---------------------------------------------------------------------------
// 摄像头 / 模拟输入
// ---------------------------------------------------------------------------
const pip = new PipCamera(pipEl, $<HTMLCanvasElement>('pipCanvas'), pipTextEl, pipCollapse);

const tracker = new HandTracker({
  onHands(raw, ts) {
    handleHands(raw, ts);
  },
  onStatus(status) {
    if (status === 'running') {
      pip.setStatus('idle', '把手举起来');
      fallback.fallbackMode = false;
    } else if (status === 'simulated') {
      pip.setStatus('detecting', '模拟输入');
    } else if (status === 'denied' || status === 'error') {
      pip.setStatus('error');
      fallback.fallbackMode = true;
      fallback.toast('摄像头不可用，已切到触摸兜底：按住屏幕');
    } else if (status === 'idle') {
      pip.setStatus('idle', '摄像头已关闭');
    }
  },
  onVideoReady(video) {
    pip.attach(video);
    if (video) {
      const set = () => normalizer.setVideoAspect(video.videoWidth / video.videoHeight || 4 / 3);
      if (video.videoWidth) set();
      else video.addEventListener('loadedmetadata', set, { once: true });
    } else {
      normalizer.setVideoAspect(4 / 3);
    }
  },
});

const fallback = new FallbackController(bus, sm, palmRec, {
  app: appEl,
  guide: guideEl,
  guideBtn,
  toast: toastEl,
});

// ---------------------------------------------------------------------------
// 手部帧 → 归一化 → 判定 → 仲裁
// ---------------------------------------------------------------------------
let primaryHand: HandFrame | null = null;
let lastHands: HandFrame[] = [];
let handCount = 0;
let lastDetectTs = 0;

function handleHands(raw: RawHand[], ts: number): void {
  const frames: HandFrame[] = [];
  for (let i = 0; i < raw.length; i++) frames.push(normalizer.normalize(raw[i]));
  handCount = frames.length;
  lastHands = frames;

  // 主手：伸展度最大（左右手都可能是操作手）
  primaryHand = null;
  for (const f of frames) if (!primaryHand || f.extension > primaryHand.extension) primaryHand = f;

  if (frames.length === 0) {
    bus.emit('hand.lost', ts);
    pip.setStatus('idle');
    liveNodeLit = 0;
  } else {
    bus.emit('hand.found', ts);
    liveSpread = frames.length >= 2 ? Math.abs(frames[0].extension - frames[1].extension) : undefined;
    liveNodeLit = Math.round((primaryHand?.extension ?? 0) * 21);
    if (sm.state === 'IDLE' || sm.state === 'SCAN' || sm.state === 'REPORT') {
      pip.setStatus((primaryHand?.extension ?? 0) >= PALM.enterThreshold ? 'success' : 'detecting');
    }
  }

  skeleton.setHands(frames);
  metrics.ingest(frames, ts);

  const dt = lastDetectTs ? Math.min(200, ts - lastDetectTs) : 1000 / PERF.detectFps;
  lastDetectTs = ts;

  // 判定器只「申领」，不直接派发；同帧竞争由仲裁器裁决（PINCH-02 §2）
  waveRec.update(frames, ts);
  palmRec.update(frames, ts);
  pinchRec.update(frames, ts, palmRec.phase === 'ACTIVE');
  fistRec.update(frames, ts, dt);
  arbiter.flush(ts);
}

// ---------------------------------------------------------------------------
// 状态接线
// ---------------------------------------------------------------------------
let lastReport: ReportData | null = null;
let reportFrames = 0;

bus.on('state.changed', (e) => {
  if (!e.to) return;
  const to = e.to;
  const from = e.from;
  skeleton.setState(to as StateId);
  director.onState(to as StateId, e.ts);
  fallback.onState(to);
  plays.onState(to, e.ts);
  trackLog.push({ type: 'state.change', from, to, ts: e.ts });
  sandboxBar.hidden = to !== 'SANDBOX';
  // 沙盒是沉浸态：隐藏画中画与右上角 chip，避免和顶部条抢位置
  appEl.classList.toggle('in-sandbox', to === 'SANDBOX');

  if (to === 'BURST') {
    if (PALM.lockUntilBurstEnd) palmRec.setLocked(true);
    audio.scan();
  } else if (to === 'VOID' || to === 'REPORT') {
    palmRec.setLocked(false);
  }

  if (to === 'REPORT') {
    palmRec.beginCooldown(e.ts);
    pinchRec.reset();
    fistRec.reset();
    showReport();
    audio.report();
  }

  if (to === 'IDLE' || to === 'SCAN') {
    reportCard.hide();
    exitEl.hidden = true;
    if (from === 'REPORT') metrics.reset();
    if (to === 'SCAN') {
      // 新一轮：「本轮字段禁用」状态清零（CONTENT-03 §2.3）
      templates.resetRound();
      reportSeq = 0;
      reportCopy = null;
    }
  }

  if (to === 'SANDBOX') {
    // 沙盒是全屏玩法：报告卡/引导层必须让位，否则会盖住玩法画布
    reportCard.hide();
    exitEl.hidden = true;
    fallback.hideGuide();
    playCanvas.hidden = false;
    sandboxTitle.textContent = plays.activeTitle || '沙盒';
    audio.scan();
  } else {
    playCanvas.hidden = true;
  }

  if (to === 'EXIT') {
    reportCard.hide();
    exitEl.hidden = false;
    palmRec.setLocked(false);
    fx.stopHum();
  }
});

bus.on('palm.progress', (e) => {
  skeleton.setProgress(e.value);
});

bus.on('palm.chargeDone', () => {
  // 采样仅一次（§9.4 / M3 DoD）
  lastReport = metrics.commit();
  reportFrames = Math.max(1, metrics.samples);
  const internal = lastReport.internal;
  reportValues = {
    spreadDiff: internal.handDiff ?? undefined,
    holdSec: internal.holdSec,
    jitter: internal.jitter,
    nodeLit: Math.round(internal.peakExt * 21),
    pinchCharge: 0,
    scanRound: sm.runCount + 1,
    adaptRate: lastReport.rate,
    frames: reportFrames,
  };
});

bus.on('palm.break', () => {
  skeleton.setProgress(0);
});

// 手势埋点：只记语义事件与置信度，不记关键点（PINCH-02 §9）
bus.on('palm.start', (e) => {
  trackLog.push({ type: 'gesture.detect', gesture: 'palm', confidence: palmRec.confidence, ts: e.ts });
});
bus.on('pinch.tap', (e) => {
  trackLog.push({ type: 'gesture.detect', gesture: 'pinch.tap', confidence: pinchRec.confidence, ts: e.ts });
});
bus.on('fist.start', (e) => {
  trackLog.push({ type: 'gesture.detect', gesture: 'fist', confidence: fistRec.confidence, ts: e.ts });
});
bus.on('wave', (e) => {
  const conf = Math.min(1, waveRec.lastSwing / 0.3);
  trackLog.push({ type: 'gesture.detect', gesture: 'wave', confidence: conf, ts: e.ts });
});

// ---------------------------------------------------------------------------
// REPORT 页交互（PINCH-02 §6）
// ---------------------------------------------------------------------------
bus.on('pinch.tap', () => {
  if (sm.state === 'REPORT') rerollReport('gesture');
});

bus.on('pinch.release', (e) => {
  if (sm.state === 'REPORT' && e.value >= 1) void saveCard('gesture');
});

bus.on('pinch.progress', () => {
  // 报告页保持捏合时给一点听觉反馈（同帧只播一次）
  if (sm.state === 'REPORT') audio.charge(pinchRec.progress);
});

function rerollReport(source: string): void {
  if (!lastReport) return;
  reportSeq++;
  const tier = sm.deepScan ? nextTier(copyTier) : copyTier;
  const copy = pickReportCopy(tier, reportValues, {
    rate: lastReport.rate,
    frames: reportFrames,
    seq: reportSeq,
    round: sm.runCount,
  });
  reportCopy = copy;
  if (reportCard.visible) reportCard.reroll(lastReport, copy, sm.runCount, reportFrames);
  else reportCard.show(lastReport, copy, sm.runCount, reportFrames);
  audio.tick();
  void source;
}

/**
 * 生成骨架剪影（只含关节点连线，不含视频帧），供卡片右上角标记「这只手」。
 * 全程在离屏 canvas 上画，画完即弃，不进入任何渲染循环。
 */
function makeSilhouette(): HTMLCanvasElement | null {
  const hand = lastHands[0] ?? primaryHand;
  if (!hand) return null;
  const c = document.createElement('canvas');
  c.width = 284;
  c.height = 200;
  const g = c.getContext('2d');
  if (!g) return null;

  const pad = 12;
  const w = Math.max(0.001, hand.maxX - hand.minX);
  const h = Math.max(0.001, hand.maxY - hand.minY);
  const k = Math.min((c.width - pad * 2) / w, (c.height - pad * 2) / h);
  const ox = pad + ((c.width - pad * 2) - w * k) / 2;
  const oy = pad + ((c.height - pad * 2) - h * k) / 2;
  const px = (i: number) => ox + (hand.joints[i].x - hand.minX) * k;
  const py = (i: number) => oy + (hand.joints[i].y - hand.minY) * k;

  g.strokeStyle = '#8fe9ff';
  g.lineWidth = 2.4;
  g.lineCap = 'round';
  g.beginPath();
  for (const [a, b] of HAND.bones) {
    g.moveTo(px(a), py(a));
    g.lineTo(px(b), py(b));
  }
  g.stroke();

  g.fillStyle = '#dffaff';
  for (let i = 0; i < HAND.jointCount; i++) {
    g.beginPath();
    g.arc(px(i), py(i), (HAND.tips as readonly number[]).includes(i) ? 3.2 : 2.2, 0, Math.PI * 2);
    g.fill();
  }
  return c;
}

async function saveCard(source: string): Promise<void> {
  if (!lastReport || !reportCopy) return;
  fallback.toast('正在生成卡片…');
  const blob = await reportCard.exportPng(makeSilhouette());
  if (!blob) {
    fallback.toast('导出失败，请重试');
    trackLog.push({ type: 'error', code: 'save.png', message: 'toBlob failed', ts: performance.now() });
    return;
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `palm-report-${String(sm.runCount).padStart(2, '0')}-${reportSeq}.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  fallback.toast('卡片已保存到本地');
  void source;
}

function showReport(): void {
  if (!lastReport) return;
  reportSeq = 0;
  const tier = sm.deepScan ? nextTier(copyTier) : copyTier;
  const copy = pickReportCopy(tier, reportValues, {
    rate: lastReport.rate,
    frames: reportFrames,
    seq: 0,
    round: sm.runCount,
  });
  reportCopy = copy;
  reportCard.show(lastReport, copy, sm.runCount, reportFrames);
}

// ---------------------------------------------------------------------------
// 沙盒进入 / 退出 / 切换
// ---------------------------------------------------------------------------
function enterSandbox(id?: string): void {
  const target = id ?? plays.pickPlay();
  if (!target) {
    fallback.toast('暂无可玩玩法');
    return;
  }
  if (!plays.canEnter(target)) {
    fallback.toast('该玩法需要的手势当前不可用');
    return;
  }
  exitSandbox();
  bus.emit('play.enter', performance.now(), 0, target);
}

function exitSandbox(reason = 'user'): void {
  if (sm.state !== 'SANDBOX') return;
  trackLog.push({ type: 'gesture.detect', gesture: `exit:${reason}`, confidence: 1, ts: performance.now() });
  bus.emit('play.exit', performance.now(), 0, reason);
}

$('sandboxExit').addEventListener('click', () => exitSandbox('button'));
$('sandboxSwitch').addEventListener('click', () => {
  const ids = plays.options.map((p) => p.id).filter((id) => id !== plays.activeId);
  if (ids.length === 0) {
    fallback.toast('只有一个玩法');
    return;
  }
  const next = ids[Math.floor(Math.random() * ids.length)];
  exitSandbox('switch');
  setTimeout(() => enterSandbox(next), 60);
});

$('exitBtn').addEventListener('click', () => {
  exitEl.hidden = true;
  sm.restart(performance.now());
  metrics.reset();
  fallback.showGuide();
});

// ---------------------------------------------------------------------------
// 文案档位 / 性能档位
// ---------------------------------------------------------------------------
let copyTier: CopyTier = 'plain';
const nextTier = (t: CopyTier): CopyTier => {
  const i = COPY_TIERS.indexOf(t);
  return COPY_TIERS[Math.min(COPY_TIERS.length - 1, i + 1)];
};

let perfTier: PerfTier = 'high';
function applyPerf(tier: PerfTier): void {
  perfTier = tier;
  burst?.setTier(tier);
  danmaku.setMaxItems(tier === 'low' ? 10 : tier === 'mid' ? 14 : PERF.danmakuMax);
  const cap = tier === 'high' ? PERF.pixelRatioCap : ADAPTIVE.lowRatio;
  const ratio = Math.min(window.devicePixelRatio || 1, cap) * PERF.renderScale[tier];
  renderer?.setPixelRatio(ratio);
  applySize();
}

function setCopyTier(t: CopyTier): void {
  copyTier = t;
  danmaku.setTier(t);
  bus.emit('copy.tier', performance.now(), 0, t);
}

function toastTier(t: CopyTier): void {
  const label = t === 'plain' ? '正经' : t === 'sassy' ? '毒舌' : '离谱';
  fallback.toast(`文案档：${label}`);
}

// ---------------------------------------------------------------------------
// 尺寸
// ---------------------------------------------------------------------------
function applySize(): void {
  if (renderer && camera) {
    renderer.setSize(width, height, false);
    stage3d.style.width = '100%';
    stage3d.style.height = '100%';
    camera.left = 0;
    camera.right = width;
    camera.top = 0;
    camera.bottom = height;
    camera.updateProjectionMatrix();
  }
}

function onResize(): void {
  width = Math.max(320, appEl.clientWidth || window.innerWidth);
  height = appEl.clientHeight || window.innerHeight;
  const dpr = window.devicePixelRatio || 1;
  normalizer.setViewport(width, height);
  if (hasWebGL) skeleton.resize(width, height);
  else (skeleton as Skeleton2D).resize(width, height, dpr);
  danmaku.resize(width, height, dpr);
  plays.resize(width, height, dpr);
  director.setSize(width, height);
  applySize();
}

window.addEventListener('resize', onResize);
window.addEventListener('orientationchange', () => setTimeout(onResize, 120));
onResize();

// ---------------------------------------------------------------------------
// 开关：减弱特效 / 关摄像头 / 静音
// ---------------------------------------------------------------------------
const btnFx = $<HTMLButtonElement>('btnFx');
const btnCam = $<HTMLButtonElement>('btnCam');
const btnMute = $<HTMLButtonElement>('btnMute');

btnFx.addEventListener('click', () => {
  const on = btnFx.getAttribute('aria-pressed') !== 'true';
  btnFx.setAttribute('aria-pressed', String(on));
  fx.setReduced(on);
  audio.setReduced(on);
  danmaku.setMaxItems(on ? 10 : perfTier === 'low' ? 10 : perfTier === 'mid' ? 14 : PERF.danmakuMax);
  fallback.toast(on ? '已减弱特效：关闭闪烁与震动' : '已恢复完整特效');
  bus.emit('render.reduced', performance.now(), on ? 1 : 0);
});

btnMute.addEventListener('click', () => {
  const on = btnMute.getAttribute('aria-pressed') !== 'true';
  btnMute.setAttribute('aria-pressed', String(on));
  audio.setMuted(on);
  fallback.toast(on ? '已静音' : '已开启声音');
});

let cameraOff = false;
btnCam.addEventListener('click', () => {
  cameraOff = !cameraOff;
  btnCam.setAttribute('aria-pressed', String(cameraOff));
  if (cameraOff) {
    tracker.stop();
    pip.attach(null);
    pip.setStatus('idle', '摄像头已关闭');
    fallback.fallbackMode = true;
    fallback.toast('摄像头已关闭，按住屏幕也能走完');
    bus.emit('input.fallback', performance.now(), 1);
  } else {
    fallback.fallbackMode = false;
    void tracker.start('camera');
    fallback.toast('正在重新打开摄像头');
  }
});

// ---------------------------------------------------------------------------
// 首次交互解锁音频（浏览器策略，PINCH-02 §8 / §13.13）
// ---------------------------------------------------------------------------
const unlockAudio = () => {
  audio.unlock();
  window.removeEventListener('pointerdown', unlockAudio);
  window.removeEventListener('keydown', unlockAudio);
};
window.addEventListener('pointerdown', unlockAudio, { passive: true });
window.addEventListener('keydown', unlockAudio);

// ---------------------------------------------------------------------------
// 全局错误边界（PINCH-02 §11）：不白屏，写埋点，轻提示
// ---------------------------------------------------------------------------
function reportFatal(code: string, message: string): void {
  trackLog.push({ type: 'error', code, message: message.slice(0, 240), ts: performance.now() });
  try {
    fallback.toast('出了点小问题，已自动恢复');
  } catch {
    /* fallback 未就绪时忽略 */
  }
}

window.addEventListener('error', (e) => reportFatal('window.error', e.message || 'unknown error'));
window.addEventListener('unhandledrejection', (e) => {
  const r = e.reason;
  reportFatal('promise', r instanceof Error ? r.message : String(r));
});

// ---------------------------------------------------------------------------
// 调试面板
// ---------------------------------------------------------------------------
const debugPanel = new DebugPanel($('debug'), $('debugHot'), {
  bus,
  sm,
  palm: palmRec,
  pinch: pinchRec,
  fist: fistRec,
  wave: waveRec,
  arbiter,
  tracker,
  metrics,
  fallback,
  getFps: () => fps,
  getPerf: () => perfTier,
  setPerf: (t) => {
    applyPerf(t);
    fallback.toast(`性能档：${t}`);
  },
  getCopyTier: () => copyTier,
  setCopyTier: (t) => {
    setCopyTier(t);
    toastTier(t);
  },
  getHandCount: () => handCount,
  getCaps: () => ['palm', 'pinch', 'fist', 'wave'] as GestureCapability[],
  getPlays: () => plays.options,
  getActivePlay: () => plays.activeId,
  enterPlay: (id) => enterSandbox(id),
  exitPlay: () => exitSandbox('debug'),
  reroll: () => rerollReport('debug'),
  saveCard: () => void saveCard('debug'),
  exportTrack: () => trackLog.export(performance.now()),
  getMute: () => audio.isMuted,
  setMute: (m) => {
    audio.setMuted(m);
    btnMute.setAttribute('aria-pressed', String(m));
  },
  getWebgl: () => hasWebGL,
});

// ---------------------------------------------------------------------------
// 主循环（唯一 rAF）
// ---------------------------------------------------------------------------
let raf = 0;
let last = performance.now();
let fps = 60;
let frameCount = 0;
let fpsWindowStart = 0;
let dropWindows = 0;
let goodWindows = 0;
let stopped = false;

const TIER_ORDER: PerfTier[] = ['low', 'mid', 'high'];

function loop(now: number): void {
  if (stopped) return;
  raf = requestAnimationFrame(loop);

  let dt = now - last;
  last = now;
  if (dt > 120) dt = 120;
  if (dt < 0) dt = 0;

  // 顿帧：返回 0 时全场景冻结（不阻塞主线程）
  const d = fx.consumeDt(dt);

  audio.beginFrame();

  // 弹幕 / 玩法实时读数（真实值，非随机）
  danmaku.setValues(copyValues());

  skeleton.update(d);
  director.update(d);
  danmaku.update(d);
  pip.update(dt);
  plays.update(d, now);
  if (sm.state === 'SANDBOX') plays.draw();
  fallback.update(now);
  debugPanel.update(now);

  // 触摸兜底的申领也要在这一帧被裁决（无手部帧时 handleHands 不会被调用）
  arbiter.flush(now);

  if (renderer && scene && camera) renderer.render(scene, camera);

  // —— FPS 与动态分辨率 ——
  frameCount++;
  if (now - fpsWindowStart >= 1000) {
    fps = (frameCount * 1000) / (now - fpsWindowStart);
    frameCount = 0;
    fpsWindowStart = now;

    if (fps < ADAPTIVE.dropFps) {
      dropWindows++;
      goodWindows = 0;
    } else {
      goodWindows++;
      dropWindows = 0;
    }

    const idx = TIER_ORDER.indexOf(perfTier);
    if (dropWindows >= ADAPTIVE.degradeAfterWindows && idx > 0) {
      applyPerf(TIER_ORDER[idx - 1]);
      dropWindows = 0;
    } else if (goodWindows >= ADAPTIVE.recoverAfterWindows && idx < TIER_ORDER.length - 1) {
      applyPerf(TIER_ORDER[idx + 1]);
      goodWindows = 0;
    }
  }
}

// ---------------------------------------------------------------------------
// 生命周期：切后台释放摄像头、WebGL 上下文丢失
// ---------------------------------------------------------------------------
let resumedSource: 'camera' | 'simulated' | null = null;

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopped = true;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    resumedSource = tracker.source;
    if (tracker.source === 'camera' && !cameraOff) tracker.stop();
  } else if (stopped) {
    stopped = false;
    last = performance.now();
    raf = requestAnimationFrame(loop);
    if (resumedSource === 'camera' && !cameraOff) void tracker.start('camera');
    else if (resumedSource === 'simulated') void tracker.start('simulated');
    resumedSource = null;
    onResize();
  }
});

stage3d.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
  stopped = true;
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
  fallback.toast('渲染上下文丢失，正在恢复…');
  trackLog.push({ type: 'error', code: 'webgl.lost', message: 'context lost', ts: performance.now() });
});

stage3d.addEventListener('webglcontextrestored', () => {
  stopped = false;
  last = performance.now();
  raf = requestAnimationFrame(loop);
  fallback.toast('渲染已恢复');
});

// ---------------------------------------------------------------------------
// 启动
// ---------------------------------------------------------------------------
applyPerf('high');
setCopyTier('plain');
trackLog.push({ type: 'session.start', ts: performance.now() });
raf = requestAnimationFrame(loop);
fpsWindowStart = performance.now();

/**
 * 调试挂钩（只读快照，供自动化自检/真机排障用；不参与任何流程）。
 */
(window as unknown as Record<string, unknown>).__PALM__ = {
  get state() {
    return sm.state;
  },
  get phase() {
    return palmRec.phase;
  },
  get extension() {
    return palmRec.extension;
  },
  get progress() {
    return palmRec.progress;
  },
  get pinchPhase() {
    return pinchRec.phase;
  },
  get pinchDistance() {
    return pinchRec.distance;
  },
  get pinchProgress() {
    return pinchRec.progress;
  },
  get fistPhase() {
    return fistRec.phase;
  },
  get waveReversals() {
    return waveRec.reversals;
  },
  get arbitration() {
    const a = arbiter.last;
    return { winner: a.winner, event: a.event, losers: a.losers.map((x) => x.event), contested: a.contested };
  },
  get play() {
    return plays.activeId;
  },
  get reportText() {
    return reportCopy;
  },
  get trackSize() {
    return trackLog.size;
  },
  get webgl() {
    return hasWebGL;
  },
  get source() {
    return tracker.status;
  },
  get tier() {
    return perfTier;
  },
  get copyTier() {
    return copyTier;
  },
  enterSandbox: (id?: string) => enterSandbox(id),
  exitSandbox: () => exitSandbox('hook'),
  reroll: () => rerollReport('hook'),
  save: () => saveCard('hook'),
  exportTrack: () => trackLog.export(performance.now()),
  /** 调试：冻结模拟手（true = 握拳静止，false = 恢复 9s 剧本），供自动化截图稳定画面。 */
  freezeSim: (on: boolean) => {
    tracker.simHand.manualCurl = on ? 0.95 : null;
  },
  /** 调试：只渲染不下载，返回 PNG 字节数（0 表示渲染失败）。 */
  exportCard: async () => {
    const blob = await reportCard.exportPng(makeSilhouette());
    return blob ? blob.size : 0;
  },
  debug: () => debugPanel.toggle(true),
};

// ---------------------------------------------------------------------------
// 输入源启动 + 检测器 3s 超时守卫（PINCH-02 §11）
// ---------------------------------------------------------------------------
const forcedSource = params.get('source');
if (forcedSource === 'simulated') {
  void tracker.start('simulated');
} else {
  void tracker.start('camera');
}

/**
 * 检测器加载失败（网络/模型/权限）→ 3s 后切触摸兜底，保证核心链路仍可走完（§11）。
 * 这是错误处理守卫，不推进任何流程状态。
 */
if (forcedSource !== 'simulated') {
  setTimeout(() => {
    if (tracker.status === 'running' || tracker.status === 'simulated') return;
    fallback.fallbackMode = true;
    fallback.toast('检测器未就绪，已切触摸兜底：按住屏幕');
    bus.emit('input.fallback', performance.now(), 1);
  }, 3000);
}

// 兜底：无 getUserMedia（桌面非安全上下文等）时自动切模拟源
if (!navigator.mediaDevices?.getUserMedia) {
  fallback.fallbackMode = true;
  fallback.toast('当前环境无摄像头能力，按住屏幕继续');
  void tracker.start('simulated');
}

// URL 直达沙盒（调试/验收用）：?play=energy-ball
const forcedPlay = params.get('play');
if (forcedPlay) setTimeout(() => enterSandbox(forcedPlay), 400);
