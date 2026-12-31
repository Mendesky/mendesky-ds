// 元件共用樣式檢查（check-component-styles.mjs）的測試。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import { PENDING_ALLOWED, checkComponentStyles, pendingTokens } from './check-component-styles.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const fixtures = path.join(here, '__fixtures__', 'component-styles');

test('每條規則都在 .ds-<檔名> 底下、只多了 @keyframes → 通過', () => {
  const { checked, failures } = checkComponentStyles(path.join(fixtures, 'ok'));
  assert.equal(checked, 1);
  assert.deepEqual(failures, []);
});

test('有規則跑到 .ds-<檔名> 外面（會影響整個頁面）→ 失敗並指出選擇器', () => {
  const { failures } = checkComponentStyles(path.join(fixtures, 'leak'));
  assert.equal(failures.length, 1);
  assert.match(failures[0], /thing\.scss/);
  assert.match(failures[0], /\.thing__part/);
});

test('@media 裡的規則都在 .ds-<檔名> 底下（例：減少動態時轉慢）→ 通過', () => {
  const { checked, failures } = checkComponentStyles(path.join(fixtures, 'media-ok'));
  assert.equal(checked, 1);
  assert.deepEqual(failures, []);
});

test('@media 裡有規則跑到 .ds-<檔名> 外面 → 失敗並指出選擇器', () => {
  const { failures } = checkComponentStyles(path.join(fixtures, 'media-leak'));
  assert.equal(failures.length, 1);
  assert.match(failures[0], /\.thing__part/);
});

test('資料夾裡一份樣式都沒有 → 失敗', () => {
  const { checked, failures } = checkComponentStyles(path.join(fixtures, 'missing'));
  assert.equal(checked, 0);
  assert.equal(failures.length, 1);
});

test('本體的元件樣式全部通過，也沒有用到還沒有深色值的 token（例外除外）', () => {
  const pending = pendingTokens(readFileSync(path.join(here, '../src/docs/foundations/tokens.ts'), 'utf8'));
  const { checked, failures } = checkComponentStyles(path.join(here, '../styles/components'), { pending, allowed: PENDING_ALLOWED });
  assert.ok(checked > 0);
  assert.deepEqual(failures, []);
});

/** 寫一份暫時的 thing.scss，用「button/black 還沒有深色值」檢查 */
function checkPending(scss, allowed) {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'ds-styles-'));
  try {
    writeFileSync(path.join(dir, 'thing.scss'), scss);
    return checkComponentStyles(dir, { pending: ['button/black'], allowed }).failures;
  } finally {
    rmSync(dir, { recursive: true });
  }
}
const USE = '.ds-thing:active { background: var(--button\\/black, #333333); }';
const VIA = '.ds-thing { --thing-press: var(--button\\/black, #333333); }';
const inTheme = (theme, value = '#4b5461') => `.ds-thing:is([data-theme='${theme}'] *) { --thing-press: ${value}; }`;

test('直接用還沒有深色值的 token → 失敗，指出檔案、選擇器和 token', () => {
  const failures = checkPending(USE);
  assert.equal(failures.length, 1);
  assert.match(failures[0], /thing\.scss.*\.ds-thing:active.*background.*--button\/black/);
});

test('@media 裡、備用值裡用到也抓得到', () => {
  assert.equal(checkPending(`@media (hover: hover) { ${USE} }`).length, 1);
  assert.equal(checkPending('.ds-thing { color: var(--text\\/x, var(--button\\/black)); }').length, 1);
});

test('元件自己的變數在 dark、auto 都換掉 → 通過', () => {
  assert.deepEqual(checkPending(`${VIA} @media screen { ${inTheme('dark')} ${inTheme('auto')} }`), []);
});

test('只換 dark、沒換 auto，或深色規則裡自己又用了它 → 失敗', () => {
  assert.equal(checkPending(`${VIA} ${inTheme('dark')}`).length, 1);
  assert.equal(checkPending(`${VIA} ${inTheme('dark', 'var(--button\\/black)')} ${inTheme('auto')}`).length, 1);
});

test('列為例外 → 通過；例外已經用不到、或檔案不存在 → 失敗', () => {
  assert.deepEqual(checkPending(USE, { 'thing.scss': { 'button/black': '理由' } }), []);
  assert.match(checkPending('.ds-thing { color: red; }', { 'thing.scss': { 'button/black': '理由' } })[0], /已經不需要/);
  assert.match(checkPending('.ds-thing { color: red; }', { 'gone.scss': {} })[0], /不存在/);
});

test('讀得到說明檔裡標的 token', () => {
  assert.ok(pendingTokens(readFileSync(path.join(here, '../src/docs/foundations/tokens.ts'), 'utf8')).includes('button/black'));
});
