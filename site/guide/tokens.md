# 色彩與 token

這篇說明 DS 的設計 token：顏色、圓角、間距等數值怎麼命名、怎麼分組、寫樣式時怎麼引用。
寫任何顏色之前讀一次。拿設計稿的色碼要找對應 token 時，回來查[Figma 色碼怎麼對照](#figma-色碼怎麼對照)。

## 一律用 `var(token)`，不寫死色碼

顏色一律用 CSS 變數，不要寫死色碼。

```scss
// ✅ 用 token
.title {
  color: var(--text\/title);
  border-bottom: 1px solid var(--border\/primary);
}

// ❌ 寫死色碼
.title {
  color: #1c1c2e;
  border-bottom: 1px solid #e7e7e7;
}
```

原因：

- token 全部定義在本體 repo（mendesky-ds）的 `styles/core.scss` 的 `:root`。值只在這一處，改了以後用到它的地方一起變。
- 同值、不同用途的顏色是不同的 token，日後才能分開調整。例如 `--badge/unread` 與 `--button/error` 都是 #c94848，但「未讀」不是錯誤，所以各有一個 token。寫死色碼就分不出來了。

## 命名方式

- 名稱用斜線分層：`--類別/名稱`。例如 `--text/body`、`--border/primary`、`--button/action`。
- 色票用 `--color/色系/階`。例如 `--color/grey/20`、`--color/calmblue/60`。
- 少數 token 沒有斜線，例如 `--sidebar-width`、`--ease-enter`、`--color-primary`。
- 圓角 token 的拼字是 `radious`（例如 `--radious/md`）。照原樣寫。
- 焦點框四個角都要是圓的。畫框的元素本來就有圓角時跟著它；沒有圓角的用 `--radious/sm`（4px）。只有幾個角圓的，直角的那幾個在有焦點時也補成 `--radious/sm`。框往內縮很多時，圓角要比往內縮的距離大，框才會是圓的。
- 焦點框的圓角跟著 `border-radius` 走，所以寫在畫框的元素上。畫框的不一定是拿到焦點的元素：輸入框和下拉選單由外層的框畫，資料表由捲動區旁邊的另一個元素畫。平常要維持直角的，只在有焦點時加圓角。

### 寫進 CSS 要跳脫斜線

CSS 變數名稱裡的斜線要寫成 `\/`：

```scss
.card {
  border-radius: var(--radious\/md);
  padding: var(--spacing\/md);
  background: var(--surface\/card);
}
```

下面表格的 token 名稱照 `core.scss` 原樣列出，已經含跳脫，可以直接複製。
文章內文為了好讀，寫成不跳脫的 `--text/body`。

## 分組

token 依用途分組。下面列常用的分組；完整清單見[本頁最後](#完整清單)。

### 文字顏色、邊框、灰階背景

<TokenTable groups="文字顏色,邊框,灰階背景" />

::: warning 白底上的淺灰
要「白底上看得出來的淺灰」，用 `--surface/subtle`（淺色時是 #f1f3f5）。
不要用 `--color/grey/10`（#fcfcfc）：它和白色只差 3/255，放在白底上等於沒有效果。
:::

| 用途 | 用這個 | 不要用 |
|---|---|---|
| 列或按鈕的 hover、區塊底色、表頭 | `--surface/subtle`（#f1f3f5） | `--color/white/20`、`--color/grey/10` |
| 比 hover 更深一階：選定態、進度條軌道 | `--surface/strong`（#e7e7e7） | `--color/grey/20` |

- 括號裡是淺色時的值。淺色時跟對應的色票同值，但色票在深色時不會變，會留下一塊淺色底，上面的字又已經變淺，看不到字。
- DS 自己還有地方用 `--color/white/20`，例如點擊複製（`.app-copy`）的 hover 底色，之後會分批換掉。新寫的樣式不要照抄。
- 這兩個底色都是不透明的。半透明底會讓下層的漸層或光暈透上來。

上表的淺灰是給一般的列和區塊用的。從一串選項裡挑一個的清單（<ComponentLink id="menu-item" />、<ComponentLink id="select" /> 和 <ComponentLink id="autocomplete" /> 的下拉選項、<ComponentLink id="result-list" /> 的列）不用淺灰，改用下面的「選項狀態」。

### 用途色

照「用在哪裡」命名的底色、文字、狀態色，深淺各有一個值。新寫的樣式優先用這一組：

- 底色用 `--surface/*`，不要用 `--button/white`、`--color/white/20` 這類照顏色命名的 token。
- 實心色底上的白字、白色圖示與白色框線用 `--text/on-fill`，它深淺都是白色。
- 不要拿 `--label/secondary`、`--border/white` 當白字或白框。它們是底色與浮層框線的名字，深色時會變成深色，放在實心色底上會看不清楚。
- 「白」這種名字同時被當成底色和字，深色時沒辦法兩邊都對，所以分成兩個名字。

<TokenTable groups="用途色" />

### 選項狀態

上面那幾種清單共用這一組顏色，同一種狀態在每一種清單裡都長得一樣。值都指向現有的色票，這組 token 只是給它們一個共用的名字：要改選項的顏色，改這裡就好，不用到每個元件各改一次。

<TokenTable groups="選項狀態" />

- 滑過和用鍵盤移到是同一個顏色。按下比滑過深一階。
- 「目前選的值」是最深的藍：<ComponentLink id="menu-item" /> 設了 `selected` 的項目、<ComponentLink id="select" /> 下拉裡選取框目前的值。<ComponentLink id="result-list" /> 規格裡的「選中」指的是鍵盤或滑鼠移到的那一列，用的是滑過的中藍，不是這個深藍；<ComponentLink id="autocomplete" /> 沒有目前的值這種狀態。
- 目前選的值再滑過或按下時，底色不換，改在裡面畫一圈 2px 的框。選中已經是這組藍裡最深的一階，沒有更深的可以換；框用的是焦點框的顏色，不是新的記號。
- 滑過、按下、危險選項的底上，字用 `--option/text-on-fill`，深淺都是白色。滑過的中藍配白字是 4.52:1，剛好過 4.5:1；換成淺灰 #f1f3f5 只有 4.06:1。
- 目前選的值的底上，字用 `--option/text-on-selected`，不要用 `--option/text-on-fill`。深色時這個底是淺藍，要配深藍字（9.63:1）；配白字只有 1.44:1，看不到字。
- 自己做清單類的元件時，直接引用這組 token，並帶上色碼當備用值，例如 `var(--option\/hover, #287ea9)`。

### 按鈕色、Label 色

<TokenTable groups="按鈕色,Label 色" />

### 其他顏色

徽章、圖示、輸入框、背景、光暈、焦點環各有專用 token。

<TokenTable groups="徽章色,Icon 色,Input,背景,光暈,焦點環" />

### 圓角與間距

<TokenTable groups="圓角,間距" />

### 字體大小

Figma 小於 16px 的字級，實作用 `1em`。原因與字型 class 見[字型與文字樣式](./typography)。

<TokenTable groups="字體大小" />

### 其他分組

- **動效緩動**：`--ease-enter`、`--ease-exit`。用法見[動效](./motion)。
- **版面尺寸**：側欄寬度、頁首高度、卡片圓角與陰影等。
- **右下角 Dock**：右下角 Dock 群組的高度與項目間距。
- **Avatar 配色**：頭像底色。8 色、沒有對應色時的灰、文字頭像的預設藍綠，配白字都過 4.5:1；8 色之間在色盲模擬下也分得開。改任一色都要重算白字對比和色差，`core.scss` 那一段的註解寫了數字。
- **既有專案 Token**：`core.scss`「既有專案 Tokens」段，早期專案沿用。

## 色票（palette）

色票是各色系的完整色階，分組名稱是「色票 — 色系」，例如「色票 — Grey」。

- 每個色系都有 10 到 100 共十階。數字越大越深。例如 Grey 100 是 #333333，Grey 10 是 #fcfcfc。Red 和 Yellow 是例外，只收用得到的階：Red 是 85、90、100，原因見下一條；Yellow 只有 50，是狀態點「需注意」三角形的底色。它對白底只有 1.62:1，外面一定要加深色的框。
- 少數色系在兩階之間多一階，名稱用中間的數字：Green 85、Calm Blue 75、Soft Blue 85。都是為了白字對比：鄰近那一階配白字差一點到不了 4.5:1，才補一階剛好過的。`core.scss` 那一行的註解寫了兩邊的對比數字。Red 沒有完整色階，收的三階也是為了白字對比：原本的錯誤紅 #cc5252 不在任何色階裡，配白字只有 4.29:1，換成 Red 85 #c94848 才到 4.66:1。Red 90、Red 100 是 Red 85 疊 18%、36% 黑，給紅底 toast 的按鈕滑過、按下用（白字 6.39:1、8.88:1），跟成功綠按鈕的滑過、按下同一套疊法。
- 語意 token 的說明會註明取自哪一階。例如 `--button/action` 是 Calm Blue 60，`--label/accent-blue` 是 Blue 70。

以 Grey 為例：

<TokenTable groups="色票 — Grey" />

所有色系的色塊在下方[完整清單](#完整清單)的後段。

## 深色模式

::: warning 產品先不要打開深色
Angular v0.32.0 起，元件都有深色樣子，目前知道還沒做好的有兩個：

- <ComponentLink id="data-table" />：表格的底還是白色，欄名和次要的字已經變淺，只有 1.95:1，看不清楚。
- <ComponentLink id="reorder-handle" />：選單打開時，握把的底還是淺灰，圖示對底只有 1.58:1。平常、滑過、按下、焦點都沒有問題。

另外，<ComponentLink id="rich-text-editor" /> 的文件內容自己帶的文字顏色不會跟著變，有幾色在深色底上看不清楚。這三件事解決之前，產品先不要打開深色。

有 15 個元件只量過平常的樣子，滑過、按下、焦點還沒在深色下量過：<ComponentLink id="avatar" />、<ComponentLink id="check-chip-group" />、<ComponentLink id="ctrl-bar" />、<ComponentLink id="empty-state" />、<ComponentLink id="file-list" />、<ComponentLink id="footer" />、<ComponentLink id="inline-add" />、<ComponentLink id="keycap" />、<ComponentLink id="list-tag" />、<ComponentLink id="modal-close-btn" />、<ComponentLink id="option-card-group" />、<ComponentLink id="person-info" />、<ComponentLink id="reorder-status" />、<ComponentLink id="spinner" />、<ComponentLink id="toast-container" />。

v0.31.1（含）以前的版本，選單、浮層、頁籤、編輯器等元件也還沒全部做好。
:::

在 `<html>` 加 `data-theme` 打開：

| 寫法 | 結果 |
|---|---|
| 不寫 | 一律淺色 |
| `<html data-theme="dark">` | 一律深色 |
| `<html data-theme="auto">` | 跟著使用者電腦的深淺設定 |

- 只能寫在 `<html>`，不能只讓畫面的一塊變深。
- 列印一律用淺色。
- 切換按鈕、記住使用者的選擇，由產品自己做。手機瀏覽器工具列的顏色（`<meta name="theme-color">`）也不會跟著變，要一起改。
- token 表的「深色」欄是深色時的值；寫「同淺色」的是刻意不變；寫「還沒有」的還沒處理，深色時會留下淺色，新寫的樣式不要用。
- 色票（`--color/色系/階`）深淺同值。直接用色票的樣式在深色時不會變，所以要改用上面的用途色。
- 對比：文字到 4.5:1，用來辨識的圖形與框線（輸入框框線 `--border/control` 與 `--border/control-strong`、錯誤框線、焦點框、狀態點）到 3:1。
- 不在此限的有兩種：停用狀態，以及裝飾用的線。`--border/primary` 這類分隔線在深色卡片上只有 1.32:1，不要拿來當輸入框這種要靠框線辨識的框。
- 有兩組刻意不到 3:1：選項按下的底（2.25:1）和危險選項按下的底（2.29:1），都是對深色選單面板。按下的底只在按住的當下出現，放開就回到滑過的底；再亮就跟滑過分不出來。滑過的底都有到 3:1，看得出移到哪一列。
- 改深色值時，`scripts/dark-theme.test.mjs` 會重算。例外與刻意沒到的組合都列在那裡。

## Figma 色碼怎麼對照

1. 拿設計稿上的色碼，到 token 表找同值的 token。
2. 同一個色碼可能對到好幾個 token，挑用途相符的那個。例如 #939393 同時是 `--text/body-light`、`--text/disabled`、`--button/neutral`、`--input/prompt` 的值；停用狀態的文字就用 `--text/disabled`。例外是 <ComponentLink id="menu-item" />：停用的選項要把原因寫在下方，#939393 太深、跟能用的選項分不清楚，所以整項改用淺一階的 `--color/grey/50`（#aaaaaa）。
3. 對「值」，不要對「名字」。設計稿或原型裡的變數，可能和 DS token 同名不同值。例如原型的 `--grey-10` 是 #f1f3f5，對應的是 DS 的 `--color/white/20`；DS 的 `--color/grey/10` 則是 #fcfcfc。

## 完整清單

所有分組與色票的色塊：

<TokenTable />

## 相關

- [字型與文字樣式](./typography)
- [動效](./motion)
- [圖示](./icons)：圖示顏色也用 token
- [元件怎麼選](./choosing-components)
