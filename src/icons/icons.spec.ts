import { ICON_REGISTRY } from './icons.js';

/**
 * Icon 垂直置中回歸測試
 *
 * 背景：`eye`（檢視 / view）icon 的 SVG path 原本畫在 24×24 viewBox 內偏上 3px
 * （y 範圍 0~18，中心 9），導致所有使用 view icon 的 button 內 icon 看起來偏上。
 * 修法是讓 path 整體下移 3px，使垂直中心對齊 viewBox 中心（12）。
 *
 * 此測試用真實瀏覽器 getBBox() 量測 icon 在 24×24 viewBox 內的實際垂直中心，
 * 鎖定「view 類 icon 必須垂直置中」這個視覺契約。
 */
describe('ICON_REGISTRY — 垂直置中', () => {
  const VIEWBOX = 24;
  const CENTER = VIEWBOX / 2; // 12
  // path 端點落在像素邊界、加上曲線控制點影響，給 ±1px 容忍
  const TOLERANCE = 1;

  let host: HTMLDivElement;

  beforeEach(() => {
    host = document.createElement('div');
    document.body.appendChild(host);
  });

  afterEach(() => {
    document.body.removeChild(host);
  });

  /** 把 registry 字串渲染進 24×24 SVG，回傳所有圖形子元素合併後的垂直中心 */
  function measureVerticalCenter(name: string): number {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', `0 0 ${VIEWBOX} ${VIEWBOX}`);
    svg.setAttribute('width', `${VIEWBOX}`);
    svg.setAttribute('height', `${VIEWBOX}`);
    svg.innerHTML = ICON_REGISTRY[name];
    host.appendChild(svg);

    const shapes = Array.from(svg.querySelectorAll('path, g, rect, circle'))
      .filter((el): el is SVGGraphicsElement => typeof (el as SVGGraphicsElement).getBBox === 'function');

    let top = Infinity;
    let bottom = -Infinity;
    for (const shape of shapes) {
      const box = shape.getBBox();
      if (box.height === 0 && box.width === 0) continue;
      top = Math.min(top, box.y);
      bottom = Math.max(bottom, box.y + box.height);
    }
    return (top + bottom) / 2;
  }

  it('eye（view / 檢視）icon 垂直置中於 viewBox', () => {
    const center = measureVerticalCenter('eye');
    expect(center).toBeCloseTo(CENTER, 0);
    expect(Math.abs(center - CENTER)).toBeLessThanOrEqual(TOLERANCE);
  });

  it('eye-off icon 維持垂直置中（對照組，不得被破壞）', () => {
    const center = measureVerticalCenter('eye-off');
    expect(Math.abs(center - CENTER)).toBeLessThanOrEqual(TOLERANCE);
  });
});

/**
 * 線條粗細回歸測試
 *
 * 背景：側欄用到的 Megaphone、Shield 原本是 Heroicons 1.5px 線條，Account、Role
 * 帶實心色塊，Key 畫滿整個 24×24，跟其他 2px 線條圖示並排時粗細、大小都不一。
 * 這幾個（加上側欄新用到的 BellRing）改成 Lucide 2px 線條。側欄子選單與麵包屑新增的子頁面圖示
 * （Person … VersionTag）與之後新增的 Stamp、DoubleCheck 一開始就用 Lucide 2px 線條；2026-12-01 換成 Lucide 的 Menu、Crown、CustomerDevelopment、AddressBook 也一起鎖。這裡鎖住：
 * 每個圖形元素都是 2px 圓端點描邊、不塗實心（小圓點除外），線條中心線留在中間 20×20（四邊各空 2px）。
 */
describe('ICON_REGISTRY — SVG 標記', () => {
  // 同一個元素寫兩次同名屬性：HTML 解析只取第一個，XML 解析直接報錯（例：匯出成 .svg 檔）
  it('每個元素沒有重複的屬性', () => {
    const dup: string[] = [];
    for (const [name, svg] of Object.entries(ICON_REGISTRY)) {
      for (const tag of svg.match(/<[a-zA-Z][^<>]*>/g) ?? []) {
        const attrs = Array.from(tag.matchAll(/\s([\w:-]+)=/g), m => m[1]);
        const repeated = attrs.filter((a, i) => attrs.indexOf(a) !== i);
        if (repeated.length) dup.push(`${name}: ${repeated.join(',')}`);
      }
    }
    expect(dup).toEqual([]);
  });
});

describe('ICON_REGISTRY — 2px 線條', () => {
  const LINE_ICONS = [
    'Account', 'Role', 'Megaphone', 'Shield', 'Key', 'BellRing',
    'Person', 'IdCard', 'SignIn', 'FileKey', 'Pulse', 'Mails', 'MessageText', 'AppWindow', 'VersionTag',
    'Stamp', 'Menu', 'Crown', 'CustomerDevelopment', 'AddressBook',
    'DoubleCheck', 'Maximize', 'RestoreSize',
  ];

  function shapesOf(name: string): Element[] {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.innerHTML = ICON_REGISTRY[name] ?? '';
    return Array.from(svg.querySelectorAll('path, circle, rect, line, polyline, ellipse'));
  }

  for (const name of LINE_ICONS) {
    it(`${name} 每個圖形都是 2px 圓端點線條、不塗實心`, () => {
      const shapes = shapesOf(name);
      expect(shapes.length).toBeGreaterThan(0);
      for (const el of shapes) {
        expect(el.getAttribute('stroke')).toBe('currentColor');
        expect(el.getAttribute('stroke-width')).toBe('2');
        expect(el.getAttribute('stroke-linecap')).toBe('round');
        expect(el.getAttribute('stroke-linejoin')).toBe('round');
        // 唯一允許塗滿的是半徑 1 以下的小圓點（例如 Key 的鑰匙孔），它畫出來只是一個點，不是色塊
        const isDot = el.tagName === 'circle' && Number(el.getAttribute('r')) <= 1;
        expect(el.getAttribute('fill')).toBe(isDot ? 'currentColor' : 'none');
      }
    });

    it(`${name} 線條留在中間 20×20，四邊各空 2px`, () => {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('width', '24');
      svg.setAttribute('height', '24');
      svg.innerHTML = ICON_REGISTRY[name] ?? '';
      document.body.appendChild(svg);
      try {
        const box = (svg as SVGSVGElement).getBBox();
        // 曲線端點落在小數座標，給 0.5px 容忍
        expect(box.x).toBeGreaterThanOrEqual(1.5);
        expect(box.y).toBeGreaterThanOrEqual(1.5);
        expect(box.x + box.width).toBeLessThanOrEqual(22.5);
        expect(box.y + box.height).toBeLessThanOrEqual(22.5);
      } finally {
        document.body.removeChild(svg);
      }
    });
  }
});

/**
 * 大小、置中、線寬（全部圖示）
 *
 * 背景：2026-12-01 量過全部圖示，實際大小從 12 到 24px 都有、15 個沒置中、16 個線寬 1.5px，
 * 側欄一排並在一起時大小、粗細都不一。全部校正後，這裡把規則鎖給之後新增的圖示：
 * - 圖形置中（±0.5px），而且不超出中間 22×22（四邊至少空 1px，線條中心線空 2px）。
 * - 實際大小（最長邊）20～22px。箭頭、加減號、打勾、文字編輯符號這類「符號」不撐大，只檢查置中與線寬。
 * - 線寬 2px。量法：把圖示畫到畫布上，用距離轉換估線寬（尖角會讓數字略高，例如 Send 量到 2.33，所以上限給 2.35）。
 * 量的是畫出來的像素，所以描邊、填色外框、transform 都一起算進去。
 */
describe('ICON_REGISTRY — 大小、置中、線寬', () => {
  // 完全不檢查：品牌色 logo、元件專用（核取方塊、單選）、刻意不置中（排序箭頭、紅點鈴鐺）、刻意加粗（粗體符號）
  const EXEMPT = new Set([
    'M365Color', 'M365', 'Line',
    'CheckBox', 'CheckedBox', 'CheckBoxOn', 'CheckBoxMixed', 'Round-Circle', 'Round-Circle-Selected',
    'Sort-Asc', 'Sort-Desc', 'Alerts', 'Bold',
  ]);
  // 符號：不撐大，只檢查置中與線寬
  const GLYPH = new Set([
    'DownArrow', 'UpArrow', 'LeftArrow', 'RightArrow', 'Expand', 'Fold', 'ArrowUpRight', 'Enter-Into-Right',
    'Plus', 'Minus', 'Cross', 'No-X-Cancel', 'More', 'DragDrop', 'Sort', 'Done-OK',
    'Italic', 'Underline', 'Strikethrough', 'Heading', 'TextColor', 'BulletList', 'OrderedList', 'TableCells',
  ]);
  // 本來就是實心點或實心三角形的符號，不檢查線寬
  const SOLID = new Set(['Sort', 'More']);

  const S = 480; // 畫成 20 倍（倍數小，線寬會估得偏高）
  const K = S / 24;

  async function ink(name: string) {
    const xml = `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 24 24" fill="none">${ICON_REGISTRY[name].replace(/currentColor/g, '#000')}</svg>`;
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = S;
    const g = canvas.getContext('2d')!;
    g.drawImage(img, 0, 0);
    const px = g.getImageData(0, 0, S, S).data;
    const on = new Uint8Array(S * S);
    let x0 = S, y0 = S, x1 = -1, y1 = -1, n = 0;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      if (px[(y * S + x) * 4 + 3] > 127) { on[y * S + x] = 1; n++; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    }
    // 距離轉換（3-4 chamfer）：一條寬 W 的線，裡面每一點到邊的平均距離約 W/4
    const d = new Float32Array(S * S);
    for (let i = 0; i < S * S; i++) d[i] = on[i] ? 1e9 : 0;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const i = y * S + x; if (!d[i]) continue; let v = d[i];
      if (x > 0) v = Math.min(v, d[i - 1] + 3);
      if (y > 0) { v = Math.min(v, d[i - S] + 3); if (x > 0) v = Math.min(v, d[i - S - 1] + 4); if (x < S - 1) v = Math.min(v, d[i - S + 1] + 4); }
      d[i] = v;
    }
    let sum = 0;
    for (let y = S - 1; y >= 0; y--) for (let x = S - 1; x >= 0; x--) {
      const i = y * S + x; if (!d[i]) continue; let v = d[i];
      if (x < S - 1) v = Math.min(v, d[i + 1] + 3);
      if (y < S - 1) { v = Math.min(v, d[i + S] + 3); if (x < S - 1) v = Math.min(v, d[i + S + 1] + 4); if (x > 0) v = Math.min(v, d[i + S - 1] + 4); }
      d[i] = v; sum += v;
    }
    return {
      left: x0 / K, top: y0 / K, right: (x1 + 1) / K, bottom: (y1 + 1) / K,
      cx: (x0 + x1 + 1) / 2 / K, cy: (y0 + y1 + 1) / 2 / K,
      size: Math.max(x1 - x0 + 1, y1 - y0 + 1) / K,
      weight: (4 * (sum / n) / 3) / K,
    };
  }

  const names = Object.keys(ICON_REGISTRY).filter(n => !EXEMPT.has(n));

  for (const name of names) {
    it(`${name} 置中、不超出 22×22${GLYPH.has(name) ? '' : '、大小 20～22px'}${SOLID.has(name) ? '' : '、線寬 2px'}`, async () => {
      const m = await ink(name);
      expect(Math.abs(m.cx - 12), '水平置中').toBeLessThanOrEqual(0.5);
      expect(Math.abs(m.cy - 12), '垂直置中').toBeLessThanOrEqual(0.5);
      expect(m.left, '左邊至少空 1px').toBeGreaterThanOrEqual(0.9);
      expect(m.top, '上面至少空 1px').toBeGreaterThanOrEqual(0.9);
      expect(m.right, '右邊至少空 1px').toBeLessThanOrEqual(23.1);
      expect(m.bottom, '下面至少空 1px').toBeLessThanOrEqual(23.1);
      if (!GLYPH.has(name)) {
        expect(m.size, '最長邊至少 20px').toBeGreaterThanOrEqual(19.5);
        expect(m.size, '最長邊最多 22px').toBeLessThanOrEqual(22.5);
      }
      if (!SOLID.has(name)) {
        expect(m.weight, '線寬約 2px').toBeGreaterThanOrEqual(1.8);
        expect(m.weight, '線寬約 2px').toBeLessThanOrEqual(2.35);
      }
    });
  }
});

/**
 * 元件規格（src/docs/components/icon.ts 的「圖形」）寫明：圖示的顏色跟著外層的文字色走，
 * 只有 Alerts 的小紅點與 M365Color 的四色標誌例外。這裡鎖住「例外只有這兩個」。
 */
describe('ICON_REGISTRY — 顏色跟著外層文字色', () => {
  // Alerts 只放行右上角那一個紅點；M365Color 是四色標誌，整個放行。
  const ALLOWED_FIXED: Record<string, string[] | 'any'> = {
    Alerts: ['var(--button/error,#c94848)'],
    M365Color: 'any',
  };
  const fixedColors = (svg: string) =>
    [...svg.matchAll(/\b(?:fill|stroke)\s*=\s*(["'])(.*?)\1/g)]
      .map((m) => m[2])
      .filter((v) => v !== 'currentColor' && v !== 'none');

  it('除了 Alerts 的紅點與 M365Color，所有圖示的 fill、stroke 只用 currentColor 或 none', () => {
    const offenders = Object.entries(ICON_REGISTRY).flatMap(([name, svg]) => {
      const allowed = ALLOWED_FIXED[name];
      if (allowed === 'any') return [];
      return fixedColors(svg)
        .filter((v) => !(allowed ?? []).includes(v))
        .map((v) => `${name}: ${v}`);
    });
    expect(offenders).toEqual([]);
  });

  it('Alerts 剛好一處固定顏色；M365Color 有固定顏色（例外清單不是多寫的）', () => {
    expect(fixedColors(ICON_REGISTRY['Alerts'])).toEqual(['var(--button/error,#c94848)']);
    expect(fixedColors(ICON_REGISTRY['M365Color']).length).toBeGreaterThan(0);
  });

  it('單引號寫的屬性也抓得到（防止換寫法就漏掉）', () => {
    expect(fixedColors(`<path fill='#123456'/>`)).toEqual(['#123456']);
  });
});
