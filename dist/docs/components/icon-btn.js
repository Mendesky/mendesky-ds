export const iconBtnSpec = {
    id: 'icon-btn',
    name: 'Icon Button',
    group: '互動元件',
    when: '工具列、表格操作、純圖示互動。禁止用 div 包 icon 模擬按鈕。',
    notes: [
        {
            type: 'info',
            content: '（2026-04 更新）tooltip 已綁在外層 wrapper div 而非 button 本身，disabled 狀態下 tooltip 仍正常顯示。內部使用 #tooltip-directive（portal 模式）。',
        },
        {
            type: 'info',
            content: '支援 :focus-visible focus ring（使用 `--focus-ring-*` tokens），僅鍵盤操作時顯示。',
        },
        {
            type: 'info',
            content: '拿來打開選單時（例如 More），跟 #button 一樣設 `ariaHaspopup` 和 `ariaExpanded`，報讀軟體才知道它會打開選單、選單現在開著沒有。這兩個屬性落在裡面那顆按鈕上，Safari 關閉選單後也是靠這兩個屬性一起認出觸發鈕，少一個就認不出來。細節見 #action-menu 的無障礙說明。',
        },
        {
            type: 'info',
            content: '按下去要等結果時（例如等後端產生 PDF），打開 `loading`，不要自己把轉圈放進按鈕。載入中時 #spinner 取代圖示，大小跟著 `size`：12 用 12 px；16- 與 16 用 16 px；24 與 32 用 24 px；36 與 48 用 36 px。放進按鈕的圖示比這個小時，用 `loadingSize` 指定轉圈大小，轉圈才不會比原本的圖示大。',
        },
        {
            type: 'info',
            content: '頁面上主要的新增入口（例如頁首的新增鈕）用實心主色：propClass 設為 PrimaryFilled，深藍底配白色圖示、圓角方形，size 搭配 12（圖示 12 px，按鈕 24×24）。顏色跟 #button 的主要按鈕（filled primary）一樣：平常 #1a6489（6.51:1），滑過變淺成 #287ea9（4.52:1），按下變深成 #0f4a67（9.56:1）。沒有元件可用的地方（例如空狀態裡的 [+]）用全域 class `.app-action-cta-btn`，外觀相同。它只有圖示，一律要設 `ariaLabel`，用滑過時提示的同一句話，報讀軟體才念得出這顆按鈕要做什麼。',
        },
        { type: 'info', content: '放進「整組只停一次 Tab」的表格或工具列時，把 `tabIndex` 設成 -1，由外層管理焦點。設了之後 Tab 停不到它，外層一定要提供別的鍵盤走法。' },
    ],
    anatomy: [
        { name: '外框', description: '按鈕本身。大部分外觀是圓形；Block、Block-Transparent、PrimaryFilled 是 4 px 圓角的方形。大小跟著 `size`：12 是 24 px、16- 是 20 px、16 是 32 px（CardBtn 是 28 px）、24 是 44 px、32 是 60 px、36 是 68 px、48 是 88 px。Block 和 Block-Transparent 不固定大小，貼著圖示。' },
        { name: '圖示', description: '放進按鈕的 #icon，圖示區是 `size` 的 px 見方。圖示的顏色跟著按鈕的文字色，滑過、按下時按鈕換色，圖示跟著換。' },
        { name: '轉圈', description: '設了 `loading` 才有，取代圖示。大小跟著 `size`，見注意事項裡載入中那一則。' },
        { name: '提示', description: '設了 `tooltip` 或 `shortcutHint` 才有。滑鼠停在按鈕上、或用鍵盤移到按鈕上，0.3 秒後出現，預設在按鈕上方。兩個都設時，`shortcutHint` 放在括號裡接在後面，例如「新增（N）」；只設 `shortcutHint` 時只顯示它。' },
    ],
    states: [
        { name: '滑過、按下', description: '各外觀滑過、按下會換底色或圖示色。PrimaryFilled 滑過時底色變淺成 #287ea9、按下變深成 #0f4a67，圖示一直是白色，不用透明度淡化。' },
        { name: '啟用', description: '設了 `active`。Normal、CardBtnPdSmall 變成綠底白色圖示；其他外觀設了也不會變色。' },
        { name: '停用', description: '設了 `disabled`。整顆淡成一半（PrimaryFilled 淡到 40%），滑鼠移上去是禁止的游標，點了沒反應，滑過也不變色。' },
        { name: '載入中', description: '設了 `loading`，#spinner 取代圖示。按鈕不會變淡：停用時整顆按鈕淡成一半，轉圈的對比會掉到 3:1 以下。點了沒反應，點擊也不會傳到外層；滑過不變色。tooltip 照常顯示，可以把它改成「產生 PDF 中…」這類說明；tooltip 打開時換字，畫面上的 tooltip 會跟著換。' },
    ],
    a11y: {
        keyboard: ['用鍵盤叫出的提示看得到時按 Esc，只收起提示，焦點留在按鈕上，這一下不往外傳，外層的對話框不會跟著關；再按一次 Esc 才照常傳出去。滑過出現的提示不攔：Esc 收起提示，同一下也傳出去（用滑鼠點開浮層後焦點留在按鈕上，第一次 Esc 照常關浮層）。寫在 #action-menu 內容裡的圖示按鈕（同一個範本裡，包在區塊或迴圈裡也算；例如文字顏色的色票）例外：Esc 照選單直接關，跟 #menu-item 一樣。', '按 Enter 或空白鍵按下按鈕，提示就收起，焦點留在按鈕上；要移開再回來才會再出現。按下去打開的浮層沒把焦點搬進去時，提示才不會浮在上面、吃掉關浮層的 Esc。按下後提示的字變了（換成「產生 PDF 中…」「已複製」），照焦點顯示新的字。', '載入中按 Enter 或空白鍵不會觸發。載入中按下的那一下（keydown）不會傳到外層，放開（keyup）照樣會傳到外層。載入中按下、載入結束才放開的 Enter 或空白鍵，連發和放開都不會再觸發一次，但照樣會傳到外層。'],
        focus: [
            '載入中焦點留在按鈕上。如果改用停用，焦點所在的按鈕一停用，焦點就會掉到頁面最上面，鍵盤使用者要從頭找回來。',
            '用鍵盤移到按鈕上，提示會出現，焦點離開才收起；滑鼠經過再移開不會收起。停用的按鈕 Tab 會跳過，所以只有滑過才看得到；載入中的按鈕 Tab 停得到，提示照常出現。焦點在按鈕上時按鈕被停用，提示跟著收起。同一時間只有一個提示：鍵盤叫出的提示開著時滑過另一顆，前一個收起。觸控裝置（手機、平板；平板接了鍵盤、觸控板也算）不顯示提示。',
            '用滑鼠點了按鈕，提示不會因為按鈕拿到焦點而出現（滑鼠還停在上面時照滑過出現，移開就收起）。焦點被程式移回按鈕時看最後一次操作：用 Esc 或 Enter 關掉選單、焦點回到按鈕，提示會出現；用滑鼠點選項關掉選單，不會出現。切到別的視窗、分頁再切回來，焦點回到按鈕時照切走前的狀態：切走前看得到才再出現，用滑鼠點過、按下收起的都不會跳出來。切視窗、切分頁時按的 Cmd、Option、Ctrl（含 Ctrl+Shift+Tab 這類帶 Shift 的組合）不算改用鍵盤。',
        ],
        screenReader: [
            '載入中會念出按鈕名稱，再念「忙碌中」「無法使用」。轉圈是裝飾用，不另外念。',
            '要讓報讀軟體念出在等什麼，設 `loadingLabel`（例如「產生 PDF 中…」）。載入中時這段文字會主動念出來；載入結束就清空。只改 tooltip 不夠：tooltip 換字不會被念出來，報讀軟體也不會把 tooltip 當成按鈕的說明。',
        ],
        motion: ['載入轉圈跟 #spinner 一樣：0.8 秒轉一圈；使用者在系統裡開了「減少動態」，改成 2.4 秒轉一圈。'],
        aria: ['載入中時內層按鈕加 `aria-busy="true"` 與 `aria-disabled="true"`，不加原生 `disabled`，焦點才留得住。同時設了 `disabled` 時，以 `disabled` 為準。', '設了 `loadingLabel` 才在按鈕外面放一個 `role="status"` 區域，視覺上隱藏；沒設就不放。放了之後區域一直留著，載入中填字、結束清空，內容改變時報讀軟體才會念。放在按鈕裡面不行：按鈕裡的內容只會被當成按鈕名稱，不會被當成狀態念出。'],
    },
    dos: [
        { text: '可以切換開和關的按鈕（例如粗體）設 `toggle`，報讀軟體才會念出它現在按下了沒；只設 `active` 只有顏色變。外觀要選 Normal 或 CardBtnPdSmall：只有這兩種設了 `active` 會變色，其他外觀開和關看起來一樣。' },
    ],
    donts: [
        { text: '只設 `tooltip`，沒設 `ariaLabel`。tooltip 不會變成按鈕的名稱，圖示本身也不念，按鈕就沒有名稱，報讀軟體念不出它要做什麼。tooltip 只給看得到畫面的人看，滑過或用鍵盤移到時才出現。兩個都設，用同一句話。' },
    ],
    customTables: [],
};
