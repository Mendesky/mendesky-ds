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
  ],
  customTables: [],
};
