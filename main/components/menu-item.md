# Menu Item（menu-item）

分組：互動元件

選單裡的每一項都用它。一項佔一列，可以是執行一個動作（編輯、封存、刪除），也可以是從幾個值裡選一個（排序方式、每頁筆數）。[Action Menu](action-menu.md) 要放了 [Menu Item](menu-item.md) 才算選單：報讀軟體會念出「選單」，方向鍵、Home、End、Tab 也改照選單的規則走，細節寫在 [Action Menu](action-menu.md) 的無障礙說明。另一種用法是放在選單外面，例如篩選視窗裡的排序區：那裡不是選單，但想跟選單裡的選項長得一樣，就用一排 [Menu Item](menu-item.md) 做成單選。至於有勾選、輸入框、套用按鈕的篩選面板，用 [Check Chip](check-chip.md)、[Button](button.md)，不要把 [Menu Item](menu-item.md) 放進去。

## 部位

1. **外框**：整列都可以點。放在 [Action Menu](action-menu.md) 裡會佔滿一整列；放在選單外面時，寬度跟著文字走。
2. **圖示**：`icon` 放 DS 的圖示名稱，顯示在文字左邊，可以不放。顏色跟著文字走。
3. **文字**：`label` 寫這一項要做什麼，或代表哪一個值，一定要給。
4. **說明**：`description` 顯示在文字下方，可以不放。加了它，文字會變成粗體標題，一般項目是標題色 `--text/title`，`tone` 設成 `danger` 時維持紅字；說明用一般文字的灰（`--text/body`，#686868，深色模式是 #b3bac5）：說明是小字，要 4.5:1，淺色模式更淺的 #939393 在白底只有 3.07:1。滑過、用鍵盤移到、按下、選中時，兩行都換成白字（深色模式選中時是深藍字）。說明一行最多約 16 個字，超過就換行，選單不會因為說明太長被撐得很寬；網址、編號這類一長串不能斷行的英數字也會斷開，不會超出說明框。停用的選項例外：標題不加粗，兩行都是停用的灰色，見下方的停用狀態。
5. **自訂內容**：接在文字後面，可以不放，例如標出類型或狀態的 [Label](label.md)。滑過、用鍵盤移到、按下、選中或面板開著時底色會換掉，這時項目把 `--text/body`、`--text/title`、`--text/body-light` 三個變數換成白色（`--option/text-on-fill`；深色模式選中時是深藍，`--option/text-on-selected`），用這三個變數的字都跟著變，不用自己另外寫樣式。透明底的 [Label](label.md)（LightWhite、Transparent、GreyOutline）字和圖示直接畫在項目的底上，也跟著變；標籤的編號反白，圓形用這個字色、數字用項目的底色。有自己底色的 [Label](label.md)（其他顏色）維持原本的字色，跟自己的底配，不會變成白底白字。自己寫死顏色的內容不會變。
6. **補充說明面板**：設了 `details` 才有，而且只在 [Action Menu](action-menu.md) 裡出現；放在選單外面的 [Menu Item](menu-item.md) 設了也不顯示。面板在選單右邊，跟選單隔 8px，頂端對齊這一列。標題就是 `label`，下面把 `details` 的每一個字串列成一條，前面加圓點，每一條都只能是純文字。面板寬 320px，文字太長會換行。外框跟選單一樣是半透明的白底、白框、圓角和陰影；深色模式是不透明的 `--surface/panel`（#232932）配 `--border/white`（#323a45）的框，Angular v0.31.1（含）以前的版本還沒有這個深色樣式。右邊放不下時改放在選單左邊，下面放不下時往上移，不會超出視窗。左右都放不下 320px 時，面板放在空間比較大的那一邊，縮窄到放得下；那一邊不到 200px 就不顯示面板，因為太窄的面板一行只剩幾個字，讀不下去。面板不會蓋住選單。選單放在其他浮層上時，面板一樣在選單旁邊，不會被浮層蓋住。
7. **右箭頭**：設了 `opensPanel` 才有，放在最右邊，表示點了會在選單旁邊打開另一個面板，選單不會關。顏色跟著文字走。

## 狀態

| 狀態 | 長怎樣、什麼時候出現 |
| --- | --- |
| 預設 | 灰字，沒有底色。 |
| 滑過 | 變成中藍實心底（`--option/hover`）配白字。[Select](select.md)、[Autocomplete](autocomplete.md) 的下拉選項和 [Result List](result-list.md) 的列，滑過也是這個顏色。在 Windows 高對比這類強制色彩模式下，瀏覽器會換掉自訂的底色，這時改在裡面畫一圈 2 px 的系統醒目色框，不塗滿：系統只有一種選取色，滑過也塗滿就跟選中分不出來。 |
| 按下 | 藍底再深一階（`--option/pressed`），字一樣是白色。強制色彩模式下跟滑過一樣是一圈內框。 |
| 焦點 | 用鍵盤移到這一項時，跟滑過一樣是中藍底配白字，外圍另外有一圈焦點框。選中的項目不一樣，見下方的選中狀態。放在 [Action Menu](action-menu.md) 裡時，焦點跟著滑鼠：滑鼠真的移到一個可用的項目，焦點就移過去，選單裡永遠只有一列有底色，按 Enter 執行的就是看得到的那一項，跟 Windows、Mac 內建的選單一樣。捲動時滑鼠停著不動，不算移到。停用的項目不會把焦點搶過去；滑鼠移出選單時，焦點留在原來那一項；焦點不在選單裡時（例如 [Action Menu](action-menu.md) 的 `autoFocusFirst` 設成 false、焦點留在錨點的輸入框），也不會被搶進來。焦點在選單裡的欄位時也不會被搶走，細節見 [Action Menu](action-menu.md)。中藍底和外圍的焦點框，只在最後一次操作是鍵盤時才出現：用滑鼠點開選單時，第一項雖然有焦點，但不塗色、不畫框。滑鼠停在一項上、改按方向鍵時，只有鍵盤移到的那一項有底色，滑鼠底下那一項不算滑過，滑鼠一動就恢復。放在 [Action Menu](action-menu.md) 外面的 [Menu Item](menu-item.md) 照舊：用鍵盤移到時才是這個樣子，焦點不跟著滑鼠。強制色彩模式下跟滑過一樣是一圈內框，外圍不另外畫焦點框。 |
| 選中 | `selected` 設成 true 時是最深的藍實心底（`--option/selected`）配白字；深色模式是淺藍底配深藍字（`--option/text-on-selected`），Angular v0.31.0（含）以前的版本深色選中時還是白字。這一項再被滑過、用鍵盤移到或按下時，底色不變，裡面多一圈 2 px 的藍框（`--option/selected-hover-ring`，淺色模式跟焦點框同色；深色模式是深一點的藍 #1a6489，在淺藍底上才看得清楚）；用鍵盤移到時，外圍不再畫焦點框，由這圈內框代替。淺色模式選中的藍已經是色票裡最深的一階，再換底色就沒有更深的可以用，所以改畫框；深色模式也一樣畫框。選中只靠底色表示，不加打勾或其他符號。`tone` 設成 `danger` 的項目選中時，一樣是選中的樣子。在強制色彩模式下，改用系統的選取色當底色，一樣是實心底，字和那三個變數都換成系統的選取字色（`HighlightText`）；再滑過、移到或按下時，內框改用系統選取色配的字色（`HighlightText`），跟選取底配成一對；用系統的文字色的話，有些對比主題在選取底上只有約 1.4～1.9:1。 |
| 危險 | `tone` 設成 `danger` 時是紅字（`--text/error`，#c94848，深色模式是 #f08080），圖示也是紅色；加了 `description` 也一樣，只有下面那行說明維持灰色。滑過、用鍵盤移到時是紅色實心底（`--option/danger-hover`）配白字，按下換成深一階的紅底（`--option/danger-pressed`）。強制色彩模式下跟一般項目一樣，滑過、移到、按下都是一圈內框。 |
| 面板開著 | 設了 `opensPanel` 的選項，`panelOpen` 設成 true 時跟滑過一樣，是中藍實心底配白字；危險項目是滑過時的紅底；設了 `selected` 為 true 的項目維持選中的底色（最深藍，深色模式是淺藍）。滑鼠移進旁邊的面板以後，這一項還是亮著，看得出面板是哪一項打開的。停用的選項不會變成這樣。在強制色彩模式下，藍底會被瀏覽器換掉，這時改用系統的選取色當底色，跟選中一樣，危險項目、滑過、按下時也是；Windows 原生選單打開子選單時，那一項也是這樣。 |
| 停用 | 設了 `disabled` 就整項換成 `--color/grey/50`（#aaaaaa；深色模式是 `--text/disabled`，#6b7480）：文字、圖示、說明都是這個灰，項目把 `--text/body`、`--text/title`、`--text/body-light` 三個變數也換成這個灰，自訂內容裡用這三個變數的字、透明底的 [Label](label.md) 都跟著變灰。文字一律是一般粗細，有說明也不加粗。比一般選項的字不明顯，看得出不能用，但原因還讀得清楚。沒有底色，滑過、按下都不會變。在選單裡鍵盤還是停得到，但點了、按了都沒反應，選單也不會關。強制色彩模式下，字和那三個變數都改用系統的停用字色（`GrayText`）。不想在選項下方放原因時，設 `disabledReason`：滑鼠滑過、用方向鍵移到這一項時，選項右側出現提示框寫出原因。右邊放不下換到左側；窄畫面左右都放不下時放在選項下方，下方也放不下時放在上方，不會蓋住選項本身，箭頭跟著換邊。觸控裝置用手指或觸控筆點一下就出現，選單不會關；iPad 接了鍵盤、觸控板時一樣看得到。用滑鼠點開選單、焦點自動落在這一項時不會自己跳出來，要滑過才出現。滑鼠停在這一項上、或用方向鍵移到的焦點還在這一項上，這一項才變成停用時，原因會接著出現，不用移開再回來。用手指或觸控筆點了這一項、這一項才變成停用時，不會自己跳出來，再點一下才顯示。選單裡同一時間只有一個原因：滑鼠停在一個停用選項、再用方向鍵移到別項時，前一個原因先收起。設了 `disabledReason` 的停用選項不顯示 `details` 面板。 |

## 可以這樣做、不要這樣做

### 可以這樣做

- 從幾個值裡選一個時，每一項都設 `selected`：選中的那項設 true，其他設 false。這樣報讀軟體才念得出哪一項已選取，打開選單時焦點也會直接停在目前的值上。
- 跟這組單選不同類的動作，例如排序選單裡的「還原預設」，放在最後一列，上面用一條分隔線隔開，分隔線標成 role="separator"。
- 刪除、封存這類危險動作，`tone` 設成 `danger`，文字也要寫清楚會做什麼，不要只靠紅色讓人看出危險。
- 選項暫時不能用時設 `disabled`。停用的選項在選單裡鍵盤還停得到，用報讀軟體的人也聽得到有這一項。
- 停用時把原因寫在 `description`，例如「先完成上一步才能使用」。原因一直顯示在選項下方，不用滑過或點了才看得到；報讀軟體也會在名稱之後念出來。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.32.1/components/iframe.html?id=menu-item--disabled&viewMode=story)）
- 選項下方不想放字時，把原因寫在 `disabledReason`：滑過或用方向鍵移到才出現在右側。滑鼠、鍵盤、觸控、報讀軟體都拿得到原因。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.32.1/components/iframe.html?id=menu-item--disabled-reason&viewMode=story)）
- 點了會在選單旁邊打開面板、選單要繼續開著的選項，設 `opensPanel`，並用 `panelOpen` 跟著面板開關。這樣才有右箭頭，點了也不會關選單。點擊要切換面板：關著就打開，開著就關，使用者再按一次才關得掉。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.32.1/components/iframe.html?id=menu-item--opens-panel&viewMode=story)）
- 按了以後選單內容會換掉、要留在選單裡的選項，設 `keepMenuOpen`，例如 [Action Menu](action-menu.md) 載入失敗時的「重試」：按了選單不關，回到載入中的骨架。一般動作不要設，執行完就該關選單。
- 幾個選項名稱看起來很像，使用者要先知道差在哪裡才選得對時，用 `details` 分幾點寫出差異，例如每一種匯出格式包含哪些欄位、適合拿去做什麼。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.32.1/components/iframe.html?id=menu-item--details&viewMode=story)）
- 要在文字後面標出類型或狀態，就把 [Label](label.md) 放進自訂內容。透明底的標籤（LightWhite、GreyOutline、Transparent），底色換掉時字會自動換成項目的字色，不用自己寫滑過、選中的樣式。

### 不要這樣做

- 不要在放了 [Menu Item](menu-item.md) 的 [Action Menu](action-menu.md) 裡，再放 [Button](button.md) 或其他可以按的東西。方向鍵只在選單項目之間移動，按 Tab 又會把選單關掉，用鍵盤的人走不到它們。「還原預設」這類動作也做成一個 [Menu Item](menu-item.md)。
- 不要加打勾符號或 emoji 來表示選中。選中只看實心底（淺色模式是最深的藍，深色模式是淺藍），報讀軟體靠 `selected` 念出已選取。
- 不要用 `selected` 做可以同時選好幾項的多選。放在選單裡時，報讀軟體會把它當成「一組裡只能選一個」來念。要多選就用 [Check Chip](check-chip.md)。
- 不要在選單外面拿它當一般的操作按鈕，例如送出、取消。選單外只用在想跟選單長得一樣的一組單選，其他操作用 [Button](button.md)。
- 不要在點了就關掉選單的選項上設 `opensPanel`，例如執行完就結束的動作，或關掉選單、改打開置中 [Dialog](dialog.md) 的選項。右箭頭告訴使用者「選單會留著，旁邊多一個面板」，用錯地方會讓人以為選單還在。
- 一句話講得完的不要用 `details`，寫在 `description`。說明直接顯示在選項下方，不用滑過才看得到。停用的原因也一樣寫在 `description`，或寫在 `disabledReason` 改成滑過才顯示。
- 不要只靠 `details` 傳達一定要知道的事。滑鼠要滑過才看得到面板，觸控裝置上完全看不到。
- 同一項不要同時設 `opensPanel` 和 `details`，這時 `details` 不會生效。旁邊的面板裡要放按鈕或輸入框時用 `opensPanel`，只是要多看幾行說明時用 `details`。
- 使用者沒有權限的選項不要放進選單，也不要用停用表示。停用留給「現在不能用，但做完某件事就能用」的情況，並在說明寫出原因；沒有權限的人看到一個永遠不能按的選項，只會多一個干擾。

## 用法

### Angular（v0.32.1）

`app-menu-item`

label（必填）· description · icon · tone: neutral|danger · [disabled] · disabledReason · [selected]: boolean|null（null＝一般動作）· opensPanel: 'dialog'|null · [panelOpen] · [keepMenuOpen]（點了不關選單） · [details]: string[]（補充說明面板） · (itemClick) · 文字後面可投影 app-label

[在範例網站看全部 15 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.32.1/components/?path=/docs/menu-item--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `label` | `string` |  | 這一項要做什麼，或代表哪一個值。必填。 |
| `description` | `string` | `''` | 顯示在文字下方的說明。有值時文字變成粗體標題（一般項目是深色，tone 是 danger 時維持紅字），說明用灰色（--text/body，跟一般文字同色；--text/body-light 在白底只有 3.07:1，小字不夠）；一行最寬 16em（約 16 個字），超過就換行。內層按鈕用 aria-describedby 指向它，不算進名稱。停用時用它寫原因。空字串不顯示。 |
| `icon` | `string` | `''` | 文字左邊的圖示，填 DS 圖示名稱（例如 Trash-Del、Archive）。顏色跟著文字走，報讀軟體不念。空字串不顯示。 |
| `tone` | `MenuItemTone` | `'neutral'` | 'neutral' \| 'danger'。danger 是紅字的危險動作。滑過、鍵盤移到、面板開著時是紅底白字（--option/danger-hover），按下再深一階（--option/danger-pressed）。 |
| `disabled` | `boolean` | `false` | 停用。內層按鈕用 aria-disabled="true"，不用原生 disabled，所以在選單裡方向鍵還停得到；點了、按 Enter 都不會發 itemClick，選單也不會關。整項換成灰 50（--color/grey/50，深色模式是 --text/disabled），標題不加粗；原因寫在 description，或不想在選項下方放字時寫在 disabledReason（滑過才顯示）。 |
| `disabledReason` | `string` | `''` | 停用的原因，用提示框顯示，選項下方不放字。disabled 為 true 而且這裡有字時：滑鼠滑過、用方向鍵移到這一項時，選項右側 8px 出現提示框（右邊放不下換到左側；窄畫面兩側都放不下時放在選項下方，下方也放不下放上方，不蓋住選項自己，會暫時蓋住相鄰的選項；白底 #686868 字，5.57:1，長原因最寬 520px 換行，窄畫面不超過視窗寬）；觸控裝置點一下出現（手指、觸控筆都算，選單不關），點別處或 4 秒後關；iPad 接鍵盤、觸控板時滑過、方向鍵移到也看得到。同一時間只顯示一個停用原因：滑鼠停在一項、再用方向鍵移到別項時，原本那個關掉。變成停用並帶原因時，滑鼠停在這一項上、或用方向鍵移到的焦點還在這一項上，原因會接著出現，不用移開再回來；用手指或觸控筆點了這一項、這一項才變成停用時，不會自己跳出來，再點一下才顯示。用滑鼠點開選單、焦點被放到這一項時不出現，要滑過。報讀軟體念名稱、「停用」，接著從 aria-describedby 念原因（有 description 時說明在前）。這時不顯示補充說明面板（details），兩個浮層會疊在同一側。選單關掉時提示框一起移除。外觀跟一般停用一樣。沒停用時設了也沒作用。選單外（例如篩選面板的排序區）也一樣有作用。 |
| `selected` | `boolean \| null` | `null` | 不設（null）是一般動作；設成 true／false 就是一組單選裡的一個值，true 是選中（最深藍實心底白字，深色模式是淺藍底深藍字，不加打勾）；選中的項目再滑過、鍵盤移到、按下時底色不變，改畫 2px 內框。在 app-action-menu 裡輸出 role="menuitemradio" 與 aria-checked；在選單外輸出 aria-pressed。 |
| `opensPanel` | `MenuItemPanel \| null` | `null` | 點了會在旁邊打開面板時設 'dialog'（面板裡是按鈕、輸入框這類一般內容）。右邊加 RightArrow 箭頭，內層按鈕輸出 aria-haspopup 與 aria-expanded。在 app-action-menu 裡點了不關選單，焦點留在這一項；焦點在上面時按右方向鍵也會發 itemClick。面板已經開著時按右方向鍵不發，改成把焦點移進面板（面板要用 fixedMode 加固定座標打開、ancestorAnchorEl 指回這一項）。 |
| `panelOpen` | `boolean` | `false` | 旁邊的面板開著沒。設了 opensPanel 才有作用：輸出成 aria-expanded，true 時跟滑過一樣是中藍底白字（危險項目是紅底白字）。面板開關由使用端自己管。 |
| `keepMenuOpen` | `boolean` | `false` | 放在 app-action-menu 裡時，點了（或按 Enter、空白鍵）不關選單。用在按了之後選單內容會換掉、要留在選單裡的項目，例如載入失敗時的「重試」：使用端在 itemClick 裡把動作選單的 loading 設回 true，選單回到骨架。一般動作不要設，執行完就該關。放在選單外沒有作用。DS v0.21.18 起。 |
| `details` | `readonly string[] \| null` | `null` | 補充說明，每一個字串是一條，只能是純文字。滑過這一項，或用鍵盤移到這一項時，選單右邊出現一塊面板，標題是 label，下面列出每一條；用滑鼠點開選單時不會自己出現。滑鼠移出選單時面板留著，滑過沒有 details 的項目才收起來，選單關掉就消失。內層按鈕的 aria-describedby 另外指向藏起來的條列文字，接在 description 後面念。只在 app-action-menu 裡有作用；設了 opensPanel 時不生效；停用而且有 disabledReason 時不顯示面板，條列也不念（兩個浮層會疊在同一側）。null 或空陣列不顯示。 |
| `(itemClick)` | `EventEmitter<void>` |  | 點一下，或焦點在上面時按 Enter、空白鍵就會觸發；停用時不觸發。 |

#### 程式碼範例

**從幾個值裡選一個（排序選單）：觸發鈕標 ariaHaspopup、ariaExpanded，選單用 ariaLabel 取名**

```html
<div class="sort-wrap">
  <app-button variant="ghost" color="neutral" size="S" text="排序"
    ariaHaspopup="menu" [ariaExpanded]="sortOpen()"
    (btnClick)="sortOpen.set(!sortOpen())"></app-button>

  @if (sortOpen()) {
    <app-action-menu ariaLabel="排序" (closeMenu)="sortOpen.set(false)">
      @for (opt of sortOptions; track opt.value) {
        <app-menu-item [label]="opt.label" [selected]="sort() === opt.value"
          (itemClick)="sort.set(opt.value)"></app-menu-item>
      }
      <app-divider role="separator"></app-divider>
      <app-menu-item label="還原預設" (itemClick)="sort.set('newest')"></app-menu-item>
    </app-action-menu>
  }
</div>
```

**執行動作的選單：圖示、停用（原因寫在說明）、危險動作**

```html
<app-action-menu ariaLabel="更多操作" (closeMenu)="moreOpen.set(false)">
  <app-menu-item label="編輯項目" icon="Edit" (itemClick)="edit()"></app-menu-item>
  <app-menu-item label="封存項目" icon="Archive" [disabled]="!!archiveBlockedReason()"
    [description]="archiveBlockedReason()" (itemClick)="archive()"></app-menu-item>
  <app-menu-item label="刪除項目" icon="Trash-Del" tone="danger" (itemClick)="remove()"></app-menu-item>
</app-action-menu>
```

**停用的原因用提示框顯示、選項下方不放字（disabledReason）：滑過或用方向鍵移到時右側出現**

```html
<app-action-menu ariaLabel="匯入" (closeMenu)="importOpen.set(false)">
  <app-menu-item label="從檔案匯入" (itemClick)="importFile()"></app-menu-item>
  <app-menu-item label="從來源匯入" [disabled]="!!sourceBlockedReason()"
    [disabledReason]="sourceBlockedReason()" (itemClick)="importSource()"></app-menu-item>
</app-action-menu>
```

**在旁邊打開面板：選項設 opensPanel、panelOpen，點擊切換面板開關；面板是另一個 app-action-menu，標成對話框，ancestorAnchorEl 傳那一項的元素**

```html
<app-action-menu ariaLabel="更多操作" (closeMenu)="closeAll()">
  <app-menu-item #exportItem label="匯出" icon="Download" opensPanel="dialog"
    [panelOpen]="exportOpen()" (itemClick)="toggleExport()"></app-menu-item>
  <app-menu-item label="編輯項目" icon="Edit" (itemClick)="edit()"></app-menu-item>
</app-action-menu>

@if (exportOpen()) {
  <!-- 打開時焦點移進面板（app-action-menu 預設會移，內容載入中就等內容出來）；
       面板裡按 Esc 只關面板，焦點回到「匯出」；按「匯出」以外的地方照常關面板。
       名稱用原生 aria-label 屬性：面板裡沒放 app-menu-item，ariaLabel 不會輸出 -->
  <app-action-menu role="dialog" aria-label="匯出" [autoCloseOnAction]="false"
    [fixedMode]="true" [fixedTop]="exportTop()" [fixedLeft]="exportLeft()"
    [ancestorAnchorEl]="exportItemEl()?.nativeElement ?? null" (closeMenu)="exportOpen.set(false)">
    <!-- 面板內容：app-button-group、app-button -->
  </app-action-menu>
}
```

**補充說明：名稱很像的幾個選項，用 details 分幾點寫出差異**

```html
<app-action-menu ariaLabel="匯出" (closeMenu)="exportOpen.set(false)">
  <app-menu-item label="匯出成 CSV" (itemClick)="exportAs('csv')"
    [details]="['只有文字與數字，沒有格式', '適合再匯入其他系統']"></app-menu-item>
  <app-menu-item label="匯出成 PDF" (itemClick)="exportAs('pdf')"
    [details]="['版面固定，不能再編輯', '適合寄出或存檔']"></app-menu-item>
</app-action-menu>
```

**文字後面放標籤（自訂內容）**

```html
<app-menu-item [label]="item.name" (itemClick)="open(item.id)">
  <app-label color="Grey70" size="XXS" [text]="item.typeLabel"></app-label>
  @if (item.archived) {
    <app-label color="LightWhite" size="XXS" text="已封存"></app-label>
  }
</app-menu-item>
```

**放在選單外的一組單選（篩選視窗的排序區）：外層標成群組並給名稱**

```html
<div role="group" aria-label="排序">
  @for (opt of sortOptions; track opt.value) {
    <app-menu-item [label]="opt.label" [selected]="sort() === opt.value"
      (itemClick)="sort.set(opt.value)"></app-menu-item>
  }
</div>
```

#### Angular 注意事項

- app-menu-item 透過注入（MENU_CONTEXT）找外層的 app-action-menu 登記：直接寫在 app-action-menu 的內容裡（包在 @if、@for、*ngFor 裡也可以），那個動作選單就變成選單模式；寫在 app-action-menu 外面就是選單外的單選按鈕。只找同一個範本：寫在你自己元件範本裡的 app-menu-item，就算那個元件被放進 app-action-menu，也一樣是選單外的按鈕，不會把外面的浮層變成選單；用 ViewContainerRef.createComponent 或 NgComponentOutlet 動態建立的也一樣。
- **注意**：要聽 (itemClick)，不要在 app-menu-item 上聽 (click)。停用的項目沒有用原生 disabled，裡面按鈕的 click 事件照樣會冒到外框，(click) 在停用時也會觸發。
- 狀態顏色跟 app-select 的下拉選項、app-autocomplete 的選項、app-result-list 的列共用同一組 --option/* token（2026-12-14 提案 C）：滑過、鍵盤移到是中藍底白字（--option/hover），按下深一階（--option/pressed），選中是最深藍底白字（--option/selected；深色模式是淺藍底深藍字，--option/text-on-selected）。鍵盤移到時除了中藍底，外側的焦點框照舊畫；選中的項目再滑過、鍵盤移到、按下時，底色不變，改畫 2px 內框（--option/selected-hover-ring）。強制色彩模式（Windows 高對比）下滑過、鍵盤移到、按下改畫系統醒目色內框，選中用系統選取色實心底，兩者分得出來。
- 在 app-action-menu 裡，焦點跟著滑鼠，選單裡永遠只有一列有底色（2026-12-14 選定，跟 Windows、Mac 內建選單一樣）。滑鼠移到可用的項目，焦點就移過去，按 Enter 執行的就是看到的那一項；停用的項目不搶焦點，滑鼠移出選單焦點留在原處；焦點不在選單裡時（例如 autoFocusFirst 設 false、焦點留在錨點輸入框）不搶；焦點在選單裡的欄位時也不搶（輸入框、多行輸入框、下拉、日期欄位、可編輯區；勾選框和單選鈕不算）。捲動時滑鼠停著不動不算移動。「鍵盤移到」的底色和外側焦點框只在最後一次操作是鍵盤時才有：用滑鼠點開選單時第一項有焦點但不塗色，Safari 也一樣。滑鼠停在一項上改按方向鍵時，只有鍵盤移到的那一項有底色，滑鼠下那一項不算滑過，滑鼠一動就恢復。報讀軟體會念出滑鼠移到的那一項。選單外的 app-menu-item 照舊：鍵盤焦點的底色看瀏覽器的鍵盤焦點（:focus-visible），焦點不跟著滑鼠。
- 投影進來的 app-label：透明底的（LightWhite、Transparent、GreyOutline）字直接畫在項目的底色上，字色來自 CSS 變數 --text/body、--text/title、--text/body-light。滑過、鍵盤移到、按下、選中、面板開著時元件把這三個變數改成底色上的字色，標籤字跟著變：白色，深色模式選中時是深藍。標籤的編號也跟著反白，圓形用這個字色（--label-dot-bg）、數字用項目的底色（--label-dot-text）。停用時字改成灰 50，跟標題一樣，編號不變。有自己底色的標籤（White、Grey16、Grey25、Green 這類）字色跟自己的底配，不會跟著變。自訂內容用這三個變數的字也一樣會變；寫死顏色的不會變。
- ancestorAnchorEl 要的是元素，不是元件。用 viewChild('exportItem', { read: ElementRef }) 取到 ElementRef，傳它的 nativeElement（app-menu-item 的元素）；不傳的話，點面板裡面會把外面的選單當成點外面關掉，再按一次「匯出」也會先關掉面板、放開時又打開。
- 補充說明面板由外層的 app-action-menu 畫，搬到 body 底下，所以一個選單同時只有一塊。面板寬 320px，放在選單右邊隔 8px、頂端對齊那一列；右邊放不下改放左邊，下面放不下往上移。左右都放不下 320px 時放在空間大的那邊、縮窄到放得下，不到 200px 就不顯示；面板不蓋住選單，疊放層級跟選單一樣。頁面捲動、選單移動或視窗大小改變時跟著重新對齊。點面板算點在選單裡：選單不關，底下的東西也不會被點到，焦點留在選單的那一項。觸控裝置上不顯示（條件是 (hover: none) and (pointer: coarse)），所以一定要知道的事不要只寫在 details。
- 文字後面的自訂內容放在內層按鈕裡、沒有 aria-hidden，報讀軟體會把它接在 label 後面一起念進名稱，例如「項目 C 圖片 已封存」。

## 無障礙

### 網頁和 APP 都要做到

- **鍵盤**：放在 [Action Menu](action-menu.md) 裡時，用上下方向鍵移到這一項，按 Enter 或空白鍵執行。Home、End、Tab、Esc 的作用寫在 [Action Menu](action-menu.md) 的無障礙說明。
- **鍵盤**：停用的選項在選單裡方向鍵還是停得到，按 Enter 或空白鍵不會有反應。
- **鍵盤**：設了 `opensPanel` 的選項在選單裡按右方向鍵，跟按 Enter 一樣會打開旁邊的面板。面板已經開著、焦點還在這一項時，按右方向鍵把焦點移進面板，面板不會被關掉；這要面板用 [Action Menu](action-menu.md) 的 `fixedMode` 加固定座標打開、把 `ancestorAnchorEl` 設成這一項，而且面板裡已經有可以操作的東西，不然沒有反應（例如內容還在載入）。選項停用時也沒有反應。其他選項按左右方向鍵都沒有作用。
- **鍵盤**：旁邊的面板是另一個 [Action Menu](action-menu.md)，用 `fixedMode` 加固定座標打開，`ancestorAnchorEl` 設成這一項（沒走固定座標時這個值不生效），裡面放什麼由使用的頁面決定。打開面板時焦點移進面板，規則跟 [Action Menu](action-menu.md) 一樣：先到第一顆按鈕，沒有按鈕才到第一個欄位或連結；內容還在載入時，等內容出來再移，在這之前使用者把焦點移到別處就不移。面板裡按 Esc 時，建議只關面板，焦點回到打開它的那一項，選單繼續開著。
- **鍵盤**：放在選單外面時，它就是一般的按鈕：Tab 移過來，按 Enter 或空白鍵觸發。
- **鍵盤**：設了 `details` 的選項，用方向鍵移過來時，選單旁邊會出現它的補充說明面板，移到下一項就換成下一項的。用鍵盤打開選單時，焦點停在第一項，面板也立刻出現。用滑鼠點開時，焦點一樣停在第一項，但面板不出現，要滑過選項或按方向鍵才出現；元件記得最後一次是按鍵盤還是按滑鼠，靠這個分辨。
- **焦點**：用鍵盤移到這一項時，底色跟滑過一樣變成中藍，外圍另外有一圈焦點框。選中的項目改成裡面一圈 2 px 的藍框，外圍不畫焦點框。
- **焦點**：放在 [Action Menu](action-menu.md) 裡時，焦點跟著滑鼠：滑鼠真的移到一個可用的項目，焦點就移過去，選單裡永遠只有一列有底色，按 Enter 執行的就是看得到的那一項，跟 Windows、Mac 內建的選單一樣。捲動時滑鼠停著不動，不算移到。停用的項目不會把焦點搶過去；滑鼠移出選單時，焦點留在原來那一項；焦點不在選單裡時（例如 [Action Menu](action-menu.md) 的 `autoFocusFirst` 設成 false、焦點留在錨點的輸入框），也不會被搶進來。焦點在選單裡的欄位時也不會被搶走，細節見 [Action Menu](action-menu.md)。中藍底和外圍的焦點框，只在最後一次操作是鍵盤時才出現：用滑鼠點開選單時，第一項雖然有焦點，但不塗色、不畫框。滑鼠停在一項上、改按方向鍵時，只有鍵盤移到的那一項有底色，滑鼠底下那一項不算滑過，滑鼠一動就恢復。報讀軟體會念出滑鼠移到的那一項，原生選單也是這樣。Esc、Tab 關掉選單後，焦點照樣回到打開選單的按鈕。
- **焦點**：放在 [Action Menu](action-menu.md) 裡時，選單一打開，焦點就停在 `selected` 為 true 的那一項；沒有選中項才停在第一項。[Action Menu](action-menu.md) 的 `autoFocusFirst` 設成 false 時，焦點不會移進選單，由呼叫端自己帶進去。關掉之後焦點回到哪裡，看 [Action Menu](action-menu.md) 的無障礙說明。
- **報讀軟體**：放在 [Action Menu](action-menu.md) 裡時，念出 `label` 和「選單項目」。設了 `selected` 的單選項，另外念出已選取或未選取。
- **報讀軟體**：接在文字後面的自訂內容也算進名稱，報讀軟體會接在 `label` 後面一起念，例如「項目 C 已封存」。
- **報讀軟體**：放在選單外面時，設了 `selected` 的會念成切換按鈕，並念出已按下或未按下；沒設的就念成一般按鈕。
- **報讀軟體**：`description` 不算進名稱，報讀軟體會在名稱之後把它當成補充說明念出來。
- **報讀軟體**：`details` 的每一條也不算進名稱，報讀軟體會接在 `description` 後面一起念。畫面上的面板不會再被念一次。觸控裝置看不到面板、視窗太窄不顯示面板時，用報讀軟體的人一樣聽得到這幾條。停用而且設了 `disabledReason` 的選項不念這幾條，改念原因。
- **報讀軟體**：設了 `opensPanel` 的選項會另外念出「有彈出視窗」，面板開著時再念出「已展開」，關著時念出「已收合」。
- **報讀軟體**：圖示和右箭頭都不會念。停用的選項會念出它是停用的；設了 `disabledReason` 的，接著念出原因（有 `description` 時說明在前）。
- **動態**：滑過、按下時底色和字色有 0.15 秒的過渡。使用者在系統裡開了「減少動態」，就直接換色。

### 網頁專屬

- **ARIA 與 HTML 語意**：裡面是原生 `<button>`。放在 [Action Menu](action-menu.md) 裡時，元件外框是 role="none"，`<button>` 是 role="menuitem"；設了 `selected` 就改成 role="menuitemradio"，用 aria-checked 標出 "true" 或 "false"。
- **ARIA 與 HTML 語意**：放在選單外面時，`<button>` 不加角色；設了 `selected` 就用 aria-pressed 標出按下或未按下。
- **ARIA 與 HTML 語意**：停用用 aria-disabled="true"，不用原生 disabled，所以在選單裡方向鍵還停得到。
- **ARIA 與 HTML 語意**：有 `description` 時，`<button>` 用 aria-describedby 指向說明文字。
- **ARIA 與 HTML 語意**：有 `details` 時，aria-describedby 另外指向一段藏起來的文字，內容是 `details` 的每一條；兩個都有時，`description` 在前。停用而且設了 `disabledReason` 時不指向這段文字，改指向原因。畫面上的補充說明面板標了 aria-hidden="true"。
- **ARIA 與 HTML 語意**：設了 `opensPanel` 時，`<button>` 用 aria-haspopup 標出面板的種類，用 aria-expanded 跟著 `panelOpen` 標出 "true" 或 "false"。目前只有 `dialog` 一種：面板裡是按鈕、輸入框這類一般內容，不是另一個選單。面板外框要自己標 role="dialog"，並直接寫 aria-label 屬性取名字，名字跟這一項的 `label` 一樣。不要用 [Action Menu](action-menu.md) 的 `ariaLabel`：面板裡沒放 [Menu Item](menu-item.md)，`ariaLabel` 不會輸出，會得到一個沒有名字的對話框。

## 注意事項

- 設了 `details` 的補充說明面板，出現與消失的規則如下。滑過這一項，或用鍵盤移到這一項，面板就換成這一項的說明，位置也移到這一列。滑鼠移出選項、移到選單外面時，面板留著，還是顯示最後那一項，方便移過去看完。滑過沒有 `details` 的選項時面板收起來。選單關掉，面板跟著消失。
- 面板只用來看，裡面沒有可以操作的東西。點面板算點在選單裡：選單不會關，面板底下的東西也不會被點到。面板常常蓋在頁面內容上，例如選單靠右、面板翻到左邊時，點穿過去會誤按到底下的卡片或按鈕。
- 面板第一次出現時淡入 150ms，比一般元件的動畫快，因為滑鼠一項一項移過去時，面板要跟得上。換選項時直接換內容和位置，不再淡入一次。系統設定減少動態時不淡入。
- 觸控裝置上不顯示面板，判斷條件跟 [Tooltip Directive (Portal)](tooltip-directive.md) 一樣，是沒有滑鼠、用手指操作的裝置。
