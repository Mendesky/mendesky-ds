/// <reference types="vite/client" />
// 標籤共用樣式 styles/components/label.scss（給 Vue 等框架用）的全圓角。
// 規格（src/docs/components/label.ts 的外框）寫了 shape round：全圓角，XS、XXS 左右內距從 4px 加到 8px，其他尺寸不變。
// Angular 版在 label.component.scss 有同樣的規則；這裡鎖住共用樣式也有。
// 量的是真的元素套上樣式後的結果（層疊、權重、順序都算進去），不只查規則存在。
import labelCss from '../styles/components/label.scss?inline';

let sheet: CSSStyleSheet;
beforeAll(() => {
  sheet = new CSSStyleSheet();
  sheet.replaceSync(labelCss);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
});
afterAll(() => {
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
});

/** 放一個 .ds-label 裡的標籤，回傳它的實際樣式；量完拿掉 */
function look(classes: string): CSSStyleDeclaration {
  const root = document.createElement('div');
  root.className = 'ds-label';
  const label = document.createElement('div');
  label.className = `label ${classes}`;
  label.textContent = '90000001';
  root.appendChild(label);
  document.body.appendChild(root);
  const s = getComputedStyle(label);
  const copy = { borderTopLeftRadius: s.borderTopLeftRadius, borderBottomRightRadius: s.borderBottomRightRadius,
    paddingLeft: s.paddingLeft, paddingRight: s.paddingRight, paddingTop: s.paddingTop } as CSSStyleDeclaration;
  root.remove();
  return copy;
}

describe('label.scss：全圓角 shape round', () => {
  it('全圓角 999px，蓋得過 .label 的圓角 4px；沒給 shape 是 4px', () => {
    expect(look('label--s label--round').borderTopLeftRadius).toBe('999px');
    expect(look('label--s label--round').borderBottomRightRadius).toBe('999px');
    expect(look('label--s').borderTopLeftRadius).toBe('4px');
  });

  it('XS、XXS 全圓角時左右內距 8px，上下照尺寸（0）', () => {
    for (const size of ['xs', 'xxs']) {
      const s = look(`label--${size} label--round`);
      expect(s.paddingLeft, size).toBe('8px');
      expect(s.paddingRight, size).toBe('8px');
      expect(s.paddingTop, size).toBe('0px');
    }
  });

  it('方角的 XS、XXS 照舊左右 4px；全圓角的 S、M 維持 8px、L 維持 12px', () => {
    for (const size of ['xs', 'xxs']) expect(look(`label--${size}`).paddingLeft, size).toBe('4px');
    expect(look('label--s label--round').paddingLeft).toBe('8px');
    expect(look('label--m label--round').paddingLeft).toBe('8px');
    expect(look('label--l label--round').paddingLeft).toBe('12px');
  });
});
