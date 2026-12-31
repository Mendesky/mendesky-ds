import type { ComponentSpec } from '../component-spec.js';

export const stepperSpec: ComponentSpec = {
  id: 'stepper',
  name: 'Stepper',
  group: '互動元件',
  when: 'horizontal：多步驟 Wizard 進度指示。nav：Modal 左側多層導覽面板。',
  notes: [
    {
      type: 'info',
      content: '深色模式：橫向的完成是亮綠字（`--text/success`）、目前是藍底深字、還沒做是 `--text/body-light`。左側導覽目前那一項是 `--button/neutral-darker-hover`（#6c7683）底白字，滑過、按下底色不變，裡面加白線（1px、2px）：再深一階會跟頁面黏在一起。這一頁寫的深色模式樣式，Angular v0.31.1（含）以前的版本還沒有全部做好。',
    },
    {
      type: 'info',
      content: '用鍵盤移到可以點的步驟時，外圍出現藍色焦點框，用滑鼠點的不出現。焦點框有圓角：橫向完成的步驟 4px（Angular v0.31.1（含）以前是直角），左側導覽跟著膠囊。左側導覽的子項目，焦點框畫在項目裡面，淺色模式用深一階的藍（calmblue/70 #2980ab），滑過變淺灰時還有 3.56:1；按住時底是深灰，改成白框；Angular v0.31.1（含）以前畫在外面，右邊會被切掉。',
    },
  ],
  customTables: [],
};
