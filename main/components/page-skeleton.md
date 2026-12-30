# Page Skeleton（page-skeleton）

分組：展示元件

頁面 loading 時的佔位符。

## 用法

### Angular（v0.28.1）

`app-page-skeleton`

variant: board|table|list|cards|text · rows

[在範例網站看全部 5 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.28.1/components/?path=/docs/page-skeleton--%E8%AA%AA%E6%98%8E)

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

- 頁面資料載入前的 shimmer 佔位動畫，防止 layout shift。
