import type { ComponentSpec } from '../component-spec.js';

export const radioChipSpec: ComponentSpec = {
  id: 'radio-chip',
  name: 'Radio Chip',
  group: '互動元件',
  when: '篩選條件單選、可取消的選項。',
  notes: [
    {
      type: 'info',
      content: '#radio-chip 實作單選語意：點擊後 selected → true，不支援自身再次點擊取消（Radio 語意）。若需取消選中，showCancel 設為 true，並監聽 cancelClick 事件由父元件清空整個群組的選中值。',
    },
    {
      type: 'info',
      content: '**取消鈕的鍵盤焦點**：貼著圓形的取消鈕畫一圈框，顏色跟晶片的字一樣是白色，因為選中的晶片是深灰底，藍框看不清楚。白框對 #7d7d7d 4.12:1，晶片滑過變 #535353 時 7.69:1。Angular v0.32.0（含）以前是瀏覽器內建的外框。',
    },
    {
      type: 'info',
      content: '**鍵盤焦點**：標籤外圍一圈 2px 的藍色焦點框，距離 2px；用滑鼠點不會出現。淺色模式是深一階的藍（calmblue/70 #2980ab）：對白 4.40:1、對頁面底 #eef1f5 3.89:1；深色模式用一般的焦點框藍 #4fbaef。Angular v0.32.0（含）以前是淺藍 #79d1fc，對白只有 1.70:1。',
    },
  ],
  customTables: [],
};
