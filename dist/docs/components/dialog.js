export const dialogSpec = {
    id: 'dialog',
    name: 'Dialog',
    group: '浮層元件',
    when: '不可逆操作前確認（刪除、封存），或錯誤提示 alert（showCancel:false）。禁止自刻 modal 做確認。title 顏色固定使用 --text/title（#1c1c2e，深色模式是 #eef1f5），禁止 hardcode hex。Warning 只代表「紅色嚴重度」、不等於「刪除動作」：trash 圖示已與 propClass 解耦，僅真正刪除/移除實體才保留預設 Trash-Del，告知型 alert 與非刪除確認（取消封存、復原、送出、匯入）一律 confirmIcon=""。',
    notes: [],
    anatomy: [
        { name: '遮罩', description: '蓋住整個畫面，黑色 20% 加模糊，深淺模式一樣（數值見下方 Dual-Blur 表）。對話框搬到頁面最外層顯示，不會被外層 modal 蓋住。點遮罩不會關閉對話框。' },
        { name: '卡片', description: '在畫面正中，寬 320 px，圓角 10 px，白色 80% 加模糊；深色模式是不透明的 `--surface/card`（#1a1f26）。畫面太窄時左右至少各留 16 px；內容太高時卡片裡面捲動，上下至少各留 24 px。' },
        { name: '標題列', description: '左邊是 24 px 的圖示，顏色跟標題一樣：Warning 是圓圈裡一個驚嘆號（`Alert-Info`），Normal 是圓圈裡一個 i。對話框開著時換 `propClass`，圖示跟著換，位置不動。接著是 `header`，16 px、字重 500，不換行。下面一條分隔線。' },
        { name: '內容', description: '`content`，16 px，行高 22 px。只當純文字顯示，HTML 標籤會照原樣出現；字串裡的換行會照樣換行。' },
        { name: '按鈕列', description: '取消鈕在左、確認鈕在右，兩顆一樣寬。Warning 的確認鈕是紅色，左邊帶 `confirmIcon`，預設是垃圾桶；Normal 的確認鈕是藍色，沒有圖示，`confirmIcon` 不起作用。`showCancel` 設成 false 時只剩確認鈕，佔滿整列。' },
    ],
    states: [
        { name: '打開', description: '`isOpen` 設成 true。遮罩和卡片在 0.3 秒內淡入，卡片同時從下方 12 px 往上、從 96% 放大到原尺寸。' },
        { name: '關閉', description: '`isOpen` 設成 false。卡片在 0.25 秒內淡出、往下 8 px，遮罩一起淡出，結束後才從畫面移除。' },
        { name: '讀取中', description: '`loading` 設成 true，整個對話框鎖住：請求已經送出，關掉也擋不住它，只會讓畫面跟結果對不上（見 modal.dismissal 的 savingLocked）。確認鈕畫面上只剩轉圈，點擊、Enter、空白鍵都不送出 `confirm`，焦點和名稱都留著。取消鈕停用，外觀跟一般停用一樣，點擊、Enter、空白鍵都不送出 `cancel`，滑過或用鍵盤移到時顯示「處理中，完成後才能關閉」。按 Esc 也不送出 `cancel`。讀取結束後取消鈕、Esc 立刻恢復。代價是讀取中關不掉：使用端沒把 `loading` 設回 false 的話，使用者只能重新整理頁面。Vue 試做版 v0.4.0 起，取消、Esc 也一樣鎖住，有兩處不同：停用原因要點了取消鈕才顯示；確認鈕是原生停用，名稱和焦點都不留著，見無障礙。' },
    ],
    a11y: {
        keyboard: [
            'Esc 等於按取消，送出 `cancel`。讀取中不送出；讀取中按下、結束時還按著的 Esc 連發也不送，放開再按一次才送出。疊了好幾層對話框時，只有最上層回應。',
            'Tab、Shift+Tab 只在對話框裡循環，不會跑到後面的頁面。',
        ],
        focus: [
            '打開時焦點移到對話框的第一顆按鈕：有取消鈕就是取消鈕，沒有就是確認鈕。',
            '關閉後焦點回到打開前的元素。那個元素已經不在頁面上時（例如刪除確認把那一列刪掉了），焦點會掉到頁面最上面，鍵盤使用者要從頭找回來。',
            '讀取中焦點原本在確認鈕或取消鈕上的話，會留在原處，不會掉出對話框。Vue 試做版 v0.4.0：在取消鈕上的留在原處；在確認鈕上的先移到卡片，讀取結束再回到確認鈕。',
        ],
        screenReader: [
            'Angular 版的對話框沒有名稱：標題和內容都沒有連到卡片，報讀軟體進入對話框時念不出這是什麼對話框。Vue 試做版 v0.4.0 起，名稱是標題、說明是內容。',
            '讀取中確認鈕的名稱還是 `confirmText`：字收成看不見，報讀照念，轉圈不念。名稱不會主動被念出來。Vue 試做版 v0.4.0 不一樣：讀取中確認鈕裡只有轉圈，沒有名稱。',
            '要讓報讀軟體念出在等什麼，設 `loadingLabel`：讀取中念出它，讀取結束清空。沒設，讀取中不會主動念任何話。Vue 試做版 v0.4.0 還沒有 `loadingLabel`。',
            '讀取中移到取消鈕時，念出它是停用的，以及原因「處理中，完成後才能關閉」。',
            '標題列的圖示不念：驚嘆號、i 都只給眼睛看。Angular 版的 `header`、`content` 也沒連到卡片（見第一條），進入對話框時不會自動念出來，使用者要自己往下讀才聽得到。',
        ],
        aria: [
            '卡片是 role="dialog" 加 aria-modal="true"。Angular 版沒有 aria-labelledby、aria-describedby；Vue 試做版兩個都有，接到標題和內容。讀取中卡片也不加 aria-busy：確認鈕的 `loadingLabel` 在卡片裡，祖先有 aria-busy 時 Firefox 加 NVDA 不念。',
            '讀取中的取消鈕用 aria-disabled="true"，不是原生停用，所以焦點留得住；原因用 aria-describedby 接上。',
            '`loadingLabel` 原樣傳給確認鈕，跟 #button 的 `loadingLabel` 一樣：設了才在確認鈕旁放一個看不見的 `role="status"`，沒設就不放。它在卡片裡面，aria-modal 打開時報讀軟體也念得到。',
        ],
    },
    dos: [
        { text: '在 `cancel` 和 `confirm` 裡把 `isOpen` 設回 false。對話框自己不會關：按按鈕、按 Esc 都只送出事件。' },
        { text: '請求成功、失敗都要把 `loading` 設回 false（寫在 finally）；請求可能懸著不回時加逾時。讀取中取消、Esc 都關不掉對話框。' },
        { text: '確認後會把打開它的那一列刪掉時（例如刪除確認），關掉後自己把焦點移到合理的地方，例如下一列。打開前的元素不在了，焦點會掉到頁面最上面。' },
    ],
    donts: [
        { text: '`showCancel` 設成 false 時只接 `confirm`。按 Esc 仍會送出 `cancel`，沒接的話 Esc 關不掉對話框。' },
        { text: '標題寫太長。標題不換行，超出卡片的部分會被切掉；長的說明放 `content`。' },
        { text: '`loadingLabel` 跟著 `loading` 一起設。報讀軟體只念已經在畫面上的區域裡新出現的字：打開時就是讀取中、兩個同時設，或讀取中換 `propClass`（確認鈕會重新建立），第一次常常不會念。一開始就設好。' },
    ],
    customTables: [
        {
            title: 'Dual-Blur 視覺規格',
            columns: [
                '選擇器',
                '屬性',
                '值',
            ],
            rows: [
                [
                    '.dialog-backdrop',
                    'background',
                    'rgba(0, 0, 0, 0.2)',
                ],
                [
                    '.dialog-backdrop',
                    'backdrop-filter',
                    'blur(8px)',
                ],
                [
                    '.dialog-card',
                    'background',
                    'rgba(255, 255, 255, 0.8)；深色模式是不透明的 --surface/card（#1a1f26），Angular v0.31.1（含）以前的版本還沒有這個深色樣式',
                ],
                [
                    '.dialog-card',
                    'backdrop-filter',
                    'blur(10px)',
                ],
            ],
        },
    ],
};
