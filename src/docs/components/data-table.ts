import type { ComponentSpec } from '../component-spec.js';

export const dataTableSpec: ComponentSpec = {
  id: 'data-table',
  name: 'Data Table 資料表格',
  group: '展示元件',
  when: '要一列一列比較好幾個欄位，或要照某一欄排序時用。只是列出名稱讓人挑一筆，用 #result-list。目前的版本只能看和排序；在格子裡編輯、選取整列、批次操作還沒有。',
  notes: [
    { type: 'info', content: '元件不會自己排序或篩選。點了欄名會送出新的排序，頁面排好再把資料傳回來。' },
    { type: 'info', content: '左右捲動只發生在表格裡，頁面不會跟著橫捲。表頭固定在上方，第一欄固定在左側；第一欄佔掉表格一半以上的寬度時不固定，不然窄畫面看不到其他欄。' },
    { type: 'info', content: '外層有固定高度時，表格會縮到放得下，在裡面捲動；內容夠高時最矮留 16rem。' },
    { type: 'info', content: '群組表頭把同一組的欄放在一起，中間不要插別的欄，不然會拆成兩段。第一欄不能放進群組。' },
    { type: 'warn', content: '可以排序的欄平常看不到圖示，滑過或鍵盤停到才出現。使用者一定要知道能排序時，一開始就先排好某一欄，讓方向圖示露出來。' },
  ],
  customTables: [
    {
      title: '列高',
      columns: ['density', '高度', '適合'],
      rows: [
        ['S', '36 px，觸控裝置 44 px', '欄位很多、一次要看很多列'],
        ['M', '44 px', '一般清單，預設'],
        ['L', '52 px', '每格都有第二行'],
      ],
    },
    {
      title: '文字顏色',
      columns: ['tone', '顏色', '對白底', '對滑過的底色 #f1f3f5'],
      rows: [
        ['default', 'Color/Grey/90 #535353', '7.69', '6.92'],
        ['muted', 'Text/Body #686868', '5.57', '5.01'],
        ['info', 'Color/CalmBlue/80 #1a6489', '6.46', '5.81'],
        ['warning', 'Color/Gold/90 #755c2c', '6.32', '5.68'],
        ['error', 'Color/Red/90 #a53b3b', '6.35', '5.71'],
      ],
    },
  ],
  anatomy: [
    { name: '群組表頭', description: '橫跨好幾欄的上層表頭。有設定才出現。' },
    { name: '欄名', description: '不會被截斷。有指定換行的地方時，放不下就在那裡換成兩行。' },
    { name: '格子', description: '第一行是內容，前面可以放 #status-dot；第二行放補充，字比較小。欄位設了最大寬度時，放不下的字用刪節號，滑過或鍵盤停到就看得到全文。' },
    { name: '右緣漸淡', description: '右邊還有欄位沒露出來時出現，捲到底就消失。' },
    { name: '圖例', description: '在表格下方，列出每種狀態點的意思。' },
  ],
  states: [
    { name: '滑過', description: '整列變成淺灰底，固定的第一欄也一起變。' },
    { name: '載入中', description: '表頭留著，內容換成骨架，欄寬跟著欄位設定。' },
    { name: '沒有資料', description: '表頭留著，下面是 #empty-state，可以放「清除條件」這類按鈕。' },
    { name: '載入失敗', description: '表頭留著，下面是 #empty-state 的錯誤版本。有接重試事件才出現重試按鈕。' },
  ],
  a11y: {
    keyboard: [
      '按 Tab 依序停到可以排序的欄名、被截斷的文字和格子裡的按鈕。按 Enter 或空白鍵排序。',
      '表格捲得動時，Tab 會先停在表格外框，再用方向鍵捲動。',
    ],
    focus: ['排序後焦點留在同一個欄名上。', '焦點在表格外框時，外框內側出現 2px 焦點框。'],
    screenReader: [
      '念出表格的名稱、欄名和第一欄的內容，聽得出現在在哪一列。',
      '載入中念「載入中」，載入完念筆數。沒有資料時念說明文字。',
      '只有狀態點、沒有文字的格子，要給報讀用的說明。',
    ],
    motion: ['骨架有閃動效果，使用者設了「減少動態」時不動。'],
    touch: ['觸控裝置上，每一列至少 44 px 高。'],
    aria: [
      '用原生 `<table>`；欄名是 `<th scope="col">`，第一欄是 `<th scope="row">`，群組是 `<th scope="colgroup">`。',
      '可以排序的欄名帶 aria-sort，方向不會在按鈕名稱裡重複念。',
      '捲得動時，外框帶 role="region"、tabindex="0" 和名稱；不用捲動時這三個都拿掉。',
    ],
  },
  dos: [
    { text: '數字靠右，並且第一次點就從大排到小。', story: 'default' },
    { text: '欄位很多時用群組表頭分段，並在下方放圖例。', story: 'bands' },
    { text: '篩選到沒有結果時，直接在空白處放「清除條件」。', story: 'empty' },
  ],
  donts: [
    { text: '載入中把整張表換成轉圈圈。表頭不見了，資料回來時畫面會跳一下。' },
    { text: '只用紅字表示有問題。旁邊要有文字或狀態點。' },
    { text: '格子只放圖示，卻沒有圖例。形狀分得出來，但使用者不知道代表什麼。' },
    { text: '用它排版。單筆資料的「標籤：值」不是表格。' },
  ],
};
