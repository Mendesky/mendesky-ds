# Rich Text Editor（rich-text-editor）

分組：表單元件

需要 rich text 輸入的場景（markdown 語法、表格、圖片由 wrapper 擴充）。純文字用 [Textarea](textarea.md)；含範本變數用 [Template Editor](template-editor.md)；含圖片上傳時自行包一層 wrapper，透過 extraExtensions 與 extraToolbar 擴充。

## 用法

### Angular（v0.32.1）

`app-rich-text-editor`

Tiptap base 富文字編輯器。toolbar（標題/粗體/斜體/底線/刪除線/文字顏色/清單/表格，hiddenTools 可縮減）+ readOnly + placeholder + paste pipeline。一般富文字欄位直接用，需要圖片上傳或範本變數時在外面包一層 wrapper。

[在範例網站看全部 6 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.32.1/components/?path=/docs/rich-text-editor--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `value` | `ProseMirrorJSON \| null` | `null` | Tiptap 文件 JSON（見 prosemirror.model.ts 的 ProseMirrorJSON）；null 時顯示空編輯器 |
| `placeholder` | `string` | `''` | 空白時顯示的佔位文字 |
| `readOnly` | `boolean` | `false` | 唯讀模式：隱藏 toolbar、禁用 contenteditable、paste、drop |
| `extraExtensions` | `Extension[]` | `[]` | 額外 Tiptap extension（如 ImageAssetNode、TemplateVariableNode）；由 wrapper 注入 |
| `ignoredAttrs` | `string[]` | `[]` | docEquals 比對時忽略的 attr key（例如會把 blob URL 寫進 displayUrl 的圖片上傳 wrapper 傳 ['displayUrl']） |
| `hiddenTools` | `ReadonlyArray<'underline' \| 'color' \| 'table'>` | `[]` | 要隱藏的工具：按鈕 + 對應 extension 一併關閉（快捷鍵/貼上也進不了 schema）。消費端序列化目標不支援某格式時傳入——例如要轉成 Notion blocks 時傳全部三個（Notion 轉換不支援）；須於 editor 初始化前設定 |
| `tableStructureEditing` | `boolean` | `false` | opt-in 開啟 Notion 式表格結構編輯：hover/tap 列或欄邊緣浮出情境把手（app-rte-table-grip，portal 到 body），點開得增刪列欄 / 建立複本 / 清除內容選單，選單開啟時以 ProseMirror Decoration 高亮該列/欄操作範圍（整塊外框 + 淡底）。表頭列不出「上方插入列」、整表刪除不放選單。只在需要讓使用者調整表格結構的欄位傳 true；唯讀 view 不開。設計原則見 ds-patterns interaction.contextual-selection-toolbar |
| `(valueChange)` | `EventEmitter<ProseMirrorJSON>` |  | Tiptap onUpdate 觸發；已排除 suppressEmit 情境 |
| `(composedBlur)` | `EventEmitter<void>` |  | 焦點離開整個 editor 元件時 emit（含 toolbar、panel） |
| `(imagePasted)` | `EventEmitter<File>` |  | 剪貼簿或 drop 有圖片 File 時 emit；wrapper 自行處理上傳 |

#### 程式碼範例

**一般段落欄位**

```html
<app-rich-text-editor
  [value]="situationDoc"
  placeholder="請輸入背景說明…"
  [readOnly]="readOnly"
  (valueChange)="onSituationChange($event)"
  (composedBlur)="onBlur()">
</app-rich-text-editor>
```

**wrapper 注入額外按鈕**

```html
<app-rich-text-editor [value]="draft?.docJson" ...>
  <ng-container extraToolbar>
    <app-icon-btn size="16" propClass="SectionBtn" tooltip="插入圖片" tooltipPos="Top" ariaLabel="插入圖片" (btnClick)="triggerImageUpload()">
      <app-icon name="Image" size="16"></app-icon>
    </app-icon-btn>
  </ng-container>
  <ng-container toolbarRight>
    <app-button variant="outlined" color="danger" size="S" leftIcon="Recover" text="重設" (btnClick)="restoreClick.emit()"></app-button>
  </ng-container>
</app-rich-text-editor>
```

#### Angular 注意事項

- template-var-panel 打開時面板從觸發鈕那一側放大淡入（150ms），關閉時縮回觸發鈕再消失（100ms）；使用者設了減少動態時只淡入淡出，不縮放。關閉動畫要使用端在 app.config 的 providers 加 { provide: REMOVE_STYLES_ON_COMPONENT_DESTROY, useValue: false }（從 @angular/platform-browser 匯入），沒設就直接消失：面板裡的下拉選單關閉時跟著銷毀，Angular 預設會拿掉它的樣式。這是整個應用程式的設定：設成 false 後，每種元件的樣式第一次用到就一直留在頁面上（數量以元件種類為上限）。縮回的 100ms 裡面板還在頁面上，點不到、報讀軟體讀不到，id 與 data-testid 已經拿掉；e2e 用 class 或標籤找面板時，要排除 .ds-overlay-leaving。
- wrapper 自己用 template-var-panel 做打字叫出變數清單（openAt／updateInline）時，第一個參數傳錨點 { rect, container }，不要傳量好的 DOMRect。rect() 回傳游標目前的螢幕矩形（DOMRect），量不到回 null。用 Tiptap 時用 view.coordsAtPos 量：它只回 left、right、top、bottom，要自己組成 new DOMRect(left, top, 0, bottom - top)；位置不合法時它會丟例外（例如中文組字剛結束），要接住並沿用上一次量到的值，不要讓面板因此關閉；觸發狀態已結束時才回 null。container 傳編輯區元素（view.dom）。面板每次重新定位都呼叫 rect()，捲動頁面或外層容器時跟著游標走；游標整個被捲出畫面或外層會裁切的容器時面板關閉，使用者再打字時照常重新呼叫 openAt。傳 DOMRect 的話位置固定，捲動不跟。面板自己關掉後，wrapper 若還記著「觸發中」，從 ⓘ 面板插入時不要刪使用者打的觸發文字（面板送出插入時 inline 為 true 才是來自打字叫出的清單）。面板關閉時送出 (closed)，內容有 reason 與 focusInPanel：焦點在面板的情境下拉時面板因捲出可視範圍（anchorGone）或 Esc 關閉，焦點會掉到頁面最外層，這時把焦點還給編輯器（Tiptap 用 view.focus()）。情境下拉的選項清單開著時，第一次 Esc 由下拉收起清單、焦點掉到頁面最外層；面板仍把焦點算在面板裡，第二次 Esc 由面板關閉並送出 focusInPanel 為 true，wrapper 照上面還焦點，Esc 不會往外送。編輯器失焦或取得焦點時若只是送出沒有改到文件與游標的交易，不要重新通知面板打開，否則面板關掉後點 ⓘ，第一下會被這次重開吃掉。
- 自訂內容用 ng-content 投影，共三個位置：<ng-content select="[extraToolbar]">（toolbar 左側末尾）、<ng-content select="[toolbarRight]">（toolbar 右側）、不帶 select 的預設 ng-content（body 底部，如 template-var-panel）。在要投影的元素加上 extraToolbar 或 toolbarRight 屬性即可，例如 <ng-container extraToolbar>。
- wrapper 用 @ViewChild(RichTextEditorComponent) 取得 app-rich-text-editor 的實例，再呼叫 getEditor() 取得 Tiptap Editor instance，或用 runSuppressed(fn) 執行不觸發 valueChange 的操作。
- 色票常數 TEXT_COLORS 與貼上顏色吸附的 snapPasteColor 都在 rich-text-editor.helpers.ts；component 只把 TEXT_COLORS 轉出給 template。
- 純圖片貼上只在使用端綁了 (imagePasted) 時才接手：元件以 imagePasted.observed 判斷。
- 放在 eager 載入的元件裡（例如常駐 header 的 dialog）時，template 以 @defer 包裹 app-rich-text-editor，讓 TipTap 留在 lazy chunk。

## 注意事項

- toolbar 格式按鈕：標題（H3 toggle）、粗體、斜體、底線、刪除線、文字顏色、項目符號、編號列表、插入表格
- 文字顏色提供固定色票（預設＝清除，其餘為紅/橘/黃/綠/藍/紫/灰），點顏色鈕以 [Action Menu](action-menu.md) portal 浮層選色，在 modal 內不被裁切；色票定義 SSOT 是各框架實作裡的色票常數 TEXT_COLORS（檔案位置見框架說明），實際色值以該常數為準
- 可放入自訂內容的位置有三個：extraToolbar（toolbar 左側末尾）、toolbarRight（toolbar 右側）、default（body 底部，如 template-var-panel）
- wrapper 可取得本元件的實例，呼叫 getEditor() 取得 Editor instance、runSuppressed(fn) 執行不觸發 valueChange 的操作
- 基底 extension set：StarterKit（含 bold/italic/underline/strike/heading）+ Table/Row/Header/Cell + Placeholder + Link + TextStyle/Color；圖片/範本變數 extension 由 extraExtensions 注入
- paste pipeline（2026-08-03 改版）分四段，順序有意義：①Excel 表格清洗（四個閘門全過才接手：meta 指紋確認是 Excel／schema 有 table node／clipboard 只有一張表／清洗後真的抽到內容）②有語意 HTML → 交還 ProseMirror 預設解析（Office 來源已先經 transformPastedHTML 正規化）③純圖片且使用端有監聽 imagePasted 事件才接手 ④markdown 純文字自動轉格式（fallback）
- Office 正規化（transformPastedHTML → normalizeOfficeHtml，僅 isOfficeHtml 為真時作用）：`<style>` 內任意命名的 class 規則 inline 化（ProseMirror 明確忽略 `<style>`，Excel 的顏色/粗體都住在那裡）、Word 假清單（MsoListParagraph + mso-list style）重組成真 ul/ol 並移除外洩的字面項目符號、strip colgroup/col/align/`mso-*`/o:p、貼上的顏色吸附到 TEXT_COLORS 色票（無彩色→清除顏色）。macOS Mail／Google Docs／一般網頁刻意不介入
- **注意**：paste 的硬規則：任何分支若產不出可插入內容，一律 return false 把控制權交還 ProseMirror。return true 等於告訴 PM「已處理」→ PM preventDefault 且不做預設貼上，所以「沒插入卻 return true」＝內容被靜默吃掉（2026-08-03 使用者回報 Word/Outlook 貼上完全沒反應，根因就是這個形狀：isExcelHtml 誤判 Office 共用的 xmlns:o → 抽不到表格回 null → 沒插入卻宣告已處理）
- **注意**：Excel 判準不得用任何 xmlns：xmlns:o 是 Office 共用（Word/Outlook 都有），而 Word 產生的 email HTML 自己就宣告了 urn:schemas-microsoft-com:office:excel。可靠指紋只有 meta ProgId=Excel.Sheet 與 Generator=Microsoft Excel，且正則須 quote-agnostic（同一份真實 Excel HTML 內兩種引號方言並存）。class=xl## 亦不可用——實測 macOS Excel 不輸出該 class
- **注意**：Office 正規化不得移除 font-weight:normal / 400 宣告：TipTap Bold 靠這兩個宣告才不會把 Google Docs 的 `<b style="font-weight:normal">` 整段判成粗體。colwidth 與 align 則必須主動 strip——序列化層（serializeTableAsHtml）只存 colspan/rowspan，留著就是「編輯器看得到、reopen 變預設」的前後端不一致
- 要轉成 Notion blocks 的欄位可直接使用 base：hiddenTools 隱藏 underline/color/table（Notion 轉換不支援），送出時以 proseMirrorToMarkdown 序列化；放在 eager 載入的元件裡（例如常駐 header 的 dialog）時，要延遲載入本元件，讓 TipTap 留在 lazy chunk
- 需要圖片上傳與範本變數的欄位，可在此 base 外包一層 wrapper，封裝自己的 draft 格式、圖片上傳、template var panel；範本變數 chip 支援打 %% inline autocomplete、打字 %Key% 自動轉 chip（手寫 InputRule + nodePasteRule，未知 key 不轉）、chip 可拖曳重排（ProseMirror draggable + Dropcursor）
- **注意**：tableStructureEditing 的「選單開啟時列/欄範圍高亮」必須用 ProseMirror Decoration 實作（rte-table-highlight.plugin），不可改用 classList——PM 管理的 cell DOM 上手動加 class 會被 wrapper 的 %% autocomplete plugin 在 blur 觸發的重繪連 nodeview 一起抹掉（2026-07-25 實證：class 加 5 次結束 0、無 remove）；且 component 單測無 wrapper 測不出，須真 app 目視
- **注意**：RTE 文字色票 hex 為寫死值（contenteditable inline style 無法套 CSS var），與 DS token 為手動同步；SSOT 是各框架實作裡的色票常數 TEXT_COLORS（檔案位置見框架說明），改色時同步兩件事：(a) 該常數（component 與貼上顏色吸附的 snapPasteColor 都由它推導，改一處即生效）(b) 元件測試裡的色票斷言
- **注意**：文件內容裡的文字顏色不會跟著深色模式換，深色底上有幾色看不清楚：一般底上紅 4.32、藍 4.05、紫 3.68、灰 4.44，表格標題列上除了黃以外都低於 4.5:1。從網頁或文件貼上、自己帶黑色的字只有 1.18:1。產品開深色之前要先處理。
- 深色模式：框線、底、佔位字跟 [Textarea](textarea.md) 相同；輸入中的框線是 `--text/body-light`（7.13:1），淺色是 `--border/primary-darker`。表格的操作選單滑過是 `--surface/strong`，刪除那一項滑過是 20% 的紅，淺色是 10%。這一頁寫的深色模式樣式，Angular v0.31.1（含）以前的版本還沒有全部做好。
