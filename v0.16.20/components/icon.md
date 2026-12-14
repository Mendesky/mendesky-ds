# Icon（icon）

分組：展示元件

所有圖示顯示。禁止用 inline style width/height 控制大小，用 size 屬性。

## 部位

1. **圖形**：`name` 對到圖示登錄表裡的一個圖形，畫在 24 × 24 的方格裡，再依 `size` 縮放，預設 24 px。線條和填色用 `currentColor`，所以圖示的顏色就是外層的文字色。只有兩個例外：`Alerts` 右上角的小紅點固定是紅色，`M365Color` 是 Microsoft 的四色標誌，這兩處不跟著外層變色。

## 狀態

| 狀態 | 長怎樣、什麼時候出現 |
| --- | --- |
| 一般 | 圖示只有這一種樣子：不能點，也沒有滑過、停用的變化。要能點的圖示改用 [Icon Button](icon-btn.md)。 |
| 找不到圖形 | `name` 在登錄表裡查不到時什麼都不畫，但還是佔著 `size` 那麼大的空位。畫面不會報錯，只有開發模式下 console 會警告。`name` 是空字串時不警告。 |

## 可以這樣做、不要這樣做

### 可以這樣做

- 放進按鈕這類滑過、按下會變色的元件裡時，顏色交給外層決定，圖示上不要寫顏色。在圖示上寫死顏色，按鈕滑過時文字變了色，圖示還停在原本的顏色。

### 不要這樣做

- 只放一個圖示就想表達意思，例如用紅色的警告圖示標出哪一列有問題，旁邊卻沒有任何文字。圖示對報讀軟體是隱形的，用報讀軟體的人完全不知道那裡出了問題。
- `name` 打錯，或用了登錄表裡沒有的名稱。畫面上只會留一塊空白，不會報錯，開發模式下的 console 警告是唯一的提示，改完記得看一眼。

## 用法

### Angular（v0.21.31）

`app-icon`

name（見 @mendesky/ds 的 ICON_REGISTRY）· size: 12|16|24|32|36|48 · 顏色透過父層 color CSS 或 style='color:...'

[在範例網站看全部 4 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.21.31/components/?path=/docs/icon--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `name` | `string` |  | Icon 名稱（見 Icons 章節完整列表） |
| `size` | `'12'\|'16'\|'24'\|'32'\|'36'\|'48'` | `'24'` | 渲染尺寸 px |

#### 程式碼範例

**使用規則**

```html
<!-- ✅ 正確：用 size input 控制大小 -->
<app-icon name="DownArrow" size="16" style="color:#686868"></app-icon>

<!-- ❌ 禁止：用 inline style 控制大小 -->
<app-icon name="DownArrow" style="width:16px;height:16px"></app-icon>

<!-- 顏色繼承父層 -->
<div style="color:#3a9ccd">
  <app-icon name="Search" size="24"></app-icon>
</div>
```

### Vue（試做）（v0.3.0）

`<DsIcon>`

name（見 ICON_REGISTRY）· size: 12|16|24|32|36|48 · 顏色透過父層 color CSS 或 style='color:...'

[在範例網站看全部 4 個範例](https://mendesky.github.io/mendesky-ds-vue/v0.3.0/components/?path=/docs/icon--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `name` | `string` |  | Icon 名稱（見 Icons 章節完整列表） |
| `size` | `'12'\|'16'\|'24'\|'32'\|'36'\|'48'` | `'24'` | 渲染尺寸 px |

#### 程式碼範例

**使用規則**

```vue
<!-- ✅ 正確：用 size 控制大小 -->
<DsIcon name="DownArrow" size="16" style="color:#686868" />

<!-- ❌ 禁止：用 inline style 控制大小 -->
<DsIcon name="DownArrow" style="width:16px;height:16px" />

<!-- 顏色繼承父層 -->
<div style="color:#3a9ccd">
  <DsIcon name="Search" size="24" />
</div>
```

## 無障礙

### 網頁和 APP 都要做到

- **報讀軟體**：圖示本身不念，報讀軟體會直接跳過。
- **報讀軟體**：所以圖示要表達意思時，旁邊得有文字，或由外層的元件給名稱，例如 [Icon Button](icon-btn.md) 的 `ariaLabel`。

### 網頁專屬

- **ARIA 與 HTML 語意**：裡面是 `<svg>`，固定加上 `aria-hidden="true"`，元件沒有屬性可以拿掉它。

## 注意事項

- **注意**：禁止安裝任何第三方 icon library（Font Awesome、Material Icons 等），一律使用 [Icon](icon.md) + 本體的圖示登錄表 ICON_REGISTRY（src/icons/icons.ts）。
