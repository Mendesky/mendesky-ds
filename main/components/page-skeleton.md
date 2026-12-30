# Page Skeleton（page-skeleton）

分組：展示元件

頁面或頁面裡的一大塊還在載入時的佔位符。用 `variant` 選跟載入完的畫面同一種版型。表格用 [Data Table 資料表格](data-table.md) 時不用另外放，把它的 `state` 設成 loading 就會留著表頭、內容換成骨架。不管整頁還是一小段說明，已經知道版面長什麼樣就用骨架。使用者按了按鈕在等結果、又不知道要等多久時，用 [Spinner](spinner.md)。

## 用法

### Angular（v0.31.1）

`app-page-skeleton`

variant: board|table|list|cards|text · rows

[在範例網站看全部 5 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.31.1/components/?path=/docs/page-skeleton--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `variant` | `'board' \| 'table' \| 'list' \| 'cards' \| 'text'` | `'board'` | 版型：看板、表格、清單、卡片、文字 |
| `rows` | `number \| null` | `null` | 畫幾列；cards 是幾張、text 是幾行。沒給時 table、cards 是 6，list 是 5，text 是 3。board 固定，不看這個值 |

#### 程式碼範例

**清單還在載入**

```html
@if (loading()) {
  <app-page-skeleton variant="list" [rows]="4"></app-page-skeleton>
}
```

#### Angular 注意事項

- 表格用 app-data-table 時不用另外放：把它的 state 設成 loading，表頭會留著，內容換成骨架。

## 注意事項

- 頁面資料載入前的 shimmer 佔位動畫，防止 layout shift。版型和列數選得越接近載入完的樣子，內容出現時畫面越不會跳。
- 報讀軟體不念骨架裡的方塊。元件外層自動帶 `aria-busy="true"`，不用自己加；它不會念出「載入中」，要念的話由頁面自己放一段狀態文字。
- 閃光條的顏色是 `--skeleton/base` 和 `--skeleton/shine`，深淺各有一組值，`.sk-shimmer` 會跟著 `data-theme` 換；本體 v0.23.3（含）以前的版本寫死淺灰，深色時不會換。它是裝飾，不受 3:1 限制。深色的值是配深色的頁面、卡片、面板挑的，只比底亮一點；放在還沒有深色樣式的白底元件裡（例如 [Data Table 資料表格](data-table.md)），會變成白底上的深色條。

## 對照表

### 版型（variant）

| 值 | 畫什麼 | 用在 | 沒給 rows 時 |
| --- | --- | --- | --- |
| board（預設） | 上方工具列加並排的欄，欄裡是卡片 | 整頁看板 | 固定，不看 rows |
| table | 一列表頭加幾列資料 | 表格 | 6 列 |
| list | 圓形頭像加兩行文字 | 人員或項目清單 | 5 列 |
| cards | 一格一格的卡片 | 卡片牆 | 6 張 |
| text | 幾行文字，最後一行較短 | 一段說明、欄位內容 | 3 行 |
