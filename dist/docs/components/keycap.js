export const keycapSpec = {
    id: 'keycap',
    name: 'Keycap 按鍵標示',
    group: '展示元件',
    when: '在說明文字或操作提示裡標出要按哪個鍵。按鈕上的快速鍵提示用 #button 的 `shortcut`；整頁的快速鍵清單用 #keyboard-help。這兩個元件目前不會換鍵名，寫 Mod 會直接顯示「Mod」。',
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
                ['Meta', '⌘', 'Win', 'Command', 'Windows'],
                ['Enter、↵、⏎', '↵', '↵', 'Enter', 'Enter'],
                ['Esc、⎋', 'Esc', 'Esc', 'Escape', 'Escape'],
                ['⇥', '⇥', 'Tab', 'Tab', 'Tab'],
                ['⌫', '⌫', 'Backspace', 'Delete', 'Backspace'],
                ['⌦', '⌦', 'Delete', 'Forward Delete', 'Delete'],
                ['↑、↓、←、→', '照原樣', '照原樣', '向上鍵、向下鍵、向左鍵、向右鍵', '向上鍵、向下鍵、向左鍵、向右鍵'],
                ['Space', '空白鍵', '空白鍵', '空白鍵', '空白鍵'],
                ['標點，例如 ?、/、+', '照原樣', '照原樣', '名稱，例如問號、斜線、加號', '名稱，例如問號、斜線、加號'],
                ['單一英文字母', '大寫', '大寫', '大寫字母', '大寫字母'],
                ['其他，例如 F2、Home', '照原樣', '照原樣', '照原樣', '照原樣'],
            ],
        },
    ],
    anatomy: [
        { name: '鍵帽', description: '一個鍵一個框，寬度跟著字，最窄 16 px。一組要一起按的鍵並排，中間不寫加號。' },
    ],
    a11y: {
        focus: ['拿不到焦點，也不能點。'],
        screenReader: ['念按鍵的名稱，不念符號：⌘ 念「Command」，↑ 念「向上鍵」，? 念「問號」。報讀軟體預設會略過一部分標點，只給符號會聽不到。'],
        aria: ['每個框是 `<kbd>`，外面包一層 `aria-hidden="true"`；旁邊另放一段視覺隱藏的按鍵名稱。'],
    },
    dos: [
        { text: '跨平台的組合鍵寫 Mod。Mac 顯示 ⌘，其他顯示 Ctrl。', story: 'platforms' },
        { text: '鍵帽旁邊寫出按了會怎樣。', story: 'with-text' },
    ],
    donts: [
        { text: '在觸控裝置上顯示按鍵提示。手機和平板多半沒有鍵盤，外層要把整段提示藏起來。' },
    ],
};
