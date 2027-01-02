# Result List（result-list）

分組：展示元件

使用者在輸入框打字，下面列出結果，用上下鍵選一列、按 Enter 開啟：搜尋結果、最近開啟、建議清單都是這種。焦點一直留在輸入框，使用者可以邊選邊繼續打字。整個搜尋對話框已經組好的版本是 [Command Palette](command-palette.md)；只要這塊清單、輸入框自己放時才直接用它。要從清單選一個值填進表單欄位，用 [Autocomplete](autocomplete.md)。

## 部位

1. **清單**：所有列的外框，四周留 8 px。沒有列可以畫、或狀態不是平常時，清單藏起來，位置讓給狀態區。
2. **群組標題**：在那一組的第一列上面，沒給標題的群組沒有這一塊。有兩種外觀：預設是 12 px 的字，顏色跟列的名稱一樣，組與組之間隔 10 px；加強（groupAppearance 設 heading）是 14 px 粗體、`--text/title` 的字，標題下一條 `--border/primary-dark` 的分隔線，組與組之間隔 18 px。這兩個距離都是列與列原本的 2 px 再加 8 px 或 16 px；有標題的組跟沒標題的組相鄰時也一樣隔開，兩個沒標題的組相鄰則中間不留距離，看起來像同一組。加強的標題不加底色：標題有了底色，看起來會像一列可以選的選項。
3. **列**：一筆結果。高度至少 32 px，上下 8 px、左右 12 px 的留白，圓角 4 px；列與列隔 2 px。
4. **列的內容**：預設是圖示（16 px，有給才有）、名稱（14 px）、說明（12 px，有給才有）。頁面給了自己的列內容時，這一塊整個換掉。
5. **狀態區**：載入中是轉圈加一行字；沒有結果是放大鏡圖示加一行字；載入失敗是紅色圖示、標題、說明和重試鈕。
6. **報讀區**：畫面上看不到。載入中、有幾筆結果、找不到、載入失敗，都從這裡念給報讀軟體使用者聽。

## 狀態

| 狀態 | 長怎樣、什麼時候出現 |
| --- | --- |
| 平常 | 照頁面給的群組把列畫出來。 |
| 選中 | 用鍵盤移到、或滑鼠移到的那一列（滑鼠要真的動了才算：用鍵盤讓清單捲動時，停著不動的滑鼠不會把選中搶走），變成中藍實心底（`--option/hover`）配白字，跟 [Menu Item](menu-item.md)、[Select](select.md) 和 [Autocomplete](autocomplete.md) 的選項滑過時是同一個顏色。這裡的「選中」是移到的那一列，對應那幾個元件的「滑過、用鍵盤移到」；不是 [Menu Item](menu-item.md) 的 `selected`、[Select](select.md) 目前的值那種最深的藍（深色模式是淺藍）。中藍對白底 4.52:1，深色模式對卡片底 #1a1f26 是 3.67:1，看得出選到哪一列，所以不另外畫外框。同一時間只有一列是選中。頁面自己給的列內容，字色用 `--text/body`、`--text/title`、`--text/body-light` 這三個變數時，在選中和按住的列上會自動變成白字；透明底的 [Label](label.md)（LightWhite、Transparent、GreyOutline）也跟著變白，有自己底色的 [Label](label.md) 維持原本的字色；寫死的顏色不會變。在 Windows 高對比這類強制色彩模式下，底色會被系統拿掉，選中的列改在裡面畫一圈 2 px 的系統醒目色框。 |
| 按下 | 滑鼠按著某一列時，底色再深一階（`--option/pressed`），字一樣是白色。還沒選中的列按下去也是這樣，例如用手指點一下的那一刻。強制色彩模式下跟選中一樣畫一圈內框。 |
| 載入中 | 清單藏起來，改顯示轉圈和「搜尋中」。這時上下鍵和 Enter 都沒有作用。 |
| 沒有結果 | 顯示放大鏡圖示和一行字，預設是「找不到結果」，頁面可以換成帶關鍵字的句子。 |
| 載入失敗 | 顯示標題和說明。頁面有接「重試」時才出現重試鈕；不能重試的地方不會多一顆按了沒用的按鈕。 |

## 可以這樣做、不要這樣做

### 可以這樣做

- 使用者按了重試，就把焦點放回輸入框。重試鈕接著會消失，不放回去的話鍵盤使用者要重新找焦點。
- 查詢的字一變，就請元件把選中還原。不然使用者打完新的字馬上按 Enter，可能開到上一批結果裡選中的那一筆。
- 只列出前幾筆時，自己寫報讀的句子，把「總共找到幾筆」說出來。畫面上只看得到 20 列，不代表只找到 20 筆。
- 自己給列內容時，字色用 `--text/body`、`--text/title`、`--text/body-light` 這些變數，不要寫死色碼。用變數的字在選中的中藍底上會自動變白；寫死的不會變，要自己依選中狀態換色，不然深色字疊在中藍底上會看不清楚。
- 「沒有結果」的句子帶上使用者打的字，例如「找不到『甲』的相關結果」，使用者比較容易發現是自己打錯。

### 不要這樣做

- 不要把清除鈕或旁邊按鈕上的按鍵也轉給元件。在那些按鈕上按 Enter 是要按那顆按鈕，轉進來會變成選取清單裡的列。
- 不要拿它當選單用。選單打開後焦點要進到選單裡，用 [Action Menu](action-menu.md)。
- 不要在自己的列內容裡放按鈕、連結這類可以點的東西。整列已經是一個選項，裡面再放一個可以點的，鍵盤使用者按不到它。
- 不要給重複的項目識別碼。畫得出來，但選中只認第一筆，後面同一個識別碼的列用鍵盤選不到，上下鍵也走不過去。

## 用法

### Angular（v0.32.1）

`app-result-list`

ariaLabel（必填） · groups: ResultListGroup[] · state: ready|loading|empty|error · listId · [(activeId)] · [autoActivateFirst] [wrap] · itemTemplate · loadingText emptyText errorTitle errorDescription retryText [showRetry] announcement · groupAppearance: default|heading · (itemSelect) (activeOptionIdChange) (retry) · handleKeydown() resetActive()

[在範例網站看全部 7 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.32.1/components/?path=/docs/result-list--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `ariaLabel` | `string` |  | 必填。清單的報讀名稱，例如「搜尋結果」。 |
| `groups` | `readonly ResultListGroup[]` | `[]` | 要列出來的內容。一個群組是 { id, label?, items }；label 有值就畫成有標題的一組，沒有就直接列出來。一列是 { id, label, description?, icon?, data? }，data 放你自己的原始資料。 |
| `state` | `ResultListState` | `'ready'` | 'ready' \| 'loading' \| 'empty' \| 'error'。元件不打後端，不知道現在在不在載入，要你告訴它。ready 照 groups 畫；其他三種不畫清單，改畫轉圈、沒有結果、載入失敗。 |
| `listId` | `string` | `自動產生` | 清單元素的 id，給輸入框的 aria-controls 用。每一列的 id 是「listId-o0」「listId-o1」這樣往下排。 |
| `activeId` | `string \| null` | `null` | 選中那一列的 id（你給的項目 id）。通常不用設，元件自己記；要從外面指定或讀取時跟 activeIdChange 寫成 [(activeId)]。設成清單裡沒有的 id 等於沒選中。 |
| `autoActivateFirst` | `boolean` | `false` | 有結果就先選中第一列，使用者直接按 Enter 就選它。這時第一列按 ↑ 不會變成沒選中。 |
| `wrap` | `boolean` | `false` | 最後一列按 ↓ 回第一列，第一列按 ↑ 到最後一列。 |
| `itemTemplate` | `TemplateRef<ResultListItemContext> \| null` | `null` | 每一列的內容範本。範本拿得到那一列（let-item）與它是不是選中（let-active="active"）。不給就顯示圖示、名稱、說明。選中的列是中藍底白字：自訂內容的字用 --text/body、--text/title、--text/body-light 這三個變數時，在選中的列上會自動變白；寫死顏色的不會變，要自己用 let-active 換色。列裡的 app-label：透明底的（LightWhite、Transparent、GreyOutline）跟著變白；有自己底色的（White、Grey16 這類）字色不變，不會白底白字。 |
| `loadingText` | `string` | `'搜尋中'` | 載入中顯示的字，報讀軟體也念這句。 |
| `emptyText` | `string` | `'找不到結果'` | 沒有結果時顯示的字，報讀軟體也念這句。 |
| `errorTitle` | `string` | `'載入失敗'` | 載入失敗的標題：寫哪一塊沒載入。 |
| `errorDescription` | `string` | `''` | 載入失敗的說明：寫下一步。空字串不顯示。 |
| `retryText` | `string` | `'重試'` | 重試鈕的字。 |
| `showRetry` | `boolean \| null` | `null` | 載入失敗時要不要畫重試鈕。不設（null）就看有沒有綁 (retry)。自己包一層、把 retry 轉出去的元件，用它告訴清單外面有沒有人聽。 |
| `announcement` | `string \| null` | `null` | ready 時報讀軟體念的字。不設念「找到 N 筆」（N 是畫出來的列數）；你只列出一部分時自己寫，例如「找到 54 筆，先列出前 20 筆」；設空字串就不念。 |
| `groupAppearance` | `'default' \| 'heading'` | `'default'` | 群組標題的外觀。default 是 12px 灰字的小標題；heading 是 14px 粗體深色字，標題下一條分隔線，組與組之間隔 18px（default 是 10px；都含列與列原本的 2px）。組多、每組列也多，使用者要先看組再找列時用 heading；只改有標題的群組，列、鍵盤、報讀都一樣。 |
| `(activeIdChange)` | `EventEmitter<string \| null>` |  | 選中的項目 id 改變。 |
| `(activeOptionIdChange)` | `EventEmitter<string \| null>` |  | 選中那一列在畫面上的 id 改變；沒選中是 null。把它設到輸入框的 aria-activedescendant。 |
| `(itemSelect)` | `EventEmitter<ResultListItem>` |  | 選了一列：選中時按 Enter，或點那一列。 |
| `(retry)` | `EventEmitter<void>` |  | 按了載入失敗的重試鈕。有綁這個事件，重試鈕才會出現。 |

#### 程式碼範例

**跟搜尋框一起用：把輸入框的 keydown 轉進清單，把選中那一列的 id 接回輸入框**

```html
<div (keydown)="onKeydown($event)">
  <app-search-field ariaLabel="搜尋項目" [(value)]="keyword"
    listboxId="item-results" [listboxExpanded]="rows().length > 0" [activeDescendant]="activeOption()">
  </app-search-field>

  <app-result-list #resultList listId="item-results" ariaLabel="搜尋結果"
    [groups]="groups()" [state]="state()"
    (activeOptionIdChange)="activeOption.set($event)"
    (itemSelect)="open($event)" (retry)="reload()">
  </app-result-list>
</div>

// 元件裡
onKeydown(event: KeyboardEvent): void {
  if (!(event.target instanceof HTMLInputElement)) return;
  this.resultList().handleKeydown(event);
}
```

**有標題的群組，加上自訂的列內容**

```html
<ng-template #row let-item let-active="active">
  <app-label color="GreyOutline" size="S" [text]="item.data.code"></app-label>
  <span class="row-name">{{ item.label }}</span>
</ng-template>

<app-result-list ariaLabel="搜尋結果" [itemTemplate]="row"
  [groups]="[
    { id: 'recent', label: '最近開啟', items: recentItems },
    { id: 'all', label: '全部', items: allItems },
  ]"
  (itemSelect)="open($event)">
</app-result-list>
```

**加強的群組標題：依類別整份攤開的清單**

```html
<app-result-list ariaLabel="檔案" groupAppearance="heading" [wrap]="true"
  [groups]="[
    { id: 'docs', label: '文件', items: docItems },
    { id: 'sheets', label: '試算表', items: sheetItems },
    { id: 'images', label: '圖片', items: imageItems },
  ]"
  (itemSelect)="open($event)">
</app-result-list>
```

**四種狀態由使用端切換**

```html
<app-result-list ariaLabel="搜尋結果" [groups]="groups()"
  [state]="loading() ? 'loading' : failed() ? 'error' : groups().length ? 'ready' : 'empty'"
  [emptyText]="'找不到「' + keyword() + '」的相關結果'"
  errorTitle="搜尋失敗" errorDescription="請再試一次"
  (retry)="reload()">
</app-result-list>
```

#### Angular 注意事項

- 列的顏色跟 app-menu-item、app-select 的下拉選項、app-autocomplete 的選項共用同一組 --option/* token（2026-12-14 提案 C）：選中的列（鍵盤移到或滑鼠滑過）是中藍底白字（--option/hover），按住深一階（--option/pressed）。中藍底對白色清單底 4.52:1，所以不另外畫外框。強制色彩模式（Windows 高對比）下底色會被系統換掉，選中的列改畫系統醒目色內框。
- handleKeydown(event) 回傳 true 表示這一下元件用掉了：↓↑ 移動選中，選中時 Enter 發 itemSelect；用掉的按鍵已經取消預設動作、不往外傳。沒選中的 Enter、其他按鍵、輸入法選字中、按著 Alt／Ctrl／⌘ 都回傳 false，交給你處理。
- 只轉輸入框上的按鍵。清除鈕或旁邊按鈕上的 Enter 是按那顆按鈕，轉進來會變成選取清單裡的列。
- **注意**：內容或狀態改變造成的選中變化（例如新結果裡沒有原本選中的那一列），activeIdChange 與 activeOptionIdChange 會晚一個 microtask 才送，避免在你的範本檢查到一半時改值。測試裡改完 groups 要 await fixture.whenStable() 再斷言。按鍵與滑鼠造成的變化是同步送的。
- 查詢的字變了、或面板關掉時呼叫 resetActive()：選中是用項目 id 記的，新結果裡剛好有同一筆時會維持選中，下一次按 Enter 就會選到它。app-command-palette 已經幫你呼叫。開了 autoActivateFirst 時，還原之後選中會跟著第一列：內容換了就選新的第一列，直到使用者自己用上下鍵或滑鼠移到別列、或你設了 activeId 為止。
- 自訂列範本時，放不下怎麼辦由你的範本決定：要截成一行就自己加 overflow: hidden、text-overflow: ellipsis、white-space: nowrap，外層要有 min-width: 0。
- 元件自己不捲動。把它放進有固定高度、overflow-y: auto 的容器裡，用鍵盤選到看不見的列時會自己捲進來。那個容器請加 tabindex="-1"：內容超出高度時，Chrome 與 Firefox 會把會捲動的區塊變成一個沒有名稱的 Tab 停點，而清單裡的列是用上下鍵走的。加了之後用滑鼠點得到它，所以它拿到焦點時（focus 事件）要把焦點放回輸入框。app-command-palette 已經這樣做了。
- **注意**：按了重試之後，狀態通常馬上換成載入中，重試鈕跟著消失，焦點會掉到頁面上（body），上下鍵與打字都失效。在 (retry) 裡把焦點放回輸入框，例如呼叫搜尋框的 focus()。app-command-palette 已經這樣做了。
- 項目的 id 要給不重複的值。重複時畫得出來，但選中只認第一筆，後面同 id 的列用鍵盤選不到，上下鍵也走不過那一列；開發模式下主控台會提醒。
- listId 請給固定的值，不要在元件畫出來之後再改：列的 id 是照一開始的 listId 排的。

## 無障礙

### 網頁和 APP 都要做到

- **鍵盤**：按鍵是在輸入框上按的，由頁面轉給元件。按 ↓ 選下一列、按 ↑ 選上一列，會跨群組。
- **鍵盤**：預設到最後一列再按 ↓ 不動；在第一列按 ↑ 回到沒選中。開了「繞回」之後，頭尾會接起來。
- **鍵盤**：有選中的列時按 Enter，選取那一列。沒有選中時元件不處理 Enter，交給頁面決定要做什麼。
- **鍵盤**：元件用掉的 ↓、↑、Enter 不會再往外傳，也不會移動輸入框裡的文字游標。按住 Enter 不放只選一次。
- **鍵盤**：用輸入法選字時按的 ↓、↑、Enter 是給輸入法的，元件不處理。同時按著 Alt、Ctrl 或 ⌘ 的也不處理。
- **鍵盤**：Home、End 留給輸入框移動文字游標，不拿來跳到第一列或最後一列。
- **焦點**：焦點不會進到清單裡，一直留在輸入框。用滑鼠在列上按下去也不會把焦點帶走，點完可以接著打字。
- **焦點**：清單裡的列用 Tab 停不到。要讓鍵盤使用者選得到，輸入框的按鍵一定要轉給元件。
- **焦點**：元件自己不捲動，由頁面放進會捲動的區塊裡。內容超出高度時，Chrome 和 Firefox 會把會捲動的區塊變成一個沒有名稱的 Tab 停點。頁面要把那個區塊設成 Tab 停不到，並在它被滑鼠點到、拿到焦點時把焦點放回輸入框。
- **焦點**：按了重試之後，重試鈕通常跟著消失（狀態換成載入中），焦點會掉到頁面上，上下鍵和打字都失效。頁面要在重試時把焦點放回輸入框。
- **報讀軟體**：清單一定要有名稱，例如「搜尋結果」。
- **報讀軟體**：選到哪一列，是透過輸入框告訴報讀軟體的：輸入框指著清單，並標出目前選中那一列。這件事要頁面把元件送出來的「選中那一列的 id」接到輸入框上才成立；[Search Field](search-field.md) 有對應的設定。
- **報讀軟體**：狀態改變時會念一句：載入中念「搜尋中」，有結果念「找到 N 筆」，沒有結果、載入失敗念畫面上那句話。只列出一部分結果時，頁面可以自己寫要念的句子，例如「找到 54 筆，先列出前 20 筆」。
- **報讀軟體**：載入失敗時，失敗訊息有些報讀軟體可能念兩次：元件念一次，裡面的 [Empty State](empty-state.md) 錯誤版本自己也標了要念。
- **動態**：選中的底色有 0.15 秒的過渡。使用者在系統裡開了「減少動態」，就直接換色。

### 網頁專屬

- **ARIA 與 HTML 語意**：清單是 `role="listbox"`，有 `id` 和 `aria-label`。每一列是 `role="option"`，各有不重複的 `id`；選中的那一列 `aria-selected="true"`，其他是 `false`。
- **ARIA 與 HTML 語意**：有標題的群組是 `role="group"`，用 `aria-labelledby` 指到標題；標題本身是 `role="presentation"`。
- **ARIA 與 HTML 語意**：報讀區是 `role="status"`，從一開始就在畫面上而且是空的，之後才填字。
- **ARIA 與 HTML 語意**：載入中的轉圈和畫面上那行字不重複念：轉圈是裝飾，那行字標成 `aria-hidden="true"`。

## 注意事項

- 元件只負責畫清單和記住選到哪一列。它不打後端、不管輸入框：要列什麼、現在是不是在載入，都由頁面告訴它；輸入框上的按鍵也由頁面轉給它。
- 內容用「群組」給。群組有標題就畫成有標題的一組，例如「最近開啟」；沒有標題就直接把列排出來。上下鍵會跨群組一路往下走，標題不會被選到。
- 組數多、每組列數也多，使用者要先看是哪一組、再在組裡找列時（例如依類別把整份清單攤開），把群組標題改成加強的外觀，組的邊界一眼看得出來。只有兩三組、每組幾列的清單（例如搜尋結果分「最近開啟」「全部」）用預設的就好，加強的標題會搶走列的注意力。外觀只改標題和組距，列、鍵盤、報讀都一樣。
- 每一列預設顯示圖示、名稱和一行說明。要放別的東西（例如前面一個編號標籤），頁面可以給自己的列內容，元件只留列的外形、選中的樣式和點擊。
- 選中是用項目自己的識別碼記的，不是記第幾列。結果換了一批之後，原本選中的那一筆還在就繼續選著它，不在了就變回沒選中。查詢的字改了、或面板關掉時，頁面要請元件把選中還原，不然下一批結果裡剛好有同一筆時，使用者一按 Enter 就會開到它。
- 預設一開始不選任何一列，按 ↓ 才從第一列開始，到最後一列就停住。這樣使用者剛打開、什麼都還沒做就按 Enter，不會誤開第一筆。想要「一有結果就選好第一列」或「到底繞回第一列」，各有一個開關。開了「一有結果就選好第一列」之後，選中會跟著第一列：結果換了就選新的第一列，直到使用者自己用上下鍵或滑鼠移到別列為止；把選中還原之後又會跟著第一列。
- 元件自己不捲動。把它放進有固定高度、可以捲的容器裡；用鍵盤選到看不見的列時，那一列會自己捲進來。
