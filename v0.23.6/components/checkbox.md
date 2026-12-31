# Checkbox（checkbox）

分組：互動元件

單純的勾選框，三態：沒有／全有／部分。「部分」用在「一組裡選了一些」的地方（例：權限清單的分類列）。要「勾選框＋文字」的可點按鈕、只需兩態時，改用 [Check Chip](check-chip.md)。

## 用法

### Angular（v0.32.0）

`app-checkbox`

[checked] [indeterminate] · size: s|m|l · tone: success|neutral · label · ariaLabel · [disabled] · [tabIndex] · (checkedChange) · CVA（ngModel）

[在範例網站看全部 7 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.32.0/components/?path=/docs/checkbox--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `checked` | `boolean` | `false` | 全有 |
| `indeterminate` | `boolean` | `false` | 部分；為 true 時優先顯示「部分」，不管 checked 是什麼。只由呼叫端算出來，使用者點不出這個狀態 |
| `size` | `'s' \| 'm' \| 'l'` | `'m'` | s（框約 16.7px）／m（框 20px）／l（框約 23.3px） |
| `tone` | `'success' \| 'neutral'` | `'success'` | 打勾和部分的顏色。success（綠）用在表單、設定值（例：權限清單）和「完成」；neutral（中性灰）用在表格、清單裡的「選取」。同一張表格的全選框和每一列用同一種。沒有打勾的框兩種都一樣。兩種都不要放在藍底的列上 |
| `label` | `string` | `''` | 框右邊的文字；點文字也算點勾選框。可省略 |
| `ariaLabel` | `string` | `''` | 沒有 label 時一定要給，讀螢幕軟體才唸得出這是什麼（例：「使用者管理 整組檢視」） |
| `disabled` | `boolean` | `false` | 停用。與 ngModel 一起用時也能直接從 template 停用 |
| `tabIndex` | `number \| null` | `null` | 內層按鈕的 tabindex。放進表格或工具列這類「整組只停一次 Tab」的地方時設 -1，由外層管理焦點；null＝不輸出，照一般按鈕停得到。寫 [tabIndex]="-1"，不要寫成小寫的 tabindex（那會落在外層元素上） |
| `(checkedChange)` | `EventEmitter<boolean>` |  | 使用者點擊後的新值。沒有 → true、全有 → false、部分 → true |

#### 程式碼範例

**分類列（部分勾選由呼叫端算）**

```html
<app-checkbox
  [checked]="allSelected()"
  [indeterminate]="someSelected()"
  label="使用者管理"
  (checkedChange)="toggleGroup($event)"
></app-checkbox>
```

**表格裡選取一列：用中性灰；沒有文字，要給 ariaLabel**

```html
<app-checkbox size="s" tone="neutral" [(ngModel)]="selected" ariaLabel="選取這一列"></app-checkbox>
```

### Vue（試做）（v0.4.0）

`<DsCheckbox>`

checked indeterminate · size: s|m|l · label · ariaLabel · disabled · @checked-change · v-model

[在範例網站看全部 6 個範例](https://mendesky.github.io/mendesky-ds-vue/v0.4.0/components/?path=/docs/checkbox--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `checked` | `boolean` | `false` | 全有 |
| `indeterminate` | `boolean` | `false` | 部分；為 true 時優先顯示「部分」，不管 checked 是什麼。只由呼叫端算出來，使用者點不出這個狀態 |
| `size` | `'s' \| 'm' \| 'l'` | `'m'` | s（框約 16.7px）／m（框 20px）／l（框約 23.3px） |
| `label` | `string` | `''` | 框右邊的文字；點文字也算點勾選框。可省略 |
| `ariaLabel` | `string` | `''` | 沒有 label 時一定要給，讀螢幕軟體才唸得出這是什麼（例：「使用者管理 整組檢視」） |
| `disabled` | `boolean` | `false` | 停用 |
| `v-model` | `boolean` |  | 雙向綁定（Angular 版的 ngModel）。跟 checked 擇一使用 |
| `@checked-change` | `(value: boolean) => void` |  | 使用者點擊後的新值。沒有 → true、全有 → false、部分 → true |

#### 程式碼範例

**分類列（部分勾選由呼叫端算）**

```vue
<DsCheckbox
  :checked="allSelected()"
  :indeterminate="someSelected()"
  label="使用者管理"
  @checked-change="toggleGroup($event)"
></DsCheckbox>
```

**沒有文字時給 ariaLabel**

```vue
<DsCheckbox size="s" v-model="selected" ariaLabel="選取這一列"></DsCheckbox>
```

## 注意事項

- 點擊後元件會先自己清掉 indeterminate，之後以呼叫端傳入的值為準。
- 打勾的顏色有兩種，用 `tone` 選。綠色（`success`，預設）給表單和「完成」；中性灰（`neutral`）給表格、清單裡「選取這一列」，選取不是完成。權限清單這種「勾了就是設定值」的算表單，用綠色。同一張表格的全選框和每一列用同一種。Angular v0.31.0（含）以前的版本和 Vue 版還沒有這個屬性，一律是綠色。
- **注意**：不要放在藍底的列上，例如 [Result List](result-list.md)、[Menu Item](menu-item.md) 滑過時的底（#287ea9）。中性灰在上面只有 1.70:1（深色 2.85:1），綠色只有 1.12:1（深色 2.43:1），都不到 3:1。
- 色值：沒有打勾一律是 `--text/body`；全有、部分在綠色時是 `--text/success`、中性灰時是 `--text/secondary`，深淺色都適用。兩種只差顏色，狀態靠圖形分辨：空框、打勾、橫線。
- 淺色的綠不用 Color/Green/70（#74ae3e），因為挖空的勾透出白底時，只有 2.67:1，達不到 WCAG 1.4.11 的 3:1。
- 圖示與 [Check Chip](check-chip.md) 共用同一組 registry：CheckBox／CheckBoxOn／CheckBoxMixed。
- 放進「整組只停一次 Tab」的表格或工具列時，把 `tabIndex` 設成 -1，由外層管理焦點。設了之後 Tab 停不到它，外層一定要提供別的鍵盤走法。Vue 版還沒有這個屬性。
- **鍵盤焦點**：勾選框外圍一圈 2px 的藍色焦點框，距離 2px；用滑鼠點不會出現。淺色模式是深一階的藍（calmblue/70 #2980ab）：對白 4.40:1、對頁面底 #eef1f5 3.89:1；深色模式用一般的焦點框藍 #4fbaef。Angular v0.32.0（含）以前是淺藍 #79d1fc，對白只有 1.70:1。Vue 版的顏色跟著本體的共用樣式，更新本體後才會變。
