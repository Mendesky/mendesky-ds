# Select（select）

分組：表單元件

固定選項下拉選擇。禁止原生 `<select>`。

## 部位

1. **外框**：高度跟著 `size`：L 40 px、M 36 px（預設）、S 32 px，圓角 8 px。
2. **選取框文字**：沒選時顯示 `placeholder`，預設「請選擇」，灰色。選了顯示選項名稱；不可輸入模式下名稱太長用刪節號收起來，`truncate` 設成 middle 時改成保留開頭和結尾。被切掉時滑過或用鍵盤移到，上方顯示完整名稱。
3. **清除鈕**：`clearable` 設成 true、有選值、沒停用時才出現，用滑鼠按了清回沒選。
4. **箭頭**：最右邊的向下箭頭，清單打開時轉成向上。顏色是 `--text/disabled` 的淺灰，跟 [Autocomplete](autocomplete.md) 的箭頭一樣：淺色 #939393，對白底 3.07:1；深色 #6b7480，對輸入框底色 3.76:1。Angular v0.31.1（含）、Vue 試做版 v0.4.0（含）以前的版本，箭頭還是頁面的字色。
5. **下拉清單**：在選取框下方 4 px，下方空間不夠時改到上方；跟選取框一樣寬。每個選項高 32 px，清單最高 192 px，大約露出 5 個半，再多就捲動；名稱太長時在最後畫刪節號，觸控裝置上改成換行，選項跟著變高。清單和選項的底是 `--surface/panel`（淺灰，深色模式是 #232932），選項平常是灰字。滑過或用方向鍵移到的選項變成中藍底（`--option/hover`）配白字，按下時深一階（`--option/pressed`），跟 [Menu Item](menu-item.md)、[Autocomplete](autocomplete.md) 的選項和 [Result List](result-list.md) 的列同一組顏色。選取框目前的值，在清單裡一直標成最深的藍底（`--option/selected`）配白字（深色模式是淺藍底配深藍字，`--option/text-on-selected`；Angular v0.31.1（含）以前的版本還沒有這個深色樣式），用方向鍵移到別的選項也留著，看得出現在選的是哪一個；它再被滑過、移到或按下時，底色不變，裡面多一圈 2 px 的藍框（`--option/selected-hover-ring`）。這個標示只是外觀，沒有對應的屬性給報讀軟體。停用的選項字變得不明顯、不能選；目前的值剛好是停用的選項時，照停用的樣子，不標成目前的值。在 Windows 高對比這類強制色彩模式下，滑過、移到、按下改在裡面畫一圈 2 px 的系統醒目色框，目前的值改用系統的選取色當實心底，兩者疊在同一個選項上時，內框換成系統選取色配的字色（`HighlightText`），跟選取底配成一對；用系統的文字色的話，有些對比主題在選取底上只有約 1.4～1.9:1。可輸入模式篩不到東西，或根本沒有選項時，顯示「無符合結果」。
6. **錯誤訊息**：有 `errorMessage` 時出現，預設在選取框下方，`errorPosition` 可以改到上方。

## 狀態

| 狀態 | 長怎樣、什麼時候出現 |
| --- | --- |
| 預設 | 底色 `--input/background`（白，深色模式是 #14181d），框線 `--border/control`（淺灰，深色模式是 #6c7683）。 |
| 滑過 | 框線變明顯：淺色模式變深，深色模式變亮。清單打開、錯誤、停用時不變。 |
| 有值 | 有選值、清單沒打開時，框線比預設深一點；深色模式的預設框線已經夠明顯，有值時一樣。 |
| 焦點 | 用 Tab 移到選取框上：外面加一圈 2 px 的藍色焦點框，清單不會自己打開。 |
| 打開 | 同樣有藍色焦點框，箭頭轉成向上，下面出現下拉清單。點選取框以外的地方會關上。 |
| 錯誤 | 設了 `errorMessage`。紅框，文字和 placeholder 變紅，旁邊出現錯誤訊息。 |
| 停用 | 底色換成 `--input/disabled`（淺灰，深色模式是 #232932），文字跟 placeholder 同一個灰色，點了不會打開。這時就算有 `errorMessage`，也不顯示錯誤的樣子和錯誤訊息。 |

## 可以這樣做、不要這樣做

### 可以這樣做

- 選填的欄位把 `clearable` 設成 true。沒有清除鈕時，選了就清不回沒選。清除鈕只能用滑鼠按，只用鍵盤的人還是清不掉，見無障礙說明。
- 選項多到要捲動時，把 `searchable` 設成 true：打字依名稱篩選，不分大小寫。打完字要按 ↓ 移到選項再按 Enter 才會選定；直接按 Enter 什麼都不選。

### 不要這樣做

- 選項名稱寫太長。下拉清單跟選取框一樣寬，太長的名稱會被切掉，要滑過或用鍵盤移到才看得到完整名稱；觸控裝置上選項換行，清單變長、一次看到的選項變少。能縮短就縮短；名稱靠結尾分辨、沒辦法縮短時，把 `truncate` 設成 middle。

## 用法

### Angular（v0.32.1）

`app-select`

options: SelectOption[]（{ value, label, disabled?, status?: { label } }）· placeholder size: S|M|L · [clearable] errorMessage errorPosition: top|bottom · truncate: end|middle · CVA 控制 value/isDisabled

[在範例網站看全部 8 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.32.1/components/?path=/docs/select--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `options` | `SelectOption[]` | `[]` | 選項列表：{ value, label, disabled?, status? }。status 是狀態標記 { label }，有值時這個選項的文字右邊顯示紅色驚嘆號，滑過顯示 label，報讀軟體把 label 接在文字後面念；選中這個選項後，選取框文字右邊也會顯示。 |
| `placeholder` | `string` | `'請選擇'` | 未選中時的佔位文字 |
| `size` | `'S' \| 'M' \| 'L'` | `'M'` | L=40px、M=36px、S=32px（觸發框高度） |
| `errorMessage` | `string` | `''` | 錯誤訊息；有值時切換 error 狀態。報讀軟體移到欄位時念「無效」和這段訊息；焦點在裡面時，訊息出現或換字也會念 |
| `errorPosition` | `'top' \| 'bottom'` | `'bottom'` | 錯誤 tooltip 顯示方向（浮動，不佔版面） |
| `clearable` | `boolean` | `false` | 為 true 時，select 有選中值的情況下右側顯示清除 icon（No-X-Cancel 16px）；點擊清除會將值設為 null |
| `searchable` | `boolean` | `false` | 觸發區改成可輸入的搜尋框，邊打字邊篩選選項。清單打開時空白鍵是打字；要選定先按 ↓ 移到選項、再按 Enter，沒移到選項就按 Enter 只會關上清單。用注音、拼音選字中的按鍵交給輸入法，不會選定或關上清單 |
| `disabled` | `boolean` | `false` | 停用；停用時不能開啟下拉 |
| `truncate` | `'end' \| 'middle'` | `'end'` | 長名稱放不下時怎麼裁，選項與選取框都適用。end：裁後面，畫「…」。middle：保留開頭與結尾，中間換成一個「…」，給靠結尾分辨的名稱（同一家的不同分處、檔名的版本與副檔名）。兩種都是被切掉時才在滑過、鍵盤移到時顯示全名；觸控裝置的選項一律換行顯示全名，不裁。可輸入模式（searchable）的選取框是輸入框：不裁中間、不畫「…」、沒有全名提示，清單裡的選項照樣適用（2026-12-22）。停用時選取框照樣裁，但不顯示全名提示（停用原因由外層的提示說明；2026-12-23） |

#### 程式碼範例

**搭配 app-field 使用**

```html
<app-field label="部門" [required]="true">
  <app-select
    [options]="departmentOptions"
    placeholder="請選擇部門"
    [errorMessage]="form.departmentError"
    formControlName="department"
  ></app-select>
</app-field>
```

**options 格式**

```html
// component.ts
departmentOptions: SelectOption[] = [
  { value: 'design',      label: '設計部' },
  { value: 'engineering', label: '工程部' },
  { value: 'admin',       label: '行政部', disabled: true },
];
```

**名稱靠結尾分辨：裁中間**

```html
<app-select
  [options]="fileOptions"
  truncate="middle"
  formControlName="sourceFile"
></app-select>
```

**狀態標記：有東西要處理的選項，status 給 { label }**

```html
groupOptions: SelectOption[] = [
  { value: 'a', label: '第一組', status: { label: '需處理' } },
  { value: 'b', label: '第二組' },
  { value: 'c', label: '第三組', status: { label: '需處理' } },
];
```

#### Angular 注意事項

- 打開時面板從觸發鈕那一側放大淡入（150ms），關閉時縮回觸發鈕再消失（100ms）；使用者設了減少動態時只淡入淡出，不縮放。關閉動畫要使用端在 app.config 的 providers 加 { provide: REMOVE_STYLES_ON_COMPONENT_DESTROY, useValue: false }（從 @angular/platform-browser 匯入）：Angular 17 預設在元件銷毀時拿掉它的樣式，沒設的話關閉就直接消失，不播動畫。這是整個應用程式的設定：設成 false 後，每種元件的樣式第一次用到就一直留在頁面上（數量以元件種類為上限）。縮回的 100ms 裡面板還在頁面上，點不到、報讀軟體讀不到，id 與 data-testid 已經拿掉；e2e 用 class 或標籤找面板時，要排除 .ds-overlay-leaving。
- app-select 實作 CVA（ControlValueAccessor），可直接接 formControlName 或 [(ngModel)]。
- 狀態標記的型別 StatusMark 從 @mendesky/ds-angular 匯出，跟 app-tabs 的狀態標記是同一個型別。
- 可輸入模式（[searchable]="true"）打開下拉、正在打字時，選取框的驚嘆號先藏起來；關上後再顯示。選項上的驚嘆號照常顯示。
- 停用的選項或選取框，驚嘆號跟停用的文字一樣變灰。
- 下拉清單的選項顏色跟 app-menu-item、app-autocomplete 的選項、app-result-list 的列共用同一組 --option/* token（2026-12-14 提案 C）：滑過、鍵盤移到是中藍底白字（--option/hover），按下深一階（--option/pressed）。選取框目前的值在下拉清單裡標成最深藍底白字（--option/selected，深色模式是淺藍底深藍字），鍵盤移到別的選項也留著；它再被滑過、移到、按下時底色不變，改畫 2px 內框。目前的值是停用的選項時照停用的樣子。選項上的驚嘆號在這些有底色的狀態跟著字變白。強制色彩模式（Windows 高對比）下滑過、移到、按下改畫系統醒目色內框，目前的值用系統選取色實心底。
- **注意**：標記的文字只有滑鼠滑過驚嘆號才看得到；下拉清單裡用方向鍵移動時，報讀軟體也念不到選項上的標記。用了標記，選中後的畫面一定要另外寫出原因。
- status 只有 label 改變時，選項也會重畫；內容完全相同的新陣列不會重畫。
- 長名稱被切掉時（2026-12-22）：選項與選取框都畫「…」。只有真的被切掉時，滑過選項（整列）、方向鍵移到選項、滑過選取框（整格，含箭頭與留白）、用鍵盤移到選取框才顯示全名（提示在上方，上方放不下改下方）；沒被切掉的不顯示。滑鼠點選取框拿到的焦點不顯示，要滑過才出現。清單打開時選取框不顯示提示；滑到狀態標記的驚嘆號時只留標記的提示，畫面上同時最多一個提示。可輸入模式（searchable）的選取框是輸入框，不畫「…」、沒有全名提示（2026-12-23）。停用的選取框不顯示全名提示：停用的原因由使用端包在外層的提示說明，兩個一起出現會疊在一起。裁中間時開頭與結尾都看得到，報讀軟體照樣念全名（2026-12-23）。
- 選取框的全名提示開著、清單關著時按 Esc：第一次只關提示，焦點留在選取框上，這一下不往外傳（外層對話框不跟著關）；再按一次照原本（WCAG 1.4.13，同 app-button 的停用原因）。
- 觸控裝置（(hover: none) and (pointer: coarse)，跟提示框藏起來的條件同一個）上，清單裡的選項改成換行顯示全名：長選項變高，一次看到的選項變少。選取框高度固定，照樣是一行。電腦視窗拉窄不換行，照樣滑過顯示全名。
- truncate="middle" 用 canvas 量字寬來裁，只在開了 middle 時量：清單打開、選項換了、選取框寬度變了、選中的值換了、字型載入完都重裁。量到的跟畫面上差一點時（「…」用別的字型補），畫好後會再量一次修正。報讀軟體念的是全名，不是裁過的字。選項 200 個以上時，打開清單會多花幾十毫秒。
- 開了 truncate="middle" 的下拉，畫好、改值、換選項之後會排一次重裁：下一幀，加一個 100ms 的計時器當備援（Safari 畫面外的框會停掉下一幀）。使用端的元件測試用 fakeAsync 時，結尾要 flush() 或 tick(100)，不然會出現「timer(s) still in the queue」。沒開 middle 的下拉不排（2026-12-23）。

### Vue（試做）（v0.4.0）

`<DsSelect>`

options: SelectOption[] · placeholder size: S|M|L · clearable errorMessage errorPosition: top|bottom · v-model 控制值 · disabled

[在範例網站看全部 5 個範例](https://mendesky.github.io/mendesky-ds-vue/v0.4.0/components/?path=/docs/select--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `v-model` | `unknown` |  | 選中的值（選項的 value；沒選是 null）。Angular 版用 ngModel／表單控制項 |
| `options` | `SelectOption[]` | `[]` | 選項列表：{ value, label, disabled? } |
| `placeholder` | `string` | `'請選擇'` | 未選中時的佔位文字 |
| `size` | `'S' \| 'M' \| 'L'` | `'M'` | L=40px、M=36px、S=32px（觸發框高度） |
| `errorMessage` | `string` | `''` | 錯誤訊息；有值時切換 error 狀態 |
| `errorPosition` | `'top' \| 'bottom'` | `'bottom'` | 錯誤 tooltip 顯示方向（浮動，不佔版面） |
| `clearable` | `boolean` | `false` | 為 true 時，select 有選中值的情況下右側顯示清除 icon（No-X-Cancel 16px）；點擊清除會將值設為 null |
| `searchable` | `boolean` | `false` | 觸發區改成可輸入的搜尋框，邊打字邊篩選選項。清單打開時空白鍵是打字；要選定先按 ↓ 移到選項、再按 Enter。用注音、拼音選字中的按鍵交給輸入法 |
| `disabled` | `boolean` | `false` | 停用；停用時不能開啟下拉 |

#### 程式碼範例

**搭配 DsField 使用**

```vue
<DsField label="部門" :required="true">
  <DsSelect
    :options="departmentOptions"
    placeholder="請選擇部門"
    :errorMessage="form.departmentError"
    v-model="form.department"
  ></DsSelect>
</DsField>
```

**options 格式**

```vue
// <script setup lang="ts">
const departmentOptions: SelectOption[] = [
  { value: 'design',      label: '設計部' },
  { value: 'engineering', label: '工程部' },
  { value: 'admin',       label: '行政部', disabled: true },
];
```

## 無障礙

### 網頁和 APP 都要做到

- **鍵盤**：清單關著：↓、Enter、空白鍵打開，移到目前選的項目，沒選就移到第一個；↑ 打開，沒選時移到最後一個。
- **鍵盤**：清單開著：↑↓ 移動，到頭會繞回另一端，跳過停用的選項；Enter、空白鍵選定移到的選項並關上。可輸入模式的空白鍵不會選定，是打字。按住 Enter 或空白鍵不放只打開清單，放開再按 Enter 才選定；不是可輸入模式時，放開再按空白鍵也會選定。
- **鍵盤**：可輸入模式每打一個字，移到的選項就清掉。打字後要先按 ↓ 移到選項再按 Enter；直接按 Enter，什麼都不選、關上清單，打的字也清掉。清單開著時可以打空白，用來搜名稱裡有空白的選項；用空白鍵打開清單、還按著不放時不會打進空白。用注音、拼音選字中的按鍵都交給輸入法，不會選定、移動或關上清單。
- **鍵盤**：清單開著時按 Tab，會選定目前移到的選項再離開。
- **鍵盤**：Esc 關上清單，不改選值，焦點也會離開選取框。清單關著、選取框上的完整名稱提示開著時，第一次 Esc 只關提示，焦點留在選取框上，外層的對話框也不會跟著關；再按一次才照上面那樣。
- **鍵盤**：用方向鍵移到被切掉的選項時，上方顯示完整名稱，移到別的選項就換成那一個的（沒被切掉就不顯示）。
- **鍵盤**：鍵盤沒辦法清除選值：清除鈕不在 Tab 順序裡，Delete、Backspace 也清不掉選值。
- **焦點**：用 Tab 移到選取框上時，外面一圈 2 px 的藍色焦點框。停用時 Tab 跳過它。
- **報讀軟體**：選取框沒有自己的名稱：元件沒有 `ariaLabel`，放進 [Field](field.md) 也不會連到欄位標題（見 [Field](field.md) 的無障礙說明），報讀軟體念不出這格要選什麼。可輸入模式的輸入框頂多念出 `placeholder`（預設「請選擇」）。
- **報讀軟體**：清單裡的選項沒有連到選取框，用方向鍵移動時報讀軟體念不到選項。
- **報讀軟體**：`truncate` 設成 middle 時，報讀軟體念的是完整名稱，不是畫面上裁過的字。
- **報讀軟體**：有 `errorMessage` 時，焦點移到選取框會念出錯誤，並標成填錯；停用時不念。焦點已經在裡面時，錯誤出現或換字也會念。Angular v0.31.1（含）、Vue 試做版 v0.4.0（含）以前的版本，錯誤訊息沒有連到選取框，不會念。
- **報讀軟體**：焦點不在選取框時，錯誤出現不會念。例如按下送出才一次檢查整張表單，或離開這一格才檢查：頁面要把焦點移到第一個填錯的欄位，或自己念一句總結。
- **報讀軟體**：選中的選項有狀態標記、又有錯誤時，先念標記文字，再念錯誤。
- **動態**：下拉清單的選項換色有 0.15 秒的過渡。使用者在系統裡開了「減少動態」，就直接換色。

### 網頁專屬

- **ARIA 與 HTML 語意**：不可輸入模式：選取框是 role="combobox"，帶 aria-expanded，停用時加 aria-disabled="true"；沒有 aria-controls、aria-activedescendant。
- **ARIA 與 HTML 語意**：可輸入模式：一般的文字輸入框，沒有 role="combobox"、aria-expanded。
- **ARIA 與 HTML 語意**：清除鈕標 aria-label「清除」，tabindex="-1"，不在 Tab 順序裡。

## 注意事項

- 預設不能打字，點開從清單裡選；`searchable` 設成 true 才能打字篩選選項。下拉清單掛到 document.body 顯示，不會被 overflow:hidden 或 transform 的外層切掉。可以跟表單雙向綁定值。
- Suffix icon（DownArrow 等）統一使用 size="16"，不可用其他尺寸。與 [Input](input.md) 的 suffix icon 規範一致。
- 名稱太長、放不下時，選項和選取框都在最後畫刪節號「…」。只有真的被切掉的，滑鼠滑過（選項的整列、選取框的整格，含箭頭和留白）或用鍵盤移到時，在上方顯示完整名稱（上方放不下就放下方）；沒被切掉的不顯示，免得同一段字講兩次。滑鼠點選取框拿到焦點時不顯示，要滑過才出現；清單打開時選取框不顯示；滑到狀態標記的驚嘆號時只顯示標記的文字，畫面上同時最多一個。可輸入模式的選取框是輸入框，名稱太長時直接切掉，不畫刪節號，也沒有完整名稱的提示。停用的選取框也不顯示完整名稱：停用的原因由包在外層的提示說明，兩個一起出現會疊在一起，使用者看不清楚為什麼不能改。觸控裝置（手機、平板，沒有滑鼠可以滑過）看不到這個提示，所以清單裡的選項改成換行，把完整名稱寫出來；選項會變高，一次看到的選項變少。選取框高度固定，照樣是一行。電腦視窗拉窄不會換行，照樣滑過顯示。
- 名稱靠結尾分辨時（同一家的不同分處、檔名的版本與副檔名），把 `truncate` 設成 middle：放不下時保留開頭和結尾，中間換成一個「…」，例如「示範國際貿易股份…第一分公司」。開頭留得比結尾多一點，大約六比四。放得下就跟預設一模一樣。觸控裝置上清單的選項照樣換行顯示完整名稱，不裁；選取框照樣裁中間。可輸入模式的選取框不裁中間。
- 選項可以帶狀態標記：文字右邊一個紅色的圓形驚嘆號，顏色跟 [Label](label.md) 的 Error 一樣，滑過顯示標記的文字。選中有標記的選項後，選取框文字右邊也會顯示同一個驚嘆號，報讀軟體念選取框時會念出標記文字；可輸入模式打開下拉、正在打字時先藏起來。停用的選項或選取框，標記跟文字一樣變灰。選項有底色時（滑過、用方向鍵移到、按下、目前的值），標記跟文字同色：白色，深色模式目前的值是深藍（`--option/text-on-selected`，#073045）。下拉清單裡用方向鍵移動時，報讀軟體念不到選項，標記也念不到。標記的文字只有滑鼠滑過才看得到，所以用了標記，選中後的畫面一定要另外寫出原因。用法跟 [Tabs](tabs.md) 的狀態標記相同，只用來標出「這一項有東西要處理」，不當一般提示或計數。
