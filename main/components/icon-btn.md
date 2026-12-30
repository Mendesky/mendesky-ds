# Icon Button（icon-btn）

分組：互動元件

工具列、表格操作、純圖示互動。禁止用 div 包 icon 模擬按鈕。

## 部位

1. **外框**：按鈕本身。大部分外觀是圓形；Block、Block-Transparent、PrimaryFilled 是 4 px 圓角的方形。大小跟著 `size`：12 是 24 px、16- 是 20 px、16 是 32 px（CardBtn 是 28 px）、24 是 44 px、32 是 60 px、36 是 68 px、48 是 88 px。Block 和 Block-Transparent 不固定大小，貼著圖示。
2. **圖示**：放進按鈕的 [Icon](icon.md)，圖示區是 `size` 的 px 見方。圖示的顏色跟著按鈕的文字色，滑過、按下時按鈕換色，圖示跟著換。
3. **轉圈**：設了 `loading` 才有，取代圖示。大小跟著 `size`，見注意事項裡載入中那一則。
4. **提示**：設了 `tooltip` 或 `shortcutHint` 才有。滑鼠停在按鈕上、或用鍵盤移到按鈕上，0.3 秒後出現，預設在按鈕上方。兩個都設時，`shortcutHint` 放在括號裡接在後面，例如「新增（N）」；只設 `shortcutHint` 時只顯示它。

## 狀態

| 狀態 | 長怎樣、什麼時候出現 |
| --- | --- |
| 滑過、按下 | 各外觀滑過、按下會換底色或圖示色。PrimaryFilled 滑過時底色變淺成 #287ea9、按下變深成 #0f4a67，圖示一直是白色，不用透明度淡化。 |
| 啟用 | 設了 `active`。Normal、CardBtnPdSmall 變成綠底白色圖示；其他外觀設了也不會變色。 |
| 停用 | 設了 `disabled`。整顆淡成一半（PrimaryFilled 淡到 40%），滑鼠移上去是禁止的游標，點了沒反應，滑過也不變色。 |
| 載入中 | 設了 `loading`，[Spinner](spinner.md) 取代圖示。按鈕不會變淡：停用時整顆按鈕淡成一半，轉圈的對比會掉到 3:1 以下。點了沒反應，點擊也不會傳到外層；滑過不變色。tooltip 照常顯示，可以把它改成「產生 PDF 中…」這類說明；tooltip 打開時換字，畫面上的 tooltip 會跟著換。 |

## 可以這樣做、不要這樣做

### 可以這樣做

- 可以切換開和關的按鈕（例如粗體）設 `toggle`，報讀軟體才會念出它現在按下了沒；只設 `active` 只有顏色變。外觀要選 Normal 或 CardBtnPdSmall：只有這兩種設了 `active` 會變色，其他外觀開和關看起來一樣。

### 不要這樣做

- 只設 `tooltip`，沒設 `ariaLabel`。tooltip 不會變成按鈕的名稱，圖示本身也不念，按鈕就沒有名稱，報讀軟體念不出它要做什麼。tooltip 只給看得到畫面的人看，滑過或用鍵盤移到時才出現。兩個都設，用同一句話。

## 用法

### Angular（v0.31.0）

`app-icon-btn`

size: 12|16-|16|24|32|36|48 · propClass: Normal|Warning|CardBtn|CardBtnPdSmall|Modal|SectionBtn|Drag|Block|Block-Transparent|PrimaryFilled · [active] [toggle] [disabled] [loading] loadingSize loadingLabel tooltip tooltipPos · ariaLabel · ariaHaspopup [ariaExpanded] · [tabIndex] · (btnClick)

[在範例網站看全部 9 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.31.0/components/?path=/docs/icon-btn--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `size` | `IconBtnSize` |  | '12' \| '16-' \| '16' \| '24' \| '32' \| '36' \| '48'（對應 icon px）。'12' 是 24×24，給 PrimaryFilled 用 |
| `propClass` | `IconBtnClass` | `'Normal'` | Normal \| Warning \| CardBtn \| CardBtnPdSmall \| Modal \| SectionBtn \| Drag \| Block \| Block-Transparent \| PrimaryFilled。PrimaryFilled 是深藍底 #1a6489 配白色圖示、圓角方形，給頁面主要的新增入口，搭配 size="12"；滑過底色變淺成 #287ea9、按下變深成 #0f4a67（跟 app-button 的 filled primary 同色），停用 40% 不透明；外觀同全域 .app-action-cta-btn。Normal、CardBtnPdSmall 滑過變藍 #287ea9、按下 #1a6489、選取中（active）綠 #538227，圖示都是白色。選取中再用滑鼠滑過或按下：Normal 變深綠 #446b20；CardBtnPdSmall 變成跟沒選取一樣的 #287ea9、#1a6489。選取中用鍵盤按住空白鍵（滑鼠不在按鈕上）時，兩種都是按下的藍 #1a6489。Warning 滑過 #a53b3b、按下 #812e2e；CardBtn 按下 #bebebe 配 #535353 圖示。放在白底頁面上（Modal 放在深色底上），每種外觀平常、滑過、按下、選取中的圖示對比都至少 3:1。Modal 的前提是使用端把圖示設成白色（範例在 #1c1c2e 上是 16.73:1）；沿用預設的灰 #686868 時，平常只有 3.00:1，滑過 1.88:1、按下 1.11:1。**沒有 Floating**（2026-08-18 撤除）：DS 外部化成 @mendesky/ds-angular 後該 variant 不存在。要「浮在 backdrop 上的白底圓鈕」請用 SectionBtn（size=24 剛好 44×44、透明底），白底圓形與落影由消費端的 wrapper 出（外包一層白底圓形容器並加落影）。 |
| `active` | `boolean` |  | 啟用/高亮狀態（Normal / CardBtnPdSmall 轉綠） |
| `toggle` | `boolean` | `false` | 切換按鈕模式；啟用後輸出 aria-pressed（隨 active 同步 true/false）。用於格式化、filter on/off 等可切換開關。 |
| `disabled` | `boolean` |  | 禁用狀態（opacity 0.5，cursor not-allowed）。同時設了 loading 時以 disabled 為準 |
| `loading` | `boolean` | `false` | 載入中：轉圈取代圖示，點了不送出，click 也不會傳到外層。Enter、Space 也不送出，keydown 不往外層傳；載入中按下、載入結束時還按著的 Enter 連發與 Space 放開也不送（焦點離開按鈕就重新計算）。不加原生 disabled（焦點留在按鈕上），改輸出 aria-busy 與 aria-disabled；不淡化。同時設了 disabled 時以 disabled 為準（原生停用，收不到按鍵） |
| `loadingSize` | `'12' \| '16' \| '24' \| '36' \| null` | `null` | 轉圈大小；null＝跟 size 走（12→12、16-／16→16、24／32→24、36／48→36）。投影的圖示比 size 小時，指定成圖示的大小 |
| `loadingLabel` | `string` | `''` | 載入中念給報讀軟體聽的話（例：「產生 PDF 中…」）。設了就在按鈕外面放一個一直存在、看不見的 role="status"，載入中填字、結束清空。只換 tooltip 報讀軟體不會念 |
| `ariaLabel` | `string` |  | 無障礙標籤，建議每顆按鈕都設定 |
| `ariaHaspopup` | `IconBtnAriaHaspopup \| null` | `null` | 這顆按鈕會打開選單，套在內層 button 的 aria-haspopup。目前只接受 'menu'，用在打開放了 app-menu-item 的 app-action-menu 的按鈕，例如 More；null 不輸出。Safari 關閉選單後，要同時有它和 ariaExpanded 才認得出觸發鈕、把焦點還給它。 |
| `ariaExpanded` | `boolean \| null` | `null` | 選單現在開著沒，套在內層 button 的 aria-expanded。綁選單的開關狀態，true／false 照實輸出；null 不輸出。 |
| `tooltip` | `string` | `''` | tooltip 文字。這個或 shortcutHint 有值才顯示（只設 shortcutHint 時只顯示它）。滑鼠停在按鈕上 0.3 秒後出現；停用時滑過也會出現。用鍵盤（Tab）移到按鈕上也會出現，焦點離開才收起，滑鼠經過再移開不收（2026-12-28 起）。按下按鈕（點擊、Enter、空白鍵）就收起，焦點留著，要移開再回來才會再出現：打開的浮層沒把焦點搬進去時，提示才不會浮在上面、吃掉關浮層的 Esc。按下後焦點還在、字又變了（換成「產生 PDF 中…」「已複製」），照焦點顯示新的字。切到別的視窗再切回來，切走前看得到才再出現。用滑鼠點了按鈕、或焦點被程式移過來（例如選單用滑鼠點選項關掉後）不會因為焦點出現；用 Esc、Enter 關掉選單、焦點回到按鈕時會出現。用鍵盤叫出的提示看得到時，按 Esc 只收起提示，焦點留在按鈕上，外層的對話框不跟著關，再按一次才往外傳；滑過出現的不攔，Esc 收起提示、同時傳給外層（用滑鼠點開浮層後焦點留在按鈕上，第一次 Esc 照常關浮層）；寫在 app-action-menu 的內容裡（同一個範本裡，包在 div、@for 裡也算；例如色票）時例外，Esc 照選單直接關。同時只有一個提示：鍵盤叫出的開著時滑過別顆，前一個收起。停用的按鈕 Tab 停不到；載入中的停得到，也會出現。觸控裝置（手機、平板；平板接了鍵盤、觸控板也算）不顯示提示 |
| `tooltipPos` | `'Down' \| 'Top' \| 'Left' \| 'Right'` | `'Down'` | tooltip 箭頭方向（Down = tooltip 在上方，Top = 在下方） |
| `shortcutHint` | `string` | `''` | 鍵盤快速鍵提示（e.g. "⌘N"），有值時自動 append 到 tooltip，顯示為「tooltip（shortcutHint）」。 |
| `tabIndex` | `number \| null` | `null` | 內層按鈕的 tabindex。放進表格或工具列這類「整組只停一次 Tab」的地方時設 -1，由外層管理焦點；null＝不輸出，照一般按鈕停得到。寫 [tabIndex]="-1"，不要寫成小寫的 tabindex（那會落在外層元素上） |
| `(btnClick)` | `EventEmitter<void>` |  | 點擊事件（disabled 或 loading 時不觸發） |

#### 程式碼範例

**基本用法**

```html
<app-icon-btn
  size="16"
  propClass="Normal"
  ariaLabel="編輯"
  (btnClick)="onEdit()">
  <app-icon name="Edit" size="16"></app-icon>
</app-icon-btn>
```

**打開選單的 More 按鈕：設 ariaHaspopup，ariaExpanded 綁選單開關**

```html
<app-icon-btn
  size="16"
  ariaLabel="更多操作"
  ariaHaspopup="menu"
  [ariaExpanded]="moreOpen()"
  (btnClick)="moreOpen.set(!moreOpen())">
  <app-icon name="More" size="16"></app-icon>
</app-icon-btn>
```

**頁面主要的新增入口：PrimaryFilled，ariaLabel 用滑過時提示的同一句話**

```html
<app-icon-btn
  size="12"
  propClass="PrimaryFilled"
  ariaLabel="新增項目"
  (btnClick)="onAdd()">
  <app-icon name="Plus" size="12"></app-icon>
</app-icon-btn>
```

## 無障礙

### 網頁和 APP 都要做到

- **鍵盤**：用鍵盤叫出的提示看得到時按 Esc，只收起提示，焦點留在按鈕上，這一下不往外傳，外層的對話框不會跟著關；再按一次 Esc 才照常傳出去。滑過出現的提示不攔：Esc 收起提示，同一下也傳出去（用滑鼠點開浮層後焦點留在按鈕上，第一次 Esc 照常關浮層）。寫在 [Action Menu](action-menu.md) 內容裡的圖示按鈕（同一個範本裡，包在區塊或迴圈裡也算；例如文字顏色的色票）例外：Esc 照選單直接關，跟 [Menu Item](menu-item.md) 一樣。
- **鍵盤**：按 Enter 或空白鍵按下按鈕，提示就收起，焦點留在按鈕上；要移開再回來才會再出現。按下去打開的浮層沒把焦點搬進去時，提示才不會浮在上面、吃掉關浮層的 Esc。按下後提示的字變了（換成「產生 PDF 中…」「已複製」），照焦點顯示新的字。
- **鍵盤**：載入中按 Enter 或空白鍵不會觸發。載入中按下的那一下（keydown）不會傳到外層，放開（keyup）照樣會傳到外層。載入中按下、載入結束才放開的 Enter 或空白鍵，連發和放開都不會再觸發一次，但照樣會傳到外層。
- **焦點**：載入中焦點留在按鈕上。如果改用停用，焦點所在的按鈕一停用，焦點就會掉到頁面最上面，鍵盤使用者要從頭找回來。
- **焦點**：用鍵盤移到按鈕上，提示會出現，焦點離開才收起；滑鼠經過再移開不會收起。停用的按鈕 Tab 會跳過，所以只有滑過才看得到；載入中的按鈕 Tab 停得到，提示照常出現。焦點在按鈕上時按鈕被停用，提示跟著收起。同一時間只有一個提示：鍵盤叫出的提示開著時滑過另一顆，前一個收起。觸控裝置（手機、平板；平板接了鍵盤、觸控板也算）不顯示提示。
- **焦點**：用滑鼠點了按鈕，提示不會因為按鈕拿到焦點而出現（滑鼠還停在上面時照滑過出現，移開就收起）。焦點被程式移回按鈕時看最後一次操作：用 Esc 或 Enter 關掉選單、焦點回到按鈕，提示會出現；用滑鼠點選項關掉選單，不會出現。切到別的視窗、分頁再切回來，焦點回到按鈕時照切走前的狀態：切走前看得到才再出現，用滑鼠點過、按下收起的都不會跳出來。切視窗、切分頁時按的 Cmd、Option、Ctrl（含 Ctrl+Shift+Tab 這類帶 Shift 的組合）不算改用鍵盤。
- **報讀軟體**：載入中會念出按鈕名稱，再念「忙碌中」「無法使用」。轉圈是裝飾用，不另外念。
- **報讀軟體**：要讓報讀軟體念出在等什麼，設 `loadingLabel`（例如「產生 PDF 中…」）。載入中時這段文字會主動念出來；載入結束就清空。只改 tooltip 不夠：tooltip 換字不會被念出來，報讀軟體也不會把 tooltip 當成按鈕的說明。
- **動態**：載入轉圈跟 [Spinner](spinner.md) 一樣：0.8 秒轉一圈；使用者在系統裡開了「減少動態」，改成 2.4 秒轉一圈。

### 網頁專屬

- **ARIA 與 HTML 語意**：載入中時內層按鈕加 `aria-busy="true"` 與 `aria-disabled="true"`，不加原生 `disabled`，焦點才留得住。同時設了 `disabled` 時，以 `disabled` 為準。
- **ARIA 與 HTML 語意**：設了 `loadingLabel` 才在按鈕外面放一個 `role="status"` 區域，視覺上隱藏；沒設就不放。放了之後區域一直留著，載入中填字、結束清空，內容改變時報讀軟體才會念。放在按鈕裡面不行：按鈕裡的內容只會被當成按鈕名稱，不會被當成狀態念出。

## 注意事項

- （2026-04 更新）tooltip 已綁在外層 wrapper div 而非 button 本身，disabled 狀態下 tooltip 仍正常顯示。內部使用 [Tooltip Directive (Portal)](tooltip-directive.md)（portal 模式）。
- 支援 :focus-visible focus ring（使用 `--focus-ring-*` tokens），僅鍵盤操作時顯示。
- 拿來打開選單時（例如 More），跟 [Button](button.md) 一樣設 `ariaHaspopup` 和 `ariaExpanded`，報讀軟體才知道它會打開選單、選單現在開著沒有。這兩個屬性落在裡面那顆按鈕上，Safari 關閉選單後也是靠這兩個屬性一起認出觸發鈕，少一個就認不出來。細節見 [Action Menu](action-menu.md) 的無障礙說明。
- 按下去要等結果時（例如等後端產生 PDF），打開 `loading`，不要自己把轉圈放進按鈕。載入中時 [Spinner](spinner.md) 取代圖示，大小跟著 `size`：12 用 12 px；16- 與 16 用 16 px；24 與 32 用 24 px；36 與 48 用 36 px。放進按鈕的圖示比這個小時，用 `loadingSize` 指定轉圈大小，轉圈才不會比原本的圖示大。
- 頁面上主要的新增入口（例如頁首的新增鈕）用實心主色：propClass 設為 PrimaryFilled，深藍底配白色圖示、圓角方形，size 搭配 12（圖示 12 px，按鈕 24×24）。顏色跟 [Button](button.md) 的主要按鈕（filled primary）一樣：平常 #1a6489（6.51:1），滑過變淺成 #287ea9（4.52:1），按下變深成 #0f4a67（9.56:1）。沒有元件可用的地方（例如空狀態裡的 [+]）用全域 class `.app-action-cta-btn`，外觀相同。它只有圖示，一律要設 `ariaLabel`，用滑過時提示的同一句話，報讀軟體才念得出這顆按鈕要做什麼。
- 放進「整組只停一次 Tab」的表格或工具列時，把 `tabIndex` 設成 -1，由外層管理焦點。設了之後 Tab 停不到它，外層一定要提供別的鍵盤走法。
