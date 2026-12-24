# Check Chip Group（check-chip-group）

分組：互動元件

把一組可複選的 [Check Chip](check-chip.md) 包成一組：整組只佔一個 Tab 停點，用方向鍵在標籤之間移動。標籤有好幾個、或後面接 [Inline Add](inline-add.md) 新增自訂項時用。意思各自獨立的開關（例如同意條款、通知開關）不要包，各自放。

## 部位

1. **勾選標籤**：一個以上的 [Check Chip](check-chip.md)，依序排開，放不下就換行，間距 8 px，垂直置中。群組本身不畫外框、不加底色。
2. **其他內容**：選填。例如接在最後的 [Inline Add](inline-add.md)，排在標籤後面，不參與方向鍵。

## 狀態

| 狀態 | 長怎樣、什麼時候出現 |
| --- | --- |
| 一般 | 整組一個 Tab 停點，方向鍵在可用的標籤之間移動。 |
| 部分停用 | 停用的標籤方向鍵跳過；Tab 停點不會落在停用的標籤上。 |
| 全部停用 | 整組不佔 Tab 停點，方向鍵沒有作用。 |

## 可以這樣做、不要這樣做

### 可以這樣做

- 一組可複選的標籤後面接新增項目，包進群組。用鍵盤的人進來只按一次 Tab，用方向鍵挑。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.24.0/components/iframe.html?id=check-chip-group--with-inline-add&viewMode=story)）

### 不要這樣做

- 把意思不同的開關（例如同意條款、通知開關）包成一組。使用者會以為是同一組選項，而且要用方向鍵才找得到後面那個開關。

## 用法

### Angular（v0.24.0）

`app-check-chip-group`

包住一組 app-check-chip（可接 app-inline-add）· 整組一個 Tab 停點、方向鍵／Home／End 移動 · 放在 app-field 裡自動念欄位標題 · ariaLabel

[在範例網站看全部 5 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.24.0/components/?path=/docs/check-chip-group--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `ariaLabel` | `string` | `''` | 群組名稱，輸出成 aria-label。不設時，放在 app-field 裡就用 aria-labelledby 指向欄位標題；不在欄位裡要設。要寫 ariaLabel，不要直接寫 aria-label 或 aria-labelledby：群組會自己決定這兩個屬性，直接寫的會被清掉。 |

#### 程式碼範例

**欄位裡的複選標籤，接新增自訂項**

```html
<app-field label="從哪裡得知這項活動">
  <app-check-chip-group>
    @for (opt of options(); track opt) {
      <app-check-chip [text]="opt" [(ngModel)]="checked[opt]"></app-check-chip>
    }
    <app-inline-add ariaLabel="從哪裡得知這項活動" (add)="addCustom($event)"></app-inline-add>
  </app-check-chip-group>
</app-field>
```

**不在欄位裡**

```html
<app-check-chip-group ariaLabel="篩選郵件">
  @for (opt of filters; track opt) {
    <app-check-chip [text]="opt" [(ngModel)]="checked[opt]"></app-check-chip>
  }
</app-check-chip-group>
```

#### Angular 注意事項

- **注意**：app-check-chip 要直接寫在 app-check-chip-group 裡（包在 @for、@if 裡可以）。中間隔一層 div 或自己的包裝元件，那些標籤就不歸群組管，維持各自的 Tab 停點。
- 群組本身是排版容器（flex、換行、間距 8px、垂直置中），使用端不用再包一層 div。錯誤提示這類指令（例如 appErrorTooltip）、data-testid 直接掛在 app-check-chip-group 上。
- 標籤的停用照舊用 app-check-chip 的 [disabled] 或表單的 disable()，群組會自己換 Tab 停點。

## 無障礙

### 網頁和 APP 都要做到

- **鍵盤**：Tab 移進這組時，停在上次停的標籤；第一次是第一個可用的標籤。
- **鍵盤**：→ 或 ↓ 到下一個標籤，← 或 ↑ 到上一個；到最後一個再按會回到第一個，反過來也是。
- **鍵盤**：Home 到第一個可用的標籤，End 到最後一個。
- **鍵盤**：空白鍵或 Enter 切換選取，跟單獨的 [Check Chip](check-chip.md) 一樣。
- **鍵盤**：再按 Tab 離開這組，到下一個元素（例如 [Inline Add](inline-add.md) 的新增鈕；Safari 一般 Tab 會跳過新增鈕，見上方說明）；Shift+Tab 回來時停在剛才那個標籤。
- **焦點**：沿用 [Check Chip](check-chip.md) 的焦點框。群組本身不畫焦點框。
- **焦點**：用方向鍵移到的標籤一定畫焦點框，先用滑鼠點過標籤也一樣。
- **報讀軟體**：移進這組時先念群組名稱（欄位標題或 `ariaLabel`），再念標籤的文字與是否已選。

### 網頁專屬

- **ARIA 與 HTML 語意**：群組 `role="group"`。在 [Field](field.md) 裡時用 `aria-labelledby` 指向欄位標題；設了 `ariaLabel` 時改輸出 `aria-label`。
- **ARIA 與 HTML 語意**：Tab 停點以外的可用標籤設 `tabindex="-1"`；停點那個設 `tabindex="0"`。

## 注意事項

- 群組只管鍵盤與名稱。每個標籤的勾選照舊各自綁值，群組不持有勾選狀態。
- 放在 [Field](field.md) 裡時，群組自動用欄位標題當名稱。不在欄位裡要設 `ariaLabel`；設了 `ariaLabel` 就以它為準。
- Tab 停點一開始是第一個可用的標籤。使用者用方向鍵移到、或點到哪個標籤，之後 Tab 回到這組就停在那個。那個標籤被移除或停用時，改停第一個可用的。
- 停用的標籤，方向鍵會跳過。整組都停用時，Tab 直接跳過這組。
- 標籤增減（例如用 [Inline Add](inline-add.md) 新增一項）時，新標籤馬上可以用方向鍵到，Tab 停點數不變。
- 群組裡的其他內容（例如 [Inline Add](inline-add.md)）不參與方向鍵，維持自己的 Tab 停點。焦點在它們上面時，方向鍵照原本的作用，例如在新增的輸入框裡移動游標。
- 只認直接寫在群組裡的標籤（包在迴圈或條件判斷裡也算）。用自己的包裝元件再轉放進來的標籤不算。
- **注意**：焦點停在某個標籤上時，不要把整組改成停用（例如操作中途切成唯讀）。那個標籤停用後焦點會掉到頁面最外層，用鍵盤的人得從頭找。唯讀要在打開畫面時就決定。
- Safari 預設的 Tab 只停在輸入框和設了 tabindex 的元素，一般按鈕會跳過；按 Option+Tab 才每個都停。沒包群組的標籤，Safari 一般 Tab 一個都不停。包進群組後，停點那個標籤設了 tabindex，Safari 一般 Tab 會在每組停一次。
- 群組後面的 [Inline Add](inline-add.md) 新增鈕沒有 tabindex，Safari 一般 Tab 照樣跳過，要按 Option+Tab 才到得了。
- Safari 用滑鼠點標籤時，標籤會拿到焦點。接著按方向鍵可以直接在組內移動，移過去的標籤照常畫焦點框。
