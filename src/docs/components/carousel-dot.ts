import type { ComponentSpec } from '../component-spec.js';

export const carouselDotSpec: ComponentSpec = {
  id: 'carousel-dot',
  name: 'Carousel Dot',
  group: '互動元件',
  when: '圖片輪播指示、kanban 分頁點。多步驟 wizard 請改用 #stepper。',
  notes: [
    {
      type: 'info',
      content: '用鍵盤移到圓點上時，點擊區裡面出現藍色焦點框，全圓角，跟圓點的形狀一致；畫在裡面，圓點貼著視窗的邊時才不會被切掉。用滑鼠點的不出現。圓點常放在淺灰底上，淺色模式用深一階的藍（calmblue/70 #2980ab）：對白 4.40:1、對 #F1F3F5 3.96:1；深色模式用一般的焦點框藍 #4fbaef。Angular v0.31.1（含）以前是瀏覽器內建的方形外框。',
    },
  ],
  customTables: [],
};
