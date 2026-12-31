export const docPreviewSpec = {
    id: 'doc-preview',
    name: 'Doc Preview 文件預覽',
    group: '浮層元件',
    when: '預覽已上傳的附件（表單檔案、掃描文件）。可傳多份，元件自帶前後切換。PDF 與圖片可混在同一份清單，元件依 mimeType 或副檔名自行分派渲染方式。右下角有下載按鈕。不負責刪除，那由呼叫端的清單元件處理。',
    notes: [
        {
            type: 'info',
            content: 'z-index 2000。低於 #toast-container 的 2100（2026-08-13 定案：預覽開著時的操作回饋必須看得到），低於 tooltip 與使用端全域 API 錯誤浮層的 9999。',
        },
        {
            type: 'warning',
            content: 'PDF 渲染依賴 pdfjs worker，路徑寫死為 assets/pdf.worker.min.js。該檔沒被 build 進 assets 時 PDF 會空白（圖片仍正常），且不會拋錯——換 build 設定後要實測一份 PDF。',
        },
        {
            type: 'info',
            content: '同一個 url 的 PDF 有 cache（pdfCache），來回切換不重新下載；元件銷毀時一併 destroy。',
        },
        {
            type: 'info',
            content: '使用 modal 堆疊服務登記自己，所以它算在 modal 堆疊裡：ESC 只關最上層、開啟時外層 modal 不會同時被關。關閉的那一下 ESC、按住不放、淡出途中再按，都不會關到底下的視窗。',
        },
        {
            type: 'info',
            content: '打開時淡入 0.45 秒，關閉時淡出 0.3 秒；淡出途中可以馬上打開另一份。系統開了「減少動態」時直接開、直接關。Angular 版的淡出要另外設定，做法見元件的用法說明。',
        },
        {
            type: 'info',
            content: '圖片後面固定是白色，深色模式也一樣。去背的簽名、印章是深色線條，直接放在深色底上看不清楚。',
        },
        {
            type: 'info',
            content: '深色模式：遮罩是黑色 50%，內容區和導覽列是 `--surface/panel`，載入骨架是 `--surface/strong` 配 `--border/primary-dark` 的閃光條。這一頁寫的深色模式樣式，Angular v0.31.1（含）以前的版本還沒有全部做好。',
        },
    ],
};
