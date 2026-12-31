export const channelIconSpec = {
    id: 'channel-icon',
    name: 'Channel Icon 通路圖示',
    group: '展示元件',
    when: '在表格和清單裡，用一個小色塊表示某個聯絡管道（LINE、Email）能不能用。只要圖形、不分有沒有時，用 #icon；要能點時，把它放進按鈕，或改用 #icon-btn。',
    notes: [
        { type: 'warn', content: '「沒有」和「未設定」長得一樣，只有 `label` 的文字不同。使用者需要分辨這兩種時，打開 `showLabel`。' },
        { type: 'warn', content: 'LINE 的標誌改了顏色，也放在色塊上，不符合 LINE 的標誌規範（https://line.me/en/logo）。規範要求原樣使用，電腦上至少 20 px、手機上至少 40 px，沒有寫內部系統可以例外。所以只用在內部系統，對外的頁面用 LINE 官方提供的標誌檔。' },
        { type: 'info', content: '`label` 一定要給，把管道和狀態都寫進去，例如「LINE：未設定」。沒有顯示在畫面上時，報讀軟體照樣會念。' },
        { type: 'info', content: '灰色不是停用。它在說「這個管道沒有」，是要讓人看懂的資訊，所以圖形對底色要有 3:1（WCAG 1.4.11），不要改成更淺的灰。' },
        { type: 'info', content: '深色模式：「有」跟淺色一樣；「沒有」和「未設定」是深灰底配淺灰圖形，數值見下面的表。這一頁寫的深色模式樣式，Angular v0.31.1（含）以前的版本還沒有全部做好。' },
    ],
    customTables: [
        {
            title: '狀態',
            columns: ['state', '意思', '底色', '圖形', '圖形對底色', '深色模式'],
            rows: [
                ['on', '有', 'Color/Green/80 #5a8c2c', '白 #ffffff', '4.02', '跟淺色相同'],
                ['off', '沒有', 'Color/Grey/20 #e7e7e7', 'Color/Grey/70 #7d7d7d', '3.33', '`--surface/strong`（#2d343e）底，`--text/body`（#b3bac5）圖形，6.43'],
                ['unset', '未設定', '跟 off 相同', '跟 off 相同', '3.33', '跟 off 相同'],
            ],
        },
        {
            title: '管道',
            columns: ['channel', '圖形'],
            rows: [
                ['line', '圖示登錄表的 `Line`'],
                ['email', '圖示登錄表的 `Email`'],
            ],
        },
    ],
    anatomy: [
        { name: '色塊', description: '用 `size` 設定寬高：16、20、24、32、36、48 px，預設 20 px。沒有 12 px，因為 LINE 圖形裡的字會糊掉。' },
        { name: '圖形', description: '寬度是色塊的四分之三，放在正中間。LINE 圖形裡的字在一般螢幕要到 24 px 才讀得清楚，更小時靠外形辨認。' },
        { name: '文字', description: '`label` 的內容。設了 `showLabel` 才顯示在色塊右邊，字級和顏色跟著周圍的文字。' },
    ],
    a11y: {
        focus: ['拿不到焦點，也不能點。需要操作時，把它放進按鈕或連結裡。'],
        screenReader: ['念出 `label`，不念圖形和顏色。', '`label` 顯示在畫面上時也只念一次。'],
        aria: [
            '色塊是 `aria-hidden="true"`，`label` 是一段普通文字，沒顯示時用視覺隱藏的方式留著。',
            '強制色彩模式下，「有」是系統文字色的實心色塊，圖形用底色；「沒有」和「未設定」是只有外框的色塊，圖形照樣畫出來，用系統文字色。有沒有、哪一個管道都分得出來。',
        ],
    },
    dos: [
        { text: '同一個位置固定放同樣的管道、同樣的順序，沒有的也畫出來。使用者掃過一整欄時，才看得出誰缺了哪一個。', story: 'list' },
    ],
    donts: [
        { text: '旁邊另外寫一段跟 `label` 一樣的文字。報讀軟體會念兩次，改成打開 `showLabel`。' },
        { text: '用灰色表示傳送失敗或正在傳送。那是作業的狀態，用 #status-dot。' },
    ],
};
