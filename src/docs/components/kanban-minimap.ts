import type { ComponentSpec } from '../component-spec.js';

export const kanbanMinimapSpec: ComponentSpec = {
  id: 'kanban-minimap',
  name: 'Kanban Minimap',
  group: '展示元件',
  when: 'Kanban 欄位縮略導覽。',
  notes: [
    {
      type: 'info',
      content: '深色模式：外框是 `--border/control`（對頁面 4.04:1），目前看到的範圍是 `--button/action` 的框（6.05:1）。欄和卡片用深灰，只表示位置，不用讀內容。這一頁寫的深色模式樣式，Angular v0.31.1（含）以前的版本還沒有全部做好。',
    },
  ],
  customTables: [],
};
