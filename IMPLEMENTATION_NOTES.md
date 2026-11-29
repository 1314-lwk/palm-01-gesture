# IMPLEMENTATION_NOTES · PALM-01

对应说明书：`恶搞.md`（工程规格书 · 模块 A：张开手掌主链路 v1.0）
交付形态：手机端 Web 单页应用（Vite + TypeScript + 原生 DOM + Three.js + MediaPipe Hand Landmarker）

---

## 0. 怎么跑

```bash
npm install
npm run dev            # http://localhost:5173
npm run dev -- --host  # 手机真机联调（需 HTTPS 才能开摄像头，见 §4 注意）
npm run build          # tsc --noEmit + vite build
npx tsx scripts/selftest.ts   # §12 核心层验收自测（10/10）
```

模型与 WASM 已本地化（`public/models/hand_landmarker.task`、`public/wasm/`），**不依赖外网 CDN**，
断网也能跑（§12.8 的前提）。

URL 参数：

| 参数 | 作用 |
| --- | --- |
| `?debug=1` | 直接打开调试面板（也可长按右上角热区 600ms） |
| `?source=simulated` | 强制使用模拟手（无摄像头环境联调用） |

---

## 1. 架构落地对照（§4 / §5）

目录与说明书 §5 完全一致，额外只有一个文件 `core/simHand.ts`（见问题 5）。

```
src/
  config/constants.ts       全部阈值与时序（PALM / PERF 原样落地 + 扩展段）
  core/
    eventBus.ts             语义事件总线（环形槽位复用，派发过程零分配）
    stateMachine.ts         状态机（转移表驱动，内部零计时器）
    gesturePalm.ts          张手判定器（NONE→CANDIDATE→ACTIVE→COOLDOWN）
    normalizer.ts           归一化 + 镜像（唯一镜像点）
    tracker.ts              检测器封装与节流（18fps）
    metrics.ts              真实读数采集（报告三项）
    simHand.ts              ★ 模拟输入源（仅调试，不参与正式玩法）
  render/
    skeleton.ts             全息义肢骨架（21 节点 / 15 骨骼 / 掌心 / 扫描线）
    pipCamera.ts            画中画（仅手部，24fps 自绘）
    danmakuOverlay.ts       故障弹幕 2D 层（三层混排 + 可读窗口 + 溶解）
    burstParticles.ts       引爆粒子 + 文字残片
    reportCard.ts           适配报告卡
    fx.ts                   白闪 / 顿帧 / 震动 / 色差 / 音爆
    director.ts             表现层导演（§10 时序，回报 burst.end / void.end）
  copy/
    danmakuPool.ts          弹幕文案池三档 ×15 条（含占位符语法）
    reportPool.ts           报告文案池三档（标签 / 金句 / 破功小字）
  ui/
    debugPanel.ts           调试面板
    fallback.ts             触摸兜底与引导
```

硬性规则自查：

- 渲染层只读状态 ✔（所有 render/* 不 emit 流程事件，只被 main 单向调用）
- 玩法模块不读关键点 ✔（stateMachine / copy / reportCard 全部只吃语义事件与 metrics 快照）
- 镜像只在归一化层 ✔（`normalizer.normalize()` 里 `mx = 1 - px` 是唯一一处；画中画用 CSS `scaleX(-1)` 与之同向）
- 没有 setTimeout 推进流程 ✔（全文仅 `debugPanel` 的「模拟张手 2s」和 `orientationchange` 的 120ms 布局延迟用到 setTimeout，都不触碰流程）

---

## 2. 不确定处与我的处理（§0.5）

### 问题 1：伸展度归一化区间的绝对数值无法离线确定

说明书 §8.1 只规定「五指伸展度均值，按掌心尺寸归一化」和阈值 0.62/0.52，
但没有给比值区间，而这两个阈值只有在同一标定下才有意义。

**处理**：定义 `ratio = |tip − mcp| / |wrist − middle_mcp|`（逐指，x 方向按视频宽高比校正），
线性映射到 0~1，区间取 `EXT_RATIO = { min: 0.30, max: 0.82 }`（见 constants.ts 注释）。
调试面板实时显示 `extension`，若真机上「明显张开却进不了 SCAN」，把 `max` 调小即可
（例如 0.75），**不需要动 0.62/0.52 两个说明书给定阈值**。

**建议**：真机首测时用调试面板记录三种姿态（摊平/半开/握拳）的 `extension`，写回 constants 注释里做基线。

### 问题 2：`wave` 是「预留接口」还是「必须实现的退出通道」

- §8.3 把 `pinch/fist/shake/wave` 全列为「只定义、不实现玩法」的预留接口；
- 但 §7.3「挥手：任何阶段优先响应，直接退出」和 §12.6「挥手在任意状态可退出」把它列成必测项。

**处理**：按 §7.3/§12.6 实现**真检测**（否则验收项 6 无法通过），同时保留 §8.3 要求的手动派发。
判定：0.9s 窗口内水平方向掉头 ≥2 次、单次摆幅 ≥0.075（屏幕归一化宽度），命中后 1.2s 冷却。
参数集中在 `constants.ts` 的 `WAVE` 段。

### 问题 3：单手场景下「左右手伸展度差值」没有意义

§9.3/§9.5 要求真实读数包含「左右手伸展度差值」，但 1v1 冷启动场景通常只有一只手在镜头里。

**处理**：`metrics.commit()` 判断是否需要退化——只有「左右手都出现过且各 ≥3 帧」才算真实差值；
否则第一项改成「伸展度极差」（保持期间 max−min），**标签与来源说明同步改写**，
绝不用随机数或 0 冒充。报告卡上三项数据的 `source` 会写明算法。

### 问题 4：`chargeFrames: 50`（约 0.8s @60fps）与检测节流 18fps 冲突

如果在 18fps 的检测帧上直接数 50 帧，充能会变成 2.8s，与 §8.1「约 0.8s」的手感不符。

**处理**：`CHARGE_MS = PALM.chargeFrames / 60 * 1000 ≈ 833ms`，用**时间积分**推进充能
（`progress += dt / CHARGE_MS`），帧数常量仍原样保留并作为换算依据。
`enterConfirmFrames: 14` / `breakConfirmFrames: 9` 仍按检测帧计（14 帧 @18fps ≈ 0.78s，符合 §12.1「14 帧内」）。

### 问题 5：说明书没有「无摄像头」的开发/演示通路

**处理**：新增 `core/simHand.ts`，生成与真实检测同构的 `RawHand`（视频归一化坐标），
**必须经过 normalizer → gesturePalm**，不允许绕过判定层。它只用于联调与演示，
默认不启用（需要 `?source=simulated` 或调试面板切换）。不在任何正式链路上。

### 问题 6：后处理选型

§11 允许「仅低成本 Bloom（或发光贴图 + 加色混合伪实现）」。
**处理**：选后者——加色混合 + 程序化径向/线性渐变贴图 + 六边形光环，
不引入 UnrealBloomPass（中端机多一趟全屏 pass 太贵），也未实现景深/SSAO/反射（禁用项）。

### 问题 7：画中画的「隔帧更新（pipFps）」

`<video>` 元素自身按摄像头帧率刷新，无法按 `pipFps` 控频。
**处理**：用 `<canvas>` 自绘，真正按 24fps 更新，cover 裁切 + CSS 镜像。

### 问题 8：`burst.end` / `void.end` 由谁发

§0.3 要求「流程推进只能由手势事件驱动」，但 BURST/VOID 无输入，靠 §10 注的
`burst.end` / `void.end` 收尾。
**处理**：状态机内**零计时器**；`render/director.ts` 用主循环 dt 推进表现层时序，
动作真正做完后 `bus.emit('burst.end' | 'void.end')`。顿帧实现为「本帧 dt 归零」，
不阻塞主线程，也不用 setTimeout。

---

## 3. 文案池（说明书末尾问的两份配套资产，已一并补齐）

- `copy/danmakuPool.ts`：三档（正经/毒舌/离谱）各 15 条，含 `{ext} {hold} {jitter} {rate}` 占位符；
- `copy/reportPool.ts`：三档天赋标签（按适配率 4 档 × 6 个）、三段式金句（观察→半真推论→祝福）、破功小字；
- 占位符缺数据时该条**不入池**（不会出现 `{ext}` 裸露在屏幕上）；
- 红线自查：无外貌/身材/感情/收入/隐私断言，无「加微信/邀请」字样，无分享裂变。

---

## 4. 真机联调注意（待验证项的前提）

摄像头要求安全上下文：

- `localhost` 可直接测试；
- 真机访问 `http://<内网IP>:5173` 会被浏览器拒绝摄像头 → 用 `cloudflared tunnel --url http://localhost:5173`
  或 `ngrok http 5173` 拿一个 HTTPS 域名，再用手机打开；
- iOS 微信内置浏览器：首次进入需允许摄像头；`playsinline` / `muted` / `autoplay` 已按 iOS 要求设置；
- 切后台会主动 `tracker.stop()` 释放摄像头，回前台重建（iOS 上可能重新弹一次权限，属系统行为）。

---

## 5. §12 验收自查记录

自动化脚本：`npx tsx scripts/selftest.ts` → **10/10 通过**（覆盖 1、2、3、4、5、6、8 及冷却）。

| # | 验收项 | 结果 | 说明 |
| --- | --- | --- | --- |
| 1 | 张手 14 帧内进入 SCAN，无重复触发 | ✅ 自动化 | 第 14 帧触发，重复张手不再触发 |
| 2 | 临界抖动 0.55–0.65 不反复切换 | ✅ 自动化 | 进入前不误触发；进入后不 break（滞回 0.52） |
| 3 | 中途松手立即回 IDLE、进度清零、骨架淡出 | ✅ 自动化 + 代码走查 | 骨架用 `revealFadeMs=420` 指数淡出，无突然消失 |
| 4 | 充能达标必然出现可读窗口再引爆 | ✅ 代码走查 | director 严格 900ms 铺满 → 700ms 静止高亮 → 才 ignite |
| 5 | 引爆至粒子散尽再张手无状态变化 | ✅ 自动化 | `lockUntilBurstEnd` 生效，且转移表无 BURST+palm.* |
| 6 | 挥手任意状态可退出 | ✅ 自动化 | 已在 SCAN/BURST 下验证 → EXIT |
| 7 | 5s/15s 引导；按钮兜底可走全链路 | ✅ 代码走查 | 5s 剪影放大呼吸、15s 出按钮；按钮等价 palm.start |
| 8 | 报告三项真实计算值 | ✅ 自动化 | 无随机数、无后端；`source` 写明算法 |
| 9 | iOS Safari / 微信内置浏览器真机跑通 | ⚠️ **待真机** | 本机无 iOS 设备，仅做了 Safari 兼容写法（playsinline、dvh、safe-area） |
| 10 | 中端安卓引爆不掉帧 | ⚠️ **待真机** | 已做对象池 + 降采样 + 上屏粒子数分档（300/600/1200），未在真机测 |
| 11 | 连续 5 分钟无内存上涨/GC 尖峰 | ⚠️ **待真机** | 每帧路径无 new（粒子走 TypedArray，弹幕走对象池），仍需 DevTools Memory 复核 |
| 12 | 切后台再回来画面与摄像头恢复 | ✅ 代码走查 | `visibilitychange` 释放/重建 + `webglcontextlost` 兜底提示 |
| 13 | 关摄像头/识别失败时触摸兜底可走全链路 | ✅ 代码走查 | 关摄像头 → `fallbackMode`，整屏按住走同一套语义事件 |
| 14 | 低端机走溶解方案，无真粒子仍完成流程 | ✅ 代码走查 | `low` 档不上粒子/残片，只走噪声阈值溶解 |

第 9/10/11 项需要真机（我在本机无法完成）。按 §0.4 要求属于遗留项，未虚假勾选。

---

## 6. 已知遗留 / 下一步建议

1. **阈值真机标定**（问题 1）——最高优先级，直接决定第一体验是否「一伸手就亮」。
2. **iOS 微信内置浏览器的自动播放策略**：`video.play()` 需在用户手势后调用，目前放在 `getUserMedia` 的
   await 之后（Chrome/Android 正常）。若 iOS 上画中画黑屏，把 `start()` 挪到首次 `pointerdown` 里触发。
3. **文字残片用 CanvasTexture 面片**：一次引爆生成 ≤36 张纹理，已池化复用；若要再省，
   可改成一张 atlas。
4. **弹幕溶解的遮罩分辨率**（96×96 拉伸）偏「块状」，如果觉得不够细腻，
   把 `MASK_SIZE` 提到 160 即可（仍只有 1 次 drawImage/帧）。

---

# 第二部分：模块 B（PINCH-02）与模块 C（CONTENT-03）

> 本部分记录扩展层的实现与自查。第一部分（PALM-01）的结论全部保留；两册共用
> 同一份 `constants.ts`、同一套事件总线与状态机，未重建任何架构（B §0）。

## B1. 交付范围对照

| B 册条目 | 落点 | 状态 |
| --- | --- | --- |
| §3 捏合判定（tap / hold 双模式） | `src/core/gesturePinch.ts` | ✅ |
| §4 握拳判定 | `src/core/gestureFist.ts` | ✅ |
| §4 挥手判定（从 PALM-01 抽出） | `src/core/gestureWave.ts` | ✅ |
| §2 同帧仲裁（挥手 > 张手 > 捏合 > 握拳） | `src/core/arbiter.ts` | ✅（调试面板可见） |
| §5 玩法注册表与生命周期 | `src/play/types.ts`、`src/play/registry.ts` | ✅ |
| §7.1 掌心能量球 | `src/play/energyBall.ts` | ✅ |
| §7.2 掌纹全息图鉴 | `src/play/palmAtlas.ts` | ✅ |
| §7.3 掌纹解锁新年签 | `src/play/palmUnlock.ts` | ✅（可选项也做了） |
| §6 REPORT 页交互 | `src/render/reportCard.ts` + `src/main.ts` | ✅（捏合换一份 / 长捏存卡 / 张手重扫 / 挥手退出） |
| §8 音频层（程序化，无外部文件） | `src/audio/audioLayer.ts` | ✅ |
| §9 埋点层（本地队列 500，可导出） | `src/telemetry/track.ts` | ✅ |
| §10 降级矩阵 | `src/render/skeleton2d.ts` + `fx/danmaku/report` | 部分真机待测（见 B5） |
| §11 错误边界 | `src/main.ts`（`window.onerror` / `unhandledrejection` / 检测器 3s 超时 / WebGL 丢失） | ✅ |
| C §2 占位符解析器 | `src/copy/template.ts` | ✅（三种语法 + 缺失跳过 + 3 次禁用） |
| C §3 弹幕池三档 × 三层 | `src/copy/danmakuPool.ts` | ✅（89 条） |
| C §4 报告池三档各 3 条 | `src/copy/reportPool.ts` | ✅（各 3 条，含 2–3 标签） |
| C §6 调试面板切换语气 | `src/ui/debugPanel.ts` | ✅ |

新增/改动文件（除上表外）：`src/core/normalizer.ts`（新增 `pinch` / `otherExt` 特征）、
`src/core/stateMachine.ts`（新增 `SANDBOX` 与 `play.enter/play.exit`，**无任何玩法特例**）、
`src/play/playController.ts`（状态 → 玩法生命周期）、`src/core/eventBus.ts`（新增事件类型）、
`index.html` / `src/style.css`（沙盒层、三段式报告、标签、沉浸态）、`scripts/selftest.ts`、`scripts/shots.ts`、`scripts/soak.ts`。

## B2. 新增常量

`PINCH` / `FIST` / `WAVE` / `SANDBOX` / `TRACK` 严格按 B §12 的键名与数值落地；`WAVE` 由 PALM-01 的
`windowMs 900 / amplitude 0.075` 改为 B 册的 `600 / minAmplitude 0.18`（B 册是后出的、更具体的版本）。
另补了几个实现必需的常量并集中在同一文件：`PINCH.tapReleaseFrames=6`（§3.2「6 帧离开」）、
`PINCH.palmExclusiveExt`、`PINCH.otherFingersMax`（辅助特征）、`SANDBOX.followAlpha/unlockHoldMs/fadeMs`、
`PLAY.idleExitMs`、`REPORT_UI.dissolveMs/cardW/cardH`、`AUDIO.*`（音效集与节流）。

## B3. 实现取舍（说明书未写死的地方）

9. **挥手的幅度阈值**：B §12 给的是归一化 0.18（屏幕宽度的 18%）。真人挥手通常 0.2–0.4，但手小/离镜头远时
   可能达不到。已保留 B 册值，调试面板实时显示 `wave rev / swing`，真机若不灵敏先看这个数再调
   `WAVE.minAmplitude`（不要改判定逻辑）。
10. **`pinch.release` 的时机**：§3.3 只定义「release 带 charged 标志」，没说蓄满后是否必须松手。
    实现为**蓄满瞬间**就派发 `charged=true`（REPORT 的「保存卡片」立刻生效），提前松手派发 `charged=false`；
    否则用户得「捏满再松手」才知道有没有存上，多一步无意义操作。
11. **握拳阈值与伸展度的关系**：§4 的 0.28 / 0.36 假定伸展度是 0–1 的「张开程度」。本项目归一化层把
    `|tip-mcp|/掌心` 的 0.38–0.80 映射到 0–1（张开≈1.0，握拳≈0.17），因此 0.28/0.36 落在「明显蜷起」与
    「半开」之间，语义与 B 册一致；真机标定仍看调试面板的 `fist phase`。
12. **同帧仲裁的粒度**：一个判定器一帧内可能连续产生多个语义事件（`palm.start → palm.progress →
    palm.chargeDone`）。这些是**同一手势的先后事实**，不能互相淘汰；因此仲裁规则是：先按
    「优先级 > 置信度」选出胜者**手势**，再按提交顺序派发该手势的全部申领，其他手势的申领记为 losers。
    调试面板的 `arbitration` 行显示胜者与「压掉 N 条」。
13. **捏合与张手互斥**：`pinch` 判定要求 `otherExt < 0.72` 且 `!palmActive`；`palm` 判定在
    `pinch.active` 时不进入（`setExclusion`）。两条都做，避免临界帧双发。
14. **沙盒入口**：B 册只说「玩法注册表 + 沙盒玩法池」，没定义入口。实现为：REPORT 卡上的「进沙盒」按钮、
    调试面板的玩法按钮、`?play=<id>` 直达；加权抽取（已玩过权重 ×0.5）在入口无指定 id 时生效。
15. **沙盒超时**：`PLAY.idleExitMs=45s` 无手势自动退出，避免用户卡在沙盒里不知道怎么办（属健壮性，
    不是流程推进）。
16. **单手降级**：`{spreadDiff}` 在单手时不可用 → 含该字段的整句被跳过并从同档同层补位（C §2.3），
    报告则顺延到下一条（三条文案里只有第 1 条用到 `spreadDiff`）。
17. **卡片剪影**：`exportPng` 的剪影来自当前 `HandFrame` 现画的 284×200 离屏 canvas（只有关节点连线），
    **不含任何视频帧**；无 WebGL 时同样可用。

## B4. CONTENT-03 自查

- 三档 × 三层弹幕全部录入，条目数 89；加权抽取 + 同层补位；渲染层 `setMaxItems` 防刷屏（低端 10 条）。
- 占位符三种语法均有单测：`{holdSec}` / `{?spreadDiff>0.1|...}` / `{jitter|0.00}`；缺字段且无兜底 → 返回
  `null` → 整句跳过；连续 3 次缺失 → 本轮禁用该字段（`resetRound()` 在每次进入 SCAN 时调用）。
- 报告三段式 + 2–3 标签，卡片 DOM 与导出 PNG 都按「观察 / 推论 / 祝福」渲染，绝不出现 `undefined`。
- 语气切换在调试面板，**下一轮生效**（弹幕 `setTier` 立即生效，报告中 `deepScan` 自动上浮一档）。
- 红线扫描：89 条正文 + 18 条报告段 + 标签，对「外貌/身材/脸型/身高/感情/收入/家庭/健康诊断」与
  「加微信/邀请好友/扫码/分享得奖励」零命中（`selftest` 第 14c 项自动执行）。

## B5. 自动化证据（本机实测）

| 项目 | 命令 | 结果 |
| --- | --- | --- |
| 类型检查 + 构建 | `npm run build` | ✅ 0 error |
| 核心验收 | `npx tsx scripts/selftest.ts` | **28/28 通过**（A 册 9 项 + B 册 12 项 + C 册 5 项 + 埋点 2 项） |
| 视觉链路 | `npx tsx scripts/shots.ts` | SCAN→BURST→VOID→REPORT 全通；三个沙盒均进入 `SANDBOX`；**0 console/page error** |
| 保存卡片 | 同上报 | 点「保存卡片」真实下载 `palm-report-01-0.png`（≈115 KB，720×960） |
| 2D 降级 | `?webgl=0` | `webgl=false`，链路照样走到 REPORT（`shots/2d-SCAN.png`、`shots/2d-REPORT.png`） |
| 触摸兜底 | 关摄像头 + 整屏按住 | `IDLE → SCAN → BURST → VOID → REPORT`（`shots/fallback-report.png`） |
| 沙盒内存 | `npx tsx scripts/soak.ts` 100s | 10 次进出后 +156 KB；100s 游玩 +209 KB（GC 锯齿，无爆炸式增长） |

> 内存那项是**近似验证**：headless Chromium + 强制 GC 采样的 JS 堆，不能替代真机 DevTools 的 5 分钟曲线，
> 因此 B §13.12 仍然只标「部分验证」。

## B6. B 册 §13 逐条状态

| # | 验收项 | 结果 |
| --- | --- | --- |
| 1 | REPORT 捏合点击换报告，600ms 内不重复 | ✅ 自动化（`7`） |
| 2 | 捏合蓄力进度正确，未达标不释放 | ✅ 自动化（`7c/7d`） |
| 3 | 握拳蓄力 + 张开释放链路 | ✅ 自动化（`9`） |
| 4 | 挥手任意状态（含引爆中）立即退出 | ✅ 自动化（`6/6b`） |
| 5 | 同帧仲裁按优先级，调试面板可见 | ✅ 自动化（`10`）+ 面板 `arbitration` 行 |
| 6 | 三个玩法进出 10 次无内存上涨 | ✅ 注册表幂等（`11`）+ soak 近似验证 |
| 7 | 新增玩法不改状态机 | ✅ 自动化（`12`）+ 代码走查（转移表无玩法 id） |
| 8 | 保存卡片导出 PNG，不含隐私 | ✅ 真实下载 + 代码走查（只画文字与关节点连线） |
| 9 | 关摄像头后触摸兜底走完全链路 | ✅ 实测（见 B5） |
| 10 | WebGL 禁用时 2D 骨架可运行 | ✅ 实测（见 B5） |
| 11 | 减弱特效无闪烁/震动 | ⚠️ 代码走查（`fx.setReduced` + 音量归零 + 弹幕降条数 + CSS `prefers-reduced-motion`），未做逐帧截图对比 |
| 12 | 沙盒 5 分钟无 GC 尖峰/粒子泄漏 | ⚠️ **部分**：100s soak 通过，5 分钟真机未测 |
| 13 | 音频首次交互后初始化，无警告 | ✅ 实测：`AudioContext` 在首次 `pointerdown/keydown` 才创建，整轮截图 0 warning |

## B7. 遗留与建议

1. 真机标定：`WAVE.minAmplitude`、`PINCH.*`、`FIST.*` 三组阈值都需要一台真机对照调试面板读数复核。
2. iOS Safari 的 `AudioContext` 需在用户手势的**同一任务**里 `resume()`；当前在 `pointerdown` 处理器里创建，若仍静默，把 `unlock()` 挪到 `touchstart` 并 `await ctx.resume()`。
3. 沙盒玩法画布与 WebGL 层是两张画布，真机若出现「玩法层闪烁」，把 `#playLayer` 的 `will-change: contents` 去掉即可（当前未加）。
4. 报告卡「换一份」的溶解用的是 CSS 动画而非 GLSL 溶解（B §6 说「复用引爆溶解着色器」），视觉上是模糊+位移+淡出；若要逐像素溶解，可把 `burstParticles` 的 12 张噪声遮罩搬到 DOM 层做 `mask-image` 序列。
