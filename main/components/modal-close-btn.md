# Modal Close Button（modal-close-btn）

分組：浮層元件

所有 modal / dialog 的關閉 X 鈕。放進各 modal 自己的 header，關閉決策交 parent。禁止自刻 X button 或散用 [Icon Button](icon-btn.md) 當關閉鈕。

## 用法

### Angular（v0.24.0）

`app-modal-close-btn`

ariaLabel · disabled · (closeClick) — 統一的 modal 關閉 X 鈕（原生 button 包 No-X-Cancel 圖示）

[在範例網站看全部 4 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.24.0/components/?path=/docs/modal-close-btn--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `ariaLabel` | `string` | `'關閉'` | 無障礙標籤；情境特定可覆寫（如「關閉費用設定」） |
| `disabled` | `boolean` | `false` | 停用（原生 disabled）。放在 app-modal-shell 裡、送出中要鎖時不用設這個：設外殼的 busy，X 會自動跟著鎖（改用 aria-disabled，焦點在 X 上時留著；接不上的寫法見下方說明）。同時設了 disabled 時以 disabled 為準（原生停用） |
| `(closeClick)` | `EventEmitter<void>` |  | 點擊時觸發；parent 決定 dirty 時直接關還是彈二次確認 |

#### 程式碼範例

**基本用法**

```html
<app-modal-close-btn (closeClick)="requestClose()"></app-modal-close-btn>
```

**送出中跟著外殼鎖住**

```html
<app-modal-shell [isOpen]="open" [busy]="saving()" (escapePress)="requestClose()">
  <app-modal-close-btn (closeClick)="requestClose()"></app-modal-close-btn>
  …
</app-modal-shell>
```

#### Angular 注意事項

- 搭配 app-modal-shell 時寫 [canDismiss]="!isDirty()"（backdrop 受 dirty gate），X 鈕綁 (closeClick)。
- 放在 app-modal-shell 裡時，外殼的 busy 為 true 會自動鎖住：aria-disabled="true"，點擊、Enter、Space 都不送 (closeClick)，焦點在 X 上時留著，外觀跟原生停用一樣（只有圖示變淡，焦點框維持原色）。不在外殼裡就不受影響；從外層轉放進來的 X 接不上，見下一則。
- **注意**：X 接的是「寫這顆 X 的那份 template」裡最近的 app-modal-shell，不是畫面上包住它的那一個。直接寫在外殼裡、或寫在放進去的子元件自己的 template 裡都會跟著鎖。有兩種寫法接不上（不會鎖，也沒有警告）：X 寫在外殼外面的 ng-template，再用 ngTemplateOutlet 放進來；或是包了一層元件，用 ng-content 把 X 轉進它自己的 app-modal-shell（外面若還有別的對話框，X 反而跟著外面那個鎖）。這兩種情況自己設 X 的 [disabled]（會是原生停用，焦點會掉）或在 closeClick 處理函式裡擋。另外，外殼忙碌時卡片裡每一顆 app-modal-close-btn 都會鎖，包含不是用來關這個外殼的。

## 注意事項

- 搭配 [Modal Shell](modal-shell.md) 的 canDismiss（設為「沒有未儲存的變更」）：backdrop 受 dirty gate，X 鈕走 closeClick。X/ESC 行為分層（小 modal 直接關 / 大 wizard 二次確認）見 pattern modal.dismissal。
- 放在 [Modal Shell](modal-shell.md) 裡時，外殼設了 busy（送出中）就自動鎖住：點擊、Enter、空白鍵都不送出 closeClick，外觀跟一般停用一樣。用 aria-disabled 不用原生停用，焦點在 X 上時留著、不會掉出對話框。從外層轉放進來的 X 接不上，見下一則。
- **注意**：X 接的是「寫這顆 X 的那份 template」裡最近的 [Modal Shell](modal-shell.md)，不是畫面上包住它的那一個。直接寫在外殼裡、或寫在放進去的子元件自己的 template 裡，都會跟著鎖，不用另外設停用。有兩種寫法接不上，不會鎖、也沒有警告：X 寫在外殼外面的範本裡，再轉放進外殼；或是包了一層元件，把使用端給的內容（含 X）轉放進它自己的外殼（外面若還有別的對話框，X 反而跟著外面那個鎖）。各框架的寫法見元件頁的框架分頁。這兩種情況要自己擋。外殼送出中時，卡片裡每一顆 X 都會鎖，包含不是用來關這個外殼的。
