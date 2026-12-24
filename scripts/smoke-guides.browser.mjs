// 指南冒煙測試腳本本身的測試（需要瀏覽器，CI 的 smoke job 會跑）。
// 用法：node --test scripts/smoke-guides.browser.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { smokeGuides } from './smoke-guides.mjs';
import { typeParts } from './type-parts.mjs';

const fixtures = path.join(path.dirname(fileURLToPath(import.meta.url)), '__fixtures__', 'smoke-guides');
// fixture 的元件 id 只有 demo
const componentIds = new Set(['demo']);

test('每頁都畫出內容、沒有錯誤 → 通過；404 不檢查；程式碼、色碼、網址裡的 # 不算未翻譯', async () => {
  const result = await smokeGuides(path.join(fixtures, 'ok'), '/main/', { componentIds });
  assert.equal(result.visited, 2);
  assert.deepEqual(result.failures, []);
});

test('頁面有「找不到」的資料元件、丟錯、有沒換成元件名稱的 #元件id、或露出格式符號 → 失敗並指出哪一頁', async () => {
  const result = await smokeGuides(path.join(fixtures, 'bad'), '/main/', { timeout: 3000, componentIds });
  assert.equal(result.failures.length, 4, result.failures.join('\n'));
  const all = result.failures.join('\n');
  assert.match(all, /guide\/missing/);
  assert.match(all, /guide\/throws/);
  assert.match(all, /guide\/raw-ref\.html：有沒換成元件名稱的 #demo/);
  assert.doesNotMatch(all, /not-a-component/);
  // 說明文字沒有照格式顯示：粗體的 ** 與行內程式碼的反引號原樣露出來（程式碼裡的不算）
  const raw = result.failures.find((f) => f.startsWith('guide/raw-format.html：'));
  assert.ok(raw, all);
  assert.match(raw, /露出格式符號「\*\*」/);
  assert.match(raw, /露出格式符號「`」/);
});

test('元件頁每個框架分頁都要畫出來（藏起來也算），沒選中的分頁一樣檢查 → 少畫分頁或藏起來的分頁露出符號都失敗', async () => {
  const result = await smokeGuides(path.join(fixtures, 'fw-panels'), '/main/', { componentIds });
  assert.equal(result.visited, 2);
  assert.equal(result.failures.length, 2, result.failures.join('\n'));
  const all = result.failures.join('\n');
  assert.match(all, /components\/one-panel\.html：框架分頁有 2 個，頁面只畫出 1 個/);
  assert.match(all, /components\/hidden-leak\.html：露出格式符號「\*\*」/);
});

test('讀不到任何元件 id（檢查本身失效）→ 失敗，不得當成通過', async () => {
  const result = await smokeGuides(path.join(fixtures, 'ok'), '/main/', { componentIds: new Set() });
  assert.equal(result.failures.length, 1);
  assert.match(result.failures[0], /讀不到任何元件 id/);
});

test('元件頁嵌入的外部範例出錯 → 不算本體的錯（測試時對外連線一律擋掉）', async () => {
  // 外部範例網站：另一個 origin，頁面一載入就丟錯
  const external = createServer((req, res) => {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end('<!doctype html><script>throw new Error("外部範例丟錯")</script>');
  });
  await new Promise((resolve) => external.listen(0, '127.0.0.1', resolve));
  const site = mkdtempSync(path.join(tmpdir(), 'smoke-guides-'));
  try {
    mkdirSync(path.join(site, 'components'));
    writeFileSync(
      path.join(site, 'components', 'embed.html'),
      `<!doctype html><html><head><meta charset="utf-8"></head><body><div id="app"><div class="VPContent">元件頁` +
        `<iframe src="http://localhost:${external.address().port}/iframe.html"></iframe></div></div></body></html>`,
    );
    const result = await smokeGuides(site, '/main/', { componentIds });
    assert.equal(result.visited, 1);
    assert.deepEqual(result.failures, []);
  } finally {
    external.close();
    rmSync(site, { recursive: true, force: true });
  }
});

test('一頁都沒有 → 失敗', async () => {
  const result = await smokeGuides(path.join(fixtures, 'empty'), '/main/', { componentIds });
  assert.equal(result.visited, 0);
  assert.equal(result.failures.length, 1);
  assert.match(result.failures[0], /0 頁/);
});

// ── 元件頁的第 2 版欄位（部位、狀態、無障礙、可以／不要這樣做）都畫出來 ─────────────

const demoV2Spec = {
  id: 'demo',
  name: 'Demo',
  group: '展示元件',
  notes: [],
  anatomy: [
    { name: '外框', description: '可點擊的範圍' },
    { name: '文字', description: '說明這個操作' },
  ],
  states: [{ name: '停用', description: '灰底，點了沒有反應' }],
  a11y: { keyboard: ['Enter 觸發'], screenReader: ['念出文字'], aria: ['aria-disabled'] },
  dos: [{ text: '一個畫面只放一個主要按鈕' }],
  donts: [{ text: '不要巢狀' }],
};

test('元件頁把規格的第 2 版欄位逐項畫出來 → 通過', async () => {
  const result = await smokeGuides(path.join(fixtures, 'v2-ok'), '/main/', { componentIds, specs: [demoV2Spec] });
  assert.equal(result.visited, 1);
  assert.deepEqual(result.failures, []);
});

test('元件頁少畫第 2 版欄位或少畫幾項 → 失敗，指出頁面、欄位與項數', async () => {
  const result = await smokeGuides(path.join(fixtures, 'v2-missing'), '/main/', { componentIds, specs: [demoV2Spec] });
  assert.equal(result.failures.length, 1, result.failures.join('\n'));
  const [f] = result.failures;
  assert.match(f, /components\/demo\.html：/);
  assert.match(f, /anatomy 有 2 項，頁面畫出 1 項/);
  assert.match(f, /states 有 1 項，頁面畫出 0 項/);
  assert.match(f, /dos 有 1 項，頁面畫出 0 項/);
  assert.match(f, /donts 有 1 項，頁面畫出 0 項/);
  assert.doesNotMatch(f, /a11y/);
});

test('讀不到任何元件規格（檢查本身失效）→ 失敗，不得當成通過', async () => {
  const result = await smokeGuides(path.join(fixtures, 'v2-ok'), '/main/', { componentIds, specs: [] });
  assert.equal(result.failures.length, 1);
  assert.match(result.failures[0], /讀不到任何元件規格/);
});

// ── 範例框跟著內容變高（scripts/story-frame-height.mjs）的接線 ─────────────

const RECEIVER = readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'story-frame-height.mjs'), 'utf8');

/**
 * 做一個有範例框的元件頁：兩個框（原本 140、400px，框線 1px、border-box，跟文件網站一樣），
 * 頁面用 receiver（收高度的程式原始碼；null 是沒有接上）。回傳網站目錄。
 * order：兩種載入順序，都用事件決定、不靠計時，每次跑都是同一種順序
 *   - 'listener-first'：收高度的程式先啟動，300ms 後才把網址放進框，範例一定比它晚送
 *     （網址晚放進框，也驗冒煙測試等到框有網址才開始等範例載入）
 *   - 'story-first'：框照常載入；收到第一則高度之後才啟動收高度的程式，那一則一定已經掉了
 */
function framesSite(receiver, { order = 'listener-first' } = {}) {
  const site = mkdtempSync(path.join(tmpdir(), 'smoke-frames-'));
  mkdirSync(path.join(site, 'components'));
  if (receiver !== null) writeFileSync(path.join(site, 'receiver.mjs'), receiver);
  const sb = 'https://storybook.invalid/demo/';
  const src = order === 'story-first' ? 'src' : 'data-src';
  const frame = (id, h) => `<iframe class="ds-story" ${src}="${sb}iframe.html?id=demo--${id}&viewMode=story" height="${h}" loading="lazy"></iframe>`;
  const setSrc = `for (const f of document.querySelectorAll('iframe[data-src]')) f.src = f.dataset.src;`;
  let head = '';
  let tail = '';
  if (order === 'story-first') {
    // head 裡的一般 script 在框開始載入之前就掛上，第一則高度一定看得到；看到之後才載入收高度的程式
    if (receiver !== null) {
      head =
        `<script>addEventListener('message', function first(e) { if (!e.data || e.data.type !== 'mendesky-ds:story-height') return;` +
        ` removeEventListener('message', first); import('/main/receiver.mjs').then((m) => m.startStoryFrameHeights(window)); });</script>`;
    }
  } else if (receiver === null) {
    tail = `<script>${setSrc}</script>`;
  } else {
    tail = `<script type="module">import { startStoryFrameHeights } from '/main/receiver.mjs'; startStoryFrameHeights(window); setTimeout(() => { ${setSrc} }, 300);</script>`;
  }
  writeFileSync(
    path.join(site, 'components', 'demo.html'),
    `<!doctype html><html><head><meta charset="utf-8"><style>.ds-story { display: block; width: 300px; border: 1px solid #ccc; box-sizing: border-box; }</style>` +
      head +
      `</head><body><div id="app"><div class="VPContent">元件頁${frame('a', 140)}<div style="height:1500px"></div>${frame('b', 400)}</div></div>` +
      tail +
      `</body></html>`,
  );
  return site;
}

async function smokeFrames(receiver, options = {}, siteOptions = {}) {
  const site = framesSite(receiver, siteOptions);
  try {
    return await smokeGuides(site, '/main/', { componentIds, timeout: 3000, ...options });
  } finally {
    rmSync(site, { recursive: true, force: true });
  }
}

test('文件網站先開始收、範例後載入 → 通過；畫面外（lazy 載入）的框也量到，兩個框 × 三種回報都量過', async () => {
  const result = await smokeFrames(RECEIVER, { requireFrames: true });
  assert.deepEqual(result.failures, []);
  assert.equal(result.framesChecked, 6);
});

test('範例框沒有接上收高度的程式 → 假範例回報 300px 時失敗，指出哪個框', async () => {
  const result = await smokeFrames(null);
  assert.equal(result.failures.length, 1, result.failures.join('\n'));
  assert.match(result.failures[0], /範例框 demo--a：範例回報 300px 時框的高度沒有被調整/);
  assert.match(result.failures[0], /範例框 demo--b：範例回報 300px 時框的高度沒有被調整/);
});

test('收高度的程式沒有最小值 → 假範例回報 50px 時框比原本矮，失敗', async () => {
  const noMin = RECEIVER.replace('return Math.max(minHeight, Math.min(', 'return (0, Math.min(');
  assert.notEqual(noMin, RECEIVER);
  const result = await smokeFrames(noMin);
  assert.equal(result.failures.length, 1, result.failures.join('\n'));
  assert.match(result.failures[0], /範例框 demo--a（原本 140px）：範例回報 50px，框高 52px，應該是 140px/);
  // 原本 400 的框：回報 300 也不能縮
  assert.match(result.failures[0], /範例框 demo--b（原本 400px）：範例回報 300px，框高 302px，應該是 400px/);
});

test('框一開始就被設成 0，範例不回報時一直是 0 → 失敗', async () => {
  const zero = `${RECEIVER}\nfor (const f of document.querySelectorAll(STORY_FRAME_SELECTOR)) f.style.height = '0px';`;
  const result = await smokeFrames(zero);
  assert.match(result.failures.join('\n'), /範例框 demo--a：框裡的高度是 0，範例看不到/);
});

test('要量範例框卻一個都沒量到 → 失敗，不能當成通過', async () => {
  const result = await smokeGuides(path.join(fixtures, 'ok'), '/main/', { componentIds, requireFrames: true });
  assert.equal(result.framesChecked, 0);
  assert.ok(result.failures.some((f) => /沒有量到任何範例框/.test(f)), result.failures.join('\n'));
});

test('範例先載入、先送了高度，文件網站收到第一則之後才開始收 → 開始收時補問，框照樣變高', async () => {
  // 假範例頁一載入就送一次高度；收高度的程式等第一則送到才啟動，那一則一定掉。拿掉補問，這條就會失敗
  const result = await smokeFrames(RECEIVER, { requireFrames: true }, { order: 'story-first' });
  assert.deepEqual(result.failures, []);
  assert.equal(result.framesChecked, 6);
});

// ── 屬性表版面（dl.ds-props）：用 VitePress 真的樣式加 custom.css 排一份假的屬性清單，量 1280px、390px、320px ──
const vpStyles = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'node_modules', 'vitepress', 'dist', 'client', 'theme-default', 'styles');
const customCss = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'site', '.vitepress', 'theme', 'custom.css');
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/**
 * 一個屬性，結構跟 ComponentPage.vue 畫出來的一樣：型別用 typeParts 拆段（跟正式頁同一個函式），段與段之間一個空白；
 * 預設值整個是一段。sep 只給「段與段之間少了空白」那一頁用
 */
const prop = (name, type, def, desc, sep = ' ') =>
  `<div class="ds-props__item"><dt class="ds-props__line"><code>${esc(name)}</code>` +
  `<span>型別 <code class="ds-props__type">${typeParts(type).map((p) => `<span class="ds-props__part"><span class="ds-props__text">${esc(p)}</span></span>`).join(sep && `<span class="ds-props__gap">${sep}</span>`)}</code></span>` +
  (def ? `<span>預設 <code class="ds-props__value"><span class="ds-props__part"><span class="ds-props__text">${esc(def)}</span></span></code></span>` : '') +
  `</dt><dd class="ds-props__desc">${desc}</dd></div>`;
const list = (props) => `<dl class="ds-props" data-testid="props-table">${props.join('')}</dl>`;
const PROPS_OK = [
  prop('variant', "'primary' | 'secondary' | 'tertiary' | 'danger' | 'ghost' | 'link'", "'primary'", '按鈕的外觀。主要動作用 primary，一頁通常只放一個。'),
  prop('size', "'sm' | 'md' | 'lg'", "'md'", '按鈕大小。'),
  // 只有一個字的值：灰底比較窄，頭尾的留白、圓角接不好最容易看出缺口
  prop('rows', '1 | 2 | 3', '3', '一次顯示幾列。'),
  prop('(closeRequest)', 'EventEmitter<SampleCloseReason>', '', '使用者想關掉時發出。'),
  // 一段本身就比 320px 的一行還寬：只能從這一段的中間斷開（退路），不可以撐出內容區
  prop('(selectionChange)', 'EventEmitter<SampleSelectionChangeEventWithLongName>', '', '選取改變時發出。'),
  // 名稱本身就比 320px 的一行還寬：名稱只能從中間斷開
  prop('(sampleSelectionChangeWithAVeryLongEventName)', 'boolean', 'false', '名稱很長的屬性。'),
  // 說明裡有一串不能斷、比 320px 的一行還寬的字（沒包成程式碼）：說明也要能從中間斷開
  prop('(sampleClose)', 'EventEmitter<string>', '', '收到 EventEmitter&lt;SampleSelectionChangeEventWithLongNameReason&gt; 之後關掉。'),
];
/** 寫一頁元件頁：breakCss 加在 custom.css 後面（模擬樣式被改壞）；body 是 .vp-doc 裡的內容；script 放在頁尾 */
function propsPage(site, file, { breakCss = '', props = PROPS_OK, body = list(props), script = '' } = {}) {
  writeFileSync(
    path.join(site, 'components', file),
    `<!doctype html><html><head><meta charset="utf-8">` +
      ['vars.css', 'vp-doc.css', 'custom.css'].map((f) => `<link rel="stylesheet" href="/main/${f}">`).join('') +
      `<style>body{margin:0} .VPContent{padding:0 24px} ${breakCss}</style></head><body><div id="app"><div class="VPContent"><div class="vp-doc">` +
      `${body}</div></div></div>${script ? `<script>${script}</script>` : ''}</body></html>`,
  );
}
function propsSite() {
  const site = mkdtempSync(path.join(tmpdir(), 'smoke-props-'));
  mkdirSync(path.join(site, 'components'));
  writeFileSync(path.join(site, 'vars.css'), readFileSync(path.join(vpStyles, 'vars.css')));
  writeFileSync(path.join(site, 'vp-doc.css'), readFileSync(path.join(vpStyles, 'components', 'vp-doc.css')));
  writeFileSync(path.join(site, 'custom.css'), readFileSync(customCss));
  return site;
}
/** 框架分頁，結構跟 ComponentPage.vue 一樣。切換故意晚 150ms 才生效（模擬畫面還沒更新），冒煙測試要等到真的切過去才量 */
const TABS_SCRIPT = `
  const tabs = [...document.querySelectorAll('.ds-fw-tab')];
  const panels = [...document.querySelectorAll('.ds-fw-panel')];
  tabs.forEach((t, i) => t.addEventListener('click', () => setTimeout(() => {
    tabs.forEach((x, j) => { x.setAttribute('aria-selected', String(i === j)); x.classList.toggle('is-active', i === j); });
    panels.forEach((x, j) => { x.style.display = i === j ? '' : 'none'; });
  }, 150)));`;
const tabsBody = (panels) =>
  `<div class="ds-fw-tabs" role="tablist" aria-label="框架">` +
  panels.map(([label], i) => `<button type="button" role="tab" class="ds-fw-tab${i ? '' : ' is-active'}" aria-selected="${!i}">${label}</button>`).join('') +
  `</div>` +
  panels.map(([label, html], i) => `<div role="tabpanel" class="ds-fw-panel" data-framework="${label.toLowerCase()}"${i ? ' style="display:none"' : ''}>${html}</div>`).join('');

test('屬性表：一個屬性一組、不超出內容區 → 通過；1280px、390px、320px 都量到', async () => {
  const site = propsSite();
  try {
    propsPage(site, 'ok.html');
    const result = await smokeGuides(site, '/main/', { componentIds });
    assert.deepEqual(result.failures, []);
    assert.equal(result.propsTablesChecked, 3);
  } finally {
    rmSync(site, { recursive: true, force: true });
  }
});

test('屬性表在框架分頁裡：每個分頁真的切過去才量；沒有屬性的分頁不算一張', async () => {
  const site = propsSite();
  try {
    // 第二個分頁（Vue）的屬性表名稱列下面畫了線：要切到 Vue 才量得到。第三個分頁沒有屬性
    propsPage(site, 'tabs.html', {
      breakCss: '[data-framework=vue] .ds-props__line{border-bottom:1px solid}',
      body: tabsBody([['Angular', list(PROPS_OK)], ['Vue', list(PROPS_OK.slice(0, 2))], ['React', '<h3>屬性</h3><p>沒有輸入屬性。</p>']]),
      script: TABS_SCRIPT,
    });
    const result = await smokeGuides(site, '/main/', { componentIds });
    const all = result.failures.join('\n');
    assert.equal(result.failures.length, 1, all);
    assert.match(all, /屬性表（Vue、1280px）屬性 variant 的名稱列和說明列之間畫了線/);
    assert.doesNotMatch(all, /Angular|React/);
    // Angular、Vue 各 3 種寬度；React 沒有屬性表，不算
    assert.equal(result.propsTablesChecked, 6);
  } finally {
    rmSync(site, { recursive: true, force: true });
  }
});

test('框架分頁點了切不過去，或分頁沒有屬性清單也沒寫「沒有輸入屬性」→ 失敗，指出是哪一個分頁', async () => {
  const site = propsSite();
  try {
    // Vue 分頁點了沒反應（只有 Angular 的分頁接上切換）；React 分頁什麼都沒寫
    propsPage(site, 'stuck.html', {
      body: tabsBody([['Angular', list(PROPS_OK)], ['Vue', list(PROPS_OK.slice(0, 2))]]),
      script: TABS_SCRIPT.replace('tabs.forEach((t, i) =>', 'tabs.slice(0, 1).forEach((t, i) =>'),
    });
    propsPage(site, 'empty.html', {
      body: tabsBody([['Angular', list(PROPS_OK)], ['React', '<h3>屬性</h3>']]),
      script: TABS_SCRIPT,
    });
    const result = await smokeGuides(site, '/main/', { componentIds });
    const all = result.failures.join('\n');
    assert.equal(result.failures.length, 2, all);
    assert.match(result.failures.find((f) => f.startsWith('components/stuck.html：')) ?? '', /屬性表（Vue、1280px）切不到這個分頁（點了 3 秒還沒換過去）/, all);
    assert.match(result.failures.find((f) => f.startsWith('components/empty.html：')) ?? '', /屬性表（React、1280px）沒有屬性清單，也沒寫「沒有輸入屬性」/, all);
  } finally {
    rmSync(site, { recursive: true, force: true });
  }
});

test('屬性表樣式或內容被改壞 → 每一種都失敗，指出是哪一種', async () => {
  const site = propsSite();
  // 每一頁：改壞的方式、預期的訊息
  const cases = [
    ['overflow.html', { breakCss: '.ds-props__line{flex-wrap:nowrap} .ds-props__line>*{flex-shrink:0}' }, /390px）超出內容區 \d+px/],
    // 退路被拿掉：比一行還寬的那一段不能斷開，320px 撐出內容區
    ['fallback.html', { breakCss: '.ds-props__part{white-space:nowrap}' }, /320px）超出內容區 \d+px/],
    ['narrow.html', { breakCss: '.vp-doc dl.ds-props{display:inline-block}' }, /1280px）比內容區窄 \d+px/],
    ['line.html', { breakCss: '.ds-props__line{border-bottom:1px solid}' }, /名稱列和說明列之間畫了線/],
    ['bg.html', { breakCss: '.ds-props__desc{background-color:var(--vp-c-bg-soft)}' }, /名稱列和說明列底色不同/],
    ['sep.html', { breakCss: '.ds-props__item{border-bottom-width:0}' }, /下面沒有線，跟下一個屬性分不開/],
    // 說明清單的 dd 預設往右縮 40px：沒蓋掉就跟名稱對不齊
    ['align.html', { breakCss: '.ds-props__desc{margin-left:40px}' }, /說明沒有跟名稱對齊/],
    ['gap.html', { breakCss: '.ds-props__desc{padding-top:16px}' }, /說明離名稱列 \d+px/],
    ['items.html', { breakCss: '.ds-props__line{gap:0}' }, /名稱、型別、預設擠在一起/],
    ['label.html', { breakCss: '.ds-props__type{display:block}' }, /「型別」跟後面的值不在同一行/],
    // 只有段換到下一行、值的框還留一小截在標籤那一行：要看段的位置才抓得到
    ['label-part.html', { breakCss: '.ds-props__part{display:block}' }, /「型別」跟後面的值不在同一行/],
    // 放得下一行的段從中間斷開（段改回一般的行內文字，型別框又變窄）
    ['part.html', { breakCss: '.ds-props__part{display:inline} .ds-props__type{display:inline-block;width:90px}' }, /型別「[^」]+」從中間斷開/],
    ['space.html', { props: [prop('size', "'sm' | 'md' | 'lg'", "'md'", '按鈕大小。', '')] }, /型別段與段之間少了空白/],
    // 說明的退路被拿掉：一串不能斷的字撐出說明，說明的外框不變，要量文字才抓得到
    ['desc.html', { breakCss: '.ds-props__desc{overflow-wrap:normal}' }, /320px）超出內容區 \d+px/],
    // 名稱的退路被拿掉：很長的名稱撐出內容區
    ['name.html', { breakCss: '.ds-props__line>code{overflow-wrap:normal}' }, /320px）超出內容區 \d+px/],
    // 斷開的那一段只有一行有灰底（灰底只畫在值的框上，段是行內區塊）
    ['part-bg.html', { breakCss: '.ds-props__text{background:none;box-shadow:none}' }, /斷開後，有一行沒有灰底/],
    // 灰底改回畫在值的框上：最後一行是一整條跟段一樣寬的灰底
    // 值的開頭、結尾不往外留白：灰底只貼著字（頭、尾各一頁，各自要抓得到）
    ['value-start.html', { breakCss: '.ds-props__part:first-child>.ds-props__text{padding-left:0;margin-left:0}' }, /灰底有缺口或不連續/],
    ['value-end.html', { breakCss: '.ds-props__part:last-child>.ds-props__text{padding-right:0;margin-right:0}' }, /灰底有缺口或不連續/],
    // 段與段之間的空白不畫灰底：灰底斷成幾塊
    ['value-gap.html', { breakCss: '.ds-props__gap{background:none}' }, /灰底有缺口或不連續/],
    // 每一塊灰底都有圓角：接縫上下緣有缺口
    ['value-join.html', { breakCss: '.ds-props__text{border-radius:4px!important}' }, /灰底有缺口或不連續/],
    ['part-wide.html', { breakCss: '.vp-doc code.ds-props__type{background-color:var(--vp-code-bg)}' }, /斷開後，有一行的灰底比字寬很多/],
  ];
  try {
    for (const [file, opts] of cases) propsPage(site, file, opts);
    const result = await smokeGuides(site, '/main/', { componentIds });
    const all = result.failures.join('\n');
    assert.equal(result.failures.length, cases.length, all);
    for (const [file, , want] of cases) {
      const f = result.failures.find((x) => x.startsWith(`components/${file}：`));
      assert.ok(f, `${file} 沒有失敗\n${all}`);
      assert.match(f, want, file);
    }
  } finally {
    rmSync(site, { recursive: true, force: true });
  }
});

test('「型別」換到下一行、但值加上框的左右留白本來就放不下 → 不算問題', async () => {
  const site = propsSite();
  try {
    // 把內容區的寬度調到「標籤＋8px＋值」放得下、真的「標籤＋空白（約 3.5px）＋框的左右留白（共 12px）＋值」放不下：
    // 值換到下一行是對的。檢查少算框的留白時，會誤以為放得下而報錯（約 197.7～205.2px 之間，取中間 201.7px）
    propsPage(site, 'tight.html', {
      props: [prop('x', 'SampleTightFitTypeName', '', '說明。')],
      script: `
        const line = document.querySelector('.ds-props__line');
        const span = line.children[1];
        const label = document.createRange(); label.setStart(span.firstChild, 0); label.setEnd(span.firstChild, 2);
        const code = span.querySelector('code'); const part = code.querySelector('.ds-props__part');
        const cs = getComputedStyle(code); const pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
        const pl = parseFloat(getComputedStyle(line).paddingLeft) + parseFloat(getComputedStyle(line).paddingRight);
        const want = label.getBoundingClientRect().width + 8 + part.getBoundingClientRect().width + pad - 8;
        document.querySelector('.vp-doc').style.width = (want + pl + 2) + 'px';
        if (Math.abs(label.getClientRects()[0].top - part.getClientRects()[0].top) < 4) throw new Error('前提不成立：值沒有換到下一行，這一頁沒測到');`,
    });
    const result = await smokeGuides(site, '/main/', { componentIds });
    assert.deepEqual(result.failures, []);
    assert.equal(result.propsTablesChecked, 3);
  } finally {
    rmSync(site, { recursive: true, force: true });
  }
});
