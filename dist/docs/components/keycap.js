export const keycapSpec = {
    id: 'keycap',
    name: 'Keycap 按鍵標示',
    group: '展示元件',
    when: '在說明文字或操作提示裡標出要按哪個鍵。按鈕上的快速鍵提示用 #button 的 `shortcut`；整頁的快速鍵清單用 #keyboard-help。',
    notes: [
        { type: 'info', content: '外觀跟 #button 的快速鍵提示同一組：透明底、框線是文字色的 30%、框高 16 px、圓角 3 px、框距 2 px。字和框線跟著周圍的文字色。' },
        { type: 'info', content: '框線是裝飾，鍵名靠文字辨認，所以周圍的文字色對底色要有 4.5:1。' },
        { type: 'info', content: '元件只顯示按鍵，不會綁定快速鍵。' },
    ],
    customTables: [
        {
            title: '依鍵盤換鍵名',
            columns: ['寫法', 'Mac', '其他', '報讀（Mac）', '報讀（其他）'],
            rows: [
                ['Mod、⌘', '⌘', 'Ctrl', 'Command', 'Control'],
                ['Ctrl、⌃', '⌃', 'Ctrl', 'Control', 'Control'],
                ['Alt、⌥', '⌥', 'Alt', 'Option', 'Alt'],
                ['Shift、⇧', '⇧', 'Shift', 'Shift', 'Shift'],
            ],
        },
    ],
    anatomy: [
        { name: '鍵帽', description: '一個鍵一個框，寬度跟著字，最窄 16 px。一組要一起按的鍵並排，中間不寫加號。' },
    ],
    a11y: {
        focus: ['拿不到焦點，也不能點。'],
        screenReader: ['念按鍵的名稱，不念符號：⌘ 念「Command」，↑ 念「向上鍵」。'],
        aria: ['框是 `aria-hidden="true"` 的 `<kbd>`，旁邊另放一段視覺隱藏的按鍵名稱。'],
    },
    dos: [
        { text: '跨平台的組合鍵寫 Mod。Mac 顯示 ⌘，其他顯示 Ctrl。', story: 'platforms' },
        { text: '鍵帽旁邊寫出按了會怎樣。', story: 'with-text' },
    ],
    donts: [
        { text: '在觸控裝置上顯示按鍵提示。手機和平板多半沒有鍵盤，外層要把整段提示藏起來。' },
    ],
};
