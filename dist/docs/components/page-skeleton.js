export const pageSkeletonSpec = {
    id: 'page-skeleton',
    name: 'Page Skeleton',
    group: '展示元件',
    when: '頁面或頁面裡的一大塊還在載入時的佔位符。用 `variant` 選跟載入完的畫面同一種版型。表格用 #data-table 時不用另外放，把它的 `state` 設成 loading 就會留著表頭、內容換成骨架。不管整頁還是一小段說明，已經知道版面長什麼樣就用骨架。使用者按了按鈕在等結果、又不知道要等多久時，用 #spinner。',
    notes: [
        {
            type: 'info',
            content: '頁面資料載入前的 shimmer 佔位動畫，防止 layout shift。版型和列數選得越接近載入完的樣子，內容出現時畫面越不會跳。',
        },
        {
            type: 'info',
            content: '報讀軟體不念骨架裡的方塊。元件外層自動帶 `aria-busy="true"`，不用自己加；它不會念出「載入中」，要念的話由頁面自己放一段狀態文字。',
        },
    ],
    customTables: [
        {
            title: '版型（variant）',
            columns: ['值', '畫什麼', '用在', '沒給 rows 時'],
            rows: [
                ['board（預設）', '上方工具列加並排的欄，欄裡是卡片', '整頁看板', '固定，不看 rows'],
                ['table', '一列表頭加幾列資料', '表格', '6 列'],
                ['list', '圓形頭像加兩行文字', '人員或項目清單', '5 列'],
                ['cards', '一格一格的卡片', '卡片牆', '6 張'],
                ['text', '幾行文字，最後一行較短', '一段說明、欄位內容', '3 行'],
            ],
        },
    ],
};
