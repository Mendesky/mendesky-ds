// 範例框跟著內容變高（story-frame-height.mjs）的測試：哪些訊息可以調整框、框要調成多高。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STORY_HEIGHT_MESSAGE, STORY_HEIGHT_REQUEST, MAX_FRAME_HEIGHT, frameHeight, findReportingFrame, requestStoryHeights, startStoryFrameHeights } from './story-frame-height.mjs';

const SB = 'https://mendesky.github.io/mendesky-ds-angular/v0.21.39/components/';
const frame = (name, src = `${SB}iframe.html?id=button--${name}&viewMode=story`) => ({ src, contentWindow: { name } });
const frames = [frame('default'), frame('full-width')];
const message = (overrides = {}) => ({
  origin: 'https://mendesky.github.io',
  source: frames[1].contentWindow,
  data: { type: STORY_HEIGHT_MESSAGE, id: 'button--full-width', height: 300 },
  ...overrides,
});

test('origin、發送者、格式都對 → 回傳送訊息的那一個框與回報的高度', () => {
  assert.deepEqual(findReportingFrame(message(), frames), { frame: frames[1], height: 300 });
});

test('origin 跟框的網址不同 → 不調整', () => {
  assert.equal(findReportingFrame(message({ origin: 'https://example.com' }), frames), null);
  // 同網域不同協定、不同埠，也是不同的 origin
  assert.equal(findReportingFrame(message({ origin: 'http://mendesky.github.io' }), frames), null);
  assert.equal(findReportingFrame(message({ origin: 'https://mendesky.github.io:8443' }), frames), null);
});

test('origin 對，但發送者不是頁面上的範例框（例如同網域的其他頁面）→ 不調整', () => {
  assert.equal(findReportingFrame(message({ source: { name: 'other' } }), frames), null);
  assert.equal(findReportingFrame(message({ source: null }), frames), null);
});

test('發送者是範例框，但 origin 跟「那一個框」的網址不同 → 不調整（框的網址換了網域，舊訊息不算）', () => {
  const mixed = [frames[0], frame('full-width', 'https://example.com/sb/iframe.html?id=button--full-width&viewMode=story')];
  assert.equal(findReportingFrame(message({ source: mixed[1].contentWindow }), mixed), null);
});

test('訊息格式不對 → 不調整', () => {
  const bad = [
    null,
    'mendesky-ds:story-height',
    { type: 'other', height: 300 },
    { height: 300 },
    { type: STORY_HEIGHT_MESSAGE },
    { type: STORY_HEIGHT_MESSAGE, height: '300' },
    { type: STORY_HEIGHT_MESSAGE, height: Number.NaN },
    { type: STORY_HEIGHT_MESSAGE, height: -10 },
    { type: STORY_HEIGHT_MESSAGE, height: 0 },
    { type: STORY_HEIGHT_MESSAGE, height: Number.POSITIVE_INFINITY },
  ];
  for (const data of bad) assert.equal(findReportingFrame(message({ data }), frames), null, JSON.stringify(data));
});

test('框的網址不是正確的網址（例如還沒設定）→ 不調整，也不丟錯', () => {
  const broken = [{ src: '', contentWindow: frames[1].contentWindow }];
  assert.equal(findReportingFrame(message(), broken), null);
});

test('框的高度：回報 + 框線，最少是原本的高度，最多 1000px', () => {
  // 短的範例：維持原本的高度
  assert.equal(frameHeight(50, 140, 2), 140);
  // 一般的範例：內容高度加上下框線
  assert.equal(frameHeight(300, 140, 2), 302);
  // 剛好等於原本的高度
  assert.equal(frameHeight(138, 140, 2), 140);
  // 太高：停在上限，框內可以捲動
  assert.equal(frameHeight(5000, 140, 2), MAX_FRAME_HEIGHT);
  assert.equal(MAX_FRAME_HEIGHT, 1000);
  // 原本的高度比上限還高：照原本的高度，不縮
  assert.equal(frameHeight(50, 1200, 2), 1200);
  // 小數無條件進位，不切掉最後一列像素
  assert.equal(frameHeight(300.2, 140, 2), 303);
});

test('補問：對每個範例框送一則詢問，格式是 { type: 詢問類型 }；還沒有視窗的框略過', () => {
  const sent = [];
  const win = (name) => ({ postMessage: (message, target) => sent.push({ name, message, target }) });
  requestStoryHeights([{ contentWindow: win('a') }, { contentWindow: null }, { contentWindow: win('b') }]);
  assert.equal(STORY_HEIGHT_REQUEST, 'mendesky-ds:story-height-request');
  assert.deepEqual(sent, [
    { name: 'a', message: { type: STORY_HEIGHT_REQUEST }, target: '*' },
    { name: 'b', message: { type: STORY_HEIGHT_REQUEST }, target: '*' },
  ]);
});

test('開始收：先對範例框補問一次；收到範例框的高度就調整那個框；呼叫回傳的停止函式後，再收到也不調整', () => {
  const listeners = new Set();
  const asked = [];
  const el = { ...frame('full-width'), style: {}, getAttribute: (name) => (name === 'height' ? '140' : null) };
  el.contentWindow.postMessage = (message, target) => asked.push({ message, target });
  const win = {
    document: { querySelectorAll: () => [el] },
    getComputedStyle: () => ({ boxSizing: 'border-box', borderTopWidth: '1px', borderBottomWidth: '1px' }),
    addEventListener: (type, fn) => type === 'message' && listeners.add(fn),
    removeEventListener: (type, fn) => type === 'message' && listeners.delete(fn),
  };
  const send = (height) => {
    for (const fn of [...listeners]) fn(message({ source: el.contentWindow, data: { type: STORY_HEIGHT_MESSAGE, id: 'button--full-width', height } }));
  };
  const stop = startStoryFrameHeights(win);
  assert.deepEqual(asked, [{ message: { type: STORY_HEIGHT_REQUEST }, target: '*' }]);
  send(300);
  assert.equal(el.style.height, '302px');
  stop();
  assert.equal(listeners.size, 0);
  send(500);
  assert.equal(el.style.height, '302px');
});
