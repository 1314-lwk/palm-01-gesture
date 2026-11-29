/**
 * 沙盒内存稳定性自检（PINCH-02 §13.12 的近似验证）
 * 运行：npx tsx scripts/soak.ts [url] [seconds]
 *
 * 做法：来回进出玩法 10 次 + 在能量球里连续跑 N 秒，用 CDP 采样 JS 堆（强制 GC 后），
 * 观察是否单调上涨。真实 5 分钟 / 真机 GC 曲线仍需真机验证（见 IMPLEMENTATION_NOTES）。
 */
import { chromium } from 'playwright';

const URL = process.argv[2] ?? 'http://127.0.0.1:5183/?source=simulated';
const SECONDS = Number(process.argv[3] ?? 40);

const b = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--enable-precise-memory-info'],
});
const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const cdp = await p.context().newCDPSession(p);
await cdp.send('HeapProfiler.enable');

const heap = async () => {
  await cdp.send('HeapProfiler.collectGarbage');
  const u = (await cdp.send('Runtime.getHeapUsage')) as { usedSize: number };
  return Math.round(u.usedSize / 1024);
};

await p.goto(URL, { waitUntil: 'load' });
await p.waitForTimeout(2500);
await p.evaluate(() => (window as any).__PALM__.freezeSim(true));

const base = await heap();
const samples: number[] = [];

// ① 10 次进出（§13.6）
for (let i = 0; i < 10; i++) {
  await p.evaluate(() => (window as any).__PALM__.enterSandbox('energy-ball'));
  await p.waitForTimeout(350);
  await p.evaluate(() => (window as any).__PALM__.exitSandbox());
  await p.waitForTimeout(120);
}
const afterCycles = await heap();

// ② 持续游玩
await p.evaluate(() => (window as any).__PALM__.freezeSim(false));
await p.evaluate(() => (window as any).__PALM__.enterSandbox('energy-ball'));
const t0 = Date.now();
while (Date.now() - t0 < SECONDS * 1000) {
  await p.waitForTimeout(5000);
  samples.push(await heap());
}
const trackSize = await p.evaluate(() => (window as any).__PALM__.trackSize);
const playback = await p.evaluate(() => (window as any).__PALM__.play);
console.log('heap KB base=%d after10Cycles=%d', base, afterCycles);
console.log('soak samples KB:', samples.join(' → '));
const first = samples[0] ?? afterCycles;
const last = samples[samples.length - 1] ?? afterCycles;
console.log(`增长 ${last - first} KB（${((last - first) / first * 100).toFixed(1)}%），track 队列=${trackSize}，仍在沙盒=${playback}`);
await b.close();
