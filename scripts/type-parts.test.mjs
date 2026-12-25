// 屬性表的型別在哪裡換行（type-parts.mjs）的測試
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { typeParts } from './type-parts.mjs';

test('聯集：只在「|」前面拆開，「|」跟著後面的成員，換行時「|」在下一行的開頭', () => {
  assert.deepEqual(typeParts("'section' | 'card' | 'accent'"), ["'section'", "| 'card'", "| 'accent'"]);
});

test('物件型別：在「;」後面拆開；跟「|」一起時兩種都拆', () => {
  assert.deepEqual(typeParts('{ year: number; month: number; day: number } | null'), ['{ year: number;', 'month: number;', 'day: number }', '| null']);
  assert.deepEqual(typeParts('EventEmitter<{ contextId: string; optionId: string }>'), ['EventEmitter<{ contextId: string;', 'optionId: string }>']);
});

test('其他空白不拆：函式型別、泛型裡的逗號後面照樣連在一起', () => {
  assert.deepEqual(typeParts('(() => boolean) | null'), ['(() => boolean)', '| null']);
  assert.deepEqual(typeParts('Record<string, string>'), ['Record<string, string>']);
  assert.deepEqual(typeParts('string'), ['string']);
});

test('用一個空白接回去就是原本的字串（畫面上的型別文字不變）', () => {
  for (const t of ["'a' | 'b'", '{ a: 1; b: 2 } | null', '(e: MouseEvent) => void', '1 | 2 | 3 | 4 | 5 | 6 | null', '']) {
    assert.equal(typeParts(t).join(' '), t);
  }
});
