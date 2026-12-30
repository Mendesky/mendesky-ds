// 危險色（2026-12-28 改深紅）：共用按鈕樣式與 token 的值。
// 原本的 #ff7373 配白字只有 2.64:1。這裡編譯 styles/components/button.scss、讀 styles/core.scss，
// 確認危險按鈕各狀態的底色、白字對比，以及 --button/warning 的值；各框架的元件另有自己的測試。
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const css = sass.compile(path.join(root, 'styles/components/button.scss'), { style: 'compressed' }).css;
const core = readFileSync(path.join(root, 'styles/core.scss'), 'utf8');

/** 選擇器完全等於 selector 的那條規則的宣告（編譯後是壓縮格式） */
function decl(selector) {
  const esc = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const m = css.match(new RegExp(`(?:^|})${esc}\\{([^}]*)\\}`));
  assert.ok(m, `找不到規則 ${selector}`);
  return Object.fromEntries(m[1].split(';').filter(Boolean).map((d) => d.split(':').map((x) => x.trim())));
}
const full = (hex) => (hex.length === 4 ? '#' + [...hex.slice(1)].map((c) => c + c).join('') : hex).toLowerCase();
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(full(hex).slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const token = (name) => {
  const m = core.match(new RegExp(`^\\s*--${name.replaceAll('/', '\\\\/')}:\\s*(#[0-9a-fA-F]{3,8});`, 'm'));
  assert.ok(m, `core.scss 找不到 --${name}`);
  return m[1].toLowerCase();
};

test('實心危險按鈕：平常 Red 85、滑過 Red 90、按下 Red 100，白字對比都 ≥ 4.5', () => {
  const want = { '': '#c94848', ':hover': '#a53b3b', ':active': '#812e2e' };
  for (const [state, bg] of Object.entries(want)) {
    const d = decl(`.ds-button .btn--filled-danger${state}`);
    assert.equal(full(d.background), bg, `filled danger${state} 底色`);
    assert.ok(contrast('#ffffff', bg) >= 4.5, `filled danger${state} 白字對比 ${contrast('#ffffff', bg).toFixed(2)}`);
  }
  assert.equal(full(decl('.ds-button .btn--filled-danger').color), '#ffffff');
});

test('無框危險按鈕：平常透明底配 Red 85 字；滑過、按下跟實心危險同底，白字', () => {
  const normal = decl('.ds-button .btn--ghost-danger');
  assert.equal(normal.background, 'rgba(0,0,0,0)');
  assert.equal(full(normal.color), '#c94848');
  assert.ok(contrast('#c94848', '#ffffff') >= 4.5);
  for (const [state, bg] of Object.entries({ ':hover': '#a53b3b', ':active': '#812e2e' })) {
    const d = decl(`.ds-button .btn--ghost-danger${state}`);
    assert.equal(full(d.background), bg, `ghost danger${state} 底色`);
    assert.equal(full(d.color), '#ffffff', `ghost danger${state} 字色`);
  }
});

test('外框危險按鈕：平常白底配 Red 85 的字和框線；滑過、按下跟實心危險同底，白字、不畫框線', () => {
  const normal = decl('.ds-button .btn--outlined-danger');
  // 平常用用途色，深色模式會跟著換；括號裡是沒載入 token 時的備用值，要跟 token 同值
  const want = { background: ['surface/card', '#ffffff'], color: ['text/error', '#c94848'], border: ['border/error', '#c94848'] };
  for (const [prop, [name, hex]] of Object.entries(want)) {
    const m = normal[prop].match(/var\(--([^,]+),\s*(#[0-9a-f]+)\)$/i);
    assert.ok(m, `outlined danger ${prop} 沒有用用途色：${normal[prop]}`);
    assert.equal(m[1].replaceAll('\\', ''), name, `outlined danger ${prop} 的 token`);
    assert.equal(full(m[2]), hex, `outlined danger ${prop} 的備用值`);
    assert.equal(token(name), hex, `--${name} 的淺色值`);
  }
  assert.match(normal.border, /^1px solid /);
  assert.ok(contrast('#c94848', '#ffffff') >= 4.5);
  for (const [state, bg] of Object.entries({ ':hover': '#a53b3b', ':active': '#812e2e' })) {
    const d = decl(`.ds-button .btn--outlined-danger${state}`);
    assert.equal(full(d.background), bg, `outlined danger${state} 底色`);
    assert.equal(full(d.color), '#ffffff', `outlined danger${state} 字色`);
    assert.match(d['border-color'], /^(transparent|rgba\(0,0,0,0\))$/, `outlined danger${state} 框線`);
  }
});

test('淺底危險按鈕：平常淺灰底配 Red 90 字；滑過、按下跟實心危險同底，白字', () => {
  const want = { '': ['#f1f3f5', '#a53b3b'], ':hover': ['#a53b3b', '#ffffff'], ':active': ['#812e2e', '#ffffff'] };
  for (const [state, [bg, fg]] of Object.entries(want)) {
    const d = decl(`.ds-button .btn--tonal-danger${state}`);
    assert.equal(full(d.background), bg, `tonal danger${state} 底色`);
    assert.equal(full(d.color), fg, `tonal danger${state} 字色`);
    assert.ok(contrast(fg, bg) >= 4.5, `tonal danger${state} 對比 ${contrast(fg, bg).toFixed(2)}`);
  }
});

test('雙行模式：實心危險跟主要、成功按鈕一樣，標題和說明用按鈕的白字（深色標題在深紅底上只有 3.59:1）', () => {
  const m = css.match(/([^{}]*\.btn--filled-danger\.btn--has-desc[^{}]*)\{color:inherit\}/);
  assert.ok(m, '找不到實心危險雙行模式的白字規則');
  for (const part of ['.btn__text', '.btn__desc']) {
    assert.ok(m[1].split(',').some((s) => s.includes('.btn--filled-danger.btn--has-desc') && s.endsWith(part) && s.includes(':not(:disabled)')), `${part} 沒有套到，或沒排除停用`);
  }
  assert.ok(contrast('#1c1c2e', '#c94848') < 4.5, '深色標題在深紅底上若已經過關，這條規則就不需要了');
});

test('--button/warning 是 Red 85，跟 --button/error、--color/red/85 同值', () => {
  assert.equal(token('button/warning'), '#c94848');
  assert.equal(token('button/error'), token('button/warning'));
  assert.equal(token('color/red/85'), token('button/warning'));
});

test('別的顏色沒被動到：主要按鈕三階深藍、成功按鈕三階綠', () => {
  assert.equal(full(decl('.ds-button .btn--filled-primary').background), '#1a6489');
  assert.equal(full(decl('.ds-button .btn--filled-primary:hover').background), '#287ea9');
  assert.equal(full(decl('.ds-button .btn--filled-primary:active').background), '#0f4a67');
  assert.equal(full(decl('.ds-button .btn--filled-success').background), '#538227');
  assert.equal(full(decl('.ds-button .btn--filled-success:hover').background), '#446b20');
  assert.equal(full(decl('.ds-button .btn--filled-success:active').background), '#355319');
});
