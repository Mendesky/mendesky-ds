// 元件共用樣式檢查：styles/components/<名稱>.scss 每份都要能編譯，而且每條規則都在 .ds-<名稱> 底下。
//
// 這些樣式不像 Angular 的元件樣式那樣自動限定在元件內，跑到 .ds-<名稱> 外面的規則會影響整個頁面。
// 允許的最上層：.ds-<名稱> 開頭的選擇器、@keyframes、裡面只有 .ds-<名稱> 規則的 @media。一份都沒掃到也算失敗。
//
// 另外擋下還沒有深色值的 token（說明裡標 darkPending 的）：深色時它會留下淺色的值，元件會跟背景黏在一起或看不清楚。
// 要用的話，先給元件自己的變數，再用同一個選擇器寫深色規則換掉那個變數（例：button.scss 的 --btn-filled-neutral-active）；
// 有理由維持淺色值的，列進 PENDING_ALLOWED 並寫理由。只看用到的 token，寫死的色碼不在這裡檢查。
//
// 用法：node scripts/check-component-styles.mjs [樣式資料夾，預設 styles/components]
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass';

/** 編譯後 CSS 的最上層區塊：[{ prelude, body }]（prelude 是選擇器或 @規則，body 是大括號裡的內容） */
function topLevelBlocks(css) {
  const out = [];
  let depth = 0;
  let start = 0;
  let bodyStart = 0;
  let prelude = '';
  let quote = null;
  for (let i = 0; i < css.length; i++) {
    const ch = css[i];
    if (quote) {
      if (ch === '\\') i++;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") quote = ch;
    else if (ch === '{') {
      if (depth === 0) {
        prelude = css.slice(start, i).trim();
        bodyStart = i + 1;
      }
      depth++;
    } else if (ch === '}') {
      depth--;
      if (depth === 0) {
        out.push({ prelude, body: css.slice(bodyStart, i) });
        start = i + 1;
      }
    }
  }
  return out;
}

/** 列出跑到 root 外面的選擇器。@media 不算一條規則：往裡面看，裡面的規則也要在 root 底下 */
function selectorsOutside(css, root) {
  const rootRe = new RegExp(`^${root.replace('.', '\\.')}(?![\\w-])`);
  const outside = [];
  for (const { prelude, body } of topLevelBlocks(css)) {
    if (prelude.startsWith('@keyframes')) continue;
    if (prelude.startsWith('@media')) {
      outside.push(...selectorsOutside(body, root));
      continue;
    }
    outside.push(...prelude.split(',').filter((sel) => !rootRe.test(sel.trim())));
  }
  return outside;
}

/** 可以用還沒有深色值的 token 的地方：檔名 → { token: 理由 }。不再用到的要拿掉，留著也算失敗 */
export const PENDING_ALLOWED = {
  'label.scss': {
    'label/kanban-draft': '看板狀態的底色，深色值還沒定；標籤的字色固定跟這個底配，深色時對比不變',
    'label/kanban-opened': '看板狀態的底色，深色值還沒定；標籤的字色固定跟這個底配，深色時對比不變',
    'label/kanban-dealclosed': '看板狀態的底色，深色值還沒定；標籤的字色固定跟這個底配，深色時對比不變',
    'label/kanban-archiving': '看板狀態的底色，深色值還沒定；標籤的字色固定跟這個底配，深色時對比不變',
    'label/kanban-archived': '看板狀態的底色，深色值還沒定；標籤的字色固定跟這個底配，深色時對比不變',
  },
  'select-panel.scss': { 'button/normal': '原本就有，這份共用樣式還沒支援深色' },
};

/** 說明裡標「還沒有深色值」的 token 名稱（不含開頭的 --，斜線不跳脫） */
export function pendingTokens(source) {
  return [...source.matchAll(/name: '--([^']+)',(?:(?!name:)[\s\S])*?darkPending: true/g)].map((m) => m[1].replaceAll('\\', ''));
}

/** 攤平成 [{ selector, name, value, within }]，@media 往裡面看、@keyframes 的每一格也看；within 是外面包的 @規則 */
function declarations(css, within = []) {
  return topLevelBlocks(css).flatMap(({ prelude, body }) => {
    if (prelude.startsWith('@')) return declarations(body, [...within, prelude.replace(/\s+/g, '').toLowerCase()]);
    return body.split(';').filter((d) => d.includes(':')).map((d) => {
      const i = d.indexOf(':');
      return { selector: prelude, name: d.slice(0, i).trim(), value: d.slice(i + 1).trim(), within };
    });
  });
}

/** 深色規則可以包在哪些 @media 裡。別的條件（例如 print、淺色）不保證深色時生效，不算換掉 */
const THEME_MEDIA = {
  dark: ['@mediascreen'],
  auto: ['@mediascreen', '@mediascreenand(prefers-color-scheme:dark)', '@media(prefers-color-scheme:dark)'],
};

/**
 * 列出用到還沒有深色值的 token、又沒有在深色換掉的地方。深色要 dark、auto 兩種都寫。
 * 換掉的規則要跟原本的是同一個選擇器，只多了 :is([data-theme='…'] *)：
 * 選擇器不同就比不出誰蓋過誰，例如比較長的 .btn--xs.btn--filled 會蓋過深色的 .btn。
 */
function pendingUses(css, pending) {
  const all = declarations(css);
  const redefined = (theme) => {
    const wrap = new RegExp(`:is\\(\\[data-theme=["']?${theme}["']?\\]\\s\\*\\)`);
    return new Set(all
      .filter((d) => d.name.startsWith('--') && d.within.every((w) => THEME_MEDIA[theme].includes(w)))
      .flatMap((d) => d.selector.split(',').filter((sel) => wrap.test(sel)).map((sel) => `${sel.replace(wrap, '').trim()} ${d.name}`)));
  };
  const [dark, auto] = [redefined('dark'), redefined('auto')];
  return all.flatMap(({ selector, name, value }) => {
    const inTheme = selector.includes('[data-theme=');
    const swapped = selector.split(',').map((sel) => `${sel.trim()} ${name}`).every((key) => dark.has(key) && auto.has(key));
    if (!inTheme && swapped) return [];
    const used = [...value.matchAll(/var\(\s*--([^,)\s]+)/gi)].map((m) => m[1].replaceAll('\\', ''));
    return used.filter((t) => pending.includes(t)).map((token) => ({ token, selector, name }));
  });
}

export function checkComponentStyles(dir, { pending = [], allowed = {} } = {}) {
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.scss') && !f.startsWith('_')).sort() : [];
  if (files.length === 0) return { checked: 0, failures: [`${dir} 裡沒有任何元件樣式`] };
  const failures = [];
  for (const file of files) {
    const root = `.ds-${file.replace(/\.scss$/, '')}`;
    let css;
    try {
      css = sass.compile(path.join(dir, file), { style: 'compressed' }).css;
    } catch (e) {
      failures.push(`${file}：編譯失敗：${e.message.split('\n')[0]}`);
      continue;
    }
    const outside = selectorsOutside(css, root);
    if (outside.length) failures.push(`${file}：規則不在 ${root} 底下：${outside.join(', ')}`);
    const uses = pendingUses(css, pending);
    const ok = allowed[file] ?? {};
    for (const { token, selector, name } of uses.filter((u) => !(u.token in ok))) {
      failures.push(`${file}：${selector} 的 ${name} 用了還沒有深色值的 --${token}：換一個有深色值的，或用元件自己的變數，並用同一個選擇器在 data-theme 的 dark、auto 都換掉`);
    }
    for (const token of Object.keys(ok).filter((t) => !uses.some((u) => u.token === t))) {
      failures.push(`${file}：PENDING_ALLOWED 的 ${token} 已經不需要，請拿掉`);
    }
  }
  for (const file of Object.keys(allowed).filter((f) => !files.includes(f))) failures.push(`PENDING_ALLOWED 的 ${file} 不存在，請拿掉`);
  return { checked: files.length, failures };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
  const dir = path.resolve(process.argv[2] ?? path.join(root, 'styles', 'components'));
  const pending = pendingTokens(readFileSync(path.join(root, 'src/docs/foundations/tokens.ts'), 'utf8'));
  // 一個都沒讀到，多半是說明檔的寫法改了：不能當成通過
  const { checked, failures } = checkComponentStyles(dir, { pending, allowed: process.argv[2] ? {} : PENDING_ALLOWED });
  if (pending.length === 0) failures.push('tokens.ts 裡讀不到任何 darkPending 的 token');
  if (failures.length) {
    console.error(`元件樣式檢查失敗：`);
    for (const f of failures) console.error(`  - ${f}`);
    // 用 exitCode 而不是 process.exit：輸出接到管線時，process.exit 會截斷還沒寫完的訊息
    process.exitCode = 1;
  } else {
    console.log(`元件樣式檢查通過：${checked} 份都能編譯，規則都在各自的 .ds-<名稱> 底下，沒有用到還沒有深色值的 token（例外見 PENDING_ALLOWED）`);
  }
}
