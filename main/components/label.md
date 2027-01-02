# Label（label）

分組：展示元件

狀態、分類標籤。禁止用 div 自刻 badge。Badge 只放文字，不加 icon。**放在 ghost 按鈕裡用 White（白底灰框），不用 GreyOutline**：GreyOutline 是透明底，滑過時灰字疊在深灰底上看不清。藍、綠、紅底的按鈕（filled primary、success、danger）裡也用 White，透明底的灰字疊在深色底上看不清；灰底按鈕（filled neutral）裡透明底的標籤會自動變白字。**放在 [Menu Item](menu-item.md) 裡用 LightWhite**：選項滑過、按下或選中時底色變深，LightWhite 的字會自動變成淺色，不用自己寫樣式。**Purple / GreenOutline** 用來區分兩種類別（例如「推薦」與「精選」）；GreenOutline 的字重 600 由這一格提供，呼叫端不要自己補 CSS。**Grey80** 是深一階的灰（Color/Grey/80，#686868）：要灰色實心底配白字時用它，白字對比 5.57:1。Grey70（#7d7d7d）配白字只有 4.12:1，不到一般文字要的 4.5:1，小字讀起來吃力。**Salmon90** 是深一階的鮭魚色（Color/Salmon/90）：同一個畫面上已經有 Salmon、又要再表示另一種意思時用它，兩者靠深淺分開。KanbanDraft/Opened/DealClosed/Archiving/Archived 五色為 CornflowerBlue 漸層（淺→深對應流程階段），SSOT 來自 Figma 17248:269232（看板列表的 status pill 專用）。**text 綁使用者自由輸入的欄位時必須明示 wrap 設為 true（折行）或 truncate 設為 true 並加 tooltip（省略），不可留預設 nowrap** — 預設 nowrap 讓 min-content ＝ 整串寬、chip 在 flex 容器內不可收縮，長值會撐破容器或被祖先 overflow:hidden 靜默裁掉。

## 部位

1. **外框**：圓角 4 px 的小框，底色和框線由 `color` 決定。內距看 `size`，L 最大，XS 和 XXS 最小；XXS 的字另外縮成 12 px 中粗，是放在欄位標題旁邊那種小標記的尺寸。`shape` 設成 round 時是全圓角（膠囊形），左右內距至少 8 px，字不會貼到圓弧：XS、XXS 從 4 px 加到 8 px，其他尺寸不變。全圓角給一行的短標籤用：設了 `wrap` 折成三行以上時，第一行和最後一行的字會壓到圓弧，會折行的標籤用 default。
2. **左側圖示**：16 px。開 `showLeftIcon` 顯示內建的打勾；給了 `leftIconName` 就改畫那個圖示，不用另外開 `showLeftIcon`。顏色跟著文字走。
3. **編號**：開 `showNumberedList` 才有，是文字前面一個 16 px 的小圓，裡面固定寫「01」。一般是深灰圓白字，不跟底色混色。Salmon90、Grey80、Error、Purple、KanbanArchiving、KanbanArchived 反白：圓形用標籤的字色，數字用標籤的底色。透明底的三種（LightWhite、Transparent、GreyOutline）放在有底色的列上時也反白，例如 [Menu Item](menu-item.md)、[Result List](result-list.md) 的列滑過時：圓形用那一列的字色，數字用那一列的底色。自己做有底色的列時，要同時設 `--label-dot-bg`（圓形）和 `--label-dot-text`（數字）兩個 CSS 變數，編號才會反白。Grey16、Grey25 在深色模式時，圓形改用標籤的淺色字、數字是深色，目前只有 Angular 版這樣畫。其他實心彩色的標籤維持深灰圓，數字清楚，但圓形跟底色接近，不明顯。這套畫法的共用樣式從本體 v0.23.3 起才有；Angular v0.31.0（含）以前的版本和 Vue 版還是舊的畫法：一律深灰圓，淺色時會跟底色混色，深色底上的數字讀不清。
4. **文字**：`text` 的內容，預設是「Label」。文字色跟著 `color` 一起決定，不用自己設。
5. **右側圖示**：開 `showRightIcon` 才有，是三個點的圖示，顏色跟著文字走。

## 狀態

| 狀態 | 長怎樣、什麼時候出現 |
| --- | --- |
| 單行 | 預設的樣子。文字不換行，整串文字多長，標籤就多寬。標籤不能點，沒有滑過或停用的樣子。 |
| 換行 | 設了 `wrap`。標籤最寬到外層的寬度，放不下的字換到下一行。 |
| 截斷 | 設了 `truncate`。標籤最寬到外層的寬度，放不下的字變成「…」。 |

## 可以這樣做、不要這樣做

### 可以這樣做

- `text` 放的是使用者自己輸入的內容時，記得設 `wrap` 或 `truncate`。不設的話標籤會照著整串文字撐寬，長一點就把外層撐破，或被外層裁掉一截。用 `truncate` 的話，再配一個能看到全文的提示。

### 不要這樣做

- 只靠顏色表達意思，例如紅色代表有問題、綠色代表沒問題，文字卻都寫「狀態」。報讀軟體不念顏色，分不清紅綠的人也看不出差別，文字本身就要說得出是哪一種。
- 打開 `showNumberedList` 想顯示序號。小圓裡固定寫「01」，元件沒有屬性可以改這個數字。

## 用法

### Angular（v0.32.1）

`app-label`

color: White|GreyOutline|Grey70|Grey80|SoftBlue|Salmon|Golden|SeaGreen|Red|Purple|GreenOutline|Kanban×5 等（完整值域見 props）· size: XXS|XS|S|M|L · shape: default|round（全圓角） · text · [showLeftIcon] leftIconName（指定左側 app-icon，覆蓋內建打勾）· [wrap] 長文字折行 / [truncate] 單行省略

[在範例網站看全部 8 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.32.1/components/?path=/docs/label--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `color` | `LabelColor` | `'LightWhite'` | White \| Transparent \| GreyOutline \| LightWhite \| SoftBlue \| Red \| Salmon \| Salmon90 (#794234 實心白字，深一階的 Salmon) \| Green \| Grey25 \| Blue \| SeaGreen \| Grey70 \| Grey80 (#686868 實心白字，白字 5.57:1，深一階的 Grey70) \| Grey16 \| Error \| GreenAll \| Golden \| Purple (#8b5c91 實心白字) \| GreenOutline (白底 #5a8c2c 框與字、字重 600) \| KanbanDraft (#d3d3d3) \| KanbanOpened (#bac6fd) \| KanbanDealClosed (#8293da) \| KanbanArchiving (#5866a0) \| KanbanArchived (#333d66)。放在選單項目、結果清單的列、選單裡的 ghost 按鈕上，那一項滑過或選中變成實心底時：透明底的 LightWhite、Transparent、GreyOutline 字跟著變白；放在灰底按鈕（app-button 的 filled neutral）裡時是白字，按鈕停用時維持灰字；其他有自己底色的顏色字色不變（標籤在自己身上把 --text/body、--text/title、--text/body-light 還原成預設值），所以在外層改寫這三個變數，對有底色的標籤也不生效。 |
| `size` | `LabelSize` | `'L'` | XXS（12px/500，欄位 badge 用）\| XS \| S \| M \| L |
| `shape` | `'default' \| 'round'` | `'default'` | 外框形狀。default 是圓角 4px。round 是全圓角（膠囊形），左右內距至少 8px，字不會貼到圓弧：XS、XXS 從 4px 加到 8px，S、M 本來就是 8px，L 維持 12px；上下內距不變。有框的顏色（White、GreyOutline 等）框也跟著變全圓角。全圓角給一行的短標籤用：開 wrap 折成三行以上時，第一行和最後一行的字會壓到圓弧，會折行的標籤用 default。 |
| `text` | `string` | `'Label'` | 顯示文字 |
| `showLeftIcon` | `boolean` | `false` | 顯示內建左側打勾 icon（Done-OK 樣式） |
| `leftIconName` | `string` | `''` | 指定左側 icon（icon.registry key，如 Alert-Info）；設定時以 app-icon 渲染、覆蓋內建打勾 |
| `showRightIcon` | `boolean` | `false` | 顯示右側 More（三點）icon |
| `showNumberedList` | `boolean` | `false` | 顯示左側編號圓形 badge（01）。一般是深灰圓白字；Salmon90、Grey80、Error、Purple、KanbanArchiving、KanbanArchived 反白，圓形用標籤的字色、數字用標籤的底色。Grey16、Grey25 深色時圓形是標籤的淺色字、數字是深色。透明底的標籤（LightWhite、Transparent、GreyOutline）放在有底色的列上時，外層用 CSS 變數 --label-dot-bg（圓形）、--label-dot-text（數字）換色，app-menu-item、app-result-list、app-action-menu、app-button 的 filled neutral（停用時除外）已經設好；自己做有底色的列時要一起設。SoftBlue、Blue、SeaGreen、GreenAll、Golden、Salmon、Grey70、KanbanDealClosed 維持深灰圓白字，數字清楚，但圓形跟底色對比多半不到 3:1，不明顯 |
| `wrap` | `boolean` | `false` | 長文字折行（white-space: normal + max-width: 100% + word-break: break-word），取代預設 nowrap。**text 來自使用者自由輸入時必須開啟**（或改用 truncate） |
| `truncate` | `boolean` | `false` | 單行截斷（max-width: 100% + overflow hidden + ellipsis）。在無 flex-wrap 的 flex row 內需另給 chip min-width: 0 才生效；建議搭配 appTooltip 讓使用者看得到全文 |

#### 程式碼範例

**基本用法**

```html
<app-label
  color="SoftBlue"
  size="M"
  text="已發布"
></app-label>
```

**全圓角**

```html
<app-label color="White" size="XXS" shape="round" text="10000001"></app-label>
```

### Vue（試做）（v0.4.0）

`<DsLabel>`

color: White|GreyOutline|Grey70|SoftBlue|Salmon|Golden|SeaGreen|Red|Purple|GreenOutline|Kanban×5 等（完整值域見 props）· size: XXS|XS|S|M|L · text · showLeftIcon leftIconName（指定左側 DsIcon，覆蓋內建打勾）· wrap 長文字折行 / truncate 單行省略

[在範例網站看全部 4 個範例](https://mendesky.github.io/mendesky-ds-vue/v0.4.0/components/?path=/docs/label--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `color` | `LabelColor` | `'LightWhite'` | White \| Transparent \| GreyOutline \| LightWhite \| SoftBlue \| Red \| Salmon \| Green \| Grey25 \| Blue \| SeaGreen \| Grey70 \| Grey16 \| Error \| GreenAll \| Golden \| Purple (#8b5c91 實心白字) \| GreenOutline (白底 #5a8c2c 框與字、字重 600) \| KanbanDraft (#d3d3d3) \| KanbanOpened (#bac6fd) \| KanbanDealClosed (#8293da) \| KanbanArchiving (#5866a0) \| KanbanArchived (#333d66) |
| `size` | `LabelSize` | `'L'` | XXS（12px/500，欄位 badge 用）\| XS \| S \| M \| L |
| `text` | `string` | `'Label'` | 顯示文字 |
| `showLeftIcon` | `boolean` | `false` | 顯示內建左側打勾 icon（Done-OK 樣式） |
| `leftIconName` | `string` | `''` | 指定左側 icon（icon.registry key，如 Alert-Info）；設定時以 DsIcon 渲染、覆蓋內建打勾 |
| `showRightIcon` | `boolean` | `false` | 顯示右側 More（三點）icon |
| `showNumberedList` | `boolean` | `false` | 顯示左側編號圓形 badge（01） |
| `wrap` | `boolean` | `false` | 長文字折行（white-space: normal + max-width: 100% + word-break: break-word），取代預設 nowrap。**text 來自使用者自由輸入時必須開啟**（或改用 truncate） |
| `truncate` | `boolean` | `false` | 單行截斷（max-width: 100% + overflow hidden + ellipsis）。在無 flex-wrap 的 flex row 內需另給 chip min-width: 0 才生效；建議搭配 appTooltip 讓使用者看得到全文 |

#### 程式碼範例

**基本用法**

```vue
<DsLabel
  color="SoftBlue"
  size="M"
  text="已發布"
></DsLabel>
```

## 無障礙

### 網頁和 APP 都要做到

- **報讀軟體**：念出 `text`，不會說這是一個標籤，也不念顏色。有編號時，「01」也會念出來。
- **報讀軟體**：用 `leftIconName` 放的圖示不念。內建的打勾（`showLeftIcon`）和三個點（`showRightIcon`）沒有標成不念，也沒有名稱，報讀軟體會不會把它們念成一張圖，要看瀏覽器和報讀軟體。
- **報讀軟體**：文字被截斷時，報讀軟體還是會念出完整的文字，看畫面的人卻只看得到「…」。

### 網頁專屬

- **ARIA 與 HTML 語意**：外框和文字都是沒有語意的元素，沒有 `role`，也沒有任何 `aria-*` 屬性。

## 注意事項

- 透明底的三種（LightWhite、Transparent、GreyOutline）字和圖示的顏色來自 `--text/body-light`（LightWhite）或 `--text/body`（另外兩種），放在會換這些變數的外層裡會跟著變色，例如 [Menu Item](menu-item.md)、[Result List](result-list.md) 的列、[Action Menu](action-menu.md) 裡的 ghost 按鈕滑過時變白；深色模式選中的 [Menu Item](menu-item.md) 是淺藍底，這時變成深藍。其他顏色有自己的底色，標籤在自己身上把 `--text/body`、`--text/title`、`--text/body-light` 三個變數還原，字色固定跟自己的底配，外層怎麼換都不變，不會變成白底白字。代價是頁面在外層改寫這三個變數，對有底色的標籤也不生效。
