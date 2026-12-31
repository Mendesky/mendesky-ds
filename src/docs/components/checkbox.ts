import type { ComponentSpec } from '../component-spec.js';

export const checkboxSpec: ComponentSpec = {
  id: 'checkbox',
  name: 'Checkbox',
  group: '互動元件',
  when: '單純的勾選框，三態：沒有／全有／部分。「部分」用在「一組裡選了一些」的地方（例：權限清單的分類列）。要「勾選框＋文字」的可點按鈕、只需兩態時，改用 #check-chip。',
  notes: [
    { type: 'info', content: '點擊後元件會先自己清掉 indeterminate，之後以呼叫端傳入的值為準。' },
    { type: 'info', content: '打勾的顏色有兩種，用 `tone` 選。綠色（`success`，預設）給表單和「完成」；中性灰（`neutral`）給表格、清單裡「選取這一列」，選取不是完成。權限清單這種「勾了就是設定值」的算表單，用綠色。同一張表格的全選框和每一列用同一種。Angular v0.31.0（含）以前的版本和 Vue 版還沒有這個屬性，一律是綠色。' },
    { type: 'warn', content: '不要放在藍底的列上，例如 #result-list、#menu-item 滑過時的底（#287ea9）。中性灰在上面只有 1.70:1（深色 2.85:1），綠色只有 1.12:1（深色 2.43:1），都不到 3:1。' },
    { type: 'info', content: '色值：沒有打勾一律是 `--text/body`；全有、部分在綠色時是 `--text/success`、中性灰時是 `--text/secondary`，深淺色都適用。兩種只差顏色，狀態靠圖形分辨：空框、打勾、橫線。' },
    { type: 'info', content: '淺色的綠不用 Color/Green/70（#74ae3e），因為挖空的勾透出白底時，只有 2.67:1，達不到 WCAG 1.4.11 的 3:1。' },
    { type: 'info', content: '圖示與 #check-chip 共用同一組 registry：CheckBox／CheckBoxOn／CheckBoxMixed。' },
    { type: 'info', content: '放進「整組只停一次 Tab」的表格或工具列時，把 `tabIndex` 設成 -1，由外層管理焦點。設了之後 Tab 停不到它，外層一定要提供別的鍵盤走法。Vue 版還沒有這個屬性。' },
    {
      type: 'info',
      content: '**鍵盤焦點**：勾選框外圍一圈 2px 的藍色焦點框，距離 2px；用滑鼠點不會出現。淺色模式是深一階的藍（calmblue/70 #2980ab）：對白 4.40:1、對頁面底 #eef1f5 3.89:1；深色模式用一般的焦點框藍 #4fbaef。Angular v0.32.0（含）以前是淺藍 #79d1fc，對白只有 1.70:1。Vue 版的顏色跟著本體的共用樣式，更新本體後才會變。',
    },
  ],
};
