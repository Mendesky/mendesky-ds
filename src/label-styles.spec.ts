/// <reference types="vite/client" />
// 標籤共用樣式 styles/components/label.scss（給 Vue 等框架用）的全圓角。
// 規格（src/docs/components/label.ts 的外框）寫了 shape round：全圓角，XS、XXS 左右內距從 4px 加到 8px，其他尺寸不變。
// Angular 版在 label.component.scss 有同樣的規則；這裡鎖住共用樣式也有，規格寫的跟兩邊樣式一致。
import labelCss from '../styles/components/label.scss?inline';

function rules(): CSSStyleRule[] {
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(labelCss);
  return Array.from(sheet.cssRules).filter((r): r is CSSStyleRule => r instanceof CSSStyleRule);
}

/** 選擇器列表裡含這個選擇器的規則（`.a, .b` 拆開比對） */
function ruleFor(selector: string): CSSStyleRule | undefined {
  return rules().find((r) => r.selectorText.split(',').map((s) => s.trim()).includes(selector));
}

describe('label.scss：全圓角 shape round', () => {
  it('.label--round 全圓角 999px', () => {
    const rule = ruleFor('.ds-label .label--round');
    expect(rule, '沒有 .ds-label .label--round 的規則').toBeDefined();
    expect(rule!.style.borderTopLeftRadius).toBe('999px');
    expect(rule!.style.borderBottomRightRadius).toBe('999px');
  });

  it('XS、XXS 全圓角時左右內距 8px；上下不在這裡改', () => {
    for (const size of ['xs', 'xxs']) {
      const rule = ruleFor(`.ds-label .label--round.label--${size}`);
      expect(rule, `沒有 .label--round.label--${size} 的規則`).toBeDefined();
      expect(rule!.style.paddingLeft).toBe('8px');
      expect(rule!.style.paddingRight).toBe('8px');
      expect(rule!.style.paddingTop).toBe('');
    }
  });

  it('方角的 XS、XXS 照舊左右 4px（全圓角規則寫在尺寸後面，蓋得過）', () => {
    const all = rules();
    const xs = all.findIndex((r) => r.selectorText === '.ds-label .label--xs');
    const round = all.findIndex((r) => r.selectorText.includes('.label--round.label--xs'));
    expect(all[xs].style.paddingLeft).toBe('4px');
    expect(round).toBeGreaterThan(xs);
  });
});
