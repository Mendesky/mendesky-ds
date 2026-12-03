export const dividerSpec = {
    id: 'divider',
    name: 'Divider',
    group: '展示元件',
    when: '區塊分隔。',
    notes: [],
    anatomy: [
        { name: '線', description: '1 px 的線，顏色由 `propClass` 決定：White 是白色，Grey20（預設）、Grey30、Grey40 一個比一個深。' },
        { name: '中央標籤', description: '只有水平線、而且打開 `showLabel` 時才有。白底、灰框、圓角的小框，疊在線的正中間，裡面是 `labelText`。線是 Grey30 或 Grey40 時，小框的框線跟著變深。' },
    ],
    states: [
        { name: '水平', description: '`display` 是 Row，預設就是這個。線橫跨整個寬度，上下各留 2 px。' },
        { name: '水平、有標籤', description: '上下的留白加大到 6 px，線改成疊在標籤後面，從標籤兩側露出來。' },
        { name: '垂直', description: '`display` 是 Column。整塊固定 4 px 寬、40 px 高，上下各留 2 px，所以線本身是 36 px，不會跟著旁邊的內容拉長。垂直線沒有標籤，打開 `showLabel` 也不會顯示。' },
    ],
    a11y: {
        screenReader: [
            '線本身不念，報讀軟體也不會告訴使用者這裡分成了兩段。',
            '中央標籤的文字會當成一般文字念出來。',
        ],
        aria: ['線是沒有語意的 `<div>`，沒有 `role="separator"`。'],
    },
    donts: [
        { text: '打開 `showLabel` 卻沒給 `labelText`。標籤會顯示預設的「上滑顯示更多」，這句話多半跟你的畫面沒關係。' },
        { text: '拿垂直線去分隔比 40 px 高的內容。整塊固定 40 px 高、線本身 36 px，旁邊的內容再高，線也不會跟著拉長。' },
    ],
    customTables: [],
};
