# Tabs（tabs）

分組：互動元件

同一個區塊裡有幾組內容，一次只看一組，用一排頁籤切換。例如一份資料的幾個版本、同一張表的幾種分類。切換只換掉下方顯示的內容，不送出、不存檔。要從幾個值裡選一個、而且這個值會被送出或存起來時，用 [Button Group](button-group.md)；頁籤多到一排放不下、或要換頁跳轉時，不要用 [Tabs](tabs.md)。同一份資料只是換一種呈現方式（例：表格、看板），內容不變時，用 [Button Group](button-group.md) 的 view 型。

## 部位

1. **底線**：只有底線外觀有。頁籤列底下的一條灰線，從頁籤列的最左邊延伸到最右邊，尾端的自訂內容底下也有。
2. **托盤**：只有膠囊外觀有。包住所有頁籤和尾端自訂內容的圓角外框：10% 白底、1px 白框、陰影。寬度預設跟著內容，不會撐滿整列；`layout` 設 `equal` 時撐滿元件本身的寬度。頁籤放不下時，托盤最寬到外層的寬度，裡面的頁籤左右捲動；捲到一半的頁籤在漸淡裡淡成透明，不會凸出托盤的圓角。
3. **頁籤**：一個頁籤一格，文字寫在 `items` 每一項的 `label`。底線外觀：選中的頁籤底下有一條深藍線，跟灰線一樣粗，蓋在灰線上。膠囊外觀：每個頁籤是一顆全圓角的膠囊，最小高度 28px，字級變大或放了較高的內容時跟著變高。`layout` 設 `equal` 時頁籤平分寬度、文字置中；設了 `contentWidth` 的那一顆照內容寬。
4. **分隔線**：`items` 某一項設了 `dividerAfter` 才有，畫在那一顆後面、下一顆前面：1px 的灰線（#D3D3D3，跟 [Divider](divider.md) 的 Grey30 同一個顏色），離兩邊頁籤各 6px。膠囊外觀跟頁籤一樣高；底線外觀上下各縮 8px，不碰到底下的灰線。線用邊框畫，高對比模式下會換成系統的線條色，照樣看得到。線是裝飾的分組，對比不受 WCAG 1.4.11 的 3:1 限制：看不到線，也還是分得出、操作得到每一個頁籤。
5. **前置小標籤**：`items` 某一項設了 `prefixTags` 才有，畫在文字左邊，畫法跟小標籤一樣。用來放一段要先看到的短文字，例如編號。報讀軟體先念它再念文字。建議用 [Label](label.md) 的 White 加全圓角（`shape: 'round'`）：平常、滑過、選中時字對自己的白底都是 5.57:1（停用的頁籤標籤會變淡，停用不受對比下限限制）。膠囊外觀裡，第一個前置小標籤是全圓角時，頁籤左邊的內距縮小；有框的標籤（例如 White）在字級 14px 時，標籤離頁籤外緣左、上都是 4px，兩個圓弧同心。頁籤平分寬度（`layout` 設 `equal`）時，參加平分的頁籤例外：標籤和文字一起置中，不貼左緣，左邊內距照一般的寬度；放不下、退回內容寬時也一樣。設了 `contentWidth` 的那顆照內容寬，標籤照樣貼左緣、圓弧同心。沒設 `prefixTags` 的頁籤文字左邊不留空位。
6. **小標籤**：`items` 某一項設了 `tags` 才有，接在文字右邊，一個 `tags` 項目一個 XXS 尺寸的 [Label](label.md)，依序排開。用來在頁籤上補一兩個短的分類，例如「草稿」「已封存」，不用點進去也看得到。標籤文字算在頁籤的名稱裡，報讀軟體會一起念。要有底色的標籤時用 [Label](label.md) 的 White（白底灰框），膠囊選中的深灰底上也分得出標籤範圍；不要用 Grey80，它跟選中的深灰同一個顏色。每個小標籤可以各自設全圓角（`shape: 'round'`），前置、後面的都可以。
7. **狀態標記**：`items` 某一項設了 `status` 才有，接在文字右邊，是一個紅色的圓形驚嘆號圖示，顏色跟 [Label](label.md) 的 Error 一樣。滑過圖示會顯示 `status` 的 `label`。用來標出「這一組內容裡有東西要處理」，不用點進去也看得到是哪一組。目前只有這一種紅色標記。
8. **漸淡**：頁籤放不下時才有。還有頁籤沒露出來的那一側，頁籤列的邊緣淡成透明：膠囊外觀 40px、底線外觀 36px，觸控裝置 32px。兩側都有沒露出來的頁籤時兩側都淡。底線外觀的灰線不會被淡掉。
9. **箭頭**：頁籤放不下時才有，疊在漸淡上面。24px 的白色圓形按鈕（[Icon Button](icon-btn.md) 的 12 尺寸，Normal），有落影；白底上也不加框，靠落影和圖示認出來。膠囊外觀離頁籤列邊緣 8px，跟頁籤同一條中線；底線外觀離邊緣 4px，往上提 1px，不蓋到灰線。觸控裝置不出箭頭，只留漸淡。
10. **尾端自訂內容**：可以不放。接在最後一個頁籤右邊，不算頁籤，例如「新增一組」的按鈕。膠囊外觀的尾端動作用 32px 圓形圖示按鈕（[Icon Button](icon-btn.md) 的 16 尺寸，Normal），跟箭頭同一種樣式、大一級，分得出「捲動」和「動作」；底線外觀用文字按鈕（[Button](button.md) 的 ghost）。

## 狀態

| 狀態 | 長怎樣、什麼時候出現 |
| --- | --- |
| 未選中 | 灰字。底線外觀底下只有灰線；膠囊外觀沒有底色。膠囊外觀裡，LightWhite 小標籤的淺灰字改成跟頁籤文字一樣的灰：淺灰字在半透明托盤上不管什麼底色都不到 4.5:1。 |
| 滑過 | 字色變深。膠囊外觀另外加上半透明白底、白框和一層小陰影，跟 [Button Group](button-group.md) 的 round 型滑過一樣。 |
| 選中 | 底線外觀：深藍字加粗，底下的灰線換成同色的深藍線。字用深藍，是為了在白底上看得清楚；線跟字同色，一個頁籤只有一種藍。膠囊外觀：深灰底白字，跟 [Button Group](button-group.md) 選中的中性色同一個；字不加粗，免得選中時頁籤變寬、旁邊的頁籤跟著移動。深灰底上，紅色的狀態標記和透明底小標籤的灰字都看不清楚，所以選中時一起變白；有自己底色的小標籤不變。 |
| 焦點 | 用鍵盤移到頁籤上時，頁籤內側出現藍色焦點框。用滑鼠點的不出現。膠囊外觀沒選中的頁籤用深一階的藍（calmblue/70 #2980ab）：托盤會透出底色，一般的焦點框藍在灰底上不到 3:1。膠囊外觀選中的頁籤是深灰底，藍框看不清楚，改成白框。第一個前置小標籤是全圓角時（不管顏色），白框往內畫會貼在標籤上，改成在頁籤外面畫一圈 calmblue/70 的框，中間留 1px 縫。 |
| 停用 | `items` 某一項設了 `disabled`：停用的灰字，滑過不變，點了、用方向鍵都不會選到它。有狀態標記時，標記也跟文字一樣變灰：不能操作的頁籤，不用紅色催人處理。前置、後面的小標籤都變淡 50%；LightWhite 小標籤維持淺灰，看得出不能點（停用的元件不受對比下限限制）。 |

## 可以這樣做、不要這樣做

### 可以這樣做

- 狀態標記的 `label` 寫成看得懂的短句，例如「需處理」「資料不完整」。滑過圖示時顯示它，報讀軟體也念它；只放顏色，用報讀軟體或分不清紅綠的人會不知道有標記。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.26.4/components/iframe.html?id=tabs--with-status&viewMode=story)）
- 用了狀態標記，下方內容區一定要寫出原因。標記的文字只有滑鼠滑過圖示才看得到；用鍵盤或手機的人選到這個頁籤後，要能在內容裡看到為什麼有標記。
- 「新增一組」這類跟頁籤有關、但本身不是頁籤的按鈕，放進尾端自訂內容。它不會被當成頁籤念，方向鍵也不會停在它上面。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.26.4/components/iframe.html?id=tabs--with-trailing&viewMode=story)）
- 頁籤的文字盡量短，一兩個詞就好。內容的完整標題寫在下方內容區裡。
- 小標籤只放一兩個、每個兩三個字。它會讓頁籤變寬，頁籤列更容易放不下。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.26.4/components/iframe.html?id=tabs--pill-with-tags&viewMode=story)）
- 名稱前面要放編號這類短文字時，用前置小標籤，White 加全圓角。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.26.4/components/iframe.html?id=tabs--pill-with-prefix&viewMode=story)）
- 頁籤平分寬度時，代表全部的那一顆設 `contentWidth` 和 `dividerAfter`：它照內容寬，後面畫一條線跟一顆顆的項目分開。
- 膠囊外觀的尾端動作用 32px 圓形圖示按鈕，一律設 `ariaLabel` 和 `tooltip`。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.26.4/components/iframe.html?id=tabs--pill-overflow&viewMode=story)）

### 不要這樣做

- 不要用頁籤做「選一個值然後送出」的選擇，例如方案、頻率。那是表單欄位，用 [Button Group](button-group.md) 或 [Select](select.md)；頁籤切換不應該改變要送出的資料。
- 不要用頁籤換頁或跳轉網址。頁籤只換掉同一個區塊裡的內容；要換頁就用連結或導覽。
- 不要把狀態標記當成一般的提示或計數。它只表示「這一組有東西要處理」；數量和一般說明都寫在內容區。[Badge](badge.md) 只用來表示「有未讀」或「未讀幾則」，不要拿來放其他數量。
- 不要在頁籤文字裡加打勾、emoji 或自己畫的圓點表示狀態，用狀態標記。
- 不要用小標籤放數量，例如「3 筆」。數量會變，頁籤的寬度跟著跳動；數量寫在內容區。
- 不要在同一個區塊裡混用兩種外觀，也不要在膠囊托盤外面再包一層自己畫的框。

## 用法

### Angular（v0.26.4）

`app-tabs`

items: TabItem[]（必填；{ value, label, disabled?, status?: { label }, tags?: TabTag[], prefixTags?: TabTag[], contentWidth?, dividerAfter? }，TabTag＝{ text, color, shape? }）· [value] · ariaLabel（必填）· panelId · appearance（underline／pill）· layout（content／equal）· (valueChange) · 最後一個頁籤右邊可投影按鈕

[在範例網站看全部 11 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.26.4/components/?path=/docs/tabs--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `items` | `TabItem[]` |  | 頁籤，依序由左到右。每一項是 { value, label, disabled?, status?, tags?, prefixTags?, contentWidth?, dividerAfter? }：value 是這個頁籤代表的值（字串或數字，不能重複）；label 是頁籤上的文字；disabled 為 true 時停用；status 是狀態標記 { label }，有值時文字右邊顯示紅色驚嘆號，滑過顯示 label，報讀軟體把 label 接在文字後面念；tags 是小標籤 { text, color, shape? }[]，依序接在文字右邊，顯示成 XXS 的 app-label（color、shape 同 app-label 的 color、shape），文字算進頁籤名稱；prefixTags 格式同 tags，依序畫在文字左邊，報讀軟體先念這些再念文字。沒給或空陣列時不留位置。停用的頁籤裡，前面、後面的小標籤都變淡 50%。contentWidth 為 true 時，layout="equal" 下這顆照內容寬、不參加平分（其他 layout 本來就照內容寬，設了沒有差別）。dividerAfter 為 true 時，這顆後面畫一條 1px 的灰線（#D3D3D3），離兩邊頁籤各 6px，把前後兩群頁籤分開；線不是頁籤，方向鍵、Home、End 不停、報讀軟體不念、點了沒反應。最後一顆設了不畫；停用的頁籤後面照畫。兩者沒給都是 false。必填。 |
| `value` | `string \| number \| null` | `null` | 選中的頁籤的 value。null 是都沒選中，這時 Tab 會停在第一個沒停用的頁籤。元件不會自己改這個值，要在 (valueChange) 裡改。 |
| `ariaLabel` | `string` | `''` | 頁籤列的名稱，輸出成 role="tablist" 的 aria-label，報讀軟體會念。必填。 |
| `panelId` | `string` | `''` | 內容外框的 id。給了的話每個頁籤輸出 aria-controls 指向它；內容外框要自己標 role="tabpanel"、id 設成同一個值，aria-labelledby 綁 selectedTabId。空字串不輸出。 |
| `appearance` | `'underline' \| 'pill'` | `'underline'` | 外觀。underline 是底線樣式：選中的頁籤深藍字加底線。pill 是膠囊：頁籤放在半透明白底的圓角托盤裡，選中的頁籤深灰底白字，沒有底線。兩種外觀的鍵盤、報讀、捲動行為一樣。 |
| `layout` | `'content' \| 'equal'` | `'content'` | 頁籤寬度。content 是每顆照內容寬、靠左，膠囊托盤也跟著內容寬。equal 是撐滿元件本身的寬度（膠囊托盤也撐滿；元件放進 flex 外層時多寬由使用端決定，見使用說明），頁籤平分寬度、文字置中，尾端的自訂內容靠右；設了 contentWidth 的那顆照內容寬，其他平分剩下的。外層變窄時，平分後比文字窄的那顆照內容寬；全部照內容寬還放不下，就跟 content 一樣左右捲動。兩種外觀都適用。 |
| `(valueChange)` | `EventEmitter<string \| number>` |  | 選中另一個頁籤時觸發，帶出那個頁籤的 value：點擊、Enter、空白鍵、左右方向鍵、Home、End 都會觸發。用鍵盤選頁籤不會觸發 click 事件，要知道選了哪個一律接這個輸出。點已選中的頁籤、點停用的頁籤不觸發。 |

#### 程式碼範例

**基本用法：頁籤切換下方內容，內容外框標成 tabpanel**

```html
<app-tabs #groupTabs ariaLabel="資料分組" panelId="group-panel"
  [items]="groups" [value]="activeGroup()" (valueChange)="activeGroup.set($event)"></app-tabs>

<div id="group-panel" role="tabpanel" [attr.aria-labelledby]="groupTabs.selectedTabId">
  <!-- activeGroup() 這一組的內容 -->
</div>
```

**狀態標記：有東西要處理的那一組，status 給 { label }**

```html
groups: TabItem[] = [
  { value: 'a', label: '第一組' },
  { value: 'b', label: '第二組', status: { label: '需處理' } },
  { value: 'c', label: '第三組', disabled: true },
];
// (valueChange) 帶出的值是 string | number，接它的 signal 用同一個型別
activeGroup = signal<string | number>('a');
```

**尾端放按鈕：投影的內容在最後一個頁籤右邊、頁籤清單外面**

```html
<app-tabs ariaLabel="資料分組" [items]="groups" [value]="activeGroup()"
  (valueChange)="activeGroup.set($event)">
  <app-button variant="ghost" color="neutral" size="S" leftIcon="Plus" text="新增一組"
    (btnClick)="addGroup()"></app-button>
</app-tabs>
```

**膠囊外觀的尾端動作：用 32px 圓形圖示按鈕，一律設 ariaLabel 和 tooltip**

```html
<app-tabs ariaLabel="資料分組" appearance="pill" [items]="groups" [value]="activeGroup()"
  (valueChange)="activeGroup.set($event)">
  <app-icon-btn size="16" propClass="Normal" ariaLabel="新增一組" tooltip="新增一組" (btnClick)="addGroup()">
    <app-icon name="Plus" size="16"></app-icon>
  </app-icon-btn>
</app-tabs>
```

**膠囊外觀，名稱前面放全圓角的白標籤**

```html
groups: TabItem[] = [
  { value: 'a', label: '第一組', prefixTags: [{ text: '10000001', color: 'White', shape: 'round' }] },
  { value: 'b', label: '第二組', prefixTags: [{ text: '10000002', color: 'White', shape: 'round' }],
    tags: [{ text: '草稿', color: 'LightWhite' }] },
];
```

**撐滿平分，代表全部的那一顆照內容寬、後面畫分隔線**

```html
<app-tabs ariaLabel="資料分組" appearance="pill" layout="equal" [items]="groups" [value]="activeGroup()"
  (valueChange)="activeGroup.set($event)"></app-tabs>

groups: TabItem[] = [
  { value: 'all', label: '全部', contentWidth: true, dividerAfter: true },
  { value: 'a', label: '第一組' },
  { value: 'b', label: '第二組' },
];
```

**膠囊外觀，頁籤帶小標籤**

```html
<app-tabs ariaLabel="資料分組" appearance="pill" [items]="groups" [value]="activeGroup()"
  (valueChange)="activeGroup.set($event)"></app-tabs>

groups: TabItem[] = [
  { value: 'a', label: '第一組', tags: [{ text: '草稿', color: 'LightWhite' }] },
  { value: 'b', label: '第二組', tags: [{ text: '已封存', color: 'White' }] },
];
```

#### Angular 注意事項

- TabItem、小標籤的型別 TabTag、外觀的型別 TabsAppearance、寬度的型別 TabsLayout、狀態標記的型別 StatusMark 都從 @mendesky/ds-angular 匯出。
- layout="equal" 平分的是元件本身（app-tabs）的寬度。元件本身跟一般的 block 一樣：外層是 block 或 grid 時自己撐滿，外層的內距、元件的左右外距都照算。放進 flex 外層時，元件多寬由使用端決定，跟放一個 div 一樣：左右排要佔剩下的寬度，給元件 flex: 1 1 0 和 min-width: 0（旁邊有會換行的長文字時，那段文字也要設寬度，不然它會把元件擠窄；不要給它 flex: none，它會變成一行不縮，把元件擠到 0）；上下排、外層的 align-items 不是 stretch（例如 center、flex-start）時，給元件 align-self: stretch。grid 外層設了 justify-items 或 place-items（例如 center、start）時，給元件 justify-self: stretch。外層本身照內容寬的時候（例如 absolute 沒設左右、float、沒設寬的表格儲存格），元件也只有內容寬。元件不會自己伸長高度。
- **注意**：膠囊托盤的陰影往下延伸約 26px。外層設了 overflow: hidden 之類會裁切的樣式時，托盤下方要留這麼多空間，不然陰影會被切成一條直線。放不下時浮出的箭頭也有落影，往上約 6px、往下約 10px；底線外觀放在會裁切的外層裡時，上下也要留這麼多。
- 尾端放什麼：膠囊外觀的尾端動作用 32px 圓形圖示按鈕（app-icon-btn size="16"、propClass="Normal"），跟放不下時浮出的箭頭同一種樣式、大一級；底線外觀用文字按鈕（app-button ghost）。
- 小標籤的顏色：透明底的 LightWhite、Transparent、GreyOutline 在膠囊選中的深灰底上會自動變白字。要有底色的標籤用 White（白底灰框），選中時也分得出標籤範圍。不要用 Grey80：它跟選中的深灰底同一個顏色，選中時看不出標籤。也不要用 Grey70：白字對比只有 4.12:1。名稱前面的標籤建議用 White：平常、滑過、選中時字對自己的白底都是 5.57:1（停用的頁籤標籤會變淡，停用不受對比下限限制）。
- 膠囊外觀裡，可以點、沒選中的頁籤，LightWhite 標籤的字從淺灰 #939393 改成跟名稱一樣的 #686868：淺灰字在半透明托盤上不管什麼底色都不到 4.5:1。停用的頁籤維持淺灰再變淡，看得出不能點（停用的元件不受對比下限限制）；選中的頁籤照舊變白。這條只改膠囊外觀，底線外觀的 LightWhite 維持淺灰。停用頁籤的標籤變淡 50%，兩種外觀都一樣。
- 名稱前面第一個標籤是全圓角時（膠囊外觀），頁籤左內距縮成 3px。有框的標籤（例如 White）在字級 14px 時，標籤離頁籤外緣左、上都是 4px，兩個圓弧同心；沒框的標籤上面多 1px。這時選中頁籤的焦點框改畫在頁籤外面、留 1px 縫，用跟沒選中一樣的 calmblue/70：白框往內畫會貼著標籤。只看第一個標籤的形狀，不看顏色。layout="equal" 時平分寬度的頁籤例外：標籤和名稱一起置中，標籤不貼左緣，左內距照一般 12px；焦點框照樣畫在頁籤外面，不影響平分的寬度。設了 contentWidth 的那顆照內容寬，左內距照舊 3px。放不下、退回內容寬時，平分的頁籤左內距仍是 12px。
- **注意**：膠囊頁籤放在不比 #E4E4E4 深的底上。托盤只有 10% 的白，底色會透上來：沒選中的名稱 #686868 在 #E4E4E4 上剛好 4.5:1，再深就不到。#E7E7E7 剛好過（名稱 4.59:1、沒選中的焦點框 3.63:1）。沒選中的焦點框用 calmblue/70 #2980ab，比其他元件的焦點框深一階，要到 #D0D0D0 才降到 3:1。
- **注意**：每個頁籤是 span role="tab"，不是原生 button：按鈕裡的字瀏覽器不讓人反白，Safari 連 user-select 都不理。Enter（按下就選）、空白鍵（放開才選、按下不捲頁面）由元件自己處理，並擋掉預設行為；外層的 keydown 處理要略過頁籤時，看 event.defaultPrevented，不要只看是不是 button。用 button[role=tab] 或 HTMLButtonElement 的屬性找頁籤的程式要改。
- 選中那顆頁籤的字可以反白複製（滑到字上是 I 字形游標）；點它本來就不會切換。沒選中的頁籤不能反白，點一下就是切換，連點兩下、三下也只是切過去、不會選到字：要複製它的字，先點過去再反白。複製出來不含報讀用的停頓逗號；名稱前面有標籤時，前置標籤和名稱之間、名稱和後面的標籤之間會複製出換行。膠囊外觀選中的頁籤反白時，用 calmblue/20 淺藍底、標題色的字（瀏覽器預設的半透明藍疊在深灰上，白字只有約 2.9:1），頁籤裡的小標籤也一樣；強制色彩模式下改用系統色 Canvas 底、CanvasText 字，跟著使用者的高對比主題走（選中的頁籤設了 forced-color-adjust: none，不另外設的話反白會照樣是寫死的淺藍）。底線外觀用瀏覽器預設的反白顏色。
- 用滑鼠點頁籤時，Safari 也會把焦點給頁籤（原生按鈕在 Safari 點了不給焦點），三種瀏覽器一致。
- selectedTabId 是元件上的唯讀屬性。用範本參考變數（例如 #groupTabs）取到元件，再把 groupTabs.selectedTabId 綁到內容外框的 aria-labelledby。都沒選中時是 null，aria-labelledby 就不輸出。
- **注意**：value 是單向輸入：元件發 (valueChange) 後不會自己改選中的頁籤，要使用端把新值傳回 [value]。沒傳回去的話，畫面上選中的頁籤不會變，但焦點已經移到新頁籤上。
- value 不能重複。重複的兩個頁籤會一起選中、一起取消；其中一個選中時，點另一個不會發 (valueChange)。Angular 17 不會報錯提醒，要使用端自己保證不重複。
- 頁籤放不下時，頁籤列左右捲動。還有內容的那一側漸淡，浮出一顆 24px 的箭頭，按一下捲到被切的那顆頁籤整顆露出；捲到盡頭，那一側的箭頭就消失。箭頭只給滑鼠用：不在 Tab 順序、報讀軟體不念，鍵盤用左右方向鍵、Home、End。觸控裝置（沒有滑鼠的手機、平板）不出箭頭，只留漸淡。
- **注意**：滑鼠停在頁籤列或箭頭上、上下滾輪時，頁籤列會左右捲：桌機滑鼠多半只有上下滾輪，不這樣做就捲不到後面的頁籤。頁籤捲到那個方向的盡頭，再滾才換頁面捲。頁籤列放在固定在上方的標頭裡時，使用者往下滾會先看到頁籤橫移，捲到底頁面才動。觸控板左右滑、按住 Shift 滾、按住 Ctrl 縮放照瀏覽器原本的做法。
- 選中的頁籤一改變，頁籤列就自動捲到看得見它，並避開兩側的箭頭，包括使用端自己改 [value]（例如「新增一組」後選中新的那一組）。用鍵盤把焦點移到頁籤時也一樣。選中的沒變、只換了 items 時不捲，不會把使用者自己捲的位置拉回去。字型載入或外框大小改變時，使用者還沒自己捲過，就把選中的頁籤再捲進來一次。

## 無障礙

### 網頁和 APP 都要做到

- **鍵盤**：按 Tab 進到頁籤列時，焦點停在選中的頁籤；沒有選中的頁籤時，停在第一個沒停用的頁籤。再按一次 Tab 就離開頁籤列，到下一個可以操作的東西（通常是下方的內容或尾端的自訂內容）。
- **鍵盤**：左右方向鍵移到前一個、下一個頁籤，移過去就直接選中，下方內容跟著換。到了最後一個再按右方向鍵，回到第一個；第一個按左方向鍵，到最後一個。停用的頁籤會跳過，分隔線也不會停。
- **鍵盤**：Home 移到第一個、End 移到最後一個沒停用的頁籤，一樣直接選中。
- **鍵盤**：焦點在頁籤上時按 Enter 或空白鍵，選中這個頁籤：Enter 按下就選，空白鍵放開才選。按空白鍵不會捲動頁面；按住空白鍵時焦點離開，放開不算。
- **焦點**：頁籤列裡只有一個頁籤在 Tab 的順序裡（選中的那個），其他頁籤用方向鍵到。
- **焦點**：頁籤列左右捲動時，用鍵盤移到的頁籤會自動捲進看得到的範圍，並避開兩側的箭頭，不會被箭頭蓋住。
- **焦點**：放不下時浮出的箭頭不在 Tab 的順序裡，按了也不會把焦點移過去：焦點原本在頁籤上就留在頁籤上。用鍵盤的人用方向鍵、Home、End 換頁籤就到得了每一個。
- **報讀軟體**：頁籤列念出 `ariaLabel` 和「頁籤清單」；每個頁籤念出文字、「頁籤」、已選取或未選取，以及「第幾個，共幾個」。
- **報讀軟體**：有狀態標記的頁籤，會把 `status` 的 `label` 接在文字後面一起念，例如「第二組，需處理，頁籤，未選取」。圖示本身不念。
- **報讀軟體**：有小標籤的頁籤，標籤文字接在頁籤文字後面一起念，名稱和標籤、標籤和標籤之間會停頓，例如「第二組，草稿，已封存，頁籤，未選取」。有前置小標籤時照畫面的順序，先念前置小標籤，例如「10000002，第二組，草稿，頁籤，未選取」。
- **報讀軟體**：方向鍵不會停在停用的頁籤上；報讀軟體逐行瀏覽時，才念得到它是停用的。
- **報讀軟體**：放不下時浮出的箭頭不念（aria-hidden）。報讀軟體本來就念得到每個頁籤，箭頭對它是多餘的。
- **報讀軟體**：分隔線不念（aria-hidden），「第幾個，共幾個」只算頁籤。
- **動態**：箭頭出現時淡入、消失時淡出，都是 150ms（動效分級的 Micro）；按箭頭是平滑捲動。使用者設定「減少動態」時，箭頭直接出現、消失，按箭頭直接跳到位置。
- **觸控**：主要用手指操作的裝置（手機、平板）不出箭頭，只留漸淡，用手指左右滑。判斷看的是裝置的主要輸入方式，不是視窗寬度。

### 網頁專屬

- **ARIA 與 HTML 語意**：頁籤列是 role="tablist"，用 aria-label 取名字（`ariaLabel`）。每個頁籤是設了 role="tab" 的一般元素（不是原生 `<button>`：按鈕裡的字瀏覽器不讓人反白），用 aria-selected 標出選中；停用用 aria-disabled="true"。Enter、空白鍵由元件自己處理，並擋掉瀏覽器的預設動作；外層的按鍵處理要略過頁籤時，看事件是不是已經被擋掉，不要只看是不是按鈕。
- **ARIA 與 HTML 語意**：尾端自訂內容放在 role="tablist" 外面，所以裡面可以放一般按鈕。
- **ARIA 與 HTML 語意**：分隔線在 role="tablist" 裡面，夾在兩個頁籤中間，標了 aria-hidden="true"、沒有 role、不能聚焦：頁籤清單裡只能放頁籤，不能用 role="separator"。
- **ARIA 與 HTML 語意**：給了 `panelId` 時，每個頁籤用 aria-controls 指向它。內容外框要自己標 role="tabpanel"、id 設成同一個 `panelId`，並用 aria-labelledby 指向選中頁籤的 id；選中頁籤的 id 由元件提供，取法見各框架的說明。

## 注意事項

- 外觀有兩種，鍵盤、報讀、捲動的行為都一樣，只差長相。底線（預設）：頁籤列底下一條灰線，選中的頁籤是深藍字加深藍線。膠囊：頁籤放在一個圓角托盤裡，選中的頁籤是深灰底白字，沒有底線。托盤是 10% 的白，放在有底色或玻璃底的區塊上（例如視窗標頭）才看得出它的範圍；放在純白底上，白框跟底色一樣看不出來，只看得到陰影。
- 膠囊托盤的陰影往下延伸約 26px。外層容器裁掉超出範圍的東西時（例如設了 overflow: hidden），托盤下方要留這麼多空間，陰影才不會被切成一條直線。托盤裡面已經替頁籤滑過時的陰影留好空間，不用另外處理。頁籤放不下時浮出的箭頭也有落影，往上約 6px、往下約 10px；底線外觀放在會裁切的外層裡時，上下也要留這麼多。
- 膠囊頁籤放在不比 #E4E4E4 深的底上。托盤只有 10% 的白，底色會透上來：沒選中頁籤的灰字 #686868 在 #E4E4E4 上剛好 4.5:1，底色再深就不到。#E7E7E7 剛好過（灰字 4.59:1、沒選中的焦點框 3.63:1）。
- 頁籤寬度有兩種。照內容寬（預設）：每個頁籤照文字長度，靠左排，膠囊托盤也跟著內容寬。平分（`layout` 設 `equal`）：頁籤列撐滿元件本身的寬度，膠囊托盤也撐滿，頁籤平分寬度、文字置中，尾端自訂內容靠右。元件本身跟一般的區塊元素一樣，平分時不會自己改變大小：放在一般的區塊裡就撐滿整列；放進左右排、上下排的彈性排版（flex）時，多寬由使用端決定，跟放一個一般的區塊一樣，元件不會自己伸長高度。平分時某一顆要照內容寬（例如排在最前面、代表全部的那一顆），在那一項設 `contentWidth`，其他的平分剩下的寬度。外層變窄、平分後有頁籤會比它的文字窄時，那顆照內容寬；全部都照內容寬還放不下，就跟預設一樣左右捲動。寬度是一點一點變的，不會在某個寬度突然跳成另一種排法。
- 頁籤要分成兩群時（例如代表全部的那一顆和後面一顆顆的項目），在前一群最後一顆設 `dividerAfter`，它後面會畫一條 1px 的灰線，離兩邊頁籤各 6px。線只是畫出分組，不是頁籤：點了沒反應，方向鍵不會停在上面，報讀軟體也不念。最後一顆設了不畫；停用的頁籤後面照畫。分組只畫在畫面上，報讀軟體不知道有分組：頁籤名稱自己要讓人分得出屬於哪一群，例如代表全部的那一顆叫「全部(3)」。
- 選中那個頁籤的字可以反白複製，滑到字上是文字游標；點它本來就不會切換。沒選中的頁籤不能反白，點一下就是切換，連點兩下、三下也只是切過去、不會選到字：要複製它的字，先點過去再反白。複製出來不含報讀用的停頓；前置小標籤和文字之間、文字和後面的小標籤之間會複製出換行。膠囊外觀選中的頁籤反白時，用 calmblue/20 的淺藍底、標題色的字（瀏覽器預設的半透明藍疊在深灰上，白字只有約 2.9:1）；頁籤裡的小標籤也一樣。底線外觀用瀏覽器預設的反白顏色。
- 頁籤只負責切換，下方的內容由使用的頁面自己顯示。內容外框要標成對應的頁籤內容區，寫法見無障礙的 aria。
- 頁籤一排放不下時，頁籤列會左右捲動，不會換行，也不會收進「更多」選單。捲軸不顯示；還有頁籤沒露出來的那一側會漸淡，並浮出一顆箭頭，按一下捲到被切的那顆頁籤整顆露出。捲到盡頭，那一側的漸淡和箭頭就消失。
- 滑鼠停在頁籤列或箭頭上、上下滾輪時，頁籤列會左右捲：桌機的滑鼠多半只有上下滾輪，沒辦法左右捲，不這樣做就捲不到後面的頁籤。捲到那個方向的盡頭再滾，才換頁面捲；所以頁籤列放在固定在上方的標頭裡時，往下滾會先看到頁籤橫移。觸控板左右滑照瀏覽器原本的做法；按住 Ctrl 滾是縮放頁面，也不攔。
- 選中的頁籤一改變，頁籤列就自動捲到看得見它，並避開兩側的箭頭，包括頁面自己換掉選中的頁籤（例如「新增一組」後選中新的那一組）；選中的沒變時不捲，不會把使用者自己捲的位置拉回去。字型載入後或外框大小改變時，使用者還沒自己捲過，就再捲一次。頁籤數量大概會超過一排時，改用 [Select](select.md) 這類能放很多選項的元件。
