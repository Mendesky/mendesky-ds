// 頭像色盤：token 一改值，白字對比和色差的數字就會過期。這支從 core.scss 讀色值重算，跟註解、tokens.ts 的數字核對。
//
// 核對的內容：
//   - 10 個 token（8 色、fallback、text-default）配白字都 ≥ 4.5:1，而且 core.scss 行尾註解、tokens.ts 的 desc 寫的對比跟算出來的一樣（小數 2 位）。
//   - tokens.ts 的色值跟 core.scss 一樣。
//   - core.scss 註解寫的色差（8 色之間、text-default 跟 8 色）跟算出來的一樣。
//   - avatar.ts 規格寫的滑過白字下限，等於 10 色疊 30% 黑後的最小對比。
// 色差用 CIEDE2000；色盲模擬用 Machado 2009 嚴重度 1 的矩陣，在線性 sRGB 上乘，超出 0～1 的截掉。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const scss = readFileSync(path.join(root, 'styles/core.scss'), 'utf8');
const tokensTs = readFileSync(path.join(root, 'src/docs/foundations/tokens.ts'), 'utf8');

const NAMES = ['1', '2', '3', '4', '5', '6', '7', '8', 'fallback', 'text-default'];

/** core.scss 裡每個頭像 token 的色值和行尾註解的對比數字 */
export function readScssTokens(text) {
  const out = {};
  for (const n of NAMES) {
    // 值是色碼，或指到色階的 var(--color\/色\/階, #後備值)。指到色階時用色階的值算，後備值另外核對
    const m = text.match(new RegExp(`--color-avatar-${n}:\\s*(?:var\\((--color[^,]+),\\s*)?(#[0-9A-Fa-f]{6})\\)?;\\s*/\\*\\s*白字\\s*([\\d.]+):1\\s*\\*/`));
    if (!m) continue;
    const ref = m[1] && text.split('\n').find((l) => l.trim().startsWith(`${m[1]}:`))?.match(/#[0-9A-Fa-f]{6}/)?.[0];
    if (m[1] && !ref) continue;
    out[n] = { hex: (ref ?? m[2]).toUpperCase(), fallback: m[2].toUpperCase(), ref: m[1], ratio: m[3] };
  }
  return out;
}

const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const unlin = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
const lum = (rgb) => { const [r, g, b] = rgb.map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const whiteContrast = (h) => 1.05 / (lum(hx(h)) + 0.05);

function lab(rgb) {
  const [r, g, b] = rgb.map(lin);
  const x = (0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047;
  const y = 0.2126729 * r + 0.7151522 * g + 0.072175 * b;
  const z = (0.0193339 * r + 0.119192 * g + 0.9503041 * b) / 1.08883;
  const f = (t) => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);
  return [116 * f(y) - 16, 500 * (f(x) - f(y)), 200 * (f(y) - f(z))];
}
const rad = (d) => (d * Math.PI) / 180;
const deg = (r) => ((r * 180) / Math.PI + 360) % 360;
export function de00([L1, a1, b1], [L2, a2, b2]) {
  const C1 = Math.hypot(a1, b1), C2 = Math.hypot(a2, b2), Cb = (C1 + C2) / 2;
  const G = 0.5 * (1 - Math.sqrt(Cb ** 7 / (Cb ** 7 + 25 ** 7)));
  const a1p = (1 + G) * a1, a2p = (1 + G) * a2;
  const C1p = Math.hypot(a1p, b1), C2p = Math.hypot(a2p, b2);
  const h1p = deg(Math.atan2(b1, a1p)), h2p = deg(Math.atan2(b2, a2p));
  const dLp = L2 - L1, dCp = C2p - C1p;
  let dhp = 0;
  if (C1p * C2p !== 0) dhp = Math.abs(h2p - h1p) <= 180 ? h2p - h1p : h2p - h1p > 180 ? h2p - h1p - 360 : h2p - h1p + 360;
  const dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin(rad(dhp / 2));
  const Lbp = (L1 + L2) / 2, Cbp = (C1p + C2p) / 2;
  let hbp = h1p + h2p;
  if (C1p * C2p !== 0) hbp = Math.abs(h1p - h2p) <= 180 ? (h1p + h2p) / 2 : h1p + h2p < 360 ? (h1p + h2p + 360) / 2 : (h1p + h2p - 360) / 2;
  const T = 1 - 0.17 * Math.cos(rad(hbp - 30)) + 0.24 * Math.cos(rad(2 * hbp)) + 0.32 * Math.cos(rad(3 * hbp + 6)) - 0.2 * Math.cos(rad(4 * hbp - 63));
  const dth = 30 * Math.exp(-(((hbp - 275) / 25) ** 2));
  const Rc = 2 * Math.sqrt(Cbp ** 7 / (Cbp ** 7 + 25 ** 7));
  const Sl = 1 + (0.015 * (Lbp - 50) ** 2) / Math.sqrt(20 + (Lbp - 50) ** 2), Sc = 1 + 0.045 * Cbp, Sh = 1 + 0.015 * Cbp * T;
  const Rt = -Math.sin(rad(2 * dth)) * Rc;
  return Math.sqrt((dLp / Sl) ** 2 + (dCp / Sc) ** 2 + (dHp / Sh) ** 2 + Rt * (dCp / Sc) * (dHp / Sh));
}
const MACHADO = {
  紅色盲: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  綠色盲: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  藍色盲: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};
const simulate = (rgb, m) => {
  const l = rgb.map(lin);
  return m.map((row) => unlin(Math.min(1, Math.max(0, row[0] * l[0] + row[1] * l[1] + row[2] * l[2]))));
};
/** 兩色在某種視覺下的 ΔE00；vision 是「一般」或 MACHADO 的鍵 */
export function distance(h1, h2, vision) {
  const [a, b] = [hx(h1), hx(h2)].map((c) => (vision === '一般' ? c : simulate(c, MACHADO[vision])));
  return de00(lab(a), lab(b));
}
const VISIONS = ['一般', ...Object.keys(MACHADO)];
const f2 = (v) => v.toFixed(2);

const tokens = readScssTokens(scss);
const eight = ['1', '2', '3', '4', '5', '6', '7', '8'];

test('算法：WCAG 對比、CIEDE2000 對已知值', () => {
  assert.equal(f2(whiteContrast('#000000')), '21.00');
  assert.equal(f2(whiteContrast('#FFFFFF')), '1.00');
  // Sharma 2005 的測試資料第 1 組
  assert.equal(de00([50, 2.6772, -79.7751], [50, 0, -82.7485]).toFixed(4), '2.0425');
});

test('10 個頭像 token 都在 core.scss，而且行尾註解寫了白字對比', () => {
  assert.deepEqual(Object.keys(tokens).sort(), [...NAMES].sort(), '少了 token，或行尾沒有「/* 白字 X:1 */」');
});

test('文字頭像的預設底色指到 softblue 85，後備值跟色階一樣', () => {
  assert.equal(tokens['text-default'].ref, '--color\\/softblue\\/85');
  assert.equal(tokens['text-default'].fallback, tokens['text-default'].hex);
});

test('白字對比都 ≥ 4.5，而且 core.scss 註解的數字等於算出來的', () => {
  for (const n of NAMES) {
    const cr = whiteContrast(tokens[n].hex);
    assert.ok(cr >= 4.5, `--color-avatar-${n} ${tokens[n].hex} 白字只有 ${f2(cr)}`);
    assert.equal(tokens[n].ratio, f2(cr), `--color-avatar-${n} 註解寫 ${tokens[n].ratio}，算出來是 ${f2(cr)}`);
  }
});

test('tokens.ts 的色值和白字對比跟 core.scss 一樣', () => {
  for (const n of NAMES) {
    const m = tokensTs.match(new RegExp(`name: '--color-avatar-${n}',\\s*value: '(?:var\\(--color[^,]+, )?(#[0-9A-Fa-f]{6})\\)?',\\s*desc: '[^']*白字 ([\\d.]+):1'`));
    assert.ok(m, `tokens.ts 找不到 --color-avatar-${n}，或 desc 沒寫白字對比`);
    assert.equal(m[1].toUpperCase(), tokens[n].hex, `tokens.ts 的 --color-avatar-${n} 是 ${m[1]}，core.scss 是 ${tokens[n].hex}`);
    assert.equal(m[2], f2(whiteContrast(tokens[n].hex)), `tokens.ts 的 --color-avatar-${n} 寫白字 ${m[2]}`);
  }
});

test('規格寫的滑過白字下限，等於 10 色疊 30% 黑後算出來的最小值', () => {
  const spec = readFileSync(path.join(root, 'src/docs/components/avatar.ts'), 'utf8');
  const m = spec.match(/滑過時白字 ([\d.]+):1 以上/);
  assert.ok(m, 'avatar.ts 的「滑過」沒寫「滑過時白字 X:1 以上」');
  // 疊 30% 黑：每個通道乘 0.7 後四捨五入成 8 位元，跟瀏覽器混色後的值同一個量級
  const hover = (h) => '#' + hx(h).map((c) => Math.round(c * 255 * 0.7).toString(16).padStart(2, '0')).join('');
  const min = Math.min(...NAMES.map((n) => whiteContrast(hover(tokens[n].hex))));
  assert.ok(min >= 4.5, `滑過時最低白字只有 ${f2(min)}`);
  assert.equal(m[1], f2(min), `規格寫滑過白字 ${m[1]}:1 以上，算出來的最小值是 ${f2(min)}`);
});

test('core.scss 註解寫的色差等於算出來的', () => {
  const pairs = [];
  for (let i = 0; i < eight.length; i++) for (let j = i + 1; j < eight.length; j++) pairs.push([eight[i], eight[j]]);
  const minEight = (v) => Math.min(...pairs.map(([a, b]) => distance(tokens[a].hex, tokens[b].hex, v)));
  const want = {
    一般: scss.match(/8 色之間最小色差 ΔE00：一般視覺 ([\d.]+)/)?.[1],
    紅色盲: scss.match(/紅色盲 ([\d.]+)/)?.[1],
    綠色盲: scss.match(/綠色盲 ([\d.]+)/)?.[1],
    藍色盲: scss.match(/藍色盲 ([\d.]+)/)?.[1],
  };
  for (const v of VISIONS) {
    assert.ok(want[v], `core.scss 註解沒寫 8 色之間${v}的色差`);
    assert.equal(want[v], f2(minEight(v)), `8 色之間${v}的最小色差：註解寫 ${want[v]}，算出來是 ${f2(minEight(v))}`);
  }

  // text-default 跟 8 色：一般視覺、三種色盲裡最低的那個
  const td = tokens['text-default'].hex;
  const closest = (v) => eight.map((n) => [distance(td, tokens[n].hex, v), n]).sort((a, b) => a[0] - b[0])[0];
  const m = scss.match(/文字頭像預設色（text-default）跟 8 色的最小色差：一般視覺 ([\d.]+)（色 (\d)），(.)色盲模擬 ([\d.]+)（色 (\d)）/);
  assert.ok(m, 'core.scss 註解沒寫 text-default 跟 8 色的色差');
  const [dn, nn] = closest('一般');
  assert.equal(`${m[1]} 色 ${m[2]}`, `${f2(dn)} 色 ${nn}`, 'text-default 一般視覺的最小色差跟註解不一樣');
  const worst = VISIONS.slice(1).map((v) => [...closest(v), v]).sort((a, b) => a[0] - b[0])[0];
  assert.equal(`${m[3]}色盲 ${m[4]} 色 ${m[5]}`, `${worst[2]} ${f2(worst[0])} 色 ${worst[1]}`, 'text-default 色盲模擬下最低的色差跟註解不一樣');
});
