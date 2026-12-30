export const tooltipsSpec = {
    id: 'tooltips',
    name: 'Tooltips',
    group: '浮層元件',
    when: 'hover 時顯示說明文字。',
    notes: [
        {
            type: 'warning',
            content: '（2026-04 更新）新開發建議改用 #tooltip-directive（portal 模式），自動 portal 到 document.body 避免 overflow:hidden 裁切。#tooltips 保留向後相容，但新功能不再使用。',
        },
        {
            type: 'info',
            content: '觸控裝置（手機、平板這類沒有滑鼠的裝置）上不顯示，判斷條件跟 #tooltip-directive 一樣。電腦把視窗拉窄照樣顯示。2026-11-04 起改成這樣，之前是寬度小於 1024px 就隱藏。',
        },
    ],
    customTables: [
        {
            title: '樣式說明',
            columns: [
                'styles',
                '背景',
                '文字色',
            ],
            rows: [
                [
                    'Default',
                    '#ffffff（--tooltip/background），深色 #2a313b',
                    '#686868（--text/body），深色 #b3bac5',
                ],
                [
                    'Grey',
                    '#939393（--button/neutral），深色 #5f6873（--button/neutral-dark）',
                    '#ffffff，深色也是。深色的灰底要換深一階，白字才有 5.65:1；Angular v0.31.1（含）以前的版本還沒有這個深色樣式',
                ],
                [
                    'Warning',
                    '#c94848（--button/error），深淺同色',
                    '#ffffff，深色也是。不要用 --icon/warning：它深色時是淺紅 #f08080，白字只有 2.59:1',
                ],
            ],
        },
        {
            title: '方向說明（propClass）',
            columns: [
                '值',
                '箭頭位置',
                'tooltip 相對觸發元素的位置',
            ],
            rows: [
                [
                    'Top',
                    '頂部',
                    '出現在元素下方',
                ],
                [
                    'Down',
                    '底部',
                    '出現在元素上方',
                ],
                [
                    'Left',
                    '左側',
                    '出現在元素右側',
                ],
                [
                    'Right',
                    '右側',
                    '出現在元素左側',
                ],
            ],
        },
    ],
};
