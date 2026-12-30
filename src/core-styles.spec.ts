/// <reference types="vite/client" />
/// <reference types="@vitest/browser/providers/playwright" />
// 全域樣式 styles/core.scss 的「減少動態」規則。
// 用 Vite 實際編譯 core.scss，再交給瀏覽器解析，斷言的是瀏覽器讀到的規則，不是原始碼字串。
import { cdp } from '@vitest/browser/context';
import coreCss from '../styles/core.scss?inline';

function parseCore(): CSSStyleSheet {
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(coreCss);
  return sheet;
}

/** 頂層（不在任何 @media 裡）選擇器完全相同的規則 */
function topLevelRule(sheet: CSSStyleSheet, selector: string): CSSStyleRule | undefined {
  return Array.from(sheet.cssRules).find(
    (r): r is CSSStyleRule => r instanceof CSSStyleRule && r.selectorText === selector,
  );
}

/** 「減少動態」區塊裡選擇器完全相同的規則 */
function reducedMotionRule(sheet: CSSStyleSheet, selector: string): CSSStyleRule | undefined {
  const blocks = Array.from(sheet.cssRules).filter(
    (r): r is CSSMediaRule => r instanceof CSSMediaRule && r.conditionText.includes('prefers-reduced-motion: reduce'),
  );
  for (const block of blocks) {
    const hit = Array.from(block.cssRules).find(
      (r): r is CSSStyleRule => r instanceof CSSStyleRule && r.selectorText === selector,
    );
    if (hit) return hit;
  }
  return undefined;
}

describe('core.scss：骨架屏閃光', () => {
  it('平常會跑閃光動畫', () => {
    const rule = topLevelRule(parseCore(), '.sk-shimmer');
    expect(rule?.style.animationName).toBe('shimmer');
  });

  it('使用者設定「減少動態」時停止動畫，灰底佔位保留', () => {
    const sheet = parseCore();
    const rule = reducedMotionRule(sheet, '.sk-shimmer');
    expect(rule, '「減少動態」區塊裡沒有 .sk-shimmer 的規則').toBeDefined();
    expect(rule!.style.animationName).toBe('none');
    expect(rule!.style.getPropertyPriority('animation-name')).toBe('important');
    expect(rule!.style.background).toBe('');
    expect(topLevelRule(sheet, '.sk-shimmer')?.style.backgroundImage).toContain('linear-gradient');
  });
});

describe('core.scss：骨架屏閃光條的顏色', () => {
  const root = document.documentElement;
  let style: HTMLStyleElement;
  let bar: HTMLElement;

  beforeEach(() => {
    style = document.createElement('style');
    style.textContent = coreCss;
    document.head.append(style);
    bar = document.createElement('div');
    bar.className = 'sk-shimmer';
    document.body.append(bar);
  });
  afterEach(() => {
    root.removeAttribute('data-theme');
    style.remove();
    bar.remove();
  });

  /** 瀏覽器實際算出來的漸層顏色，照順序 */
  const colors = () => getComputedStyle(bar).backgroundImage.match(/rgba?\([^)]*\)/g);

  it('淺色是原本的兩種灰', () => {
    expect(colors()).toEqual(['rgb(240, 240, 240)', 'rgb(232, 232, 232)', 'rgb(240, 240, 240)']);
  });

  it('深色跟著 data-theme 換', () => {
    root.setAttribute('data-theme', 'dark');
    expect(colors()).toEqual(['rgb(45, 52, 62)', 'rgb(58, 66, 77)', 'rgb(45, 52, 62)']);
  });
});

describe('core.scss：收合動畫 .ds-collapse', () => {
  it('平常用 300ms 轉場開合', () => {
    // 簡寫裡有 var(--ease-enter)，瀏覽器不拆出子屬性的值，所以直接看簡寫
    const rule = topLevelRule(parseCore(), '.ds-collapse');
    expect(rule?.style.transition).toContain('grid-template-rows 300ms');
  });

  it('使用者設定「減少動態」時不轉場，直接開合', () => {
    const rule = reducedMotionRule(parseCore(), '.ds-collapse');
    expect(rule, '「減少動態」區塊裡沒有 .ds-collapse 的規則').toBeDefined();
    expect(rule!.style.transitionDuration).toBe('0ms');
    expect(rule!.style.getPropertyPriority('transition-duration')).toBe('important');
  });
});

describe('core.scss：深色模式的開關', () => {
  let style: HTMLStyleElement;
  const root = document.documentElement;
  const read = (name: string) => getComputedStyle(root).getPropertyValue(name).trim();

  beforeEach(() => {
    style = document.createElement('style');
    style.textContent = coreCss;
    document.head.append(style);
  });
  afterEach(() => {
    style.remove();
    root.removeAttribute('data-theme');
  });

  it('不寫 data-theme 是淺色；dark 換成深色；拿掉就回到淺色', () => {
    expect(read('--text/body')).toBe('#686868');
    root.dataset['theme'] = 'dark';
    expect(read('--text/body')).toBe('#b3bac5');
    expect(getComputedStyle(root).colorScheme).toBe('dark');
    expect(getComputedStyle(document.body).backgroundColor).toBe('rgb(15, 19, 24)');
    root.removeAttribute('data-theme');
    expect(read('--text/body')).toBe('#686868');
    expect(getComputedStyle(document.body).backgroundColor).toBe('rgb(238, 241, 245)');
  });

  it('auto 跟著電腦設定；不寫 data-theme 時，電腦是深色也維持淺色', async () => {
    const os = (value: string) => cdp().send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value }] });
    try {
      root.dataset['theme'] = 'auto';
      await os('light');
      expect(read('--text/body')).toBe('#686868');
      await os('dark');
      expect(read('--text/body')).toBe('#b3bac5');
      root.removeAttribute('data-theme');
      expect(read('--text/body')).toBe('#686868');
    } finally {
      await os('');
    }
  });
});
