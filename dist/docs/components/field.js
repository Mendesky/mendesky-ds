export const fieldSpec = {
    id: 'field',
    name: 'Field',
    group: '表單元件',
    when: '所有表單欄位外層包裝。提供一致的 label 排版。標題只放欄位名稱（中粗 500）；單位（元）、限制（單檔上限 50MB）、提示（可複選）一律放 hint（標題旁淺灰說明），不要寫進 label 文字。跟畫面重複的說明（例如按鈕已列出的選項）直接不寫。',
    notes: [
        {
            type: 'info',
            content: '#field 是表單欄位的包裝元件，負責統一管理標題列與必填 badge。把 #input、#textarea、#autocomplete 等表單元件放進它裡面即可。選填欄位不加任何 badge，只顯示 label 文字。',
        },
    ],
    anatomy: [
        { name: '標題', description: '`label` 的文字，中粗 500。`label` 是空的，整列標題列都不顯示，說明、必填標記和右側動作也跟著不見。' },
        { name: '說明', description: '`hint` 的文字，排在標題後面，一般字重 400、比標題淡的灰色。沒給就不顯示。' },
        { name: '必填標記', description: '設了 `required` 才出現，排在說明後面，畫出來的是 SoftBlue、XXS 的 #label，文字是「必填」。' },
        { name: '右側動作', description: '標題列最右邊的位置，可以放一個小按鈕之類的操作。沒放東西就不佔位。' },
        { name: '控制項', description: '放在標題列下面，間隔 4 px，例如 #input、#select。欄位本身不畫外框，外框是控制項自己的。' },
    ],
    states: [
        { name: '一般', description: '標題、說明、必填標記、右側動作排成一列。' },
        { name: '強調', description: '設了 `emphasis`，標題改成粗體 700、顏色換成標題色，標題列下面多一條 1 px 的線。用在唯讀的展示區塊。' },
        { name: '寬度不夠', description: '標題列放不下時會換行，右側動作整塊換到下一行，仍然靠右；標題和說明不會被擠成一字一行。' },
    ],
    a11y: {
        screenReader: [
            '直接寫在欄位裡的 #input、#date-picker 沒設 ariaLabel 時，標題就是它的報讀名稱；#date-picker 念標題再加上選擇器上的文字。欄位標了必填時，報讀軟體也會念出必填。標題旁的說明文字（hint）與必填標記不算進名稱。',
            'hint 目前也不會在聚焦輸入框時念出，單位、限制這類說明，報讀軟體使用者聽不到。',
            '#input、#date-picker 寫在別的元件的模板裡（例如 #inline-add 裡的輸入框）時，不會連到外層欄位的標題，也不會標必填，名稱要由那個元件自己給。',
            '目前只有 #input 和 #date-picker 會自動連到標題。#textarea、#select 等其他控制項放進來，報讀軟體還念不出欄位標題。',
        ],
        aria: [
            '標題元素有自動產生的 id。直接寫在欄位裡的 #input、#date-picker 沒設 ariaLabel 時，用 aria-labelledby 指向它，#date-picker 同時指向選擇器上的文字；欄位標了必填時，兩者都輸出 aria-required="true"。標題是空的或只有空白時，就不會連過去。',
        ],
    },
    dos: [
        { text: '單位、上限、「可複選」這類補充寫進 `hint`，標題只寫欄位名稱。直接放在裡面的 #input 會拿整個標題當報讀名稱，標題裡塞了單位，報讀軟體每次都會連單位一起念。' },
    ],
    donts: [
        { text: '沒有標題卻設了 `required`。必填標記畫在標題列上，標題是空的，整列都不顯示，畫面上就看不出這格必填。' },
    ],
    customTables: [],
};
