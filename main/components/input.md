# Input（input）

分組：表單元件

單行文字輸入。禁止原生 `<input>`。type='password' 時自動顯示 eye toggle。電話、編號等純數字欄位用 inputMode="numeric" sanitize="digits"。

## 部位

1. **外框**：白底、1 px 灰框、圓角 8 px。高度看 `size`：L 40、M 36（預設）、S 32 px。
2. **輸入文字**：使用者打的字。還沒有值時顯示 `placeholder`，顏色比輸入的字淡；沒給 `placeholder` 時顯示「Placeholder」。
3. **眼睛按鈕**：`type` 是 password 才有，在框內右側，按一下在明文和遮罩之間切換。
4. **清除鈕**：在框內右側，只在輸入框有焦點、又有值的時候出現；密碼欄和唯讀欄不會有。用滑鼠按下去就清空，焦點留在輸入框裡。
5. **錯誤訊息**：`errorMessage` 有值時，在外框下方跳出一個紅底白字的提示框，`errorPosition` 設 top 就改在上方。提示框浮在頁面最上層，不會擠動下面的版面。停用時不顯示。

## 狀態

| 狀態 | 長怎樣、什麼時候出現 |
| --- | --- |
| 預設 | 白底灰框。 |
| 滑過 | 框線變深一點。有焦點、有錯誤或停用時，滑過不會變。 |
| 有值 | 有值但沒有焦點時，框線比預設深一階。 |
| 焦點 | 外框亮起 2 px 的藍色焦點框，滑鼠點進去也一樣。有值時清除鈕會出現。 |
| 錯誤 | `errorMessage` 有值。框線、輸入的字和提示文字都變紅，跳出錯誤訊息；這時聚焦也不會出現藍色焦點框。 |
| 停用 | 設了 `disabled`。灰底，輸入的字變淡，跟提示文字同一個灰色，滑鼠移到文字區會變成禁止的游標。這時就算有 `errorMessage`，也不顯示錯誤的樣子和錯誤訊息。 |
| 唯讀 | 設了 `readonly`。跟停用一樣是灰底，但字維持正常的顏色，看得清楚；可以選取、複製，不能改，也沒有清除鈕。 |

## 可以這樣做、不要這樣做

### 可以這樣做

- 直接放進有標題的 [Field](field.md)：欄位標題就是報讀名稱，不用另外設。
- 沒有欄位標題時設 ariaLabel，例如表格列裡的輸入框、唯讀的分享連結。
- 帳號密碼欄設 autocomplete。登入本站用 username 和 current-password；別的平台的帳密，帳號欄用 off、密碼欄用 new-password，瀏覽器比較不會把本站的帳密填進去。
- 密碼明文不存在前端的話，接 passwordVisibilityChange，等使用者切成明文再跟後端拿。

### 不要這樣做

- 不要只靠提示文字說明這格要填什麼：填了值之後提示文字就不見了，日期這類輸入框更是從頭到尾都不顯示；報讀軟體念出的範例值也聽不懂。
- 不要在元件上寫 id 讓外面的 `<label>` 指過來：id 會落在外框上，連不到輸入框。改用 inputId。
- 不要拿來當搜尋框：清除鈕要先點進框裡才出現，鍵盤也按不到；Esc 清空、輸入法選字都得自己寫。搜尋改用 [Search Field](search-field.md)。

## 用法

### Angular（v0.32.0）

`app-input`

size: S|M|L · placeholder type inputMode sanitize initialValue errorMessage errorPosition: top|bottom · [disabled] [readonly] · ariaLabel autocomplete name inputId · (valueChange) (blur) (passwordVisibilityChange)

[在範例網站看全部 9 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.32.0/components/?path=/docs/input--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `size` | `InputSize` | `'M'` | 'S' \| 'M' \| 'L' |
| `placeholder` | `string` | `'Placeholder'` | 佔位文字 |
| `type` | `string` | `'text'` | HTML input type（text / date / email / number / password / tel 等）；type='password' 時自動顯示 eye toggle，clear 按鈕隱藏 |
| `inputMode` | `InputMode` | `'text'` | 透傳至原生 inputmode，影響行動裝置鍵盤型態。'numeric' 跳出數字鍵盤（無符號）；'tel' 跳出電話鍵盤（含 + * #）。電話/手機/純數字欄位搭配 sanitize="digits" 一起用。 |
| `sanitize` | `'none' \| 'digits'` | `'none'` | 輸入時自動過濾字元。'digits' = 只保留數字，非數字（英文、符號、連字號）在 input event 中即時被 strip，含 paste 情境；cursor 位置自動修正。 |
| `initialValue` | `string` | `''` | 預填值；外部可透過此 Input 同步更新欄位內容（ngOnChanges 監聽） |
| `errorMessage` | `string` | `''` | 錯誤訊息；有值時切換 error 狀態並顯示在下方。報讀軟體移到欄位時念「無效」和這段訊息；焦點在裡面時，訊息出現或換字也會念 |
| `errorPosition` | `'top' \| 'bottom'` | `'bottom'` | 錯誤 tooltip 顯示方向（浮動，不佔版面） |
| `disabled` | `boolean` | `false` | 禁用狀態 |
| `readonly` | `boolean` | `false` | 唯讀狀態：不可編輯、隱藏清空鈕，但文字維持正常色、可聚焦選取（展示型欄位用，如分享連結）。與 disabled 不同——disabled 文字轉淡灰且不可聚焦。 |
| `ariaLabel` | `string` | `''` | 報讀軟體念的名稱，落在內層 input 的 aria-label。直接寫在有 label 的 app-field 裡不用設，會自動念欄位標題；沒有欄位標題、或包在別的元件裡時才設（例如表格列內、只有圖示標示的輸入框）。設了就只念它，不念欄位標題。要寫 ariaLabel，不要寫 aria-label：aria-label 會留在外框上，輸入框還是沒有名稱。 |
| `autocomplete` | `string` | `''` | 透傳到內層 input 的 autocomplete。本站登入用 'username'／'current-password'；別的平台的帳密（不是登入本站用的）帳號欄用 'off'、密碼欄用 'new-password'，避免瀏覽器把本站帳密填進去。空字串不輸出。 |
| `name` | `string` | `''` | 透傳到內層 input 的 name；空字串不輸出 |
| `inputId` | `string` | `''` | 內層 input 的 id，給外面自己寫的 label for 指向。不要在 app-input 上寫 id：它會落在外框上，指向它的 label 連不到輸入框。 |
| `(valueChange)` | `EventEmitter<string>` |  | 值變更事件 |
| `(blur)` | `EventEmitter<string>` |  | blur 事件，帶出當前值；用於需要 blur 後觸發邏輯的場景（如地址郵遞區號 lookup） |
| `(passwordVisibilityChange)` | `EventEmitter<boolean>` |  | type='password' 時按眼睛按鈕發出；true＝切成明文。用於明文不放在前端、切成明文才向後端取回的欄位 |

#### 程式碼範例

**搭配 app-field 提供標題與必填標示**

```html
<app-field label="項目名稱" [required]="true">
  <app-input
    size="L"
    placeholder="請輸入項目名稱"
    [errorMessage]="form.nameError"
    (valueChange)="onNameChange($event)"
  ></app-input>
</app-field>
```

**預填值（例：從 API 回填）**

```html
<app-input
  size="M"
  [initialValue]="prefillValue"
  (valueChange)="prefillValue = $event"
></app-input>
```

**日期 input**

```html
<app-input type="date" size="M" (valueChange)="onDateChange($event)"></app-input>
```

**唯讀展示（如分享連結，不可編輯但可讀可選取）；沒有欄位標題時用 ariaLabel 給名稱**

```html
<app-input size="M" ariaLabel="分享連結" [initialValue]="shareUrl" [readonly]="true"></app-input>
```

**別的平台的帳密（不讓瀏覽器填入本站帳密），切成明文時才取回密碼**

```html
<app-field label="服務平台帳號">
  <app-input placeholder="請輸入帳號" autocomplete="off" (blur)="onAccountChange($event)"></app-input>
</app-field>
<app-field label="服務平台密碼">
  <app-input
    type="password"
    placeholder="請輸入密碼"
    autocomplete="new-password"
    (passwordVisibilityChange)="onPasswordVisibilityChange($event)"
  ></app-input>
</app-field>
```

### Vue（試做）（v0.4.0）

`<DsInput>`

size: S|M|L · placeholder type inputMode sanitize initialValue errorMessage errorPosition: top|bottom · disabled readonly · ariaLabel autocomplete name inputId · @value-change @blur @password-visibility-change

[在範例網站看全部 9 個範例](https://mendesky.github.io/mendesky-ds-vue/v0.4.0/components/?path=/docs/input--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `size` | `InputSize` | `'M'` | 'S' \| 'M' \| 'L' |
| `placeholder` | `string` | `'Placeholder'` | 佔位文字 |
| `type` | `string` | `'text'` | HTML input type（text / date / email / number / password / tel 等）；type='password' 時自動顯示 eye toggle，clear 按鈕隱藏 |
| `inputMode` | `InputMode` | `'text'` | 透傳至原生 inputmode，影響行動裝置鍵盤型態。'numeric' 跳出數字鍵盤（無符號）；'tel' 跳出電話鍵盤（含 + * #）。電話/手機/純數字欄位搭配 sanitize="digits" 一起用。 |
| `sanitize` | `'none' \| 'digits'` | `'none'` | 輸入時自動過濾字元。'digits' = 只保留數字，非數字（英文、符號、連字號）在 input event 中即時被 strip，含 paste 情境；cursor 位置自動修正。 |
| `initialValue` | `string` | `''` | 預填值；外部可透過此 Input 同步更新欄位內容（ngOnChanges 監聽） |
| `errorMessage` | `string` | `''` | 錯誤訊息；有值時切換 error 狀態並顯示在下方 |
| `errorPosition` | `'top' \| 'bottom'` | `'bottom'` | 錯誤 tooltip 顯示方向（浮動，不佔版面） |
| `disabled` | `boolean` | `false` | 禁用狀態 |
| `readonly` | `boolean` | `false` | 唯讀狀態：不可編輯、隱藏清空鈕，但文字維持正常色、可聚焦選取（展示型欄位用，如分享連結）。與 disabled 不同——disabled 文字轉淡灰且不可聚焦。 |
| `ariaLabel` | `string` | `''` | 報讀軟體念的名稱，落在內層 input 的 aria-label。直接寫在有 label 的 DsField 裡不用設，會自動念欄位標題；沒有欄位標題、或包在別的元件裡時才設（例如表格列內的輸入框）。設了就只念它，不念欄位標題。 |
| `autocomplete` | `string` | `''` | 透傳到內層 input 的 autocomplete。本站登入用 'username'／'current-password'；別的平台的帳密（不是登入本站用的）帳號欄用 'off'、密碼欄用 'new-password'，避免瀏覽器把本站帳密填進去。空字串不輸出。 |
| `name` | `string` | `''` | 透傳到內層 input 的 name；空字串不輸出 |
| `inputId` | `string` | `''` | 內層 input 的 id，給外面自己寫的 label for 指向。不要在 DsInput 上寫 id：它會落在外框上，指向它的 label 連不到輸入框。 |
| `@value-change` | `(value: string) => void` |  | 值變更事件 |
| `@blur` | `(value: string) => void` |  | blur 事件，帶出當前值；用於需要 blur 後觸發邏輯的場景（如地址郵遞區號 lookup） |
| `@password-visibility-change` | `(visible: boolean) => void` |  | type='password' 時按眼睛按鈕發出；true＝切成明文。用於明文不放在前端、切成明文才向後端取回的欄位 |

#### 程式碼範例

**搭配 DsField 提供標題與必填標示**

```vue
<DsField label="項目名稱" :required="true">
  <DsInput
    size="L"
    placeholder="請輸入項目名稱"
    :errorMessage="form.nameError"
    @value-change="onNameChange($event)"
  ></DsInput>
</DsField>
```

**預填值（例：從 API 回填）**

```vue
<DsInput
  size="M"
  :initialValue="prefillValue"
  @value-change="prefillValue = $event"
></DsInput>
```

**日期 input**

```vue
<DsInput type="date" size="M" @value-change="onDateChange($event)"></DsInput>
```

**唯讀展示（如分享連結，不可編輯但可讀可選取）；沒有欄位標題時用 ariaLabel 給名稱**

```vue
<DsInput size="M" ariaLabel="分享連結" :initialValue="shareUrl" :readonly="true"></DsInput>
```

**別的平台的帳密（不讓瀏覽器填入本站帳密），切成明文時才取回密碼**

```vue
<DsField label="服務平台帳號">
  <DsInput placeholder="請輸入帳號" autocomplete="off" @blur="onAccountChange($event)"></DsInput>
</DsField>
<DsField label="服務平台密碼">
  <DsInput
    type="password"
    placeholder="請輸入密碼"
    autocomplete="new-password"
    @password-visibility-change="onPasswordVisibilityChange($event)"
  ></DsInput>
</DsField>
```

## 無障礙

### 網頁和 APP 都要做到

- **鍵盤**：Tab 移到輸入框。密碼欄的眼睛按鈕接在輸入框後面，也在 Tab 順序裡，按 Enter 或空白鍵切換顯示明文或遮罩。輸入框停用或唯讀時，眼睛按鈕照樣可以按。
- **鍵盤**：清除鈕不在 Tab 順序裡：它只在輸入框有焦點又有值時出現，焦點移開就消失，密碼欄與唯讀欄不會出現。要用鍵盤清空，就全選再刪掉。
- **焦點**：輸入框有焦點時，整個框會亮起焦點框，滑鼠點進去也一樣。有錯誤訊息時外框維持紅色，目前不顯示焦點框，聚焦時只看得到游標。
- **焦點**：眼睛按鈕用鍵盤移到時，在按鈕內側顯示焦點框。
- **報讀軟體**：名稱先看 ariaLabel，沒有再用外層 [Field](field.md) 的標題；兩個都沒有時，再看外面有沒有用 inputId 連過來、或直接包住元件的 `<label>`。這些都沒有，瀏覽器才拿提示文字（placeholder）當名稱；日期這類輸入框連提示文字都不拿，會完全沒有名稱。設了 ariaLabel 就只念它，欄位標題和外面的 `<label>` 都不念。
- **報讀軟體**：只有直接寫在 [Field](field.md) 裡的輸入框會連到欄位標題。輸入框寫在別的元件的模板裡（例如 [Inline Add](inline-add.md)），就不會連到外層欄位，名稱要由那個元件自己給。
- **報讀軟體**：提示文字不適合當名稱：「02」「12345678」這類範例值，念出來聽不懂這格要填什麼。
- **報讀軟體**：沒設 ariaLabel、沒有欄位標題、也沒設 inputId，提示文字又是空的、是預設值 `Placeholder`、或輸入框是日期這類不拿提示文字的類型時，開發模式會在 console 警告。只在第一次渲染時檢查一次；用 `<label>` 直接包住元件也會被警告，這時改設 inputId。
- **報讀軟體**：外層 [Field](field.md) 標了必填時，報讀軟體會念出必填。
- **報讀軟體**：眼睛按鈕念「顯示密碼」，並念出按下（目前是明文）或未按下（目前是遮罩）。
- **報讀軟體**：有 `errorMessage` 時，焦點移到輸入框會念出錯誤，並標成填錯；停用時不念。焦點已經在裡面時，錯誤出現或換字也會念。Angular v0.31.1（含）、Vue 試做版 v0.4.0（含）以前的版本，錯誤訊息沒有連到輸入框，不會念。
- **報讀軟體**：焦點不在輸入框時，錯誤出現不會念。例如按下送出才一次檢查整張表單，或離開這一格才檢查：頁面要把焦點移到第一個填錯的欄位，或自己念一句總結。

### 網頁專屬

- **ARIA 與 HTML 語意**：用原生 `<input>`。ariaLabel 輸出成 aria-label。沒設 ariaLabel、外層 [Field](field.md) 有標題時，改輸出 aria-labelledby 指向欄位標題。兩個不會同時出現。
- **ARIA 與 HTML 語意**：外層 [Field](field.md) 標了必填時，輸出 aria-required="true"。
- **ARIA 與 HTML 語意**：autocomplete、name、inputId 都輸出在裡面的 `<input>` 上，inputId 輸出成 id。這幾個屬性要是落在外框上，瀏覽器和密碼管理員不會看，所以元件把它們轉到裡面的 `<input>`。
- **ARIA 與 HTML 語意**：眼睛按鈕是原生 `<button>`，type="button"，用 aria-pressed 標出按下狀態。

## 注意事項

- Suffix icon（eye toggle、clear 等）統一使用 size="16"，不可用其他尺寸。
