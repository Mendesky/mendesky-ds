// 灰底按鈕、下拉選單箭頭（2026-12-31）：共用樣式用的 token 與對比。
// 原本灰底按鈕的字只有 3.70:1，帶說明時說明字只有 1.34:1。這裡編譯 styles/components 的樣式、讀 styles/core.scss 的 token；Angular 元件另有自己的測試。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const compile = (name) => sass.compile(path.join(root, `styles/components/${name}.scss`), { style: 'compressed' }).css;
const core = readFileSync(path.join(root, 'styles/core.scss'), 'utf8');
const [lightPart, darkPart] = core.split('@mixin dark-theme');

const decl = (css, selector) => {
  const at = css.split('}').find((r) => r.split('{').at(-2)?.split(',').includes(selector));
  assert.ok(at, `找不到規則 ${selector}`);
  return Object.fromEntries(at.split('{').pop().split(';').filter(Boolean).map((d) => d.split(/:(.*)/s).map((x) => x.trim())));
};
const value = (part, name) => part.match(new RegExp(`^\\s*--${name.replaceAll('/', '\\\\/')}:\\s*(#[0-9a-fA-F]{6});`, 'm'))?.[1].toLowerCase();
/** var(--token, 備用值) → 兩個模式的值；備用值要等於淺色的 token */
const resolve = (css) => {
  const m = css.match(/^var\(--([^,]+),\s*(#[0-9a-f]+)\)$/i);
  assert.ok(m, `沒有用 token：${css}`);
  const name = m[1].replaceAll('\\', '');
  const light = value(lightPart, name);
  const fallback = m[2].length === 4 ? '#' + [...m[2].slice(1)].map((c) => c + c).join('') : m[2];
  assert.equal(fallback.toLowerCase(), light, `--${name} 的備用值跟 token 不同`);
  return { name, light, dark: value(darkPart, name) ?? light };
};
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

test('灰底按鈕：白字，淺色 #686868、#535353、#333333，深色 #5f6873、#6c7683、#4b5461，對比都 ≥ 4.5', () => {
  const css = compile('button');
  const base = '.ds-button .btn--filled-neutral';
  const text = resolve(decl(css, base).color);
  const vars = (selector) => {
    const d = decl(css, selector);
    return ['', '-hover', '-active'].map((k) => d[`--btn-filled-neutral${k}`]);
  };
  // 深色的備用值是深色的值，跟淺色的 token 不同，所以分開解
  const darkValue = (v) => {
    const [, name, hex] = v.match(/^var\(--([^,]+),\s*(#[0-9a-f]{6})\)$/i);
    assert.equal(hex, value(darkPart, name.replaceAll('\\', '')), `--${name} 的深色備用值，或這個 token 沒有深色值`);
    return hex;
  };
  const light = vars('.ds-button .btn').map((v) => resolve(v).light);
  assert.deepEqual(light, ['#686868', '#535353', '#333333']);
  for (const root of ['.ds-button:is([data-theme=dark] *) .btn', '.ds-button:is([data-theme=auto] *) .btn']) {
    const dark = vars(root).map(darkValue);
    assert.deepEqual(dark, ['#5f6873', '#6c7683', '#4b5461'], root);
    dark.forEach((bg) => assert.ok(contrast(text.dark, bg) >= 4.5, `深色 ${bg} ${contrast(text.dark, bg).toFixed(2)}`));
  }
  light.forEach((bg) => assert.ok(contrast(text.light, bg) >= 4.5, `淺色 ${bg} ${contrast(text.light, bg).toFixed(2)}`));
  for (const [state, k] of [['', ''], [':hover', '-hover'], [':active', '-active']]) {
    const d = decl(css, base + state);
    assert.equal(d.background, `var(--btn-filled-neutral${k})`, `${state || '平常'} 底色`);
    if (state) assert.equal(d.color, undefined, `${state} 不另外換字色`);
  }
  // 帶說明時標題和說明跟著白字；透明底的標籤也換白字。停用、停用但可點的不套
  const on = ':not(:disabled):not([aria-disabled=true])';
  for (const part of ['.btn__text', '.btn__desc']) assert.equal(decl(css, `${base}.btn--has-desc${on} ${part}`).color, 'inherit', `${part} 跟著按鈕的白字`);
  const label = decl(css, base + on);
  for (const name of ['--text\\/body', '--text\\/body-light', '--label-dot-bg']) assert.equal(resolve(label[name]).name, 'text/on-fill', name);
});

test('下拉選單箭頭用 --text/disabled，對輸入框底色淺色深色都 ≥ 3', () => {
  const css = compile('select');
  const rule = css.split('}').find((r) => /\.select-arrow$/.test(r.split('{')[0]));
  assert.ok(rule, '找不到箭頭的規則');
  const arrow = resolve(rule.match(/(?:\{|;)color:([^;]+)/)[1]);
  assert.equal(arrow.name, 'text/disabled');
  assert.ok(contrast(arrow.light, value(lightPart, 'input/background')) >= 3);
  assert.ok(contrast(arrow.dark, value(darkPart, 'input/background')) >= 3);
});

test('勾選框的焦點框：淺色 #2980ab 對白、對頁面底，深色 #4fbaef 對卡片底、頁面底，都 ≥ 3', () => {
  const css = compile('checkbox');
  assert.equal(decl(css, '.ds-checkbox .checkbox:focus-visible').outline, '2px solid var(--checkbox-focus)');
  const light = resolve(decl(css, '.ds-checkbox .checkbox')['--checkbox-focus']).light;
  assert.equal(light, '#2980ab');
  for (const bg of ['surface/card', 'surface/page']) assert.ok(contrast(light, value(lightPart, bg)) >= 3, `淺色 ${bg}`);
  const ring = darkPart.match(/^\s*--focus-ring-color:\s*(#[0-9a-f]{6});/m)[1];
  for (const root of ['dark', 'auto']) assert.equal(decl(css, `.ds-checkbox:is([data-theme=${root}] *) .checkbox`)['--checkbox-focus'], `var(--focus-ring-color, ${ring})`);
  for (const bg of ['surface/card', 'surface/page']) assert.ok(contrast(ring, value(darkPart, bg)) >= 3, `深色 ${bg}`);
});
