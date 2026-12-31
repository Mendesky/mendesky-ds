export const labelSpec = {
    id: 'label',
    name: 'Label',
    group: '展示元件',
    when: '狀態、分類標籤。禁止用 div 自刻 badge。Badge 只放文字，不加 icon。**放在 ghost 按鈕裡用 White（白底灰框），不用 GreyOutline**：GreyOutline 是透明底，滑過時灰字疊在深灰底上看不清。藍、綠、紅底的按鈕（filled primary、success、danger）裡也用 White，透明底的灰字疊在深色底上看不清；灰底按鈕（filled neutral）裡透明底的標籤會自動變白字。**放在 #menu-item 裡用 LightWhite**：選項滑過、按下或選中時底色變深，LightWhite 的字會自動變成淺色，不用自己寫樣式。**Purple / GreenOutline** 用來區分兩種類別（例如「推薦」與「精選」）；GreenOutline 的字重 600 由這一格提供，呼叫端不要自己補 CSS。**Grey80** 是深一階的灰（Color/Grey/80，#686868）：要灰色實心底配白字時用它，白字對比 5.57:1。Grey70（#7d7d7d）配白字只有 4.12:1，不到一般文字要的 4.5:1，小字讀起來吃力。**Salmon90** 是深一階的鮭魚色（Color/Salmon/90）：同一個畫面上已經有 Salmon、又要再表示另一種意思時用它，兩者靠深淺分開。KanbanDraft/Opened/DealClosed/Archiving/Archived 五色為 CornflowerBlue 漸層（淺→深對應流程階段），SSOT 來自 Figma 17248:269232（看板列表的 status pill 專用）。**text 綁使用者自由輸入的欄位時必須明示 wrap 設為 true（折行）或 truncate 設為 true 並加 tooltip（省略），不可留預設 nowrap** — 預設 nowrap 讓 min-content ＝ 整串寬、chip 在 flex 容器內不可收縮，長值會撐破容器或被祖先 overflow:hidden 靜默裁掉。',
    notes: [
        '透明底的三種（LightWhite、Transparent、GreyOutline）字和圖示的顏色來自 `--text/body-light`（LightWhite）或 `--text/body`（另外兩種），放在會換這些變數的外層裡會跟著變色，例如 #menu-item、#result-list 的列、#action-menu 裡的 ghost 按鈕滑過時變白；深色模式選中的 #menu-item 是淺藍底，這時變成深藍。其他顏色有自己的底色，標籤在自己身上把 `--text/body`、`--text/title`、`--text/body-light` 三個變數還原，字色固定跟自己的底配，外層怎麼換都不變，不會變成白底白字。代價是頁面在外層改寫這三個變數，對有底色的標籤也不生效。',
    ],
    anatomy: [
        { name: '外框', description: '圓角 4 px 的小框，底色和框線由 `color` 決定。內距看 `size`，L 最大，XS 和 XXS 最小；XXS 的字另外縮成 12 px 中粗，是放在欄位標題旁邊那種小標記的尺寸。`shape` 設成 round 時是全圓角（膠囊形），左右內距至少 8 px，字不會貼到圓弧：XS、XXS 從 4 px 加到 8 px，其他尺寸不變。全圓角給一行的短標籤用：設了 `wrap` 折成三行以上時，第一行和最後一行的字會壓到圓弧，會折行的標籤用 default。' },
        { name: '左側圖示', description: '16 px。開 `showLeftIcon` 顯示內建的打勾；給了 `leftIconName` 就改畫那個圖示，不用另外開 `showLeftIcon`。顏色跟著文字走。' },
        { name: '編號', description: '開 `showNumberedList` 才有，是文字前面一個 16 px 的小圓，裡面固定寫「01」。一般是深灰圓白字，不跟底色混色。Salmon90、Grey80、Error、Purple、KanbanArchiving、KanbanArchived 反白：圓形用標籤的字色，數字用標籤的底色。透明底的三種（LightWhite、Transparent、GreyOutline）放在有底色的列上時也反白，例如 #menu-item、#result-list 的列滑過時：圓形用那一列的字色，數字用那一列的底色。自己做有底色的列時，要同時設 `--label-dot-bg`（圓形）和 `--label-dot-text`（數字）兩個 CSS 變數，編號才會反白。Grey16、Grey25 在深色模式時，圓形改用標籤的淺色字、數字是深色，目前只有 Angular 版這樣畫。其他實心彩色的標籤維持深灰圓，數字清楚，但圓形跟底色接近，不明顯。這套畫法的共用樣式從本體 v0.23.3 起才有；Angular v0.31.0（含）以前的版本和 Vue 版還是舊的畫法：一律深灰圓，淺色時會跟底色混色，深色底上的數字讀不清。' },
        { name: '文字', description: '`text` 的內容，預設是「Label」。文字色跟著 `color` 一起決定，不用自己設。' },
        { name: '右側圖示', description: '開 `showRightIcon` 才有，是三個點的圖示，顏色跟著文字走。' },
    ],
    states: [
        { name: '單行', description: '預設的樣子。文字不換行，整串文字多長，標籤就多寬。標籤不能點，沒有滑過或停用的樣子。' },
        { name: '換行', description: '設了 `wrap`。標籤最寬到外層的寬度，放不下的字換到下一行。' },
        { name: '截斷', description: '設了 `truncate`。標籤最寬到外層的寬度，放不下的字變成「…」。' },
    ],
    a11y: {
        screenReader: [
            '念出 `text`，不會說這是一個標籤，也不念顏色。有編號時，「01」也會念出來。',
            '用 `leftIconName` 放的圖示不念。內建的打勾（`showLeftIcon`）和三個點（`showRightIcon`）沒有標成不念，也沒有名稱，報讀軟體會不會把它們念成一張圖，要看瀏覽器和報讀軟體。',
            '文字被截斷時，報讀軟體還是會念出完整的文字，看畫面的人卻只看得到「…」。',
        ],
        aria: ['外框和文字都是沒有語意的元素，沒有 `role`，也沒有任何 `aria-*` 屬性。'],
    },
    dos: [
        { text: '`text` 放的是使用者自己輸入的內容時，記得設 `wrap` 或 `truncate`。不設的話標籤會照著整串文字撐寬，長一點就把外層撐破，或被外層裁掉一截。用 `truncate` 的話，再配一個能看到全文的提示。' },
    ],
    donts: [
        { text: '只靠顏色表達意思，例如紅色代表有問題、綠色代表沒問題，文字卻都寫「狀態」。報讀軟體不念顏色，分不清紅綠的人也看不出差別，文字本身就要說得出是哪一種。' },
        { text: '打開 `showNumberedList` 想顯示序號。小圓裡固定寫「01」，元件沒有屬性可以改這個數字。' },
    ],
    customTables: [],
};
