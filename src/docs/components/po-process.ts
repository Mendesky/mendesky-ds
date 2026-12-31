import type { ComponentSpec } from '../component-spec.js';

export const poProcessSpec: ComponentSpec = {
  id: 'po-process',
  name: 'Po Process',
  group: '展示元件',
  when: '採購/流程節點狀態顯示。',
  notes: [
    {
      type: 'info',
      content: '採購訂單流程元件，顯示 PO 審核狀態步驟條。Props 與狀態定義待業務確認後補充。',
    },
    {
      type: 'info',
      content: '深色模式：處理中是 `--surface/card` 底配 `--text/body` 字（8.48:1）；成功、失敗的綠底、紅底白字跟淺色一樣。這一頁寫的深色模式樣式，Angular v0.31.1（含）以前的版本還沒有全部做好。',
    },
  ],
  customTables: [],
};
