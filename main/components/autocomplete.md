# Autocomplete（autocomplete）

分組：表單元件

搜尋後動態篩選選項的輸入框。

## 用法

### Angular（v0.32.1）

`app-autocomplete`

size: S|M|L · placeholder options: AutocompleteOption[] value errorMessage errorPosition: top|bottom · [disabled] [singleSelect] [clearable] · (selectionChange)

[在範例網站看全部 5 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.32.1/components/?path=/docs/autocomplete--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `size` | `AutocompleteSize` | `'L'` | 'S' \| 'M' \| 'L' |
| `placeholder` | `string` | `'Placeholder'` | 未選擇時的佔位文字 |
| `options` | `AutocompleteOption[]` | `[]` | 所有可選項目 { value, label } |
| `value` | `AutocompleteOption[]` | `[]` | 外部傳入已選項目（可選） |
| `errorMessage` | `string` | `''` | 錯誤訊息；有值時切換 error 狀態。報讀軟體移到欄位時念「無效」和這段訊息；焦點在裡面時，訊息出現或換字也會念 |
| `errorPosition` | `'top' \| 'bottom'` | `'bottom'` | 錯誤 tooltip 顯示方向（浮動，不佔版面） |
| `disabled` | `boolean` | `false` | 禁用狀態：不能輸入，已選項目的移除鈕也不能按 |
| `singleSelect` | `boolean` | `false` | 單選模式：選新值直接取代舊值（不累加 chip） |
| `clearable` | `boolean` | `true` | 是否允許清空已選值。false 會同時關掉三條清空路徑：右側「清除全部」X 鈕、每個 chip 的移除鈕、輸入框為空時按 Backspace。用於「後端欄位 required 且無 clear 路由」的情境——清空在後端無法表達時 UI 就不該提供，否則畫面空但後端留舊值、reopen 又跑回來。命名對齊 app-select 同名 prop。移除鈕可以用 Tab 移過去、按 Enter 或空白鍵執行（767px 以下移除鈕隱藏，用 Backspace 從最後一項刪起）；移除後焦點移到下一個移除鈕，移除的是最後一項就移到前一個，都移除完回到輸入框。「清除全部」在輸入框有焦點、而且有已選項目時出現，一樣可以用 Tab 和 Enter，按完焦點回到輸入框；singleSelect 用鍵盤選完後它不會馬上出現，要重新移進輸入框 |
| `(selectionChange)` | `EventEmitter<AutocompleteOption[]>` |  | 已選項目變更時觸發 |

#### 程式碼範例

**搭配 app-field 提供標題與必填標示**

```html
<app-field label="縣市" [required]="true">
  <app-autocomplete
    size="L"
    placeholder="搜尋縣市"
    [options]="cityOptions"
    [errorMessage]="form.cityError"
    (selectionChange)="onCityChange($event)"
  ></app-autocomplete>
</app-field>
```

#### Angular 注意事項

- 打開時面板從觸發鈕那一側放大淡入（150ms），關閉時縮回觸發鈕再消失（100ms）；使用者設了減少動態時只淡入淡出，不縮放。關閉動畫要使用端在 app.config 的 providers 加 { provide: REMOVE_STYLES_ON_COMPONENT_DESTROY, useValue: false }（從 @angular/platform-browser 匯入）：Angular 17 預設在元件銷毀時拿掉它的樣式，沒設的話關閉就直接消失，不播動畫。這是整個應用程式的設定：設成 false 後，每種元件的樣式第一次用到就一直留在頁面上（數量以元件種類為上限）。縮回的 100ms 裡面板還在頁面上，點不到、報讀軟體讀不到，id 與 data-testid 已經拿掉；e2e 用 class 或標籤找面板時，要排除 .ds-overlay-leaving。
- 選項顏色跟 app-menu-item、app-select 的下拉選項、app-result-list 的列共用同一組 --option/* token（2026-12-14 提案 C）：滑過、鍵盤移到是中藍底白字（--option/hover），按下深一階（--option/pressed）。已選的值顯示成輸入框裡的標籤，面板不列出來，所以沒有「目前的值」的樣子。強制色彩模式（Windows 高對比）下滑過、移到、按下改畫系統醒目色內框。
- 用注音、拼音選字中的按鍵交給輸入法：不會移動、選定選項，也不會關清單。選字中的 Enter、Esc 不往外傳，外層的表單不會送出、對話框不會跟著關。

## 注意事項

- 下拉清單和選項的底是 `--surface/panel`（淺灰，深色模式是 #232932），選項平常是灰字。滑過或用方向鍵移到的選項變成中藍底（`--option/hover`）配白字，按下時深一階（`--option/pressed`），跟 [Menu Item](menu-item.md)、[Select](select.md) 的選項和 [Result List](result-list.md) 的列同一組顏色。
- 已經選的值顯示成輸入框裡的標籤，下拉清單不會再列出來，所以清單裡沒有「目前的值」的樣子。這點跟 [Select](select.md) 不同。
- 選項名稱太長時換行，不會用刪節號切掉。
- 在 Windows 高對比這類強制色彩模式下，底色會被系統換掉，滑過、移到、按下的選項改在裡面畫一圈 2 px 的系統醒目色框。選項換色有 0.15 秒的過渡，使用者在系統裡開了「減少動態」就直接換色。
