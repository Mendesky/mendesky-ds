export const iconSpec = {
    id: 'icon',
    name: 'Icon',
    group: '展示元件',
    when: '所有圖示顯示。禁止用 inline style width/height 控制大小，用 size 屬性。',
    notes: [
        {
            type: 'warn',
            content: '禁止安裝任何第三方 icon library（Font Awesome、Material Icons 等），一律使用 #icon + 本體的圖示登錄表 ICON_REGISTRY（src/icons/icons.ts）。',
        },
    ],
    anatomy: [
        { name: '圖形', description: '`name` 對到圖示登錄表裡的一個圖形，畫在 24 × 24 的方格裡，再依 `size` 縮放，預設 24 px。線條和填色用 `currentColor`，所以圖示的顏色就是外層的文字色。只有兩個例外：`Alerts` 右上角的小紅點固定是紅色，`M365Color` 是 Microsoft 的四色標誌，這兩處不跟著外層變色。' },
    ],
    states: [
        { name: '一般', description: '圖示只有這一種樣子：不能點，也沒有滑過、停用的變化。要能點的圖示改用 #icon-btn。' },
        { name: '找不到圖形', description: '`name` 在登錄表裡查不到時什麼都不畫，但還是佔著 `size` 那麼大的空位。畫面不會報錯，只有開發模式下 console 會警告。`name` 是空字串時不警告。' },
    ],
    a11y: {
        screenReader: [
            '圖示一律不念，報讀軟體會直接跳過。',
            '所以圖示要表達意思時，旁邊得有文字，或由外層的元件給名稱，例如 #icon-btn 的 `ariaLabel`。',
        ],
        aria: ['裡面是 `<svg>`，固定加上 `aria-hidden="true"`，元件沒有屬性可以拿掉它。'],
    },
    dos: [
        { text: '顏色交給外層決定：在外層設 `color`，或直接放進按鈕裡讓它跟著按鈕的文字變色。在圖示上寫死顏色，放進按鈕以後，滑過時就不會跟著變。', story: 'color-inheritance' },
    ],
    donts: [
        { text: '只放一個圖示就想表達意思，例如用紅色的警告圖示標出哪一列有問題，旁邊卻沒有任何文字。圖示對報讀軟體是隱形的，用報讀軟體的人完全不知道那裡出了問題。' },
        { text: '`name` 打錯，或用了登錄表裡沒有的名稱。畫面上只會留一塊空白，不會報錯，開發模式下的 console 警告是唯一的提示，改完記得看一眼。' },
    ],
    customTables: [],
};
