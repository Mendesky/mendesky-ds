# Status Dot 狀態點（status-dot）

分組：展示元件

在表格、清單和圖例裡，表示一筆作業走到哪一步。形狀和顏色一起變。要用有底色的膠囊標示分類或狀態時，用 [Label](label.md)；標示未讀時，用 [Badge](badge.md)。

## 部位

1. **點**：用 `size` 設定寬高，選項跟 [Icon](icon.md) 一樣：12、16、24、32、36、48 px。預設 12 px，適合放在表格和內文旁邊。跟圖示並排時，兩個用同一個 `size`。
2. **文字**：`label` 的內容。設了 `showLabel` 才顯示在點的右邊，字級和顏色跟著周圍的文字。

## 可以這樣做、不要這樣做

### 可以這樣做

- 在表格附近放一份圖例，讓使用者對得到每種形狀的意思。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.31.0/components/iframe.html?id=status-dot--legend&viewMode=story)）

### 不要這樣做

- 用它表示分頁或選單裡的未讀。未讀用 [Badge](badge.md)。
- 旁邊另外寫一段跟 `label` 一樣的文字。報讀軟體會念兩次，改成打開 `showLabel`。

## 用法

### Angular（v0.31.0）

`app-status-dot`

status: done|part|empty|warn|fail|na · label（必填）· size: 12|16|24|32|36|48 · [showLabel]

[在範例網站看全部 4 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.31.0/components/?path=/docs/status-dot--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `status` | `'done' \| 'part' \| 'empty' \| 'warn' \| 'fail' \| 'na'` | `'empty'` | 狀態，決定形狀和顏色：完成、部分完成、未完成、需注意、失敗、不適用 |
| `label` | `string` |  | 狀態的文字，必填。沒顯示在畫面上時報讀軟體照念 |
| `size` | `'12' \| '16' \| '24' \| '32' \| '36' \| '48'` | `'12'` | 寬高（px），選項跟 app-icon 一樣，但預設是 12，不是 24 |
| `showLabel` | `boolean` | `false` | 在點的右邊顯示 label。文字的字級和顏色跟著外層 |

#### 程式碼範例

**表格格子裡只放點（報讀軟體念 label）**

```html
<app-status-dot status="done" label="已完成"></app-status-dot>
```

**圖例：點加文字**

```html
<app-status-dot status="part" label="部分完成" [showLabel]="true"></app-status-dot>
```

#### Angular 注意事項

- 旁邊已經有同樣的文字時，把那段文字交給 label 並設 [showLabel]="true"，不要兩邊各寫一次，報讀軟體會念兩遍。

## 無障礙

### 網頁和 APP 都要做到

- **焦點**：拿不到焦點，也不能點。需要操作時，把它放進按鈕或連結裡。
- **報讀軟體**：念出 `label`，不念形狀和顏色。
- **報讀軟體**：`label` 顯示在畫面上時也只念一次。

### 網頁專屬

- **ARIA 與 HTML 語意**：圖形是 `aria-hidden="true"`，`label` 是一段普通文字，沒顯示時用視覺隱藏的方式留著。
- **ARIA 與 HTML 語意**：強制色彩模式下，圖形換成系統文字色，裡面的勾、✕ 和驚嘆號換成系統底色，六種形狀仍然分得出來。

## 注意事項

- **注意**：只放圖形時，附近要有圖例或文字說明意思。只寫在滑過才出現的提示框裡不算：觸控裝置上看不到。
- `label` 一定要給。沒有顯示在畫面上時，報讀軟體照樣會念。
- 「需注意」在 12、16 px 不畫驚嘆號。這麼小的時候，驚嘆號會蓋掉黃色，遠看就跟「失敗」的紅色不好分。
- 顏色對白底、對選取列的淡藍底 #eef9ff 都至少 3:1（WCAG 1.4.11）。「需注意」的黃色不夠，由外框達到。不要改用更淺的灰或藍。

## 對照表

### 狀態

| status | 意思 | 形狀 | 顏色 | 對白底 | 對選取列底色 |
| --- | --- | --- | --- | --- | --- |
| done | 完成 | 實心圓加勾 | Color/Green/80 #5a8c2c | 4.02 | 3.76 |
| part | 部分完成 | 半圓 | Color/CalmBlue/75 #287ea9 | 4.52 | 4.22 |
| empty | 未完成 | 虛線空心圓 | Color/Grey/80 #686868 | 5.57 | 5.21 |
| warn | 需注意 | 黃色三角形加外框，24 px 以上加驚嘆號 | 外框 Color/Gold/80 #92753c，底 Color/Yellow/50 #ffc21a | 4.35（外框） | 4.06（外框） |
| fail | 失敗 | 圓加 ✕ | Color/Red/90 #a53b3b | 6.39 | 5.97 |
| na | 不適用 | 橫線 | Color/Grey/70 #7d7d7d | 4.12 | 3.85 |
