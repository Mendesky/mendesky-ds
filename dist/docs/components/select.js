export const selectSpec = {
    id: 'select',
    name: 'Select',
    group: '表單元件',
    when: '固定選項下拉選擇。禁止原生 `<select>`。',
    notes: [
        {
            type: 'info',
            content: '預設不能打字，點開從清單裡選；`searchable` 設成 true 才能打字篩選選項。下拉清單掛到 document.body 顯示，不會被 overflow:hidden 或 transform 的外層切掉。可以跟表單雙向綁定值。',
        },
        {
            type: 'info',
            content: 'Suffix icon（DownArrow 等）統一使用 size="16"，不可用其他尺寸。與 #input 的 suffix icon 規範一致。',
        },
        '選項可以帶狀態標記：文字右邊一個紅色的圓形驚嘆號，顏色跟 #label 的 Error 一樣，滑過顯示標記的文字。選中有標記的選項後，選取框文字右邊也會顯示同一個驚嘆號，報讀軟體念選取框時會念出標記文字；可輸入模式打開下拉、正在打字時先藏起來。停用的選項或選取框，標記跟文字一樣變灰。選項有底色時（滑過、用方向鍵移到、按下、目前的值），標記跟著文字變成白色。下拉清單裡用方向鍵移動時，報讀軟體念不到選項，標記也念不到。標記的文字只有滑鼠滑過才看得到，所以用了標記，選中後的畫面一定要另外寫出原因。用法跟 #tabs 的狀態標記相同，只用來標出「這一項有東西要處理」，不當一般提示或計數。',
    ],
    anatomy: [
        { name: '外框', description: '高度跟著 `size`：L 40 px、M 36 px（預設）、S 32 px，圓角 8 px。' },
        { name: '選取框文字', description: '沒選時顯示 `placeholder`，預設「請選擇」，灰色。選了顯示選項名稱；不可輸入模式下名稱太長用刪節號收起來。' },
        { name: '清除鈕', description: '`clearable` 設成 true、有選值、沒停用時才出現，用滑鼠按了清回沒選。' },
        { name: '箭頭', description: '最右邊的向下箭頭，清單打開時轉成向上。' },
        { name: '下拉清單', description: '在選取框下方 4 px，下方空間不夠時改到上方；跟選取框一樣寬。每個選項高 32 px，清單最高 192 px，大約露出 5 個半，再多就捲動。選項平常是淺灰底配灰字。滑過或用方向鍵移到的選項變成中藍底（`--option/hover`）配白字，按下時深一階（`--option/pressed`），跟 #menu-item、#autocomplete 的選項和 #result-list 的列同一組顏色。選取框目前的值，在清單裡一直標成最深的藍底（`--option/selected`）配白字，用方向鍵移到別的選項也留著，看得出現在選的是哪一個；它再被滑過、移到或按下時，底色不變，裡面多一圈 2 px 的藍框（`--option/selected-hover-ring`）。這個標示只是外觀，沒有對應的屬性給報讀軟體。停用的選項變淡、不能選；目前的值剛好是停用的選項時，照停用的樣子，不標成深藍。在 Windows 高對比這類強制色彩模式下，滑過、移到、按下改在裡面畫一圈 2 px 的系統醒目色框，目前的值改用系統的選取色當實心底，兩者疊在同一個選項上時，內框換成系統選取色配的字色（`HighlightText`），跟選取底配成一對；用系統的文字色的話，有些對比主題在選取底上只有約 1.4～1.9:1。可輸入模式篩不到東西，或根本沒有選項時，顯示「無符合結果」。' },
        { name: '錯誤訊息', description: '有 `errorMessage` 時出現，預設在選取框下方，`errorPosition` 可以改到上方。' },
    ],
    states: [
        { name: '預設', description: '白底淺灰框。' },
        { name: '滑過', description: '框線變深。清單打開、錯誤、停用時不變。' },
        { name: '有值', description: '有選值、清單沒打開時，框線比預設深一點。' },
        { name: '焦點', description: '用 Tab 移到選取框上：外面加一圈 2 px 的藍色焦點框，清單不會自己打開。' },
        { name: '打開', description: '同樣有藍色焦點框，箭頭轉成向上，下面出現下拉清單。點選取框以外的地方會關上。' },
        { name: '錯誤', description: '設了 `errorMessage`。紅框，文字和 placeholder 變紅，旁邊出現錯誤訊息。' },
        { name: '停用', description: '灰底，文字跟 placeholder 同一個灰色，點了不會打開。這時就算有 `errorMessage`，也不顯示錯誤的樣子和錯誤訊息。' },
    ],
    a11y: {
        keyboard: [
            '清單關著：↓、Enter、空白鍵打開，移到目前選的項目，沒選就移到第一個；↑ 打開，沒選時移到最後一個。',
            '清單開著：↑↓ 移動，到頭會繞回另一端，跳過停用的選項；Enter、空白鍵選定移到的選項並關上。',
            '可輸入模式每打一個字，移到的選項就清掉。打字後要先按 ↓ 移到選項再按 Enter；直接按 Enter 或空白鍵，什麼都不選、關上清單，打的字也清掉，所以打不出空白。',
            '清單開著時按 Tab，會選定目前移到的選項再離開。',
            'Esc 關上清單，不改選值，焦點也會離開選取框。',
            '鍵盤沒辦法清除選值：清除鈕不在 Tab 順序裡，Delete、Backspace 也清不掉選值。',
        ],
        focus: ['用 Tab 移到選取框上時，外面一圈 2 px 的藍色焦點框。停用時 Tab 跳過它。'],
        screenReader: [
            '選取框沒有自己的名稱：元件沒有 `ariaLabel`，放進 #field 也不會連到欄位標題（見 #field 的無障礙說明），報讀軟體念不出這格要選什麼。可輸入模式的輸入框頂多念出 `placeholder`（預設「請選擇」）。',
            '清單裡的選項沒有連到選取框，用方向鍵移動時報讀軟體念不到選項。',
            '錯誤訊息沒有連到選取框，報讀軟體不會念出來。',
        ],
        motion: ['下拉清單的選項換色有 0.15 秒的過渡。使用者在系統裡開了「減少動態」，就直接換色。'],
        aria: [
            '不可輸入模式：選取框是 role="combobox"，帶 aria-expanded，停用時加 aria-disabled="true"；沒有 aria-controls、aria-activedescendant。',
            '可輸入模式：一般的文字輸入框，沒有 role="combobox"、aria-expanded。',
            '清除鈕標 aria-label「清除」，tabindex="-1"，不在 Tab 順序裡。',
        ],
    },
    dos: [
        { text: '選填的欄位把 `clearable` 設成 true。沒有清除鈕時，選了就清不回沒選。清除鈕只能用滑鼠按，只用鍵盤的人還是清不掉，見無障礙說明。' },
        { text: '選項多到要捲動時，把 `searchable` 設成 true：打字依名稱篩選，不分大小寫。打完字要按 ↓ 移到選項再按 Enter 才會選定；直接按 Enter 什麼都不選。' },
    ],
    donts: [
        { text: '選項名稱寫太長。下拉清單跟選取框一樣寬，太長的名稱會用刪節號切掉，看不到後半段。' },
    ],
    customTables: [],
};
