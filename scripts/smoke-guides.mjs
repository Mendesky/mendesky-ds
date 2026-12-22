// 指南冒煙測試：逐一打開建好的指南網站（VitePress）每一頁，確認畫出內容、沒有頁面錯誤、
// 也沒有「找不到元件說明／互動原則」的資料元件（代表文章引用了不存在的 id），
// 而且頁面文字（程式碼除外）沒有還沒換成元件名稱的 `#元件id`（代表某處直接印出說明原文、沒經過 RefText）。
// 元件頁另外確認：規格的第 2 版欄位（部位、狀態、無障礙、可以／不要這樣做）每一項都畫出來，項數跟規格一致；
// 每個框架分頁都在頁面上（沒選中的只是藏起來），所以每個框架的屬性說明與注意事項都會被上面的檢查讀到。
//
// 用法：npm run site:build（或 scripts/build-site.sh main）之後
//       node scripts/smoke-guides.mjs <網站目錄，預設 site/.vitepress/dist> <網站 base，預設 /main/>
// 指南與元件頁都檢查；404.html 與 assets/ 不檢查。元件頁裡嵌入的範例來自各框架的範例網站，由各框架 repo 檢查，
// 所以測試時對外連線一律擋掉：結果只反映本體自己的頁面，不受網路或外部網站影響。
// 範例框跟著內容變高（scripts/story-frame-height.mjs）另外驗接線：範例網址改由測試回一個假範例頁，
// 有範例框的頁面各載入三次：假範例回報 300px → 框變成 300 加框線（原本比這高的維持原本）；
// 回報 50px → 框維持原本的高度；一則都不送 → 框維持原本的高度、不會是 0。頁面上每一個範例框都要量到。
import { createServer } from 'node:http';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { findRefs } from './component-refs.mjs';
import { exportCoreDocs } from './export-docs.mjs';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

function listPages(dir, rel = '') {
  const out = [];
  for (const name of readdirSync(path.join(dir, rel))) {
    const r = path.posix.join(rel, name);
    if (r === 'assets' || r === '404.html') continue;
    if (statSync(path.join(dir, r)).isDirectory()) out.push(...listPages(dir, r));
    else if (name.endsWith('.html')) out.push(r);
  }
  return out.sort();
}

function serve(dir, base) {
  const server = createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (!url.pathname.startsWith(base)) {
      res.writeHead(404).end();
      return;
    }
    let file = path.join(dir, decodeURIComponent(url.pathname.slice(base.length)));
    if (!file.startsWith(dir)) {
      res.writeHead(403).end();
      return;
    }
    if (existsSync(file) && statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!existsSync(file) && existsSync(`${file}.html`)) file = `${file}.html`;
    if (!existsSync(file)) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
    res.end(readFileSync(file));
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

/** 本 repo 的元件 id（src/docs/components 的檔名） */
function repoComponentIds() {
  const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'docs', 'components');
  return new Set(readdirSync(dir).filter((n) => n.endsWith('.ts') && n !== 'index.ts').map((n) => n.replace(/\.ts$/, '')));
}

/** 本 repo 的元件規格 */
function repoSpecs() {
  return exportCoreDocs(path.join(path.dirname(fileURLToPath(import.meta.url)), '..')).specs.map(({ spec }) => spec);
}

/** 規格的第 2 版欄位 → 元件頁上每一項的 data-testid 與應有的項數 */
const V2_SECTIONS = [
  ['anatomy', 'spec-anatomy-item', (s) => s.anatomy?.length ?? 0],
  ['states', 'spec-state-item', (s) => s.states?.length ?? 0],
  ['a11y', 'spec-a11y-item', (s) => Object.values(s.a11y ?? {}).reduce((n, items) => n + items.length, 0)],
  ['dos', 'spec-do-item', (s) => s.dos?.length ?? 0],
  ['donts', 'spec-dont-item', (s) => s.donts?.length ?? 0],
];

/** 跟 scripts/story-frame-height.mjs 的訊息類型相同 */
const STORY_HEIGHT_MESSAGE = 'mendesky-ds:story-height';
const STORY_HEIGHT_REQUEST = 'mendesky-ds:story-height-request';
/** 範例框的接線檢查：假範例依序回報的高度；null 是一則都不送 */
const FRAME_MODES = [300, 50, null];
/** 文件網站嵌入的單一範例網址（scripts/storybook-urls.mjs 的 storyUrl） */
const STORY_URL = /\/iframe\.html\?.*viewMode=story/;

/**
 * 假範例頁：載入後照 mode 回報高度，外面那一頁詢問時再送一次（跟範例網站的回報程式一樣）；mode 是 null 就什麼都不送
 */
const stubStory = (mode) =>
  `<!doctype html><html><body><script>` +
  (mode === null
    ? ''
    : `const send = () => parent.postMessage({ type: ${JSON.stringify(STORY_HEIGHT_MESSAGE)}, id: new URLSearchParams(location.search).get('id'), height: ${mode} }, '*');` +
      `send();` +
      `addEventListener('message', (e) => { if (e.source === parent && e.data && e.data.type === ${JSON.stringify(STORY_HEIGHT_REQUEST)}) send(); });`) +
  `</script></body></html>`;

/**
 * 量頁面上每一個範例框（iframe.ds-story）：捲到看得到（框是 lazy 載入）、等假範例頁送出、再量框高。
 * 回傳 { checked, problems }。served：假範例頁送出過的網址（route 那邊記錄）。
 */
async function frameProblems(page, mode, served, timeout) {
  const frames = page.locator('.VPContent iframe.ds-story');
  const count = await frames.count();
  const problems = [];
  let checked = 0;
  for (let i = 0; i < count; i++) {
    const frame = frames.nth(i);
    // 框的網址可能由頁面上的程式之後才放進去，等載入時再讀
    let src = (await frame.getAttribute('src')) ?? '';
    const label = () => `範例框 ${new URL(src, 'http://x').searchParams.get('id') ?? (src || `第 ${i + 1} 個`)}`;
    try {
      await frame.scrollIntoViewIfNeeded({ timeout });
      const start = Date.now();
      while (!served.has(src)) {
        if (Date.now() - start > timeout) throw new Error(`${timeout / 1000} 秒內沒有載入範例`);
        await page.waitForTimeout(50);
        src = (await frame.getAttribute('src')) ?? '';
      }
      // 有回報：等框被調整；沒有回報：等一下，確認框沒有被動到
      if (mode === null) await page.waitForTimeout(300);
      else await frame.evaluate((el, t) => new Promise((resolve, reject) => {
        const end = Date.now() + t;
        const tick = () => (el.style.height ? resolve() : Date.now() > end ? reject(new Error('框的高度沒有被調整')) : setTimeout(tick, 50));
        tick();
      }), Math.min(timeout, 3000));
      const got = await frame.evaluate((el) => {
        const style = getComputedStyle(el);
        const border = style.boxSizing === 'border-box' ? parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth) : 0;
        return { height: Math.round(el.getBoundingClientRect().height), min: Number(el.getAttribute('height')), border };
      });
      // 框跟著回報變高或變矮，但不會比 height 屬性矮（height 屬性是最小值）
      const want = mode === null ? got.min : Math.max(got.min, mode + got.border);
      // 框線以內的高度是 0：範例完全看不到
      if (got.height - got.border <= 0) problems.push(`${label()}：框裡的高度是 0，範例看不到`);
      else if (got.height !== want) {
        const why = mode === null ? '範例一則都沒送' : `範例回報 ${mode}px`;
        problems.push(`${label()}（原本 ${got.min}px）：${why}，框高 ${got.height}px，應該是 ${want}px`);
      }
      checked++;
    } catch (e) {
      // Playwright 的錯誤訊息只取第一行、去掉前面的「locator.evaluate: Error:」
      const reason = e.message.split('\n')[0].replace(/^[\w.]+: (Error: )?/, '');
      problems.push(`${label()}：${mode === null ? '範例不回報時' : `範例回報 ${mode}px 時`}${reason}`);
    }
  }
  return { checked, count, problems };
}

/**
 * 逐頁檢查；回傳 { visited, failures, framesChecked }（framesChecked：量過的範例框數，三種回報各算一次）。
 * componentIds：未翻譯檢查要認得的元件 id；specs：元件頁要畫出哪些第 2 版欄位。兩者預設都讀本 repo
 * requireFrames：一個範例框都沒量到就失敗（真的網站一定有範例框；沒量到代表檢查沒有執行）
 */
export async function smokeGuides(dir, base = '/main/', { timeout = 15000, componentIds = repoComponentIds(), specs = repoSpecs(), requireFrames = false } = {}) {
  const root = path.resolve(dir);
  if (componentIds.size === 0) return { visited: 0, failures: ['讀不到任何元件 id，未翻譯的 #元件id 檢查沒有執行'] };
  if (specs.length === 0) return { visited: 0, failures: ['讀不到任何元件規格，元件頁的第 2 版欄位檢查沒有執行'] };
  const specById = new Map(specs.map((s) => [s.id, s]));
  const pages = listPages(root);
  if (pages.length === 0) return { visited: 0, failures: [`${root} 裡有 0 頁指南，網站沒有內容`] };

  const server = await serve(root, base);
  const origin = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  const failures = [];
  let visited = 0;
  let framesChecked = 0;
  let frameMode = FRAME_MODES[0];
  const served = new Set();
  try {
    const page = await browser.newPage();
    await page.route('**/*', (route) => {
      const url = route.request().url();
      if (url.startsWith(`${origin}/`)) return route.continue();
      // 範例框的網址：回假範例頁（範例框的接線檢查用），其他對外連線擋掉
      if (STORY_URL.test(url)) {
        served.add(url);
        return route.fulfill({ contentType: 'text/html; charset=utf-8', body: stubStory(frameMode) });
      }
      return route.abort();
    });
    for (const rel of pages) {
      const errors = [];
      const onError = (e) => errors.push(e.message);
      const onConsole = (msg) => {
        // 外部字型或網路資源載入失敗不算頁面錯誤（CI 可能沒有網路）
        if (msg.type() === 'error' && !/Failed to load resource|net::ERR_/.test(msg.text())) errors.push(msg.text());
      };
      page.on('pageerror', onError);
      page.on('console', onConsole);
      try {
        await page.goto(`${origin}${base}${rel}`);
        await page.waitForSelector('.VPContent', { state: 'attached', timeout });
        await page.waitForTimeout(150);
        const missing = await page.locator('.ds-missing').allTextContents();
        for (const m of missing) errors.push(`資料元件找不到對象：${m.trim()}`);
        // 程式碼與內嵌頁面不算：指南可以在程式碼裡示範 #元件id 的寫法
        const text = await page.evaluate(() => {
          const content = document.querySelector('.VPContent')?.cloneNode(true);
          if (!content) return '';
          content.querySelectorAll('pre, code, script, style, iframe').forEach((el) => el.remove());
          return content.textContent ?? '';
        });
        for (const id of new Set(findRefs(text).filter((id) => componentIds.has(id)))) errors.push(`有沒換成元件名稱的 #${id}`);
        // 說明文字的粗體與行內程式碼（scripts/text-format.mjs）要顯示成格式，符號本身不該出現在程式碼以外的地方
        for (const mark of ['**', '`']) if (text.includes(mark)) errors.push(`露出格式符號「${mark}」（說明文字沒有照格式顯示）`);
        // 元件頁的每個框架分頁都要在頁面上（沒選中的藏起來），上面幾項才檢查得到每個框架的文字
        const tabs = await page.locator('.VPContent .ds-fw-tab').count();
        const panels = await page.locator('.VPContent .ds-fw-panel').count();
        if (tabs !== panels) errors.push(`框架分頁有 ${tabs} 個，頁面只畫出 ${panels} 個（沒畫出的分頁不會被檢查）`);
        const spec = specById.get(rel.match(/^components\/([^/]+)\.html$/)?.[1]);
        for (const [key, testid, expected] of spec ? V2_SECTIONS : []) {
          const want = expected(spec);
          if (want === 0) continue;
          const got = await page.locator(`.VPContent [data-testid="${testid}"]`).count();
          if (got !== want) errors.push(`第 2 版欄位 ${key} 有 ${want} 項，頁面畫出 ${got} 項`);
        }
        // 範例框跟著內容變高：每種回報各重新載入一次頁面，量每一個範例框
        if (await page.locator('.VPContent iframe.ds-story').count()) {
          for (const mode of FRAME_MODES) {
            frameMode = mode;
            served.clear();
            await page.reload();
            await page.waitForSelector('.VPContent', { state: 'attached', timeout });
            const { checked, count, problems } = await frameProblems(page, mode, served, timeout);
            errors.push(...problems);
            if (checked !== count) errors.push(`頁面有 ${count} 個範例框，只量到 ${checked} 個`);
            framesChecked += checked;
          }
          frameMode = FRAME_MODES[0];
        }
      } catch (e) {
        errors.push(`沒有畫出內容（等不到 .VPContent）`);
      }
      page.off('pageerror', onError);
      page.off('console', onConsole);
      visited++;
      if (errors.length) failures.push(`${rel}：${[...new Set(errors)].join('；')}`);
    }
  } finally {
    await browser.close();
    server.close();
  }
  if (requireFrames && framesChecked === 0) failures.push('沒有量到任何範例框，範例框跟著內容變高的檢查沒有執行');
  return { visited, failures, framesChecked };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const dir = process.argv[2] ?? path.join(here, '..', 'site', '.vitepress', 'dist');
  const base = process.argv[3] ?? '/main/';
  const { visited, failures, framesChecked } = await smokeGuides(dir, base, { requireFrames: true });
  if (failures.length) {
    console.error(`指南冒煙測試失敗（${failures.length} / ${visited} 頁）：`);
    for (const f of failures) console.error(`  - ${f}`);
    // 用 exitCode 而不是 process.exit：輸出接到管線時，process.exit 會截斷還沒寫完的訊息
    process.exitCode = 1;
  } else {
    console.log(`指南冒煙測試通過：${visited} 頁都畫出內容、沒有錯誤；範例框量了 ${framesChecked} 次（回報 ${FRAME_MODES.map((m) => (m === null ? '不送' : `${m}px`)).join('、')}），都照內容調整、不比原本矮`);
  }
}
