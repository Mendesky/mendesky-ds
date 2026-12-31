# Tooltips（tooltips）

分組：浮層元件

hover 時顯示說明文字。

## 用法

### Angular（v0.32.0）

`app-tooltips`

propClass: Down|Top|Left|Right · styles: Default|Dark · text

[在範例網站看全部 4 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.32.0/components/?path=/docs/tooltips--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `propClass` | `'Left' \| 'Down' \| 'Top' \| 'Right'` | `'Down'` | 箭頭位置（決定 tooltip 顯示方向） |
| `styles` | `'Default' \| 'Warning' \| 'Grey'` | `'Default'` | 外觀主題 |
| `text` | `string` | `'Description'` | tooltip 顯示內容 |

#### 程式碼範例

**出現在觸發元素上方，白色樣式**

```html
<app-tooltips
  propClass="Down"
  styles="Default"
  text="這是提示說明文字"
></app-tooltips>
```

#### Angular 注意事項

- 觸控裝置（手機、平板，沒有滑鼠的裝置）上 tooltip 不會出現，電腦不論視窗多窄都照常顯示。判斷條件跟滑過提示（appTooltip）一樣。

## 注意事項

- **注意**：（2026-04 更新）新開發建議改用 [Tooltip Directive (Portal)](tooltip-directive.md)（portal 模式），自動 portal 到 document.body 避免 overflow:hidden 裁切。[Tooltips](tooltips.md) 保留向後相容，但新功能不再使用。
- 觸控裝置（手機、平板這類沒有滑鼠的裝置）上不顯示，判斷條件跟 [Tooltip Directive (Portal)](tooltip-directive.md) 一樣。電腦把視窗拉窄照樣顯示。2026-11-04 起改成這樣，之前是寬度小於 1024px 就隱藏。

## 對照表

### 樣式說明

| styles | 背景 | 文字色 |
| --- | --- | --- |
| Default | #ffffff（--tooltip/background），深色 #2a313b | #686868（--text/body），深色 #b3bac5 |
| Grey | #939393（--button/neutral），深色 #5f6873（--button/neutral-dark） | #ffffff，深色也是。深色的灰底要換深一階，白字才有 5.65:1；Angular v0.31.1（含）以前的版本還沒有這個深色樣式 |
| Warning | #c94848（--button/error），深淺同色 | #ffffff，深色也是。不要用 --icon/warning：它深色時是淺紅 #f08080，白字只有 2.59:1 |

### 方向說明（propClass）

| 值 | 箭頭位置 | tooltip 相對觸發元素的位置 |
| --- | --- | --- |
| Top | 頂部 | 出現在元素下方 |
| Down | 底部 | 出現在元素上方 |
| Left | 左側 | 出現在元素右側 |
| Right | 右側 | 出現在元素左側 |
