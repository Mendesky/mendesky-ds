# Channel Icon 通路圖示（channel-icon）

分組：展示元件

在表格和清單裡，用一個小色塊表示某個聯絡管道（LINE、Email）能不能用。只要圖形、不分有沒有時，用 [Icon](icon.md)；要能點時，把它放進按鈕，或改用 [Icon Button](icon-btn.md)。

## 部位

1. **色塊**：用 `size` 設定寬高：16、20、24、32、36、48 px，預設 20 px。沒有 12 px，因為 LINE 圖形裡的字會糊掉。
2. **圖形**：寬度是色塊的四分之三，放在正中間。LINE 圖形裡的字在一般螢幕要到 24 px 才讀得清楚，更小時靠外形辨認。
3. **文字**：`label` 的內容。設了 `showLabel` 才顯示在色塊右邊，字級和顏色跟著周圍的文字。

## 可以這樣做、不要這樣做

### 可以這樣做

- 同一個位置固定放同樣的管道、同樣的順序，沒有的也畫出來。使用者掃過一整欄時，才看得出誰缺了哪一個。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.32.0/components/iframe.html?id=channel-icon--list&viewMode=story)）

### 不要這樣做

- 旁邊另外寫一段跟 `label` 一樣的文字。報讀軟體會念兩次，改成打開 `showLabel`。
- 用灰色表示傳送失敗或正在傳送。那是作業的狀態，用 [Status Dot 狀態點](status-dot.md)。

## 用法

### Angular（v0.32.0）

`app-channel-icon`

channel: line|email（必填）· state: on|off|unset · label（必填）· size: 16|20|24|32|36|48 · [showLabel]

[在範例網站看全部 4 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.32.0/components/?path=/docs/channel-icon--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `channel` | `'line' \| 'email'` |  | 管道，必填，決定圖形 |
| `state` | `'on' \| 'off' \| 'unset'` | `'unset'` | 有、沒有、未設定。後兩種長得一樣，靠 label 分辨 |
| `label` | `string` |  | 管道加狀態的文字，必填，例如「LINE：有」。沒顯示在畫面上時報讀軟體照念 |
| `size` | `'16' \| '20' \| '24' \| '32' \| '36' \| '48'` | `'20'` | 色塊的寬高（px） |
| `showLabel` | `boolean` | `false` | 在色塊右邊顯示 label。文字的字級和顏色跟著外層 |

#### 程式碼範例

**表格格子裡只放色塊（報讀軟體念 label）**

```html
<app-channel-icon channel="line" state="on" label="LINE：有"></app-channel-icon>
<app-channel-icon channel="email" state="off" label="Email：沒有"></app-channel-icon>
```

**色塊加文字**

```html
<app-channel-icon channel="email" state="unset" label="Email：未設定" [showLabel]="true"></app-channel-icon>
```

#### Angular 注意事項

- 旁邊已經有同樣的文字時，把那段文字交給 label 並設 [showLabel]="true"，不要兩邊各寫一次，報讀軟體會念兩遍。

## 無障礙

### 網頁和 APP 都要做到

- **焦點**：拿不到焦點，也不能點。需要操作時，把它放進按鈕或連結裡。
- **報讀軟體**：念出 `label`，不念圖形和顏色。
- **報讀軟體**：`label` 顯示在畫面上時也只念一次。

### 網頁專屬

- **ARIA 與 HTML 語意**：色塊是 `aria-hidden="true"`，`label` 是一段普通文字，沒顯示時用視覺隱藏的方式留著。
- **ARIA 與 HTML 語意**：強制色彩模式下，「有」是系統文字色的實心色塊，圖形用底色；「沒有」和「未設定」是只有外框的色塊，圖形照樣畫出來，用系統文字色。有沒有、哪一個管道都分得出來。

## 注意事項

- **注意**：「沒有」和「未設定」長得一樣，只有 `label` 的文字不同。使用者需要分辨這兩種時，打開 `showLabel`。
- **注意**：LINE 的標誌改了顏色，也放在色塊上，不符合 LINE 的標誌規範（https://line.me/en/logo）。規範要求原樣使用，電腦上至少 20 px、手機上至少 40 px，沒有寫內部系統可以例外。所以只用在內部系統，對外的頁面用 LINE 官方提供的標誌檔。
- `label` 一定要給，把管道和狀態都寫進去，例如「LINE：未設定」。沒有顯示在畫面上時，報讀軟體照樣會念。
- 灰色不是停用。它在說「這個管道沒有」，是要讓人看懂的資訊，所以圖形對底色要有 3:1（WCAG 1.4.11），不要改成更淺的灰。
- 深色模式：「有」跟淺色一樣；「沒有」和「未設定」是深灰底配淺灰圖形，數值見下面的表。這一頁寫的深色模式樣式，Angular v0.31.1（含）以前的版本還沒有全部做好。

## 對照表

### 狀態

| state | 意思 | 底色 | 圖形 | 圖形對底色 | 深色模式 |
| --- | --- | --- | --- | --- | --- |
| on | 有 | Color/Green/80 #5a8c2c | 白 #ffffff | 4.02 | 跟淺色相同 |
| off | 沒有 | Color/Grey/20 #e7e7e7 | Color/Grey/70 #7d7d7d | 3.33 | `--surface/strong`（#2d343e）底，`--text/body`（#b3bac5）圖形，6.43 |
| unset | 未設定 | 跟 off 相同 | 跟 off 相同 | 3.33 | 跟 off 相同 |

### 管道

| channel | 圖形 |
| --- | --- |
| line | 圖示登錄表的 `Line` |
| email | 圖示登錄表的 `Email` |
