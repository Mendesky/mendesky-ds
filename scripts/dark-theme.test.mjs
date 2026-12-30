// 深色模式：core.scss 的深色值要過 WCAG 對比，而且每個用途名稱都要交代深色怎麼處理。
// 對比都從 core.scss 的值重算；編譯後再確認開關（data-theme）的三種寫法。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const scss = readFileSync(path.join(root, 'styles/core.scss'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const css = sass.compile(path.join(root, 'styles/core.scss')).css;

/** 一段樣式裡宣告的變數：名稱（去掉跳脫的斜線）→ 值 */
const vars = (block) => new Map([...block.matchAll(/(--[\w\\/-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1].replaceAll('\\', ''), m[2].trim().toLowerCase()]));
const light = vars(scss.match(/:root \{([\s\S]*?)\n\}/)[1]);
const dark = vars(scss.match(/@mixin dark-theme \{([\s\S]*?)\n\}/)[1]);

/** 解出色碼；值是 var(--別的 token) 時跟著走，每一步都先看深色有沒有改 */
function color(name, theme) {
  const v = (theme === 'dark' ? dark.get(name) : undefined) ?? light.get(name);
  assert.ok(v, `core.scss 找不到 ${name}`);
  const ref = v.match(/^var\((--[\w\\/-]+)/);
  return ref ? color(ref[1].replaceAll('\\', ''), theme) : v;
}
const lum = (hex) => {
  assert.match(hex, /^#[0-9a-f]{6}$/, `不是六碼色碼：${hex}`);
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

const SURFACES = ['surface/page', 'surface/card', 'surface/panel', 'surface/subtle', 'surface/strong'];
const TEXTS = ['text/title', 'text/secondary', 'text/headings', 'text/body', 'text/body-light', 'text/link', 'text/error', 'text/success', 'text/warning'];
const WHITE_TEXT_FILLS = [
  'button/primary', 'button/action-hover', 'button/primary-pressed', 'button/action-fill', 'button/success', 'button/success-dark-hover', 'button/success-darker-actived',
  'button/error', 'button/warning', 'button/neutral-dark', 'button/neutral-darker-hover', 'button/neutral-darkest-actived', 'option/hover', 'option/pressed',
  'option/danger-hover', 'option/danger-pressed', 'badge/unread', 'label/primary', 'label/accent-golden', 'label/accent-salmon', 'label/accent-salmon-dark',
  'label/accent-green', 'label/accent-green-light', 'label/accent-blue', 'label/accent-purple', 'label/grey-80', 'label/secondary-darkest',
];
const STATUS = ['done', 'part', 'empty', 'na', 'warn', 'fail'];
/** [前景, 底, 門檻]：文字 4.5，圖形與框線 3。停用狀態 WCAG 不要求，不列 */
const PAIRS = [
  ...TEXTS.flatMap((t) => SURFACES.map((s) => [t, s, 4.5])),
  ['text/title', 'surface/selected', 4.5], ['text/body', 'surface/selected', 4.5],
  ['text/title', 'bg/modal-content', 4.5], ['text/body', 'bg/modal-content', 4.5],
  ['text/body', 'input/background', 4.5], ['input/prompt', 'input/background', 4.5], ['border/error', 'input/background', 4.5],
  ['text/body', 'tooltip/background', 4.5],
  ...WHITE_TEXT_FILLS.map((f) => ['text/on-fill', f, 4.5]),
  ...['option/hover', 'option/pressed', 'option/danger-hover', 'option/danger-pressed'].map((o) => ['option/text-on-fill', o, 4.5]),
  ['text/body-lightest', 'button/primary', 4.5], ['icon/white', 'button/primary', 3],
  ...['button/action', 'button/action-light', 'button/success-light', 'border/secondary'].flatMap((f) => ['surface/page', 'surface/card'].map((s) => [f, s, 3])),
  ...['label/secondary', 'label/secondary-dark', 'label/grey-16', 'label/grey-25'].map((l) => ['label/text', l, 4.5]),
  ['label/warning', 'label/secondary', 4.5], ['label/outline-green', 'label/secondary', 4.5],
  ['option/text-on-selected', 'option/selected', 4.5], ['option/selected', 'surface/panel', 3], ['option/selected', 'option/hover', 3],
  ['option/hover', 'surface/panel', 3], ['option/danger-hover', 'surface/panel', 3], ['option/selected-hover-ring', 'option/selected', 3],
  ...['surface/page', 'surface/card', 'surface/panel', 'input/background'].flatMap((s) => [['border/control', s, 3], ['border/control-strong', s, 3], ['focus-ring-color', s, 3]]),
  ...['surface/page', 'surface/card', 'surface/panel', 'surface/subtle', 'surface/strong'].map((s) => ['button/text', s, 4.5]),
  ['button/text-danger', 'surface/subtle', 4.5],
  ...['icon/body', 'icon/body-darkest', 'icon/warning'].map((i) => [i, 'surface/card', 3]),
  ...STATUS.flatMap((k) => ['surface/page', 'surface/card', 'surface/selected'].map((s) => [`status/${k}`, s, 3])),
  ['text/on-fill', 'status/done', 3], ['text/on-fill', 'status/fail', 3],
  ['button/neutral-lighter', 'surface/card', 3], ['text/on-fill', 'button/neutral-lighter', 3], ['button/success', 'surface/card', 3],
  ...['primary', 'secondary', 'muted'].flatMap((t) => ['color-bg', 'color-sidebar-bg'].map((s) => [`color-text-${t}`, s, 4.5])),
  ['color-text-primary', 'color-card-bg', 4.5], ['color-text-secondary', 'color-card-bg', 4.5], ['color-text-muted', 'color-card-bg', 4.5],
];

test('深色值的每一組前景與底都過門檻（文字 4.5、圖形與框線 3）', () => {
  const bad = PAIRS.map(([f, b, min]) => ({ f, b, min, r: contrast(color(`--${f}`, 'dark'), color(`--${b}`, 'dark')) })).filter((x) => x.r < x.min);
  assert.deepEqual(bad.map((x) => `${x.f} 配 ${x.b}：${x.r.toFixed(2)}，要 ${x.min}`), []);
});

/** 已知還沒過的組合：[前景, 底, 門檻, 理由或什麼時候處理]。過了就要從這裡拿掉，移到 PAIRS */
const KNOWN_FAILS = [
  ['option/danger-pressed', 'surface/panel', 3, '按住當下才有的底，放開就回到滑過的底；再亮就跟滑過分不出來'],
  ['option/pressed', 'surface/panel', 3, '同上'],
];
test('深色時，選項按下的底跟滑過的底至少差 1.3 倍，按下去看得出變化', () => {
  for (const [hover, pressed] of [['option/hover', 'option/pressed'], ['option/danger-hover', 'option/danger-pressed']]) {
    const r = contrast(color(`--${hover}`, 'dark'), color(`--${pressed}`, 'dark'));
    assert.ok(r >= 1.3, `${pressed} 跟 ${hover} 只差 ${r.toFixed(2)}`);
  }
});
/** 不要求對比的 token，附理由 */
const EXEMPT = {
  停用狀態: ['text/disabled', 'button/disabled-bg', 'button/disabled-text', 'input/disabled'],
  '裝飾的線與底，不靠它辨識': ['border/primary', 'border/primary-dark', 'border/primary-darker', 'border/white', 'color-border', 'color-border-light', 'color-progress-bg', 'skeleton/base', 'skeleton/shine'],
};

test('載入骨架的閃光條：比底亮一點，看得出形狀，但不會亮成一片（1.1 到 2.5）', () => {
  for (const bar of ['skeleton/base', 'skeleton/shine']) for (const s of ['surface/page', 'surface/card', 'surface/panel']) {
    const r = contrast(color(`--${bar}`, 'dark'), color(`--${s}`, 'dark'));
    assert.ok(r >= 1.1 && r <= 2.5, `${bar} 配 ${s} 是 ${r.toFixed(2)}`);
  }
});

test('已知還沒過的組合真的還沒過；過了就移到 PAIRS', () => {
  const passed = KNOWN_FAILS.filter(([f, b, min]) => contrast(color(`--${f}`, 'dark'), color(`--${b}`, 'dark')) >= min);
  assert.deepEqual(passed.map(([f, b]) => `${f} 配 ${b}`), []);
});

/** 深淺同值：實心底配白字、主色藍 */
const SAME = [
  'text/body-lightest', 'text/on-fill', 'border/secondary', 'button/action', 'button/action-hover', 'button/action-light', 'button/primary', 'button/primary-pressed',
  'button/success', 'button/success-light', 'button/success-dark-hover', 'button/success-darker-actived', 'button/warning', 'button/error',
  'label/accent-salmon-dark', 'badge/unread', 'icon/white', 'option/hover', 'option/pressed', 'option/text-on-fill',
  'status/done', 'status/warn',
];
/** 還沒有深色值。名字帶「白」的同時被當底色和字用，不能直接翻成深色：元件改用 --surface/*、--text/on-fill 後就不再用到 */
const PENDING = [
  'button/white', 'bg/white', 'button/normal', 'button/neutral', 'button/neutral-lightest', 'button/black', 'border/teal',
  'label/kanban-draft', 'label/kanban-opened', 'label/kanban-dealclosed', 'label/kanban-archiving', 'label/kanban-archived',
  'glow/sidebar-primary', 'glow/sidebar-secondary', 'glow/content-primary', 'glow/content-secondary',
];

test('每個用途色都交代了深色：有深色值、深淺同值、或列為還沒有', () => {
  const isPurpose = ([n, v]) => /^--(?!color)[\w-]+\/|^--focus-ring-color$/.test(n) && /#|rgba?\(|var\(/.test(v) && !/^--(dock|spacing|radious|font)/.test(n);
  const known = new Set([...SAME, ...PENDING].map((n) => `--${n}`));
  const purpose = [...light].filter(isPurpose).map(([n]) => n);
  assert.deepEqual(purpose.filter((n) => !dark.has(n) && !known.has(n)), [], '新的用途色要加深色值，或列進 SAME／PENDING');
  assert.deepEqual([...known].filter((n) => dark.has(n) || !light.has(n)), [], '已經有深色值或已刪除的，要從 SAME／PENDING 拿掉');
});

test('每個深色值與深淺同值的 token 都有算對比，或列為例外', () => {
  const paired = new Set([...PAIRS, ...KNOWN_FAILS].flatMap(([f, b]) => [f, b]));
  const exempt = Object.values(EXEMPT).flat();
  const names = [...[...dark.keys()].map((n) => n.slice(2)), ...SAME];
  assert.deepEqual(names.filter((n) => !paired.has(n) && !exempt.includes(n)), [], '加進 PAIRS，或列進 EXEMPT 並寫理由');
  assert.deepEqual(exempt.filter((n) => paired.has(n) || !names.includes(n)), [], 'EXEMPT 有多的');
});

test('說明的 darkPending 跟 PENDING 相同', () => {
  const src = readFileSync(path.join(root, 'src/docs/foundations/tokens.ts'), 'utf8');
  const marked = [...src.matchAll(/name: '--([^']+)',(?:(?!name:)[\s\S])*?darkPending: true/g)].map((m) => m[1].replaceAll('\\', ''));
  assert.deepEqual(marked.sort(), [...PENDING].sort());
});

test('深色只改用途色，不改色票；每個深色值在淺色都有同名的 token，而且值不同', () => {
  for (const [name, value] of dark) {
    assert.doesNotMatch(name, /^--color\//, `${name} 是色票`);
    assert.ok(light.has(name), `${name} 只有深色值`);
    assert.notEqual(value, light.get(name), `${name} 深淺同值，不用列`);
  }
});

test('開關：不寫是淺色；dark 一律深色；auto 跟電腦設定。都只在螢幕上生效', () => {
  const at = (re) => css.match(re)?.[1];
  const fixed = at(/@media screen \{\s*:root\[data-theme=["']?dark["']?\] \{([\s\S]*?)\}/);
  const auto = at(/@media screen and \(prefers-color-scheme: dark\) \{\s*:root\[data-theme=["']?auto["']?\] \{([\s\S]*?)\}/);
  assert.ok(fixed && auto, '找不到 dark 或 auto 的規則');
  assert.deepEqual([...vars(fixed)], [...vars(auto)]);
  assert.equal(vars(fixed).size, dark.size);
  assert.match(fixed, /color-scheme: dark/);
  assert.equal(css.match(/prefers-color-scheme/g).length, 1, '沒寫 data-theme 的產品不能跟著電腦變深');
});
