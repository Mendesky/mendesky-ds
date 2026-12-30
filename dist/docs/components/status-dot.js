export const statusDotSpec = {
    id: 'status-dot',
    name: 'Status Dot 狀態點',
    group: '展示元件',
    when: '在表格、清單和圖例裡，表示一筆作業走到哪一步。形狀和顏色一起變。要用有底色的膠囊標示分類或狀態時，用 #label；標示未讀時，用 #badge。',
    notes: [
        { type: 'warn', content: '只放圖形時，附近要有圖例或文字說明意思。只寫在滑過才出現的提示框裡不算：觸控裝置上看不到。' },
        { type: 'info', content: '`label` 一定要給。沒有顯示在畫面上時，報讀軟體照樣會念。' },
        { type: 'info', content: '「需注意」在 12、16 px 不畫驚嘆號。這麼小的時候，驚嘆號會蓋掉黃色，遠看就跟「失敗」的紅色不好分。' },
        { type: 'info', content: '顏色對白底、對選取列的淡藍底 #eef9ff 都至少 3:1（WCAG 1.4.11）。「需注意」的黃色不夠，由外框達到。不要改用更淺的灰或藍。' },
    ],
    customTables: [
        {
            title: '狀態',
            columns: ['status', '意思', '形狀', '顏色', '對白底', '對選取列底色'],
            rows: [
                ['done', '完成', '實心圓加勾', 'Color/Green/80 #5a8c2c', '4.02', '3.76'],
                ['part', '部分完成', '半圓', 'Color/CalmBlue/75 #287ea9', '4.52', '4.22'],
                ['empty', '未完成', '虛線空心圓', 'Color/Grey/80 #686868', '5.57', '5.21'],
                ['warn', '需注意', '黃色三角形加外框，24 px 以上加驚嘆號', '外框 Color/Gold/80 #92753c，底 Color/Yellow/50 #ffc21a', '4.35（外框）', '4.06（外框）'],
                ['fail', '失敗', '圓加 ✕', 'Color/Red/90 #a53b3b', '6.39', '5.97'],
                ['na', '不適用', '橫線', 'Color/Grey/70 #7d7d7d', '4.12', '3.85'],
            ],
        },
    ],
    anatomy: [
        { name: '點', description: '用 `size` 設定寬高，選項跟 #icon 一樣：12、16、24、32、36、48 px。預設 12 px，適合放在表格和內文旁邊。跟圖示並排時，兩個用同一個 `size`。' },
        { name: '文字', description: '`label` 的內容。設了 `showLabel` 才顯示在點的右邊，字級和顏色跟著周圍的文字。' },
    ],
    a11y: {
        focus: ['拿不到焦點，也不能點。需要操作時，把它放進按鈕或連結裡。'],
        screenReader: ['念出 `label`，不念形狀和顏色。', '`label` 顯示在畫面上時也只念一次。'],
        aria: [
            '圖形是 `aria-hidden="true"`，`label` 是一段普通文字，沒顯示時用視覺隱藏的方式留著。',
            '強制色彩模式下，圖形換成系統文字色，裡面的勾、✕ 和驚嘆號換成系統底色，六種形狀仍然分得出來。',
        ],
    },
    dos: [
        { text: '在表格附近放一份圖例，讓使用者對得到每種形狀的意思。', story: 'legend' },
    ],
    donts: [
        { text: '用它表示分頁或選單裡的未讀。未讀用 #badge。' },
        { text: '旁邊另外寫一段跟 `label` 一樣的文字。報讀軟體會念兩次，改成打開 `showLabel`。' },
    ],
};
