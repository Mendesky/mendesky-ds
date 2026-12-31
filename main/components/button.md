# Button（button）

分組：互動元件

畫面上能點的操作都用它，不要自己寫原生的 `<button>`。只有選單裡的選項例外，那裡改用 [Menu Item](menu-item.md)，要在選項文字後面放標籤也是放在 [Menu Item](menu-item.md) 裡。打開 `loading` 後，[Spinner](spinner.md) 會取代圖示，按鈕換成灰底；點擊、Enter、空白鍵都不會觸發，焦點留在按鈕上。如果不給 `text`、自己放內容，**裡面的文字顏色一定要繼承按鈕**，寫 `color: inherit`。寫死顏色的話，ghost 和 elevated 在滑過、按下時的文字色會套不上。之前就出過這種事：ghost 滑過後變成深灰底配黑字。

## 部位

1. **外框**：整顆按鈕都可以點。高度跟著 `size` 走，XXS 17、XS 24、S 32、M 36、L 40 px。
2. **左側圖示**：用 `leftIcon` 放，可以不放。顏色會跟著按鈕的文字走，只有加了說明時例外，細節看「說明」那一項。
3. **左側標籤**：文字前面的小標籤，用 `leftLabel`、`centerLabel` 放，可以不放。畫出來的是 [Label](label.md)。
4. **文字**：`text` 寫這顆按鈕要做什麼。不給 `text` 的話，這裡可以改放你自己的內容。
5. **說明**：`description` 會顯示在文字下方，可以不放。加了它，整顆按鈕會改成靠左對齊，文字換成較深的標題色，說明是較淺的灰色，圖示則維持按鈕原本的顏色；滑過或按下時，文字和說明都換回按鈕的文字色，用鍵盤按住也一樣；停用和停用但可點的按鈕不換，一直是深色標題、灰色說明。主要按鈕（filled primary）、成功按鈕（filled success）、危險按鈕（filled danger）和灰底按鈕（filled neutral）例外：深藍、深綠、深紅、深灰底上用標題色看不清楚，所以平常、滑過、按下都用按鈕的白字，文字和說明對比在淺色模式分別是 4.52:1、4.58:1、4.66:1、5.57:1 以上，灰底按鈕在深色模式是 4.61:1 以上；停用時照上面的一般規則。版面也會跟著變：左側的圖示和標籤跑到文字上面一行，右側的標籤、圖示和快速鍵提示排到說明下面一行，所以按鈕可能不只兩行。
6. **右側標籤**：文字右邊的小標籤，用 `rightLabel` 放，可以不放。
7. **右側圖示**：用 `rightIcon` 放，可以不放。顏色規則跟左側圖示一樣。
8. **快速鍵提示**：`shortcut` 只是一段提示，按鈕不會幫你綁快速鍵；不傳或傳空字串就不顯示。每個鍵畫成一個框：框高 16px、圓角 3px、框距 2px，字色跟按鈕文字一樣，框線是文字色的 30%。字串裡有「+」就用「+」拆，`Ctrl+Shift+P` 是 Ctrl、Shift、P 三框；用「+」拆出空的一段時整段一框，`Ctrl++` 是一框。沒有「+」時 ⌘ ⇧ ⌥ ⌃ 各自一框，其餘的字合成一框，`⌘K` 是 ⌘、K 兩框；其他字串整段一框。範例和實際使用都不要用瀏覽器攔走的組合（⌘N、⌘T、⌘W），見 [Keyboard Help 快速鍵說明](keyboard-help.md)。XXS 放不下框，直接顯示原字串。選單裡的選項要用 [Menu Item](menu-item.md)，它沒有快速鍵提示。
9. **載入轉圈**：只在 `loading` 時出現，畫出來的是 [Spinner](spinner.md)，大小跟按鈕內建的圖示一樣：XXS、XS、S 是 12，M 是 16，L 是 24。這時畫面上只剩轉圈和 `loadingText`。沒給 `loadingText` 時，文字、標籤、說明、快速鍵提示、自己放的內容都還在按鈕裡，只是看不見，名稱跟載入前一樣；左右圖示則拿掉。

## 狀態

| 狀態 | 長怎樣、什麼時候出現 |
| --- | --- |
| 預設 | 底色和文字色由 `variant` 和 `color` 決定。主要按鈕（filled primary）是深藍底 #1a6489 配白字，對比 6.51:1。成功按鈕（filled success）是綠底 #538227 配白字，對比 4.58:1。灰底按鈕（filled neutral）是深灰底 #686868 配白字，對比 5.57:1（深色模式是 #5f6873，5.65:1）。危險按鈕不論哪一種外觀，紅底上一律是白字；filled danger 平常的底色是 #c94848，白字對比 4.66:1。ghost danger 平常沒有底色，字是 #c94848，白底上對比 4.66:1。outlined danger 平常是白底紅字紅框，字和框線都是 #c94848，對比 4.66:1。tonal danger 平常是淺灰底 #f1f3f5 配深紅字 #a53b3b，對比 5.74:1。 |
| 滑過 | filled primary 的底色變淺一階，成為 #287ea9，白字對比 4.52:1。其他 filled 的底色深一階：filled success 是 #446b20，白字對比 6.23:1；filled neutral 是 #535353，白字對比 7.69:1（深色模式改成亮一階的 #6c7683，4.61:1）。tonal、outlined、ghost 的 primary 也變成 #287ea9 配白字，對比 4.52:1。tonal、outlined、ghost 的其他顏色會變成實心底配淺色字，只有 outlined 的 success 不一樣，它維持白底、框線變成 #538227。filled、tonal、outlined、ghost 的 danger 滑過都是 #a53b3b 配白字，對比 6.39:1。elevated 則是浮起來，多一層陰影。直接放在 [Action Menu](action-menu.md) 選單外框裡的 ghost 按鈕，滑過、按下的顏色改成跟 [Menu Item](menu-item.md) 一致，範圍見 [Action Menu](action-menu.md) 的說明。 |
| 按下 | 底色深一階，filled primary 是 #0f4a67，白字對比 9.56:1。tonal、outlined、ghost 的 primary，加上 outlined 的 neutral 和 elevated，這五種按下也是 #0f4a67 配白字，elevated 的陰影會消失。filled success 是 #355319，outlined 的 success 也從白底變成同一個實心綠底 #355319，都配白字，對比 8.74:1。filled neutral 是 #333333，白字對比 12.63:1（深色模式是 #4b5461，7.66:1）。filled、tonal、outlined、ghost 的 danger 按下都是 #812e2e 配白字，對比 8.88:1。 |
| 焦點 | 用鍵盤移過來時，按鈕外圍會出現焦點框。用滑鼠點的話不會有。 |
| 停用 | 設了 `disabled` 就是灰底灰字，點了沒反應，鍵盤也移不過來。 |
| 停用但可點 | `disabled` 再加上 `clickableWhenDisabled`。看起來跟停用一樣，但還是點得到、鍵盤也移得過來。點下去不會執行操作，而是在按鈕上方顯示 `disabledMessage`，告訴使用者為什麼不能按；這段說明會一直留著，直到按鈕恢復可用。 |
| 停用並說明原因 | `disabled` 再加上 `disabledReason`（原因的文字）。看起來跟停用一模一樣：灰底灰字，滑鼠游標是禁止的樣子，滑過、按下都不變色。差別是滑鼠滑過、用鍵盤移到時，按鈕上方會出現提示框寫出原因（上方放不下改放下方），按鈕本身不放說明文字；原因太長會換行，窄畫面上不超出視窗。滑鼠停在按鈕上、或用鍵盤移到的焦點還在按鈕上，按鈕才變成停用時，原因會接著出現，不用移開再回來。用手指或觸控筆點了按鈕、按鈕才變成停用時，不會自己跳出來，再點一下才顯示。觸控裝置用手指或觸控筆點一下就出現，點別的地方或 4 秒後收起；iPad 接了鍵盤、觸控板時，用鍵盤移到、滑過一樣看得到。用鍵盤移到時出現的原因，滑鼠經過再移開也不收起。畫面上同一時間只有一個原因：另一個停用按鈕的原因出現時，前一個先收起。點了、按了都沒反應。用滑鼠點過別的地方、焦點被程式移過來時不會自己跳出來，要滑過才出現。外觀是凸起樣式（elevated）的按鈕停用時也沒有陰影，滑過、按下都一樣。載入中不顯示原因，照載入中的規則；載入結束回到停用並說明原因。Windows 高對比模式下，字和框線用系統的停用色，跟停用的按鈕一樣。 |
| 載入中 | 設了 `loading` 會換成灰底 #e7e7e7、字 #686868，字和轉圈再疊 85% 不透明，畫面上是 #7b7b7b，對按鈕自己的灰底 #e7e7e7 對比 3.42:1；載入中算暫時不能用的按鈕，WCAG 不要求 4.5:1。有給 `loadingText` 就顯示它，沒給就只看得到轉圈。滑過、按下都不換色，滑鼠游標變成等待的樣子。點擊、Enter、空白鍵都不會觸發，點擊也不會傳到外層，連頁面上「點外面就關」這類監聽都收不到。Windows 高對比模式下，字、框線、轉圈用系統的停用色，跟停用的按鈕一樣。同時設了 `disabled`、沒設 `disabledReason` 時，行為以停用為準，畫面上一樣是灰底配深灰字。同時設了 `disabled` 和 `disabledReason` 時照載入中：焦點留著、念出 `loadingLabel`，不顯示原因。 |

## 可以這樣做、不要這樣做

### 可以這樣做

- 載入中給 `loadingText`，像「儲存中…」，畫面上才看得出按鈕在忙什麼。要讓用報讀軟體的人也知道，另外設 `loadingLabel`。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.31.1/components/iframe.html?id=button--loading-keeps-focus&viewMode=story)）
- 按鈕暫時不能用、又想讓使用者知道原因，就打開 `clickableWhenDisabled`，再配一句 `disabledMessage`。按鈕一樣是灰的，但點下去會在上方跳出你寫的原因，總比讓人對著一顆沒反應的按鈕猛點好。
- 不需要點了才說、滑過就該看到原因時，改用 `disabledReason`。按鈕本身不放說明文字，原因在滑過、用鍵盤移到時出現在上方，觸控裝置點一下出現，報讀軟體也念得到。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.31.1/components/iframe.html?id=button--disabled-reason&viewMode=story)）
- 想讓按鈕跟外層一樣寬，加 `fullWidth` 就好。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.31.1/components/iframe.html?id=button--full-width&viewMode=story)）
- 做成切換鈕（按一下開、再按一下關）時，用 `ariaPressed` 告訴報讀軟體現在是按下還是沒按下。如果按鈕代表清單裡「目前這一項」，改用 `ariaCurrent`。
- 按鈕會打開放了 [Menu Item](menu-item.md) 的選單時，`ariaHaspopup` 設成 `menu`，`ariaExpanded` 跟著選單開關設成 true 或 false。這樣報讀軟體才知道按下去會跳出選單；在 Safari 上，選單關掉後也是靠 `ariaHaspopup` 和 `ariaExpanded` 一起認出這顆按鈕、把焦點還給它，少一個就認不出來。

### 不要這樣做

- 用淺底的危險按鈕（`variant="tonal"` 配 `color="danger"`）。它平常是淺灰底，容易看成一般按鈕。頁面上的危險操作用 `outlined`，確認視窗裡最後一步用 `filled`，選單裡用 [Menu Item](menu-item.md)。
- 在頁面上用沒有框的紅字按鈕（`variant="ghost"` 配 `color="danger"`）放危險操作。頁面上一律用 `outlined`，紅字只留給選單裡的選項，那裡用 [Menu Item](menu-item.md)。
- 只放圖示，卻沒給 `ariaLabel`。報讀軟體會念不出這顆按鈕叫什麼，開發模式下 console 也會警告你。這種按鈕通常直接用 [Icon Button](icon-btn.md) 就好；真的要用按鈕的外觀，`ariaLabel` 一定要補上。
- 在按鈕裡面再塞連結、按鈕或勾選框。用鍵盤或報讀軟體的人，沒辦法單獨操作裡面那一個。
- 以為設了 `shortcut`，按快速鍵就會觸發。它只會在按鈕上顯示一段提示文字，真正的快速鍵要自己另外綁。
- 載入中另外把 `disabled` 綁成跟 `loading` 同一個條件。那樣會以停用為準：焦點照舊掉到頁面最上面，`loadingLabel` 也不念；滑鼠點擊會穿過內層按鈕、落在元件本身上，使用端接在元件上的點擊處理照樣會執行。

## 用法

### Angular（v0.31.1）

`app-button`

variant: filled|tonal|outlined|ghost|elevated · color: primary|success|danger|neutral · size: XXS|XS|S|M|L · leftIcon/rightIcon · [disabled] [fullWidth] [loading] loadingText loadingLabel · [clickableWhenDisabled] [disabledMessage] · disabledReason · ariaLabel [ariaPressed] [ariaCurrent] · ariaHaspopup [ariaExpanded] · (btnClick) (disabledClick)

[在範例網站看全部 29 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.31.1/components/?path=/docs/button--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `variant` | `ButtonVariant` | `'filled'` | filled \| tonal \| outlined \| ghost \| elevated |
| `color` | `ButtonColor` | `'primary'` | primary \| success \| danger \| neutral（elevated 不需指定） |
| `size` | `ButtonSize` | `'M'` | XXS(17px) \| XS(24px) \| S(32px) \| M(36px) \| L(40px) |
| `text` | `string` | `''` | 按鈕文字 |
| `leftIcon` | `string` |  | 左側 icon 名稱（icon registry） |
| `rightIcon` | `string` |  | 右側 icon 名稱 |
| `disabled` | `boolean` | `false` | 禁用狀態 |
| `fullWidth` | `boolean` | `false` | 撐滿父容器寬度 |
| `loading` | `boolean` | `false` | 處理中狀態；按鈕換成灰底 #e7e7e7、#686868 字（字與轉圈另疊 85% 透明度，畫面上約 #7b7b7b、對比 3.42:1；處理中算暫時不能用，WCAG 1.4.3 不要求 4.5:1），app-spinner 取代 icon（XXS、XS、S 12px；M 16px；L 24px）。點擊、Enter、Space 都不送 btnClick；點擊不冒泡（寫在 app-button 上的 (click) 與 document 層的「點外面就關」都收不到），Enter、Space 的 keydown 也不往外層傳；處理中按下、處理結束時還按著的 Enter 連發與 Space 放開也不送；滑過、按下不換色。焦點留在按鈕上（不設原生 disabled，改用 aria-disabled="true"、aria-busy="true"），用鍵盤送出的人處理結束後還在原處（Safari 用滑鼠點按鈕時本來就不會把焦點放到按鈕上）。處理中不要另外把 disabled 綁成同一個條件（例如 [disabled]="saving" [loading]="saving"），那樣會以 disabled 為準、焦點照舊掉走。沒設 loadingText 時，按鈕裡的字（文字、投影內容、標籤、說明、快捷鍵）都收成看不見、報讀照念，按鈕名稱跟處理前一樣。強制色彩下字、框線、轉圈是系統的停用色（GrayText），跟原生停用一樣。同時設了 disabled、沒設 disabledReason 時以 disabled 為準：原生停用（焦點照舊會掉走，loadingLabel 不念），設了 clickableWhenDisabled 也一樣；同時設了 disabled 與 disabledReason 時照處理中（焦點留著、aria-busy、念 loadingLabel），不顯示原因，處理結束後回到停用並帶原因；外觀是同一個灰底；名稱跟沒停用時一樣：沒設 loadingText 時保留原名稱，設了就是 loadingText。要讓報讀軟體念出在等什麼，設 loadingLabel |
| `loadingText` | `string` | `''` | loading=true 時顯示的替換文字（選填）。它換掉按鈕上的字，等於換按鈕名稱，報讀軟體不會主動念；要念出來用 loadingLabel |
| `loadingLabel` | `string` | `''` | 處理中念給報讀軟體聽的話（例：「送出中」）。設了就在按鈕外面放一個一直存在、看不見的 role="status"，處理中填字、結束清空；同時設了 disabled、沒設 disabledReason 時不填（設了原因時照處理中填字）。沒設就不放，處理中不會主動念任何話。loadingLabel 一開始就設好、不要跟著 loading 一起切換：報讀軟體只念已經在畫面上的區域裡新出現的字，按鈕一出現就是處理中、或 loadingLabel 跟 loading 同時設時，第一次常常不會念 |
| `description` | `string` | `''` | 雙行模式：名稱下方的說明文字。有值時 height:auto、文字靠左。選單裡的選項改用 app-menu-item 的 description |
| `shortcut` | `string` | `''` | 鍵盤快速鍵提示（e.g. "⌘K"、"Ctrl+Shift+P"），顯示在按鈕右側，每個鍵一個框。有「+」用「+」拆，拆出空的一段時整段一框（"Ctrl++" 是一框）；沒有「+」時 ⌘ ⇧ ⌥ ⌃ 各自一框，其餘合成一框；其他字串整段一框。XXS 放不下框，直接顯示原字串。框只給眼睛看，報讀念原字串。只顯示提示，不綁定快速鍵行為；不傳或傳空字串就不顯示。選單裡的選項要用 app-menu-item，它沒有這個設定。 |
| `clickableWhenDisabled` | `boolean` | `false` | true 時改用 aria-disabled 取代原生 disabled，讓點擊事件仍可穿透。適用於「需顯示 disabled 原因」的主動作按鈕。處理中（loading）時例外：還是原生停用，點擊收不到、(disabledClick) 不觸發，焦點也會掉走。同時設了 disabledReason 時以 disabledReason 為準（見該列）。 |
| `disabledMessage` | `string \| string[]` | `[]` | clickableWhenDisabled=true 且 disabled=true 時，點擊按鈕上方顯示的 tooltip 訊息。單條傳 string，多條傳 string[]（以 bullet list 呈現）。 |
| `disabledReason` | `string` | `''` | 停用的原因。disabled 為 true 而且這裡有字時：內層按鈕改用 aria-disabled（不用原生 disabled），Tab 停得到；滑鼠滑過、用鍵盤移到時，按鈕上方 8px 出現提示框（上方放不下換到下方；白底 #686868 字，5.57:1，長原因最寬 520px 換行，窄畫面不超過視窗寬）；變成停用並帶原因時，滑鼠停在按鈕上、或用鍵盤移到的焦點還在按鈕上，也會接著出現（處理中結束時一樣）；用手指或觸控筆點了按鈕、按鈕才變成停用時，不會自己跳出來，再點一下才顯示。觸控裝置點一下出現（手指、觸控筆都算），點別處或 4 秒後關；iPad 接鍵盤、觸控板時滑過、鍵盤移到也看得到。滑鼠操作後程式把焦點放上來不出現。鍵盤焦點還在時滑鼠移開不關。同一時間只顯示一個停用原因（另一個打開時、焦點移到別處時關）。按 Esc 只關提示框、焦點不動，這次按鍵不往外傳（在對話框裡不會連對話框一起關），再按一次 Esc 才往外傳。報讀軟體念名稱、「停用」，接著從 aria-describedby 念原因。點擊、Enter、Space（含按住的連發）都沒反應：不送 btnClick、disabledClick，點擊不冒泡（寫在 app-button 上的 (click) 與 document 層的「點外面就關」都收不到），Enter、Space 的 keydown 也不往外層傳（放開的 keyup 照常往外傳）。外觀跟原生停用一樣（灰底 #e7e7e7、字 #d3d3d3、游標 not-allowed，滑過、按下不變色，elevated 滑過也沒有陰影），強制色彩下字與框線是 GrayText。處理中（loading）時不顯示原因，照處理中（焦點留著、aria-busy、念 loadingLabel），處理結束時，滑鼠停在按鈕上、或用鍵盤移到的焦點還在按鈕上，就接著顯示原因；用手指或觸控筆點過的不會自己跳出來，再點一下才顯示。同時設了 clickableWhenDisabled 時以這裡為準（點了不跳 disabledMessage），開發模式在 console 警告。沒停用時設了也沒作用；只設 disabled 不設原因時照舊原生停用（Tab 跳過）。 |
| `ariaLabel` | `string` | `''` | 報讀軟體念的名稱，套在內層 button 的 aria-label。只有圖示、沒有文字時必填；沒填時開發模式會在 console 警告。 |
| `ariaPressed` | `boolean \| null` | `null` | 切換鈕的按下／未按下狀態，套在內層 button 的 aria-pressed。null 表示不是切換鈕，不輸出。 |
| `ariaCurrent` | `ButtonAriaCurrent \| null` | `null` | 清單或導覽中的「目前這一項」，套在內層 button 的 aria-current。值為 'page' \| 'step' \| 'location' \| 'date' \| 'time' \| 'true' \| 'false'；null 不輸出。 |
| `ariaHaspopup` | `ButtonAriaHaspopup \| null` | `null` | 這顆按鈕會打開選單，套在內層 button 的 aria-haspopup。目前只接受 'menu'，用在打開放了 app-menu-item 的 app-action-menu 的按鈕；null 不輸出。Safari 關閉選單後，要同時有它和 ariaExpanded 才認得出觸發鈕、把焦點還給它。 |
| `ariaExpanded` | `boolean \| null` | `null` | 選單現在開著沒，套在內層 button 的 aria-expanded。綁選單的開關狀態，true／false 照實輸出；null 不輸出。 |
| `(btnClick)` | `EventEmitter` |  | 正常點擊事件輸出 |
| `(disabledClick)` | `EventEmitter` |  | clickableWhenDisabled=true 且 disabled=true 時，點擊觸發。父層監聽後可執行 scroll 到第一個欄位錯誤等操作。處理中（loading）時不觸發：那時按鈕是原生停用。 |
| `leftLabel` | `BtnLabelConfig \| null` | `null` | leftIcon 之後、文字之前的 app-label；null 為不顯示。格式 { text, color, size? } |
| `centerLabel` | `BtnLabelConfig \| null` | `null` | leftLabel 之後、文字之前的第二個 app-label；null 為不顯示 |
| `rightLabel` | `BtnLabelConfig \| null` | `null` | 文字之後、rightIcon 之前的 app-label；null 為不顯示 |

#### 程式碼範例

**基本用法**

```html
<app-button
  variant="filled"
  color="primary"
  size="M"
  text="確認"
  leftIcon="Done-OK"
  [disabled]="false"
  [fullWidth]="false"
  (btnClick)="onConfirm()"
></app-button>
```

**只有圖示時給名稱**

```html
<app-button
  variant="outlined"
  color="neutral"
  size="XS"
  leftIcon="LeftArrow"
  ariaLabel="上一頁"
  (btnClick)="goToPrevPage()"
></app-button>
```

**清單中標示目前這一項**

```html
<app-button
  [text]="item.label"
  [ariaCurrent]="item.id === currentId ? 'true' : null"
  (btnClick)="select(item.id)"
></app-button>
```

**打開選單的按鈕（例：每頁筆數）**

```html
<div class="page-size-wrap">
  <app-button
    variant="outlined"
    color="neutral"
    size="XS"
    [text]="'' + pageSize()"
    [ariaLabel]="'每頁顯示筆數 ' + pageSize()"
    ariaHaspopup="menu"
    [ariaExpanded]="pageSizeMenuOpen()"
    (btnClick)="pageSizeMenuOpen.set(!pageSizeMenuOpen())"
  ></app-button>
  @if (pageSizeMenuOpen()) {
    <app-action-menu ariaLabel="每頁顯示筆數" (closeMenu)="pageSizeMenuOpen.set(false)">
      @for (n of pageSizeOptions; track n) {
        <app-menu-item [label]="'' + n" [selected]="pageSize() === n" (itemClick)="pageSize.set(n)"></app-menu-item>
      }
    </app-action-menu>
  }
</div>
```

**停用的原因用提示框顯示（disabledReason）：滑過、用鍵盤移到時上方出現，按鈕本身不放說明文字**

```html
<app-button text="匯入" [disabled]="!!importBlockedReason()" [disabledReason]="importBlockedReason()"
  (btnClick)="startImport()"></app-button>
```

#### Angular 注意事項

- **注意**：ariaLabel 要寫成元件的設定（ariaLabel="…" 或 [ariaLabel]="…"）。直接寫 aria-label 或 [attr.aria-label] 會留在外層 app-button 上，到不了內層 button，報讀軟體讀不到。
- app-button 用 Angular 預設的樣式封裝（Emulated），內部的 .btn 等 class 帶有元件專屬的屬性選擇器；使用端要覆寫按鈕內部樣式，寫在使用端元件自己的樣式裡碰不到這些 class；要寫在全域樣式表並讓權重高於元件內的規則，或在元件樣式裡用 ::ng-deep。

### Vue（試做）（v0.4.0）

`<DsButton>`

variant: filled|tonal|outlined|ghost|elevated · color: primary|success|danger|neutral · size: XXS|XS|S|M|L · leftIcon/rightIcon · disabled fullWidth loading · clickableWhenDisabled disabledMessage · ariaLabel ariaPressed ariaCurrent · @btn-click @disabled-click

[在範例網站看全部 19 個範例](https://mendesky.github.io/mendesky-ds-vue/v0.4.0/components/?path=/docs/button--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `variant` | `ButtonVariant` | `'filled'` | filled \| tonal \| outlined \| ghost \| elevated |
| `color` | `ButtonColor` | `'primary'` | primary \| success \| danger \| neutral（elevated 不需指定） |
| `size` | `ButtonSize` | `'M'` | XXS(17px) \| XS(24px) \| S(32px) \| M(36px) \| L(40px) |
| `text` | `string` | `''` | 按鈕文字 |
| `leftIcon` | `string` |  | 左側 icon 名稱（icon registry） |
| `rightIcon` | `string` |  | 右側 icon 名稱 |
| `disabled` | `boolean` | `false` | 禁用狀態 |
| `fullWidth` | `boolean` | `false` | 撐滿父容器寬度 |
| `loading` | `boolean` | `false` | 載入中狀態；底色不變，spinner 取代 icon，點擊無效 |
| `loadingText` | `string` | `''` | loading=true 時顯示的替換文字（選填） |
| `description` | `string` | `''` | 雙行模式：名稱下方的說明文字。有值時 height:auto、文字靠左，適合 action-menu 列表項目 |
| `shortcut` | `string` | `''` | 鍵盤快速鍵提示（e.g. "⌘N"），顯示在按鈕右側。主要用於 action-menu 選項，參考 Fluent UI secondaryContent 模式。只顯示提示，不綁定快速鍵行為。 |
| `clickableWhenDisabled` | `boolean` | `false` | true 時改用 aria-disabled 取代原生 disabled，讓點擊事件仍可穿透。適用於「需顯示 disabled 原因」的主動作按鈕。 |
| `disabledMessage` | `string \| string[]` | `[]` | clickableWhenDisabled=true 且 disabled=true 時，點擊按鈕上方顯示的 tooltip 訊息。單條傳 string，多條傳 string[]（以 bullet list 呈現）。報讀軟體不用點，移到按鈕就念出來（aria-describedby）。 |
| `ariaLabel` | `string` | `''` | 報讀軟體念的名稱，套在內層 button 的 aria-label。只有圖示、沒有文字時必填；沒填時開發模式會在 console 警告。寫成 aria-label 屬性也會被當成這個 prop，落在內層 button。 |
| `ariaPressed` | `boolean \| null` | `null` | 切換鈕的按下／未按下狀態，套在內層 button 的 aria-pressed。null 表示不是切換鈕，不輸出。 |
| `ariaCurrent` | `ButtonAriaCurrent \| null` | `null` | 清單或導覽中的「目前這一項」，套在內層 button 的 aria-current。值為 'page' \| 'step' \| 'location' \| 'date' \| 'time' \| 'true' \| 'false'；null 不輸出。 |
| `@btn-click` | `() => void` |  | 正常點擊事件輸出 |
| `@disabled-click` | `() => void` |  | clickableWhenDisabled=true 且 disabled=true 時，點擊觸發。父層監聽後可執行 scroll 到第一個欄位錯誤等操作。 |
| `leftLabel` | `BtnLabelConfig \| null` | `null` | leftIcon 之後、文字之前的 DsLabel；null 為不顯示。格式 { text, color, size? } |
| `centerLabel` | `BtnLabelConfig \| null` | `null` | leftLabel 之後、文字之前的第二個 DsLabel；null 為不顯示 |
| `rightLabel` | `BtnLabelConfig \| null` | `null` | 文字之後、rightIcon 之前的 DsLabel；null 為不顯示 |

#### 程式碼範例

**基本用法**

```vue
<DsButton
  variant="filled"
  color="primary"
  size="M"
  text="確認"
  leftIcon="Done-OK"
  :disabled="false"
  :fullWidth="false"
  @btn-click="onConfirm()"
></DsButton>
```

**只有圖示時給名稱**

```vue
<DsButton
  variant="outlined"
  color="neutral"
  size="XS"
  leftIcon="LeftArrow"
  ariaLabel="上一頁"
  @btn-click="goToPrevPage()"
></DsButton>
```

## 無障礙

### 網頁和 APP 都要做到

- **鍵盤**：Tab 移到按鈕上，按 Enter 或空白鍵觸發。
- **鍵盤**：停用的按鈕，Tab 會直接跳過。載入中的按鈕 Tab 還停得下來，按 Enter 或空白鍵不會觸發。載入中按下的那一下（keydown）不會傳到外層，放開（keyup）照樣會傳到外層。載入中按下、載入結束才放開的 Enter 或空白鍵，連發和放開都不會再觸發一次，但照樣會傳到外層。停用但可點的按鈕還是停得下來，按 Enter 會跳出不能用的原因。
- **鍵盤**：停用並說明原因的按鈕 Tab 停得下來，停下來時上方出現原因；按 Enter 或空白鍵沒有反應，按下（keydown）不會傳到外層，放開（keyup）照樣會傳到外層。停用時按下、變回可用後才放開的空白鍵，放開不會觸發。按 Esc 收起原因，焦點留在按鈕上，這一下也不會傳到外層，放在對話框裡時對話框不會跟著關；原因收起後再按 Esc 才傳出去。
- **焦點**：用鍵盤移過來時，外圍會出現焦點框，樣式跟 DS 其他元件共用同一套。
- **焦點**：載入中焦點留在按鈕上，用鍵盤送出的人，載入結束後還在原處。同時設了 `disabled`、沒設 `disabledReason` 就是原生停用，焦點會掉到頁面最上面；設了 `disabledReason` 時焦點留著。Safari 用滑鼠點按鈕時，本來就不會把焦點放到按鈕上。
- **報讀軟體**：報讀軟體會念出按鈕上的文字，再告訴使用者這是按鈕。圖示不會念。
- **報讀軟體**：快速鍵提示的框只給眼睛看，報讀軟體不念框，念的是 `shortcut` 的原字串，跟拆成框之前一樣。
- **報讀軟體**：只放圖示、沒有文字的按鈕，名稱只能靠 `ariaLabel`。沒設的話報讀軟體念不出它叫什麼，開發模式下 console 會警告。
- **報讀軟體**：一旦設了 `ariaLabel`，報讀軟體就只念它，按鈕上的文字和載入中的 `loadingText` 都不念。所以有文字的按鈕，除非文字單獨看不出意思，不然不用設。
- **報讀軟體**：設了 `ariaPressed`，會念出現在是按下還是沒按下。`ariaCurrent` 只要不是 false，就會念出這是目前這一項。
- **報讀軟體**：設了 `ariaHaspopup`，報讀軟體會念出按下這顆按鈕會打開選單；`ariaExpanded` 則念出選單現在是開著還是關著。
- **報讀軟體**：載入中沒給 `loadingText` 時，按鈕名稱跟載入前一樣：按鈕裡的字看不見，報讀軟體照念。給了 `loadingText`，名稱就換成它。
- **報讀軟體**：名稱換成 `loadingText` 不會被主動念出來。要讓報讀軟體念出在等什麼，設 `loadingLabel`：設了才在按鈕外面放一段看不見的狀態文字，放了就一直留著，載入中填入、結束清空，報讀軟體會念出新出現的字。`loadingLabel` 一開始就設好，不要跟著 `loading` 一起切換，不然第一次常常不會念。同時設了 `disabled`、沒設 `disabledReason` 時不填字。
- **報讀軟體**：停用但可點的按鈕，報讀軟體會念出它是停用的，但使用者還是按得下去。按了之後跳出來的原因說明，Angular 版不會念；Vue 試做版 v0.4.0 移到按鈕上就會念出原因，不用先按。
- **報讀軟體**：停用並說明原因的按鈕，報讀軟體念完名稱與「停用」，接著念出原因。
- **動態**：載入轉圈跟 [Spinner](spinner.md) 一樣：0.8 秒轉一圈；使用者在系統裡開了「減少動態」，改成 2.4 秒轉一圈。
- **觸控**：每個尺寸都比手機建議的觸控範圍小。iOS 建議 44 點、Android 建議 48 dp，按鈕最高的 L 也只有 40 px。

### 網頁專屬

- **ARIA 與 HTML 語意**：裡面用的是原生 `button` 元素，`type="button"`，所以放在表單裡也不會不小心送出表單。
- **ARIA 與 HTML 語意**：停用用的是原生 `disabled`。載入中改用 `aria-disabled="true"` 加 `aria-busy="true"`，焦點才留得住；同時設了 `disabled`、沒設 `disabledReason` 時以原生 `disabled` 為準，加了 `clickableWhenDisabled` 也一樣；設了 `disabledReason` 時照樣是 `aria-disabled="true"` 加 `aria-busy="true"`。停用但可點用 `aria-disabled="true"`，這樣焦點和點擊都還在。停用並說明原因也用 `aria-disabled="true"`，焦點留著、點擊與 Enter、空白鍵由元件擋下；原因放在內層 button 外面一段看不見的文字，用 `aria-describedby` 指過去。
- **ARIA 與 HTML 語意**：`loadingLabel` 的狀態文字是 `role="status"`，放在內層 button 外面，不算進按鈕名稱。
- **ARIA 與 HTML 語意**：`ariaLabel`、`ariaPressed`、`ariaCurrent`、`ariaHaspopup`、`ariaExpanded` 會分別變成內層 button 的 `aria-label`、`aria-pressed`、`aria-current`、`aria-haspopup`、`aria-expanded`，沒設就不會出現。

## 注意事項

- Vue 試做版 v0.4.0 跟這份規格不同的地方：outlined、tonal 還沒有危險色，配 `color="danger"` 時沒有底色、框線和文字色；filled、ghost 的危險色還是舊的淺紅（filled 平常是 #ff7373）。灰底按鈕（filled neutral）還是舊的 #7d7d7d 配 #f1f3f5，Angular v0.31.1（含）以前也是。沒有 `disabledReason`、`loadingLabel`。載入中是原生停用，焦點會掉到頁面，沒給 `loadingText` 時也沒有名稱。
- 自己在按鈕裡放圖示時，顏色寫 `color: currentColor`，別寫死，這樣圖示才會跟著按鈕的文字變色。尺寸照按鈕大小挑：XXS、XS、S 用 `size="12"`，M 用 `size="16"`，L 用 `size="24"`，跟按鈕內建的左右圖示一樣。
- **注意**：改完記得把滑鼠移上去看一眼，圖示應該跟文字一起變色，不能停在原本的灰色。如果圖示上寫死了 `style="color:#686868"`，滑過就不會變，改成 `color: currentColor` 或 `color: inherit` 就好。

## 對照表

### Icon size 對應表

| 按鈕尺寸 | Icon size | Icon px | 說明 |
| --- | --- | --- | --- |
| XXS (17px) | size="12" | 12×12 | 極小按鈕，僅容圖示 |
| XS (24px) | size="12" | 12×12 | 小型操作按鈕 |
| S (32px) | size="12" | 12×12 | 標準輔助按鈕 |
| M (36px) | size="16" | 16×16 | 主要操作按鈕（預設） |
| L (40px) | size="24" | 24×24 | 大型主要按鈕 |

### 語意選用指引（Semantic Usage Guide）

| 操作語意 | variant / color | 視覺特徵 | 實際範例 |
| --- | --- | --- | --- |
| 取消 / 關閉 / 還原 / 清除 | elevated | 白底毛玻璃，低視覺重量，暗示「可退出」 | 取消、清除篩選、重設、上一步 |
| 逆流程 / 危險操作（確認視窗裡的最後一步） | filled / danger | 紅底實心，高警示感 | 刪除確認、封存確認（Dialog 內） |
| 逆流程 / 危險操作（直接放在頁面上） | outlined / danger | 白底紅字紅框，看得出危險，重量低於確認視窗裡的實心紅 | 撤回申請、移除項目 |
| 逆流程 / 危險操作（選單列表項目） | 不用按鈕，改用 [Menu Item](menu-item.md)，tone 設 danger | 紅色文字，無背景，適合選單密集排列；頁面上不用這種 | [Action Menu](action-menu.md) 裡的刪除、封存 |
| 完成階段任務（里程碑） | filled / success | 綠底實心，傳達「達成」與「正向推進」 | 送出申請、發布、完成並開始填寫 |
| 一般往下推進 / 搜尋 / 主要動作 | filled / primary | 深藍底實心配白字，主要動作視覺重量最高 | 下一步、套用、登入、查詢 |
| 情境捷徑（卡片內輔助操作） | tonal / neutral | 灰底軟質感，hover 變灰實心，低調工具感，不與 CTA 競爭 | 同上方地址、從範本匯入、套用預設值 |
| inline 新增（＋新增項目） | ghost / primary | 藍色文字，無背景，適合內容中插入的輕量操作 | ＋ 新增其他項目、全部已讀 |
| 並排時的次要選項 | outlined / primary | 藍色邊框，重量低於 filled，適合與 filled/primary 並排 | 查看全部通知、Microsoft 365 登入（與「登入」並列） |
| 中性導覽（非業務動作） | outlined / neutral | 灰色邊框，低調，不干擾主要流程 | 登出平台、歷史搜尋詞 |
