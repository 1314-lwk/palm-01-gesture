# 工程规格书 · 模块 C：文案池与数据占位符

**版本** v1.0 ｜ **模块代号** `CONTENT-03` ｜ **依赖** `PALM-01`、`PINCH-02`

**定位**：纯内容资产册，补齐前两册唯一缺失的部分。落地为 `src/copy/danmakuPool.ts`、`src/copy/reportPool.ts`、`src/copy/template.ts`。

---

## 0. 给执行方（AI）的约定

1. 本册是**数据资产**，不含逻辑。所有文案必须原样录入，**不得自行增删改写**；如需新增，走 PR 审核。
2. 占位符语法见 §2，**必须实现模板解析器**，缺失字段时按 §2.3 降级，禁止渲染出 `undefined`。
3. 三档语气（正经 / 毒舌 / 离谱）必须可运行时切换，切换入口在调试面板。
4. 红线见 §5，任何一条被违反都视为严重缺陷。

---

## 1. 文案池结构

```ts
export type Tone = 'formal' | 'savage' | 'absurd';

export interface DanmakuEntry {
  text: string;          // 含占位符
  layer: 'log' | 'data' | 'quip';   // 故障日志 / 真实读数 / 系统吐槽
  tone: Tone;
  weight?: number;       // 默认 1，加权抽取
}

export interface ReportEntry {
  tone: Tone;
  observation: string;   // 可验证观察
  inference: string;     // 半真推论
  blessing: string;      // 正向祝福
  tags: string[];        // 天赋标签，2–3 个
}
```

---

## 2. 占位符语法

### 2.1 可用字段

| 占位符 | 含义 | 来源 |
|---|---|---|
| `{spreadDiff}` | 左右手伸展度差值，保留 2 位小数 | 归一化层 |
| `{holdSec}` | 保持时长（秒），1 位小数 | 判定器累计 |
| `{jitter}` | 抖幅均值，保留 2 位小数 | 关键点方差 |
| `{nodeLit}` | 已点亮关节数 | 渲染层 |
| `{pinchCharge}` | 捏合蓄力百分比，整数 | 判定器 |
| `{scanRound}` | 第几轮扫描，整数 | 状态机 |
| `{adaptRate}` | 适配率，整数百分比 | 由三项数据加权计算 |

### 2.2 语法

- 直接书写：`{holdSec}秒`
- 条件块：`{?spreadDiff>0.1|左右手不太对称}` —— 条件成立才渲染
- 兜底：`{jitter|0.00}` —— 字段缺失时用默认值

### 2.3 降级规则

字段不可用时，含该字段整句**跳过**，从同档同层池里补一条；连续 3 次缺失则该字段在本轮全局禁用。

---

## 3. 弹幕池（`danmakuPool.ts`）

### 3.1 `formal` 正经档

**log 层**
```
[SCAN] 手部拓扑重建中…
[SCAN] 关节节点校验 {nodeLit}/21
[DATA] 伸展度差值 {spreadDiff}
[DATA] 稳定时长 {holdSec}s
[DATA] 抖动方差 {jitter}
[MESH] 骨架网格对齐完成
[AUTH] 授权信号已接收
```

**data 层**
```
左右手差值 {spreadDiff}
保持 {holdSec} 秒
抖动 {jitter}
已点亮 {nodeLit} 个节点
```

**quip 层**
```
正在读取掌纹数据
请勿移动手掌
扫描进度 {pinchCharge}%
检测到稳定握持
```

### 3.2 `savage` 毒舌档

**log 层**
```
[SCAN] 这手有点飘啊
[SCAN] 节点 {nodeLit}/21，剩下的在摸鱼
[DATA] 左右手差 {spreadDiff}，偏科明显
[DATA] 坚持了 {holdSec} 秒，勉强
[DATA] 抖动 {jitter}，紧张？
[MESH] 骨架勉强对上
[AUTH] 授权确认，勉强通过
```

**data 层**
```
差值 {spreadDiff}，左手不服
{holdSec} 秒，手在抖
抖动 {jitter}，比想象中晃
{nodeLit} 个节点亮了
```

**quip 层**
```
别晃，我在算
手再稳一点行不行
就这？再撑 {holdSec} 秒
检测到你在装淡定
```

### 3.3 `absurd` 离谱档

**log 层**
```
[SCAN] 正在连接义体中枢
[SCAN] 节点 {nodeLit}/21 已唤醒，其余休眠
[DATA] 灵能差值 {spreadDiff}
[DATA] 能量维持 {holdSec} 秒
[DATA] 气场波动 {jitter}
[MESH] 全息义肢已挂载
[AUTH] 血脉认证通过
```

**data 层**
```
灵能差 {spreadDiff}
气场维持 {holdSec} 秒
波动 {jitter}，有东西在动
{nodeLit} 个封印已开
```

**quip 层**
```
你手上有东西
别动，它在看你
第 {scanRound} 次扫描，它记住了
能量 {pinchCharge}%，快满了
```

---

## 4. 报告池（`reportPool.ts`）

结构固定三段式：**可验证观察 → 半真推论 → 正向祝福**。

### 4.1 `formal` 正经档

```ts
{
  tone: 'formal',
  observation: '你的双手伸展度差值为 {spreadDiff}，稳定保持 {holdSec} 秒。',
  inference: '这说明你的左右侧控制力并不完全对称——通常出现在长期专注某一侧动作的人身上。',
  blessing: '适配度 {adaptRate}%。你适合需要精确控制的场合，稳住就好。',
  tags: ['稳定型', '高精度']
}
```

```ts
{
  tone: 'formal',
  observation: '扫描期间抖动均值 {jitter}，关节点亮 {nodeLit} 个。',
  inference: '轻微抖动往往来自注意力高度集中，而非紧张。',
  blessing: '适配度 {adaptRate}%。你的专注力是稀缺资源。',
  tags: ['专注', '高响应']
}
```

```ts
{
  tone: 'formal',
  observation: '第 {scanRound} 轮扫描，数据一致性良好。',
  inference: '重复确认的行为，通常对应较强的风险意识。',
  blessing: '适配度 {adaptRate}%。谨慎不是缺点，是护城河。',
  tags: ['审慎', '可靠']
}
```

### 4.2 `savage` 毒舌档

```ts
{
  tone: 'savage',
  observation: '左右手差值 {spreadDiff}，保持 {holdSec} 秒。',
  inference: '一边强一边弱，典型的"嘴上说平衡，身体很诚实"。',
  blessing: '适配度 {adaptRate}%。不过差一点也没关系，反正你本来就不追求完美。',
  tags: ['偏科', '有主见']
}
```

```ts
{
  tone: 'savage',
  observation: '抖动均值 {jitter}，比平均值高一点。',
  inference: '别装了，你刚才心里在打鼓。',
  blessing: '适配度 {adaptRate}%。紧张说明你在乎，在乎说明还有救。',
  tags: ['嘴硬', '心软']
}
```

```ts
{
  tone: 'savage',
  observation: '你扫了 {scanRound} 次。',
  inference: '第一次不信，第二次不服，第三次才认。',
  blessing: '适配度 {adaptRate}%。较真是优点，别用在人身上就行。',
  tags: ['较真', '不服输']
}
```

### 4.3 `absurd` 离谱档

```ts
{
  tone: 'absurd',
  observation: '灵能差值 {spreadDiff}，气场维持 {holdSec} 秒。',
  inference: '你的右手比左手更早觉醒，这是被选中者的常见特征。',
  blessing: '适配度 {adaptRate}%。封印已松，近期注意别在夜里照镜子。',
  tags: ['觉醒中', '灵能偏高']
}
```

```ts
{
  tone: 'absurd',
  observation: '已唤醒 {nodeLit} 个节点，波动 {jitter}。',
  inference: '有东西跟着你的手一起亮了，它很安静，暂时不会动。',
  blessing: '适配度 {adaptRate}%。它认可你了，别辜负。',
  tags: ['已被标记', '共生']
}
```

```ts
{
  tone: 'absurd',
  observation: '第 {scanRound} 次扫描，中枢已记住你的纹路。',
  inference: '重复访问会让它更熟悉你，但也意味着它更舍不得你走。',
  blessing: '适配度 {adaptRate}%。欢迎回来，随时。',
  tags: ['常客', '高契合']
}
```

---

## 5. 红线（不可协商）

- 禁止出现：外貌、身材、脸型、身高、感情状况、收入、家庭、健康诊断
- 禁止任何"加微信 / 邀请好友 / 扫码 / 分享得奖励"字样
- 禁止断言式负面结论（"你不适合 X"），负面观察必须配正向祝福收尾
- 禁止采集或暗示读取人脸、身份、位置信息
- 所有数字必须来自真实计算，不得硬编码随机数冒充

---

## 6. 验收标准

1. 三档 × 三层弹幕池全部录入，加权抽取正常，无重复刷屏
2. 占位符解析器支持直接书写、条件块、兜底三种语法
3. 字段缺失时整句跳过并从同档同层补位，页面不出现 `undefined`
4. 报告三段式结构完整，每份含 2–3 个标签
5. 调试面板可实时切换三档语气，切换后下一轮生效
6. 红线逐条自查通过

---

## 7. 完成定义

- [ ] `danmakuPool.ts` 三档 × 三层全部落地
- [ ] `reportPool.ts` 三档各 ≥ 3 条
- [ ] `template.ts` 解析器实现 + 单测
- [ ] 调试面板接入语气切换
- [ ] 红线自查记录输出

---

三册齐了：`PALM-01`（主链路）+ `PINCH-02`（扩展层）+ `CONTENT-03`（内容资产）。可以直接整包丢给 AI 开工，M1–M10 无缺口。
