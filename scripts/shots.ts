/**
 * 视觉自检（仅开发用）：用模拟输入源把整条链路跑一遍并截图
 * 运行：npx tsx scripts/shots.ts [url]
 *
 * 覆盖：
 *  - PALM-01 主链路（SCAN → BURST → VOID → REPORT）
 *  - PINCH-02 报告页（换一份 / 保存 PNG）与三个沙盒玩法
 *  - 降级矩阵（?webgl=0 的 2D 骨架）
 */

import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const URL = process.argv[2] ?? 'http://127.0.0.1:5183/?source=simulated';
const OUT = 'shots';

interface Snap {
  state: string;
  phase: string;
  extension: number;
  progress: number;
  source: string;
  tier: string;
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  });

  const errors: string[] = [];
  const newPage = async (url: string) => {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
      acceptDownloads: true,
    });
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(`console: ${m.text()}`);
    });
    page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
    await page.goto(url, { waitUntil: 'load' });
    return page;
  };

  const snap = async (page: Awaited<ReturnType<typeof newPage>>): Promise<Snap | null> =>
    (await page.evaluate(() => {
      const p = (window as unknown as Record<string, Snap & { field?: unknown }>).__PALM__;
      return p ? { state: p.state, phase: p.phase, extension: p.extension, progress: p.progress, source: p.source, tier: p.tier } : null;
    })) as Snap | null;

  // ------------------------------------------------------------------ 主链路
  const page = await newPage(URL);
  const wanted = ['SCAN', 'BURST', 'VOID', 'REPORT'];
  const shot: Record<string, boolean> = {};
  let reportReached = false;

  const start = Date.now();
  while (Date.now() - start < 24000 && !reportReached) {
    const s = await snap(page);
    if (s) {
      if (wanted.includes(s.state) && !shot[s.state]) {
        shot[s.state] = true;
        await page.screenshot({ path: `${OUT}/state-${s.state}.png` });
        console.log(`shot state=${s.state}`, JSON.stringify(s));
      }
      if (s.state === 'REPORT') {
        reportReached = true;
        // 报告页一旦出现就冻结模拟手，避免 9s 剧本再次张手把页面带回 SCAN
        await page.evaluate(() => (window as unknown as Record<string, { freezeSim: (on: boolean) => void }>).__PALM__.freezeSim(true));
        await page.waitForTimeout(600);
        await page.screenshot({ path: `${OUT}/report-card.png` });
        break;
      }
      if (s.state === 'BURST') await page.screenshot({ path: `${OUT}/burst-${Date.now() % 100000}.png` });
    }
    await page.waitForTimeout(200);
  }

  if (reportReached) {
    // 保存 PNG：先量离屏渲染结果，再点真实按钮验证下载（真实用户手势才允许 download）
    const size = await page.evaluate(async () =>
      (window as unknown as Record<string, { exportCard: () => Promise<number> }>).__PALM__.exportCard(),
    );
    console.log('export png bytes:', size);
    try {
      const dl = page.waitForEvent('download', { timeout: 8000 });
      await page.click('#reportSave', { force: true, timeout: 5000 });
      const download = await dl;
      await download.saveAs(`${OUT}/card.png`);
      console.log('download ok:', download.suggestedFilename());
    } catch (e) {
      console.log('download FAILED:', (e as Error).message);
    }

    // 换一份（溶解 → 浮现）
    await page.evaluate(() => (window as unknown as Record<string, { reroll: () => void }>).__PALM__.reroll());
    await page.waitForTimeout(160);
    await page.screenshot({ path: `${OUT}/report-dissolve.png` });
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${OUT}/report-rerolled.png` });
  } else {
    console.log('!! 未走到 REPORT，最后状态：', JSON.stringify(await snap(page)));
  }

  if (reportReached) await page.evaluate(() => (window as unknown as Record<string, { freezeSim: (on: boolean) => void }>).__PALM__.freezeSim(false));

  // ------------------------------------------------------------------ 沙盒
  for (const [id, waitMs] of [
    ['energy-ball', 1200],
    ['palm-atlas', 900],
    ['palm-unlock', 1800],
  ] as [string, number][]) {
    await page.evaluate((playId) => {
      const p = (window as unknown as Record<string, { enterSandbox: (id: string) => void; state: string }>).__PALM__;
      p.enterSandbox(playId);
    }, id);
    await page.waitForTimeout(waitMs);
    const s = await snap(page);
    await page.screenshot({ path: `${OUT}/sandbox-${id}.png` });
    console.log(`sandbox ${id}`, JSON.stringify(s));
    await page.evaluate(() => (window as unknown as Record<string, { exitSandbox: () => void }>).__PALM__.exitSandbox());
    await page.waitForTimeout(180);
  }

  // 挥手退出（真实事件）后回到 IDLE
  await page.evaluate(() => {
    const w = window as unknown as Record<string, { state: string }>;
    void w;
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  });
  await page.close();

  // ------------------------------------------------------------------ 2D 降级
  const fb = await newPage(URL + '&webgl=0');
  const fbStart = Date.now();
  let fbReport = false;
  while (Date.now() - fbStart < 24000) {
    const s = await snap(fb);
    if (s?.state === 'SCAN' && !shot['2d-SCAN']) {
      shot['2d-SCAN'] = true;
      await fb.screenshot({ path: `${OUT}/2d-SCAN.png` });
      console.log('shot 2d SCAN', JSON.stringify(s));
    }
    if (s?.state === 'REPORT') {
      fbReport = true;
      await fb.waitForTimeout(600);
      await fb.screenshot({ path: `${OUT}/2d-REPORT.png` });
      console.log('shot 2d REPORT', JSON.stringify(s));
      break;
    }
    await fb.waitForTimeout(200);
  }
  const webglFlag = await fb.evaluate(() => (window as unknown as Record<string, { webgl: boolean }>).__PALM__.webgl);
  console.log('2D 降级链路走通:', fbReport, '| webgl flag =', webglFlag);
  await fb.close();

  console.log('\nERRORS:', errors.length ? errors : 'none');
  await browser.close();
}

void main();
