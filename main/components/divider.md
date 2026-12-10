# Divider（divider）

分組：展示元件

區塊分隔。

## 部位

1. **線**：1 px 的線，顏色由 `propClass` 決定：White 是白色，Grey20（預設）、Grey30、Grey40 一個比一個深。
2. **中央標籤**：只有水平線、而且打開 `showLabel` 時才有。白底、灰框、圓角的小框，疊在線的正中間，裡面是 `labelText`。線是 Grey30 或 Grey40 時，小框的框線跟著變深。

## 狀態

| 狀態 | 長怎樣、什麼時候出現 |
| --- | --- |
| 水平 | `display` 是 Row，預設就是這個。線橫跨整個寬度，上下各留 2 px。 |
| 水平、有標籤 | 上下的留白加大到 6 px，線改成疊在標籤後面，從標籤兩側露出來。 |
| 垂直 | `display` 是 Column。整塊固定 4 px 寬、40 px 高，上下各留 2 px，所以線本身是 36 px，不會跟著旁邊的內容拉長。垂直線沒有標籤，打開 `showLabel` 也不會顯示。 |

## 可以這樣做、不要這樣做

### 不要這樣做

- 打開 `showLabel` 卻沒給 `labelText`。標籤會顯示預設的「上滑顯示更多」，這句話多半跟你的畫面沒關係。
- 拿垂直線去分隔比 40 px 高的內容。整塊固定 40 px 高、線本身 36 px，旁邊的內容再高，線也不會跟著拉長。

## 用法

### Angular（v0.21.19）

`app-divider`

display: Row|Column · propClass: White|Grey20|Grey30|Grey40 · [showLabel] labelText

[在範例網站看全部 4 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.21.19/components/?path=/docs/divider--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `display` | `'Row' \| 'Column'` |  | 水平或垂直分隔線 |
| `propClass` | `DividerClass` | `'Grey20'` | White \| Grey20 \| Grey30 \| Grey40。**沒有 Grey10**（2026-08-18 撤除，DS 外部化後不存在）——需要更淡時只能用 Grey20 |
| `showLabel` | `boolean` |  | 是否顯示中間文字 |
| `labelText` | `string` |  | 中間顯示文字 |

#### 程式碼範例

**帶標籤的水平分隔線**

```html
<app-divider
  display="Row"
  propClass="Grey20"
  [showLabel]="true"
  labelText="或"
></app-divider>
```

## 無障礙

### 網頁和 APP 都要做到

- **報讀軟體**：線本身不念，報讀軟體也不會告訴使用者這裡分成了兩段。
- **報讀軟體**：中央標籤的文字會當成一般文字念出來。

### 網頁專屬

- **ARIA 與 HTML 語意**：線是沒有語意的 `<div>`，沒有 `role="separator"`。
