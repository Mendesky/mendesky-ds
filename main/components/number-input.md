# Number Input（number-input）

分組：表單元件

金額、數量等數字欄位。有加減鍵與格式化。

## 部位

1. **外框**：高度跟著 `size`：L 40 px、M 36 px（預設）、S 32 px，圓角 8 px。
2. **數字**：靠右，每三位加逗號，例如 1,234。打字只收得下數字，負號、小數點和其他字元都會被濾掉。沒有值時顯示 `placeholder`，預設是「0」。打到超過 `min`、`max` 時先照打的顯示，離開欄位才拉回範圍內。
3. **單位**：設了 `suffix` 才有，接在數字右邊，灰色。
4. **清除鈕**：有焦點又有值才出現，`allowEmpty` 設成 false 時不出現。
5. **增減鈕**：最右邊上下兩顆小鈕，每按一次加減一個 `step`。到了 `max` 增加鈕就停用，到了 `min` 減少鈕就停用；沒設 `min` 時可以一直減到負數。
6. **錯誤訊息**：有 `errorMessage` 時出現，預設在輸入框下方，`errorPosition` 可以改到上方。

## 狀態

| 狀態 | 長怎樣、什麼時候出現 |
| --- | --- |
| 預設 | 白底淺灰框。 |
| 滑過 | 框線變深。有焦點、錯誤、停用時不變。 |
| 有值 | 有值、沒有焦點時，框線比預設深一點。 |
| 焦點 | 外面加一圈 2 px 的藍色焦點框。有 `errorMessage` 時不加，只有紅框。 |
| 錯誤 | 設了 `errorMessage`。紅框，數字和提示文字變紅，旁邊出現錯誤訊息。 |
| 停用 | 灰底，數字變淡，跟提示文字同一個灰色；增減鈕都停用。這時就算有 `errorMessage`，也不顯示錯誤的樣子和錯誤訊息。 |

## 可以這樣做、不要這樣做

### 可以這樣做

- 要存到後端的值接 `valueCommit`：離開欄位，或按增減鈕後停 0.6 秒，才送一次。`valueChange` 每打一個字都會發。
- 必填、不能留空的欄位，把 `allowEmpty` 設成 false：清除鈕不出現；原本有值時，刪空後離開欄位會變回原本的值。
- 不會是負數的欄位（例如數量）把 `min` 設成 0。沒設 `min` 時，↓ 和減少鈕會減到負數，之後再打字，負號又會被濾掉。

### 不要這樣做

- 拿來輸入小數或負數。打字打不出負號和小數點，設了 `decimalPlaces` 也一樣。
- 把 `step` 設成小數。增減鈕和方向鍵會做出小數，畫面卻只顯示到 `decimalPlaces` 位（預設 0），顯示的數字跟實際的值不一樣。

## 用法

### Angular（v0.32.0）

`app-number-input`

size: S|M|L · placeholder decimalPlaces min max step initialValue suffix errorMessage errorPosition: top|bottom · [disabled] [allowEmpty] · (valueChange: number|null) · (valueCommit: number|null)

[在範例網站看全部 7 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.32.0/components/?path=/docs/number-input--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `size` | `NumberInputSize` | `'M'` | 'S' \| 'M' \| 'L' |
| `placeholder` | `string` | `'0'` | 佔位文字 |
| `decimalPlaces` | `number` | `0` | 小數位數（0 = 整數） |
| `min` | `number \| null` | `null` | 最小值；null = 無限制；離焦後自動 Clamp |
| `max` | `number \| null` | `null` | 最大值；null = 無限制；離焦後自動 Clamp |
| `step` | `number` | `1` | ↑↓ 步距；Shift+↑↓ 為 step×10 |
| `initialValue` | `number \| null` | `null` | 初始值（ngOnChanges 監聽，外部可響應式更新） |
| `suffix` | `string` | `''` | 數字後方的單位標籤，例如 "%" 或 "元"；空字串時隱藏 |
| `allowEmpty` | `boolean` | `true` | false = 必填欄位不可清空：隱藏清除鈕，且鍵盤刪空後 blur 自動還原為上次值（畫面永遠等於後端）。用於後端無法持久化空值的欄位（如必填的金額） |
| `disabled` | `boolean` | `false` | 禁用狀態 |
| `errorMessage` | `string` | `''` | 錯誤訊息；有值時切換 error 狀態。報讀軟體移到欄位時念「無效」和這段訊息；焦點在裡面時，訊息出現或換字也會念 |
| `errorPosition` | `'top' \| 'bottom'` | `'bottom'` | 錯誤 tooltip 顯示方向（浮動，不佔版面） |
| `(valueChange)` | `EventEmitter<number \| null>` |  | 值即時變更（每次 step / 打字 / 清空皆 emit）；用於即時計算總和顯示 |
| `(valueCommit)` | `EventEmitter<number \| null>` |  | 使用者完成輸入後才 emit（debounce 600ms）；打 API 請接這個，不要接 (inputBlur)。觸發時機：⑴ 連點/連按 ↑↓ → 600ms 後（這 600ms 內點進輸入框就改成離開時才送，送的是離開當下的值；改回按 ↑↓ 前的值則不送）⑵ 失焦（blur flush）⑶ 元件銷毀（destroy flush）⑷ clearValue → 立即 emit null。 |
| `(inputBlur)` | `EventEmitter<void>` |  | 純失焦事件（focus 離開元件）。不再用於 commit；commit 請接 (valueCommit) |

#### 程式碼範例

**基本用法（接 valueCommit 打 API）**

```html
<app-number-input
  size="L"
  placeholder="0"
  [min]="0"
  [max]="9999"
  [step]="1"
  (valueChange)="onQtyChange($event)"
  (valueCommit)="onQtyCommit($event)"
></app-number-input>
```

**只需即時顯示（不打 API）**

```html
<app-number-input
  size="M"
  [initialValue]="discountValue()"
  (valueChange)="discountValue.set($event)"
></app-number-input>
```

#### Angular 注意事項

- 用注音、拼音選字中的按鍵交給輸入法：↑↓ 不會增減數字。選字中的 Enter、Esc 不往外傳，外層的表單不會送出、對話框不會跟著關。

## 無障礙

### 網頁和 APP 都要做到

- **鍵盤**：上下方向鍵加減一個 `step`，按住 Shift 一次加減 10 個；不會超出 `min`、`max`，沒設 `min` 時會減到負數。
- **鍵盤**：增減鈕和清除鈕不在 Tab 順序裡，用鍵盤的人用方向鍵加減。
- **焦點**：有焦點時外面一圈 2 px 的藍色焦點框。有 `errorMessage` 時沒有焦點框，只有紅框，看不出焦點在不在這一格。
- **報讀軟體**：輸入框沒有標籤：元件沒有 `ariaLabel`，放進 [Field](field.md) 也不會連到欄位標題（見 [Field](field.md) 的無障礙說明），報讀軟體念不出這格要填什麼，頂多念出 `placeholder`（預設「0」）。
- **報讀軟體**：有 `errorMessage` 時，焦點移到輸入框會念出錯誤，並標成填錯；停用時不念。焦點已經在裡面時，錯誤出現或換字也會念。Angular v0.31.1（含）以前的版本，錯誤訊息沒有連到輸入框，不會念。
- **報讀軟體**：焦點不在輸入框時，錯誤出現不會念。例如按下送出才一次檢查整張表單，或離開這一格才檢查：頁面要把焦點移到第一個填錯的欄位，或自己念一句總結。

### 網頁專屬

- **ARIA 與 HTML 語意**：輸入框是 type="text" 加 inputmode="numeric"。增減鈕和清除鈕分別標 aria-label「增加」「減少」「清除」，tabindex="-1"。
