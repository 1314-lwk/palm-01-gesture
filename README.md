# 恶搞手势互动 · PALM-01 / PINCH-02 / CONTENT-03

手机端手势适配恶搞应用：张开手掌 → 充能 → 弹幕爆炸 → 生成「义体适配报告」，
支持捏合换报告 / 保存卡片、三个沙盒玩法（掌心能量球、掌纹全息图鉴、掌纹解锁新年签）。

## 在线演示

https://1314-lwk.github.io/palm-01-gesture/

- 摄像头需要安全上下文：`https` 或 `localhost`；不支持摄像头时自动切**触摸兜底**（整屏按住）。
- 调试参数：`?debug=1` 面板、`?source=simulated` 模拟手、`?play=energy-ball` 直达沙盒、`?webgl=0` 验 2D 降级。

## 本地运行

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc --noEmit + vite build → dist/
npm test           # 核心验收自测（28 项）
npx tsx scripts/shots.ts http://127.0.0.1:5173/?source=simulated   # 截图自检
npx tsx scripts/soak.ts  http://127.0.0.1:5173/?source=simulated 60 # 内存稳定性
```

## 结构

单向数据流：`摄像头 → tracker → normalizer（唯一镜像点）→ 判定器（palm/pinch/fist/wave）
→ 仲裁器 → eventBus → stateMachine → 渲染层 / 玩法层`。
状态机没有任何玩法特例；新增玩法只需 `registry.register()`。

## 隐私

所有关键点计算在本机完成，不上传视频帧、不上传关键点、无后端、无账号、无埋点上报（埋点只存本地内存）。
文案红线见 `IMPLEMENTATION_NOTES.md` 第二部分。

## 文档

- `IMPLEMENTATION_NOTES.md`：实现取舍、歧义裁定、验收自查记录
- `工程规格书_模块A/B/C*.md`：三册工程规格
