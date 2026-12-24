// 指南冒煙測試：逐一打開建好的指南網站（VitePress）每一頁，確認畫出內容、沒有頁面錯誤、
// 也沒有「找不到元件說明／互動原則」的資料元件（代表文章引用了不存在的 id），
// 而且頁面文字（程式碼除外）沒有還沒換成元件名稱的 `#元件id`（代表某處直接印出說明原文、沒經過 RefText）。
// 元件頁另外確認：規格的第 2 版欄位（部位、狀態、無障礙、可以／不要這樣做）每一項都畫出來，項數跟規格一致；
// 每個框架分頁都在頁面上（沒選中的只是藏起來），所以每個框架的屬性說明與注意事項都會被上面的檢查讀到。
// 元件頁的屬性清單（dl.ds-props）在 1280px、390px、320px 寬、每個框架分頁各量一次（propsTableProblems）：
// 不超出內容區、跟內容區一樣寬；一個屬性一組（名稱列和說明之間沒有線、底色相同、說明緊貼名稱列）；
// 屬性和屬性之間有線、說明跟名稱對齊；名稱、型別、預設之間空開，「型別」「預設」跟後面的值在同一行；型別不從一段的中間斷開（那一段本身比一行寬時除外）、
// 文字的空白沒有少。每個分頁要等它真的切過去才量；量到幾張就算幾張，沒有屬性的分頁不算。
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

/** 屬性表要量的視窗寬度：桌機、手機、WCAG 1.4.10 重排要求的 320px（比 390px 窄時走退路：比一行寬的那一段才斷開） */
export const PROPS_WIDTHS = [1280, 390, 320];

/**
 * 量一張屬性清單，回傳 { measured, problems }。在瀏覽器裡執行（page.evaluate）。
 * panel：第幾個框架分頁（.ds-fw-panel）；沒有分頁的頁面傳 -1，量整個內容區。
 * 這個分頁沒有屬性清單、寫著「沒有輸入屬性」→ measured: false、沒有問題；沒有清單也沒寫 → 算問題；有清單卻看不到（分頁沒切過去）→ 算問題。
 * 版面：dl.ds-props 裡一個屬性一個 .ds-props__item，dt.ds-props__line 放名稱、「型別」、「預設」，dd.ds-props__desc 是說明
 */
export function propsTableProblems(panel) {
  const out = [];
  const scope = panel >= 0 ? document.querySelectorAll('.VPContent .ds-fw-panel')[panel] : document.querySelector('.VPContent');
  const table = scope?.querySelector('dl.ds-props');
  if (!table) {
    if (!/沒有輸入屬性/.test(scope?.textContent ?? '')) out.push('沒有屬性清單，也沒寫「沒有輸入屬性」');
    return { measured: false, problems: out };
  }
  if (!table.offsetParent) return { measured: false, problems: ['看不到（分頁沒有切過去）'] };
  const content = (table.closest('.vp-doc') ?? table.parentElement).getBoundingClientRect();
  const tr = table.getBoundingClientRect();
  // 元素的外框量不到溢出的文字（說明裡一串不能斷的字撐出 dd，dd 的外框不變），所以文字也一行一行量
  const text = document.createRange();
  text.selectNodeContents(table);
  const right = Math.max(tr.right, ...[...table.querySelectorAll('*')].map((e) => e.getBoundingClientRect().right), ...[...text.getClientRects()].map((x) => x.right));
  const over = Math.round(right - content.right);
  if (over > 1) out.push(`超出內容區 ${over}px`);
  else if (tr.width < content.width - 1) out.push(`比內容區窄 ${Math.round(content.width - tr.width)}px`);
  const px = (v) => parseFloat(v) || 0;
  const once = new Set();
  const add = (key, msg) => { if (!once.has(key)) { once.add(key); out.push(msg); } };
  const lineRects = (el) => { const r = document.createRange(); r.selectNodeContents(el); return [...r.getClientRects()].filter((x) => x.width > 0); };
  const painted = (e) => { const c = getComputedStyle(e).backgroundColor; return c !== 'transparent' && !/,\s*0\)$/.test(c); };
  // 只量字：裡面元素的框（例如有上下留白的灰底）不算一行
  const textRects = (el) => {
    const out = [];
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      const r = document.createRange();
      r.selectNodeContents(n);
      out.push(...[...r.getClientRects()].filter((x) => x.width > 0));
    }
    return out;
  };
  for (const item of table.children) {
    const line = item.querySelector(':scope > dt.ds-props__line');
    const desc = item.querySelector(':scope > dd.ds-props__desc');
    const name = line?.firstElementChild?.textContent?.trim() ?? '?';
    if (!line || !desc) { add('rows', `屬性 ${name} 少了名稱列或說明列`); continue; }
    // 一個屬性一組：名稱列和說明之間不畫線、底色一樣
    if (px(getComputedStyle(line).borderBottomWidth) || px(getComputedStyle(desc).borderTopWidth)) add('line', `屬性 ${name} 的名稱列和說明列之間畫了線`);
    if (getComputedStyle(line).backgroundColor !== getComputedStyle(desc).backgroundColor) add('bg', `屬性 ${name} 的名稱列和說明列底色不同`);
    // 屬性和屬性之間有線（從表格改成說明清單後，線畫在每一組的下緣）
    if (!px(getComputedStyle(item).borderBottomWidth)) add('sep', `屬性 ${name} 下面沒有線，跟下一個屬性分不開`);
    // 說明緊貼自己的名稱列：中間只有名稱列下面的留白
    const firstLine = lineRects(desc)[0];
    // 說明的左緣跟名稱對齊（說明清單的 dd 預設往右縮 40px）
    const nameLeft = line.firstElementChild?.getBoundingClientRect().left;
    if (firstLine && nameLeft !== undefined && Math.abs(firstLine.left - nameLeft) > 2) add('align', `屬性 ${name} 的說明沒有跟名稱對齊（差 ${Math.round(firstLine.left - nameLeft)}px）`);
    if (firstLine) {
      const gap = Math.round(firstLine.top - line.getBoundingClientRect().bottom);
      if (gap > 12) add('gap', `屬性 ${name} 的說明離名稱列 ${gap}px，看起來不像同一組`);
    }
    // 名稱、型別、預設：同一行的兩項之間要空開；「型別」「預設」跟後面的值在同一行
    const items = [...line.children];
    for (let i = 1; i < items.length; i++) {
      const a = items[i - 1].getBoundingClientRect();
      const b = items[i].getBoundingClientRect();
      if (Math.abs(a.top - b.top) < 2 && b.left - a.right < 12) add('items', `屬性 ${name} 的名稱、型別、預設擠在一起（只空 ${Math.round(b.left - a.right)}px）`);
    }
    const lineWidth = line.clientWidth - px(getComputedStyle(line).paddingLeft) - px(getComputedStyle(line).paddingRight);
    for (const it of items.slice(1)) {
      const code = it.querySelector('code');
      if (!code) continue;
      const r = document.createRange();
      r.setStart(it.firstChild, 0);
      r.setEnd(it.firstChild, Math.max(0, it.firstChild.textContent.trim().length));
      const label = r.getClientRects()[0];
      // 值的位置看第一段：段是行內區塊，換到下一行時，值的框（code）在標籤那一行還會留一小截空的
      const first = code.querySelector('.ds-props__part') ?? code;
      const value = first.getClientRects()[0];
      // 「標籤＋空白＋值的框（左右留白、框線）＋值的第一段」比一行還寬時，值只能折到下一行，不算問題
      const cs = getComputedStyle(code);
      const box = px(cs.paddingLeft) + px(cs.paddingRight) + px(cs.borderLeftWidth) + px(cs.borderRightWidth);
      const fits = label && label.width + 8 + box + first.getBoundingClientRect().width <= lineWidth;
      // 同一行：上緣差不到半行（字型、行內區塊的對齊會差幾 px；換到下一行至少差一整行）
      const half = (px(getComputedStyle(line).lineHeight) || 20) / 2;
      if (label && value && fits && Math.abs(label.top - value.top) > half) add('label', `屬性 ${name} 的「${it.firstChild.textContent.trim()}」跟後面的值不在同一行`);
    }
    // 型別：每一段不從中間斷開（那一段本身比一行還寬時只能斷開，是退路）；段與段之間有空白（複製出來的型別跟原本一樣）
    const type = line.querySelector('.ds-props__type');
    if (type) {
      for (const part of line.querySelectorAll('.ds-props__part')) {
        const rects = textRects(part);
        const lines = new Set(rects.map((x) => Math.round(x.top)));
        // 這一段不斷開時有多寬：複製一份不換行的量（斷開的各行加起來不準，斷行處的空白會被吃掉）
        const probe = part.cloneNode(true);
        probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;display:inline-block;max-width:none';
        part.parentElement.appendChild(probe);
        const natural = probe.getBoundingClientRect().width;
        probe.remove();
        if (lines.size > 1 && natural <= lineWidth) add('part', `屬性 ${name} 的型別「${part.textContent}」從中間斷開`);
        // 斷開的每一行都要有灰底，跟沒斷開時一樣：每一行的字都要被一個有底色的框蓋住（這一段、裡面的元素、外層的值的框）
        if (lines.size > 1) {
          const ups = [];
          for (let e = part.parentElement; e && e !== line; e = e.parentElement) ups.push(e);
          const boxes = [part, ...part.querySelectorAll('*'), ...ups].filter(painted).flatMap((e) => [...e.getClientRects()]);
          const bare = rects.some((t) => !boxes.some((b) => b.top <= t.top + 1 && b.bottom >= t.bottom - 1 && b.left <= t.left + 1 && b.right >= t.right - 1));
          if (bare) add('partbg', `屬性 ${name} 的「${part.textContent}」斷開後，有一行沒有灰底`);
          // 每一塊灰底只比同一行的字多一點（左右留白）：外層的值的框在最後一行畫一整條跟段一樣寬的灰底，看起來像另一個值
          const all = textRects(part.closest('code') ?? part.parentElement);
          const wide = boxes.some((b) => {
            const on = all.filter((t) => t.top < b.bottom - 1 && t.bottom > b.top + 1);
            return on.length && (b.left < Math.min(...on.map((t) => t.left)) - 8 || b.right > Math.max(...on.map((t) => t.right)) + 8);
          });
          if (wide) add('partwide', `屬性 ${name} 的「${part.textContent}」斷開後，有一行的灰底比字寬很多，看起來像另一個值`);
        }
      }
      // 每個值（型別、預設）的灰底：每一行從字的左邊連到右邊、中間不斷；值的頭尾各多出左右留白（約 6px）；
      // 兩塊灰底接在一起的地方不能有圓角（圓角會在接縫上下緣留缺口）。只看元素的框：陰影不算灰底，量不到
      for (const val of line.querySelectorAll('code.ds-props__type, code.ds-props__value')) {
        const texts = textRects(val);
        if (!texts.length) continue;
        const boxes = [...val.querySelectorAll('*'), val].filter(painted).flatMap((e) => [...e.getClientRects()].filter((r) => r.width > 0).map((r) => ({ r, e })));
        const rows = [];
        for (const t of texts) {
          const mid = (t.top + t.bottom) / 2;
          const row = rows.find((x) => Math.abs(x.mid - mid) < t.height / 2);
          if (row) { row.left = Math.min(row.left, t.left); row.right = Math.max(row.right, t.right); } else rows.push({ mid, left: t.left, right: t.right });
        }
        rows.sort((a, b) => a.mid - b.mid);
        const cs = (e) => getComputedStyle(e);
        const broken = rows.some((row, k) => {
          const on = boxes.filter(({ r }) => r.top < row.mid && r.bottom > row.mid).sort((a, b) => a.r.left - b.r.left);
          if (!on.length) return true;
          let reach = on[0].r.right;
          for (let j = 1; j < on.length; j++) {
            if (on[j].r.left > reach + 0.5) return true;
            const a = on[j - 1], b = on[j];
            // 接在一起（不是一塊蓋住另一塊）：左邊那塊的右側、右邊那塊的左側都不能是圓角
            if (b.r.left >= a.r.right - 0.5 && a.e !== b.e && (px(cs(a.e).borderTopRightRadius) || px(cs(a.e).borderBottomRightRadius) || px(cs(b.e).borderTopLeftRadius) || px(cs(b.e).borderBottomLeftRadius))) return true;
            reach = Math.max(reach, on[j].r.right);
          }
          const start = k === 0 ? 5 : 0;
          const end = k === rows.length - 1 ? 5 : 0;
          return on[0].r.left > row.left - start + 0.5 || reach < row.right + end - 0.5;
        });
        if (broken) add('valuebg', `屬性 ${name} 的「${val.textContent}」灰底有缺口或不連續`);
      }
      const parts = [...type.querySelectorAll('.ds-props__part')].map((x) => x.textContent);
      if (type.textContent.replace(/\s+/g, ' ').trim() !== parts.join(' ')) add('space', `屬性 ${name} 的型別段與段之間少了空白（${type.textContent}）`);
    }
  }
  return { measured: true, problems: out };
}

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
  let propsTablesChecked = 0;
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
        // 屬性表：每種寬度、每個框架分頁各量一次；切分頁要等它真的切過去（分頁標成選中、內容看得到）才量；量完把視窗與分頁還原
        if (await page.locator('.VPContent dl.ds-props').count()) {
          const tabs = page.locator('.VPContent .ds-fw-tab');
          const panels = page.locator('.VPContent .ds-fw-panel');
          const tabCount = await tabs.count();
          const switchTo = async (i) => {
            await tabs.nth(i).click();
            await page.waitForFunction((n) => {
              const tab = document.querySelectorAll('.VPContent .ds-fw-tab')[n];
              const panel = document.querySelectorAll('.VPContent .ds-fw-panel')[n];
              return tab?.getAttribute('aria-selected') === 'true' && !!panel?.offsetParent;
            }, i, { timeout: 3000 });
          };
          for (const width of PROPS_WIDTHS) {
            await page.setViewportSize({ width, height: 720 });
            for (let i = 0; i < Math.max(tabCount, 1); i++) {
              const fw = tabCount ? (await tabs.nth(i).textContent()).trim() : '';
              const where = `屬性表（${fw ? `${fw}、` : ''}${width}px）`;
              if (tabCount) {
                try {
                  await switchTo(i);
                } catch {
                  errors.push(`${where}切不到這個分頁（點了 3 秒還沒換過去）`);
                  continue;
                }
              }
              const { measured, problems } = await page.evaluate(propsTableProblems, tabCount && (await panels.count()) ? i : -1);
              for (const p of problems) errors.push(`${where}${p}`);
              if (measured) propsTablesChecked++;
            }
          }
          await page.setViewportSize({ width: 1280, height: 720 });
          if (tabCount) await switchTo(0).catch(() => {});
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
  return { visited, failures, framesChecked, propsTablesChecked };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const dir = process.argv[2] ?? path.join(here, '..', 'site', '.vitepress', 'dist');
  const base = process.argv[3] ?? '/main/';
  const { visited, failures, framesChecked, propsTablesChecked } = await smokeGuides(dir, base, { requireFrames: true });
  if (propsTablesChecked === 0) failures.push('沒有量到任何屬性表，屬性表版面的檢查沒有執行');
  if (failures.length) {
    console.error(`指南冒煙測試失敗（${failures.length} / ${visited} 頁）：`);
    for (const f of failures) console.error(`  - ${f}`);
    // 用 exitCode 而不是 process.exit：輸出接到管線時，process.exit 會截斷還沒寫完的訊息
    process.exitCode = 1;
  } else {
    console.log(`指南冒煙測試通過：${visited} 頁都畫出內容、沒有錯誤；範例框量了 ${framesChecked} 次（回報 ${FRAME_MODES.map((m) => (m === null ? '不送' : `${m}px`)).join('、')}），都照內容調整、不比原本矮；屬性表量了 ${propsTablesChecked} 張（${PROPS_WIDTHS.join('、')}px，每個框架分頁各切過去量），都沒超出內容區、一個屬性一組`);
  }
}
