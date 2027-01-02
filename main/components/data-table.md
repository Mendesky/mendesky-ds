# Data Table 資料表格（data-table）

分組：展示元件

要一列一列比較好幾個欄位、照某一欄排序，或直接在格子裡改資料、選好幾列一起處理時用。只是列出名稱讓人挑一筆，用 [Result List](result-list.md)。

## 部位

1. **群組表頭**：橫跨好幾欄的上層表頭。有設定才出現。
2. **欄名**：不會被截斷。有指定換行的地方時，放不下就在那裡換成兩行。
3. **格子**：第一行是內容，前面可以放 [Status Dot 狀態點](status-dot.md)；第二行放補充，字比較小。欄位設了最大寬度時，放不下的字用刪節號，滑過或鍵盤停到就看得到全文，兩行都截斷時一起顯示；`interaction` 是 `row` 時，停到一列就顯示這一列全部被截斷的字。觸控裝置沒有滑過，直接換行顯示全文。
4. **右緣漸淡**：右邊還有欄位沒露出來時出現，捲到底就消失。
5. **圖例**：在表格下方，列出每種狀態點的意思。
6. **勾選欄**：寬 44 px，跟第一欄一起固定在最左邊（兩欄合起來超過畫面一半時都不固定，例如手機），用中性灰的 [Checkbox](checkbox.md)。欄名那一格是全選，只選了一部分時顯示橫線。整格都點得到。
7. **批次列**：選取了才出現在欄名上方：已選幾筆、批次按鈕、取消選取。按鈕後面寫真的會改到幾筆，0 筆的不出現。
8. **輸入框**：編輯時蓋在格子上，欄寬和列高都不變。觸控裝置沒有 Esc，右邊多一顆還原鈕。

## 狀態

| 狀態 | 長怎樣、什麼時候出現 |
| --- | --- |
| 選取 | 整列用 Surface/Selected 的底色，滑過時不再變色。 |
| 焦點 | 2px 框，圓角用 Radious/SM（4px）。停在整列時框住整列，停在一格時只框那一格。淺色 #287ea9，對白底、滑過、選取是 4.52、4.06、4.22；深色 #4fbaef，7.57、6.35、6.32。 |
| 現在該做的 | 文字下面有點狀底線，不用滑過就看得到。只標現在輪到使用者做的，不要每一格都標。 |
| 不能改 | 文字前面有鎖頭。滑過、點一下或鍵盤停到時，用 [Tooltip Directive (Portal)](tooltip-directive.md) 說明原因。 |
| 存檔中 | 先顯示新的值，前面有轉圈。這時不能再改。 |
| 儲存失敗 | 留住使用者輸入的值，格子加紅框，原因用錯誤提示顯示在格子下方。格子捲到看不見時，提示先收起來。重新打開會帶入剛才輸入的值；按 Esc 或還原鈕，回到原本的值。格子後來變成不能改時，沒存成的值會拿掉。 |
| 滑過 | 整列變成淺灰底，固定的第一欄也一起變。 |
| 載入中 | 表頭留著，內容換成骨架，欄寬跟著欄位設定。 |
| 沒有資料 | 表頭留著，下面是 [Empty State](empty-state.md)，可以放「清除條件」這類按鈕。 |
| 載入失敗 | 表頭留著，下面是 [Empty State](empty-state.md) 的錯誤版本。有接重試事件才出現重試按鈕。 |

## 可以這樣做、不要這樣做

### 可以這樣做

- 數字靠右，並且第一次點就從大排到小。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.32.1/components/iframe.html?id=data-table--default&viewMode=story)）
- 欄位很多時用群組表頭分段，並在下方放圖例。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.32.1/components/iframe.html?id=data-table--bands&viewMode=story)）
- 篩選到沒有結果時，直接在空白處放「清除條件」。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.32.1/components/iframe.html?id=data-table--empty&viewMode=story)）
- 現在輪到使用者做的格子加上點狀底線，鍵盤進到這一列時也先停在那裡。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.32.1/components/iframe.html?id=data-table--cells&viewMode=story)）
- 批次按鈕寫出真的會改到幾筆。選了 3 筆、只有 2 筆能改，就寫 2。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.32.1/components/iframe.html?id=data-table--selection&viewMode=story)）

### 不要這樣做

- 不能改的格子只變灰、不說原因。使用者不知道要先做什麼。
- 儲存失敗時把值換回舊的。使用者剛打的字就不見了。
- 載入中把整張表換成轉圈圈。表頭不見了，資料回來時畫面會跳一下。
- 只用紅字表示有問題。旁邊要有文字或狀態點。
- 格子只放圖示，卻沒有圖例。形狀分得出來，但使用者不知道代表什麼。
- 用它排版。單筆資料的「標籤：值」不是表格。

## 用法

### Angular（v0.32.1）

`app-data-table`

ariaLabel（必填）· [columns]（必填）· [rows] · [rowKey]（必填）· state: ready|loading|empty|error · density: S|M|L · [sort] · [bands] · loadingRows · emptyMessage · errorTitle errorDescription [retrying] · [legend] · interaction: none|row|cell · [rowLabel] · selectable · [selectedKeys] · [batchActions] · unit · (sortChange) · (retry) · (selectedKeysChange) · (batchAction) · (cellAction) · (cellCommit) · (escape)

[在範例網站看全部 13 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.32.1/components/?path=/docs/data-table--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `ariaLabel` | `string` |  | 表格的報讀名稱，必填 |
| `columns` | `readonly DataTableColumn<T>[]` |  | 欄位設定，必填，欄位見下方說明。改內容時給新的陣列 |
| `rows` | `readonly T[]` | `[]` | 已經排序、篩選好的資料；元件不會自己排 |
| `rowKey` | `(row: T) => string` |  | 每一列固定的識別碼，必填。不要用順序，資料更新時才認得出同一列 |
| `state` | `'ready' \| 'loading' \| 'empty' \| 'error'` | `'ready'` | 目前的狀態。ready 但沒有資料時，畫面跟 empty 一樣 |
| `density` | `'S' \| 'M' \| 'L'` | `'M'` | 列高 36、44、52 px。觸控裝置上 S 也是 44。S 只適合一行：有第二行時會撐高到 43 |
| `sort` | `SortState \| null` | `null` | 目前的排序，型別跟 app-sort-header 相同 |
| `bands` | `readonly DataTableBand[]` | `[]` | 群組表頭 { key, label }，欄位用 band 指定屬於哪一組 |
| `loadingRows` | `number` | `5` | 載入中畫幾列骨架 |
| `emptyMessage` | `string` | `'目前無資料'` | 沒有資料時的說明 |
| `errorTitle` | `string` | `'載入失敗'` | 載入失敗的標題 |
| `errorDescription` | `string` | `''` | 載入失敗的說明，寫下一步怎麼做 |
| `retrying` | `boolean` | `false` | 按了重試、還在等結果 |
| `legend` | `readonly DataTableLegendItem[]` | `[]` | 表尾的狀態圖例 { status, label }，只列這張表會出現的狀態 |
| `interaction` | `'none' \| 'row' \| 'cell'` | `'none'` | none 只看；row 焦點停在整列；cell 可以進到一格操作。row、cell 整張表只有一個 Tab 停留點 |
| `rowLabel` | `(row: T) => string` |  | 每一列的名稱，報讀整列和勾選框用。沒給就用第一欄的文字 |
| `selectable` | `boolean` | `false` | 顯示勾選欄，固定在最左邊 |
| `selectedKeys` | `readonly string[]` | `[]` | 選取的列（rowKey）。不在 rows 裡的不算進筆數，也不會送進批次 |
| `batchActions` | `readonly DataTableBatchAction[]` | `[]` | 批次列的按鈕 { key, label, count }。count 是真的會改到幾筆，頁面自己算；0 就不出現 |
| `unit` | `string` | `'筆'` | 「已選 2 筆」的單位 |
| `(sortChange)` | `EventEmitter<SortState>` |  | 點了可以排序的欄名，送出新的排序。頁面排好再傳回 rows 和 sort |
| `(retry)` | `EventEmitter<void>` |  | 載入失敗時按了重試。有接這個事件才會出現重試鈕 |
| `(selectedKeysChange)` | `EventEmitter<string[]>` |  | 選取改變，送出全部選取的 rowKey |
| `(batchAction)` | `EventEmitter<DataTableBatchEvent>` |  | 按了批次按鈕，送出 { key, rowKeys } |
| `(cellAction)` | `EventEmitter<DataTableCellAction>` |  | 啟動了一格，送出 { rowKey, columnKey, trigger, rowKeys, anchor }。這一列有選取時 rowKeys 是全部選取的列；anchor 給浮動面板定位 |
| `(cellCommit)` | `EventEmitter<DataTableCellCommit>` |  | 改完一格，送出 { rowKey, columnKey, value, complete }。存完一定要呼叫 complete()，失敗時呼叫 complete(原因) |
| `(escape)` | `EventEmitter<void>` |  | 在整列上按 Esc，而且沒有選取 |

#### 程式碼範例

**基本用法**

```html
<app-data-table ariaLabel="專案清單" [columns]="columns" [rows]="rows()" [rowKey]="rowKey"
  [state]="state()" [sort]="sort()" (sortChange)="sort.set($event)" (retry)="load()"></app-data-table>

columns: DataTableColumn<Project>[] = [
  { key: 'name', label: '名稱', minWidth: 12, sortable: true },
  { key: 'progress', label: '進度', cell: (p) => ({ status: p.status, text: p.statusText }) },
  { key: 'amount', label: '數量', align: 'end', sortable: true, defaultSortDir: 'desc' },
];
rowKey = (p: Project) => p.id;
```

**在格子裡操作**

```html
<app-data-table ariaLabel="專案清單" interaction="cell" [selectable]="true" [columns]="columns" [rows]="rows()" [rowKey]="rowKey"
  [rowLabel]="rowLabel" [selectedKeys]="selected()" (selectedKeysChange)="selected.set($event)" [batchActions]="batch()"
  (batchAction)="runBatch($event)" (cellAction)="open($event)" (cellCommit)="save($event)"></app-data-table>

columns: DataTableColumn<Project>[] = [
  { key: 'name', label: '名稱', minWidth: 12 },
  { key: 'progress', label: '進度', cell: (p) => ({ status: p.status, text: p.statusText, kind: 'toggle', todo: !p.done }) },
  { key: 'amount', label: '數量', align: 'end',
    cell: (p) => ({ text: p.amountText, value: String(p.amount), inputType: 'number', kind: 'edit', lockedReason: p.closed ? '已結案，不能再改' : undefined }) },
];
rowLabel = (p: Project) => p.name;

save(e: DataTableCellCommit) {
  this.api.update(e.rowKey, e.columnKey, e.value).subscribe({
    next: (saved) => { this.replaceRow(saved); e.complete(); },
    error: () => e.complete('連線中斷，請再試一次'),
  });
}
```

**自訂一欄的內容**

```html
<app-data-table ariaLabel="專案清單" [columns]="columns" [rows]="rows()" [rowKey]="rowKey">
  <ng-template appDataTableCell="owner" let-row>
    <app-avatar [text]="row.owner"></app-avatar>
  </ng-template>
</app-data-table>
```

**沒有資料時放按鈕**

```html
<app-data-table ariaLabel="專案清單" [columns]="columns" [rows]="[]" [rowKey]="rowKey" emptyMessage="找不到符合條件的專案">
  <app-button tableEmptyActions variant="outlined" size="S" text="清除條件" (btnClick)="clear()"></app-button>
</app-data-table>
```

#### Angular 注意事項

- 可以操作的格子在 `cell` 多回傳：`kind`（`view` 只看、`edit` 在格子裡改、`toggle` 直接切換、`popover`、`menu`、`trigger`）；`todo` 現在該做的，文字加點狀底線；`lockedReason` 不能改的原因，會顯示鎖頭；`pending` 存檔中；`value`、`inputType` 是編輯時的值和型別。
- `popover`、`menu` 按 Enter 或空白鍵都會開；`trigger` 用在會離開這張表的動作（開視窗、換頁），只有 Enter 會開，空白鍵提示「按 Enter 開啟」。
- 編輯：Enter 存好並移到下一個能改的格子，Tab 存好移到右邊，Esc 還原，點到別的地方也會存。值沒變不會送。數字欄送出的是去掉千分位的半形字串。觸控裝置的輸入框右邊有還原鈕，等於 Esc。
- 直接打字：數字欄用打的數字取代原本的值；文字欄只打開輸入框並選取原本的字，第一個鍵不會輸入，注音才接得上。
- 編輯到一半那一列不見了（換頁、篩掉），打好的值會照樣送出 `(cellCommit)`。載入中會先留著，資料回來時接著改。
- 存好之後，先把新的值放進 `rows`，再呼叫 `complete()`。順序反過來，格子會閃一下舊的值。
- 儲存失敗：值留在格子上，紅框加錯誤提示，報讀會念出是哪一列哪一欄。頁面不要再自己跳提示。只有一個例外：失敗時那一列已經不在 `rows` 裡，畫面上沒有地方顯示，頁面要自己通知。
- 沒存成的值，格子後來變成不能改（`lockedReason`、`kind` 改了）時會拿掉，顯示 `rows` 的值。
- iPhone 的數字鍵盤沒有負號。會用到負數的欄位用 `inputType: 'text'`，頁面自己檢查格式。
- `interaction` 是 `cell` 時，自訂內容裡不要放按鈕、連結、輸入框：鍵盤走不到。要操作的欄位用 `kind`，不要用自訂內容：鎖頭、存檔中、待處理的底線、剛改的值都不會出現在自訂內容裡。有自訂內容的表格每次更新都會重算全部的列，列多時少用。
- `cell` 的結果只由那一列的資料決定，`pending` 也要寫在那一列裡。用到別的變數或 signal 時，那個變數變了要給新的 `rows` 或 `columns`，不然畫面不會更新（可以操作的表格只重畫有變的列）。
- DataTableColumn 的欄位：`key`、`label` 必填；`labelBreaks` 欄名可以換行的地方；`band` 屬於哪個群組；`minWidth`、`maxWidth` 單位 rem；`align`；`sortable`、`defaultSortDir`；`cell` 傳回 `{ text, subText, status, tone, ariaLabel }`，沒給就顯示資料的同名欄位。
- `rowKey` 和 `cell` 寫成元件的屬性，不要在樣板裡現寫函式。
- 要讓表格不超出剩下的高度、只捲動表格本身：外層用有固定高度的直向 flex，表格是它的直接子元素。列很少時表格不會撐高；外層很矮時最矮留表頭加一列。
- 數字、日期不會從中間斷行，欄位放不下時表格橫向捲動。中文可以在任何一個字換行，窄畫面會折成很多行，文字欄要給 `minWidth`。
- 焦點在「清除條件」或重試鈕上、按了之後那一塊消失時，焦點移到表格外框。頁面自己把焦點移到別的地方時不搶。
- 匯入時 `DataTableCellDirective` 要一起加進 imports，不然自訂的內容不會出現，也不會報錯。

## 無障礙

### 網頁和 APP 都要做到

- **鍵盤**：按 Tab 依序停到可以排序的欄名、被截斷的文字和格子裡的按鈕。按 Enter 或空白鍵排序。
- **鍵盤**：表格捲得動時，Tab 會先停在表格外框，再用方向鍵捲動。
- **鍵盤**：`interaction` 是 `row`、`cell` 時，整張表只有一個 Tab 停留點，用方向鍵移動，外框不再多停一次。自訂內容裡的按鈕會自己多一個停留點，所以要操作的欄位不要用自訂內容。按鍵見上面的「鍵盤」。
- **鍵盤**：用輸入法選字時，按鍵都交給輸入法。
- **焦點**：排序後焦點留在同一個欄名上。
- **焦點**：按了「清除條件」或重試、那一塊消失時，焦點移到表格外框，不會掉回頁面最上面。頁面自己移走焦點時不搶。
- **焦點**：停到的東西被固定的表頭或第一欄蓋住時，表格會捲到看得見。
- **焦點**：焦點在表格外框時，外框內側出現 2px 焦點框。
- **焦點**：資料更新或重新排序後，焦點跟著原本那一列、那一格。那一列不見了就停在第一列。載入中或沒有資料時，焦點先停在能排序的欄名（沒有就停外框），資料回來再回到原本那一格。焦點不在表格裡時不搶。
- **焦點**：編輯到一半那一列不見了，打好的值照樣送出。載入中先留著，資料回來接著改。
- **焦點**：改完一格，焦點移到下一個能改的格子，但不自動打開。之後才知道儲存失敗時，不把焦點拉回去。
- **報讀軟體**：念出表格的名稱、欄名和第一欄的內容，聽得出現在在哪一列。
- **報讀軟體**：載入中念「載入中」，載入完念筆數。篩選到沒有資料時念說明文字，又有資料時念筆數。
- **報讀軟體**：只有狀態點、沒有文字的格子，要給報讀用的說明。
- **報讀軟體**：選取改變時念「已選幾筆」。儲存失敗時念出哪一列、哪一欄和原因；停到那一格時會再念一次原因。頁面不要自己再念。
- **報讀軟體**：每一列要給名稱，整列和勾選框都會用到。
- **動態**：骨架有閃動效果，使用者設了「減少動態」時不動。
- **動態**：存檔中有轉圈，設了「減少動態」時轉得比較慢，不會停：停下來會看不出還在存。
- **觸控**：觸控裝置上，每一列至少 44 px 高。
- **觸控**：觸控裝置上，設了最大寬度的欄不截斷，換行顯示全文，那一列會變高。

### 網頁專屬

- **ARIA 與 HTML 語意**：用原生 `<table>`；欄名是 `<th scope="col">`，第一欄是 `<th scope="row">`，群組是 `<th scope="colgroup">`。
- **ARIA 與 HTML 語意**：可以排序的欄名帶 aria-sort，方向不會在按鈕名稱裡重複念。
- **ARIA 與 HTML 語意**：可以操作時，表格是 role="grid"；列帶 aria-selected，不能改的格子帶 aria-readonly，會開面板或選單的帶 aria-haspopup，存檔中帶 aria-busy，儲存失敗帶 aria-invalid。
- **ARIA 與 HTML 語意**：`interaction` 是 `none`、而且捲得動時，外框帶 role="region"、tabindex="0" 和名稱；不用捲動時這三個都拿掉。

## 注意事項

- 元件不會自己排序或篩選。點了欄名會送出新的排序，頁面排好再把資料傳回來。
- 左右捲動只發生在表格裡，頁面不會跟著橫捲。表頭固定在上方，第一欄固定在左側；第一欄佔掉表格一半以上的寬度時不固定，不然窄畫面看不到其他欄。
- 外層有固定高度時，表格不會超出，在裡面捲動；列很少時不會撐高。外層很矮時，最矮留表頭加一列。
- 數字和日期不從中間斷行，放不下時表格橫向捲動。文字欄要設最小寬度，不然窄畫面會折成很多行。
- 群組表頭把同一組的欄放在一起，中間不要插別的欄，不然會拆成兩段。第一欄不能放進群組。
- **注意**：可以排序的欄平常看不到圖示，滑過或鍵盤停到才出現。使用者一定要知道能排序時，一開始就先排好某一欄，讓方向圖示露出來。
- `interaction` 決定怎麼操作：`none` 只看；`row` 焦點停在整列；`cell` 可以進到一格操作。沒有東西要操作時用 `none`，不要讓使用者多學一套鍵盤操作。
- 元件只管焦點、選取和編輯的流程。誰能改、改了會怎樣、能不能批次，由頁面決定。
- **注意**：每改完一格，頁面一定要回報成功或失敗，不然那一格會一直停在存檔中。
- **注意**：`cell` 模式的自訂內容裡不要放按鈕、連結、輸入框，鍵盤走不到。要操作的欄位用格子的種類設定。

## 對照表

### 格子的種類（interaction 是 cell 時）

| kind | 用在 | 點一下、Enter | 空白鍵 |
| --- | --- | --- | --- |
| view | 只能看，預設 | 沒有動作 | 沒有動作 |
| edit | 在格子裡改字或數字 | 打開輸入框；直接打字也會打開：數字欄取代原本的值，文字欄只選取原本的字、第一個鍵不輸入，注音才接得上 | 打開輸入框 |
| toggle | 直接切換，不用再選 | 送出事件 | 送出事件 |
| popover | 開浮動面板 | 送出事件 | 送出事件 |
| menu | 開選單 | 送出事件 | 送出事件 |
| trigger | 會離開這張表的動作：開視窗、換頁 | 送出事件 | 不動作，提示「按 Enter 開啟」 |

### 鍵盤

| 按鍵 | 停在整列 | 停在一格 | 正在編輯 |
| --- | --- | --- | --- |
| ↑ ↓ | 上一列、下一列；第一列再往上是欄名 | 同一欄的上一列、下一列 | 輸入框自己用 |
| ← → | → 進到格子（cell） | 左右一格 | 輸入框自己用 |
| Home、End | 第一列、最後一列 | 這一列的第一格、最後一格 | 輸入框自己用 |
| Enter | 進到格子，先停在現在該做的那格（cell） | 啟動這一格 | 存好，移到下一個能改的格子；加 Shift 是上一個 |
| 空白鍵 | 選取這一列 | 啟動這一格 | 輸入空白 |
| Tab | 離開表格 | 離開表格 | 存好，移到右邊一格；加 Shift 是左邊 |
| Esc | 清掉選取；沒有選取時通知頁面 | 回到整列 | 還原，不存 |
| Shift＋↑ ↓ | 連續選取 | 換列 | 輸入框自己用 |
| ⌘／Ctrl＋A | 全選，再按一次取消 | 全選，再按一次取消 | 選輸入框裡的字 |
| F2 | 沒有動作 | 打開輸入框 | 沒有動作 |

### 列高

| density | 高度 | 適合 |
| --- | --- | --- |
| S | 36 px，觸控裝置 44 px | 欄位很多、一次要看很多列。只放一行；有第二行時會撐高到 43 px |
| M | 44 px | 一般清單，預設。放得下第二行 |
| L | 52 px | 每格都有第二行 |

### 文字顏色

| tone | 淺色 | 白底／滑過／選取 | 深色 | 卡片底／滑過／選取 |
| --- | --- | --- | --- | --- |
| default | Text/Secondary #535353 | 7.69／6.92／7.19 | #c8ced6 | 10.45／8.76／8.72 |
| muted | Text/Body #686868 | 5.57／5.01／5.21 | #b3bac5 | 8.48／7.10／7.07 |
| info | Text/Link #1a6489 | 6.51／5.85／6.08 | Text/Link | 9.73／8.16／8.12 |
| warning | Text/Warning #755c2c | 6.32／5.68／5.91 | Text/Warning | 9.89／8.29／8.25 |
| error | Color/Red/90 #a53b3b | 6.39／5.74／5.97 | Text/Error #f08080 | 6.39／5.36／5.33 |
