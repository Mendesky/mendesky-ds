# Doc Preview 文件預覽（doc-preview）

分組：浮層元件

預覽已上傳的附件（表單檔案、掃描文件）。可傳多份，元件自帶前後切換。PDF 與圖片可混在同一份清單，元件依 mimeType 或副檔名自行分派渲染方式。右下角有下載按鈕。不負責刪除，那由呼叫端的清單元件處理。

## 用法

### Angular（v0.32.1）

`app-doc-preview`

docs: DocPreviewItem[]（必填）· startIndex · (closed) · PDF 走 pdfjs 渲染、其餘走圖片 · ESC 關閉 · 焦點留在檢視視窗裡、關閉後還回去 · 納入 ModalStackService

[在範例網站看全部 5 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.32.1/components/?path=/docs/doc-preview--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `docs` | `DocPreviewItem[]` | `[]` | 必填（@Input({ required: true })）。DocPreviewItem = { name: string; url: string; mimeType?: string }。有帶 mimeType 時以 mimeType === 'application/pdf' 判定；沒帶時退回看檔名是否結尾 .pdf |
| `startIndex` | `number` | `0` | 初始顯示第幾份。多份預覽時從使用者點的那一份開啟 |
| `(closed)` | `EventEmitter<void>` |  | 按 Esc 或點背景時當場發出。父層收到後把元件移除，淡出由元件自己播完 |

#### 程式碼範例

**單份 PDF**

```html
@if (previewDoc()) {
  <app-doc-preview
    [docs]="[{ name: previewDoc()!.name, url: previewDoc()!.url }]"
    (closed)="previewDoc.set(null)"
  />
}
```

**多份、從點擊的那份開啟**

```html
@if (previewOpen()) {
  <app-doc-preview
    [docs]="attachments()"
    [startIndex]="clickedIndex()"
    (closed)="previewOpen.set(false)"
  />
}
```

#### Angular 注意事項

- 鍵盤操作：打開後焦點移到文件內容，上下鍵、Page Down、空白鍵可以捲動；Tab、Shift+Tab 在文件內容、「上一份」「下一份」「下載文件」之間循環，不會跑到底下的視窗；左右方向鍵換上一份、下一份；換到第一份或最後一份、剛按的那顆停用時，焦點移到文件內容。Esc 關閉。關閉後焦點回到打開它的按鈕，不等淡出播完；那個按鈕已經不在頁面上時就不移動焦點。Safari 用滑鼠點按鈕不會給它焦點，所以用滑鼠打開的，關閉後焦點不會落在那顆按鈕上。
- 報讀軟體會念出這是對話視窗，名稱用目前這一份的 name，所以 name 要傳使用者看得懂的檔名。
- 開啟淡入 0.45 秒，關閉淡出 0.3 秒。淡出途中畫面不能操作，但可以馬上打開另一份；再按 Esc 不會關到底下的視窗。系統開了「減少動態」時直接開、直接關。淡出要使用端在 app.config 的 providers 加 { provide: REMOVE_STYLES_ON_COMPONENT_DESTROY, useValue: false }（從 @angular/platform-browser 匯入），沒加就直接消失。這是整個應用程式的設定：設成 false 後，每種元件的樣式第一次用到就一直留在頁面上（數量以元件種類為上限）。淡出的 0.3 秒裡畫面還在頁面上，點不到、報讀軟體讀不到；自動測試用 .doc-preview-overlay 判斷有沒有關閉時，要排除 .ds-overlay-leaving。
- app-doc-preview 內部注入 ModalStackService 登記自己，所以它算在 modal 堆疊裡：ESC 只關最上層、開啟時外層 modal 不會同時被關。

## 注意事項

- z-index 2000。低於 [Toast Container 全域 Toast 容器](toast-container.md) 的 2100（2026-08-13 定案：預覽開著時的操作回饋必須看得到），低於 tooltip 與使用端全域 API 錯誤浮層的 9999。
- **注意**：PDF 渲染依賴 pdfjs worker，路徑寫死為 assets/pdf.worker.min.js。該檔沒被 build 進 assets 時 PDF 會空白（圖片仍正常），且不會拋錯——換 build 設定後要實測一份 PDF。
- 同一個 url 的 PDF 有 cache（pdfCache），來回切換不重新下載；元件銷毀時一併 destroy。
- 使用 modal 堆疊服務登記自己，所以它算在 modal 堆疊裡：ESC 只關最上層、開啟時外層 modal 不會同時被關。關閉的那一下 ESC、按住不放、淡出途中再按，都不會關到底下的視窗。
- 打開時淡入 0.45 秒，關閉時淡出 0.3 秒；淡出途中可以馬上打開另一份。系統開了「減少動態」時直接開、直接關。Angular 版的淡出要另外設定，做法見元件的用法說明。
- 圖片後面固定是白色，深色模式也一樣。去背的簽名、印章是深色線條，直接放在深色底上看不清楚。
- 深色模式：遮罩是黑色 50%，內容區和導覽列是 `--surface/panel`，載入骨架是 `--surface/strong` 配 `--border/primary-dark` 的閃光條。這一頁寫的深色模式樣式，Angular v0.31.1（含）以前的版本還沒有全部做好。
