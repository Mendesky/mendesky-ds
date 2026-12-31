import type { ComponentSpec } from '../component-spec.js';

export const carouselDotSpec: ComponentSpec = {
  id: 'carousel-dot',
  name: 'Carousel Dot',
  group: '互動元件',
  when: '圖片輪播指示、kanban 分頁點。多步驟 wizard 請改用 #stepper。',
  notes: [
    {
      type: 'info',
      content: '用鍵盤移到圓點上時，點擊區外緣出現藍色焦點框，全圓角，跟圓點的形狀一致；用滑鼠點的不出現。Angular v0.31.1（含）以前是瀏覽器內建的方形外框。',
    },
  ],
  customTables: [],
};
