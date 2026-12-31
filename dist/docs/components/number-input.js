export const numberInputSpec = {
    id: 'number-input',
    name: 'Number Input',
    group: '表單元件',
    when: '金額、數量等數字欄位。有加減鍵與格式化。',
    notes: [],
    anatomy: [
        { name: '外框', description: '高度跟著 `size`：L 40 px、M 36 px（預設）、S 32 px，圓角 8 px。' },
        { name: '數字', description: '靠右，每三位加逗號，例如 1,234。打字只收得下數字，負號、小數點和其他字元都會被濾掉。沒有值時顯示 `placeholder`，預設是「0」。打到超過 `min`、`max` 時先照打的顯示，離開欄位才拉回範圍內。' },
        { name: '單位', description: '設了 `suffix` 才有，接在數字右邊，灰色。' },
        { name: '清除鈕', description: '有焦點又有值才出現，`allowEmpty` 設成 false 時不出現。' },
        { name: '增減鈕', description: '最右邊上下兩顆小鈕，每按一次加減一個 `step`。到了 `max` 增加鈕就停用，到了 `min` 減少鈕就停用；沒設 `min` 時可以一直減到負數。' },
        { name: '錯誤訊息', description: '有 `errorMessage` 時出現，預設在輸入框下方，`errorPosition` 可以改到上方。' },
    ],
    states: [
        { name: '預設', description: '白底淺灰框。' },
        { name: '滑過', description: '框線變深。有焦點、錯誤、停用時不變。' },
        { name: '有值', description: '有值、沒有焦點時，框線比預設深一點。' },
        { name: '焦點', description: '外面加一圈 2 px 的藍色焦點框。有 `errorMessage` 時不加，只有紅框。' },
        { name: '錯誤', description: '設了 `errorMessage`。紅框，數字和提示文字變紅，旁邊出現錯誤訊息。' },
        { name: '停用', description: '灰底，數字變淡，跟提示文字同一個灰色；增減鈕都停用。這時就算有 `errorMessage`，也不顯示錯誤的樣子和錯誤訊息。' },
    ],
    a11y: {
        keyboard: [
            '上下方向鍵加減一個 `step`，按住 Shift 一次加減 10 個；不會超出 `min`、`max`，沒設 `min` 時會減到負數。',
            '增減鈕和清除鈕不在 Tab 順序裡，用鍵盤的人用方向鍵加減。',
        ],
        focus: ['有焦點時外面一圈 2 px 的藍色焦點框。有 `errorMessage` 時沒有焦點框，只有紅框，看不出焦點在不在這一格。'],
        screenReader: [
            '輸入框沒有標籤：元件沒有 `ariaLabel`，放進 #field 也不會連到欄位標題（見 #field 的無障礙說明），報讀軟體念不出這格要填什麼，頂多念出 `placeholder`（預設「0」）。',
            '有 `errorMessage` 時，焦點移到輸入框會念出錯誤，並標成填錯；停用時不念。焦點已經在裡面時，錯誤出現或換字也會念。Angular v0.31.1（含）以前的版本，錯誤訊息沒有連到輸入框，不會念。',
            '焦點不在輸入框時，錯誤出現不會念。例如按下送出才一次檢查整張表單，或離開這一格才檢查：頁面要把焦點移到第一個填錯的欄位，或自己念一句總結。',
        ],
        aria: ['輸入框是 type="text" 加 inputmode="numeric"。增減鈕和清除鈕分別標 aria-label「增加」「減少」「清除」，tabindex="-1"。'],
    },
    dos: [
        { text: '要存到後端的值接 `valueCommit`：離開欄位，或按增減鈕後停 0.6 秒，才送一次。`valueChange` 每打一個字都會發。' },
        { text: '必填、不能留空的欄位，把 `allowEmpty` 設成 false：清除鈕不出現；原本有值時，刪空後離開欄位會變回原本的值。' },
        { text: '不會是負數的欄位（例如數量）把 `min` 設成 0。沒設 `min` 時，↓ 和減少鈕會減到負數，之後再打字，負號又會被濾掉。' },
    ],
    donts: [
        { text: '拿來輸入小數或負數。打字打不出負號和小數點，設了 `decimalPlaces` 也一樣。' },
        { text: '把 `step` 設成小數。增減鈕和方向鍵會做出小數，畫面卻只顯示到 `decimalPlaces` 位（預設 0），顯示的數字跟實際的值不一樣。' },
    ],
    customTables: [],
};
