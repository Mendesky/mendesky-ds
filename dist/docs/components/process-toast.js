export const processToastSpec = {
    id: 'process-toast',
    name: 'Process Toast',
    group: '浮層元件',
    when: '非同步操作的回饋通知。提供 action 時顯示 undo 按鈕（reversibleToast pattern）。loading 型別搭配 toast 服務的 show({persist:true}) + update(id, patch) 可做「進行中→完成」單一 toast 原地轉場（如匯出 PDF：文件產生中→已開始下載）——**update() 僅限這種「同一件事的兩個階段」，不同事件各自一顆、堆疊**（例如逐欄存檔時，每一欄的存檔結果各自一顆，不要用 update() 互相取代）。渲染一律經全域 #toast-container（掛 app root），元件不自建本地 toast stack；唯一例外是使用端自己的全域 API 錯誤浮層（若有，自有 z-index 9999 層，需壓在 doc-preview 之上）。層級規則（2026-08-13 定案）：#toast-container 為 2100，必須壓過 doc-preview 與 template-var-panel 的 2000 層——否則檔案預覽開啟時的操作回饋會被蓋住看不到（先前為 1600，實際被 doc-preview 蓋住）；全域 API 錯誤浮層與 tooltip portal 維持 9999（API 錯誤與游標提示更優先）。duration 由型別決定、呼叫端不自帶：success/loading 3000ms、error 5000ms、有 action 5000ms。容器內 toast 預設 `pointer-events: none`，僅帶 action 者可點（toast 位於卡片右下角，無條件可點會吃掉數秒點擊）。文案長度：訊息最多兩行，桌面（768px 以上）有 action 的 toast 最多三行，超過的部分靜默截斷（Noto Sans TC 量：S 沒有 action 約 28 個全形字；桌面有 action 的 S 約 45 個、M 約 36 個；手機兩行，字數看螢幕寬度）；各類型的字數上限（例如 success/loading 16 全形寬、error 24、有 action 18）由使用端自訂；插值長度必須有界。',
    notes: [
        '（2026-08-13 使用者拍板）位置以實作為準：bottom 為 calc(24px + var(--dock/h, 48px) + 16px)、right 為 24px。原文件的固定 32px 會讓 toast 壓在底部工具列上；動態值在工具列高度變化時自動跟隨。',
        'undo 語意：使用者操作當下 API 已經成功寫入，toast 自動消失不代表「提交」，只是 UX 計時結束；onClick 的職責是呼叫還原 / undelete API。詳見 ds-patterns.js 的 action.confirm-destructive → reversibleToast。',
        '防重點：actionFired 一次性旗標擋下重複觸發；toast 被外部 dismiss 或元件 destroy 時清除 timer。',
        '（2026-12-04、12-08 使用者拍板）action 按鈕延伸到 toast 右緣、上下貼齊，右上、右下跟著 toast 的圓角；跟訊息之間一條直線，顏色是按鈕字色的 25%（裝飾線，按鈕靠字辨識，WCAG 1.4.11 不要求）。桌面（768px 以上）有 action 的 S 從 260 加寬到 320、訊息最多三行，因為按鈕和分隔線佔掉空間後 260 寬的訊息太擠；M 本來 333 寬，只放寬到三行；手機不變。',
        '（2026-12-04、12-08 使用者拍板）action 按鈕的狀態：滑過疊 18% 黑、按下疊 36% 黑（成功 #446b20／#355319、失敗 Red 90 #a53b3b／Red 100 #812e2e，白字 6.23～8.88:1）；原本疊白，在新的綠底上白字只剩 3.32:1。白底 toast（loading）的按鈕字是 #535353（白底 7.69:1），滑過 #d1d1d1（5.04:1），按下 #bdbdbd 時字改 #333333（6.73:1；#535353 只有 4.09:1）。鍵盤焦點的框畫在按鈕裡面、離邊緣 2px，四個角都是圓的：左邊兩角 4px，右邊兩角跟著 toast 的弧線（M 6px、S 4px）；按鈕本身左邊貼著分隔線，維持直角。Angular v0.32.0（含）以前，框的左邊兩角是直角。框畫在裡面的原因：按鈕貼齊 toast 邊緣，框畫在外面會落到頁面底色上看不到。綠、紅 toast 是白框加滑過的深色底；白底 toast 是焦點藍框 #3a9ccd、底維持白（3.08:1），焦點跟滑過或按下同時發生時以焦點為準（藍框在 #d1d1d1 上只有 2.02:1、#bdbdbd 上 1.64:1）。',
        '深色模式：成功、失敗的顏色跟淺色一樣。loading 改成 `--surface/panel` 底（#232932）配 `--text/body` 字（7.49:1）；action 按鈕滑過、按下是變亮，不是變深，數值見下面的表。這一頁寫的深色模式樣式，Angular v0.31.1（含）以前的版本還沒有全部做好。',
        '（2026-12-03）action 按鈕的行高：S 寫 1.4，跟訊息文字一樣；M 維持 normal。S 不寫的話，按鈕字比訊息字低 1～1.75px（Chromium 實測：macOS 1.25～1.5px、Linux 1.0～1.75px）；寫了 1.4 之後差距在 0.75px 以內。M 不要加 1.4：加了之後按鈕字反而比訊息字高 1.0～1.5px；維持 normal 差距在 0.5px 以內，最接近對齊。Safari 沒有量。',
    ],
    customTables: [
        {
            title: '視覺規格',
            columns: [
                '屬性',
                'M',
                'S（預設）',
            ],
            rows: [
                [
                    '寬度',
                    '333px',
                    '260px；桌面（768px 以上）有 action 時 320px',
                ],
                [
                    '高度',
                    '56px',
                    '40px',
                ],
                [
                    'padding',
                    '8px 12px',
                    '6px 10px',
                ],
                [
                    'gap',
                    '16px',
                    '10px',
                ],
                [
                    'border-radius',
                    '10px',
                    '8px',
                ],
                [
                    'Icon',
                    '#icon size="36"；loading 時是 #spinner size="36"',
                    '#icon size="24"；loading 時是 #spinner size="24"',
                ],
                [
                    '訊息文字',
                    '16px / medium / white · 行高 1.4',
                    '14px / medium / white · 行高 1.4',
                ],
                [
                    '陰影',
                    '0px 0px 20px rgba(0,0,0,0.2)',
                    '同 M',
                ],
                [
                    'success 背景',
                    '--button/success #538227（全色填滿，白字 4.58:1）',
                    '同 M',
                ],
                [
                    'error 背景',
                    '--button/error #c94848（全色填滿，白字 4.66:1）',
                    '同 M',
                ],
                [
                    'loading 背景',
                    '#ffffff，字 #686868；深色模式 #232932，字 #b3bac5',
                    '同 M',
                ],
                [
                    '訊息行數',
                    '最多兩行；桌面（768px 以上）有 action 時最多三行',
                    '同 M',
                ],
                [
                    'action 按鈕',
                    '右側文字按鈕 · 14px / 600 · 行高 normal · 左右內距 16px · 延伸到 toast 右緣、上下貼齊 · flex-shrink: 0',
                    '13px / 600 · 行高 1.4（跟訊息文字一樣）· 左右內距 12px · msg flex-shrink: 1 讓出空間',
                ],
                [
                    'action 字色',
                    '成功、失敗白字；loading #535353，深色模式 #c8ced6',
                    '同 M',
                ],
                [
                    'action 分隔線',
                    '左邊 1px 實線，按鈕字色 25%',
                    '同 M',
                ],
                [
                    'action 滑過',
                    '成功 #446b20、失敗 #a53b3b、loading #d1d1d1；深色模式的 loading 是 #3a424d（字 6.41:1）',
                    '同 M',
                ],
                [
                    'action 按下',
                    '成功 #355319、失敗 #812e2e、loading #bdbdbd 配字 #333333；深色模式的 loading 是 #4b5461 配字 #eef1f5（6.77:1）',
                    '同 M',
                ],
                [
                    'action 鍵盤焦點',
                    '2px 框畫在按鈕內側，離邊緣 2px，四角都是圓的；成功、失敗白框加滑過的底色；loading 藍框 #3a9ccd、底不變，深色模式藍框是 #4fbaef（6.69:1）',
                    '同 M',
                ],
                [
                    '強制色彩（Windows 高對比）',
                    '底色、陰影被系統換掉，toast 加 1px 系統文字色（CanvasText）外框，看得出邊緣；用 outline，不佔版面',
                    '同 M',
                ],
            ],
        },
        {
            title: '定位規範',
            columns: [
                '屬性',
                '值',
            ],
            rows: [
                [
                    'position',
                    'fixed',
                ],
                [
                    'bottom',
                    'calc(24px + var(--dock/h, 48px) + 16px)　工具列 48px 時 ≈ 88px',
                ],
                [
                    'right',
                    '24px',
                ],
                [
                    'z-index',
                    '600',
                ],
                [
                    '進場動畫',
                    'toastSlideIn 300ms cubic-bezier(0, 0, 0.2, 1)',
                ],
                [
                    '退場動畫',
                    'toastSlideOut 300ms cubic-bezier(0.4, 0, 1, 1)',
                ],
            ],
        },
    ],
};
