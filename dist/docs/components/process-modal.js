export const processModalSpec = {
    id: 'process-modal',
    name: 'Process Modal',
    group: '浮層元件',
    when: '耗時操作的進度顯示（覆蓋整個畫面）。',
    notes: [
        {
            type: 'info',
            content: 'running 狀態不可關閉（系統處理中阻擋操作）；congratulation 點擊背景會送出 dismissed 事件。',
        },
        {
            type: 'info',
            content: 'running 的訊息放在 `role="status"` 的區域裡，報讀軟體會念出訊息（預設「執行中請稍候」）。這個區域一直存在，視窗打開時才填入訊息：區域跟視窗一起出現的話，有些報讀軟體不會念。左側的 #spinner 是裝飾用，不另外念。',
        },
        {
            type: 'info',
            content: '深色模式的遮罩是黑色 50%，比頁面暗；淺色用的灰藍在深色頁面上會比頁面亮。這一頁寫的深色模式樣式，Angular v0.31.1（含）以前的版本還沒有全部做好。',
        },
    ],
    a11y: {
        motion: [
            '打開時遮罩連同卡片淡入，0.3 秒。關閉時遮罩連同卡片淡出，卡片同時縮到 0.94 倍、往下移約 5.6 px（先縮放再位移，6 px 也跟著縮），0.25 秒後視窗拿掉。一開始關閉，視窗就點不到了，這時點下去會點到底下的頁面。使用者在系統裡開了「減少動態」時，開關都不播動畫：打開時直接出現；關閉時卡片停在原地，0.25 秒後直接不見，這段時間一樣點不到。',
            'congratulation 的 8 片彩帶一直來回晃動：往下 6 px、轉 20 度、變淡，1.8 秒一趟，只是裝飾。使用者在系統裡開了「減少動態」時不晃，停在原本畫的樣子。',
            'running 的轉圈跟 #spinner 一樣：0.8 秒轉一圈；開了「減少動態」改成 2.4 秒轉一圈。',
        ],
    },
    customTables: [
        {
            title: '外觀規格',
            columns: [
                '',
                'running',
                'congratulation',
            ],
            rows: [
                [
                    '尺寸',
                    '333 × 72px',
                    '333 × 104px',
                ],
                [
                    '背景',
                    '--surface/card（#ffffff，深色模式是 #1a1f26）',
                    '--button/success #538227，深淺同色',
                ],
                [
                    '圓角',
                    '10px',
                    '10px',
                ],
                [
                    '陰影',
                    '0 0 20px rgba(0,0,0,0.2)',
                    '0 0 20px rgba(0,0,0,0.2)',
                ],
                [
                    '左側',
                    '#spinner size="36"',
                    '彩帶慶祝插圖',
                ],
                [
                    '文字色',
                    '--text/body（#686868，深色模式是 #b3bac5）',
                    '#ffffff',
                ],
            ],
        },
    ],
};
