# 確認與破壞性動作

刪除、封存、撤回這類動作，要不要先問使用者？要怎麼問？這篇幫你選。另外也處理一種常被混淆的情況：動作本身不危險，但執行前要使用者先聲明某個前提成立。

設計會移除資料、或讓流程倒退的按鈕之前，先讀這篇。

## 先判斷

先問一個問題：做錯了，要花多少功夫恢復？這叫「重建成本」。系統保留每一次變更的紀錄，所以「不可復原」真正的意思是恢復很費工，而不是資料消失。

再看有沒有「下游副作用」，也就是這個動作會不會連帶影響其他資料或流程。

| 情況 | 例子 | 做法 | 元件 |
| --- | --- | --- | --- |
| 重建成本低、沒有下游副作用 | 刪除清單項、移除欄位、取消標記 | 直接執行，成功後跳出含「復原」的 toast | <ComponentLink id="process-toast" />（透過 toast 服務） |
| 逆流程、重建成本高，常帶下游副作用 | 封存項目、撤回已送出的申請 | 先開警示 Dialog 打斷，寫清楚後果 | <ComponentLink id="dialog" />，`propClass="Warning"` |
| 動作風險低，但要使用者聲明某個前提成立 | 發布前確認內容已經過審核；送出前再看一次設定 | 在主按鈕旁放勾選聲明，不開 Dialog | <ComponentLink id="inline-confirm" /> |

第三列不是破壞性動作。它的目的不是擋住誤操作，而是讓使用者多看一眼、正式簽名。不要把它歸到第二列。

## 情境與範例

### 可還原的刪除：先做，再給「復原」

<StoryEmbed id="toast-container--with-undo" :height="300" title="含復原的 toast" />

- 動作立刻執行，API 同步寫入。成功才顯示 toast。
- 「復原」的 `onClick` 通常是呼叫還原 API，把已寫入的動作反轉。它不是取消一個還沒送出的請求。
- toast 自己消失，代表使用者沒有反悔，不會觸發 `onClick`。
- 停留時間由類型決定，不用自己傳。帶「復原」的 toast 停留 5 秒。
- 只有帶 action 的 toast 可以點。

::: code-group

```ts [Angular]
private readonly toast = inject(ToastService);

this.toast.show({
  type: 'success',
  message: '已刪除「附件 A」',
  action: { label: '復原', onClick: () => this.restoreAttachment() },
});
```

```text [Vue]
尚無 Vue 版：#toast-container、#process-toast
```

:::

### 逆流程、高重建成本：用警示 Dialog 打斷

<StoryEmbed id="dialog--warning-open" :height="320" title="警示 Dialog" />

::: code-group

```html [Angular]
<app-dialog
  [isOpen]="showDialog"
  header="刪除聯絡窗口資料"
  content="此動作無法復原，請確認是否刪除該位聯絡窗口資料"
  propClass="Warning"
  confirmText="確認刪除"
  [loading]="deleting()"
  (cancel)="showDialog = false"
  (confirm)="onDelete()"
></app-dialog>
```

```vue [Vue]
<DsDialog
  :isOpen="showDialog"
  header="刪除聯絡窗口資料"
  content="此動作無法復原，請確認是否刪除該位聯絡窗口資料"
  propClass="Warning"
  confirmText="確認刪除"
  :loading="deleting"
  @cancel="showDialog = false"
  @confirm="onDelete()"
></DsDialog>
```

:::

- `propClass="Warning"`：確認按鈕變紅。它只代表嚴重程度，不等於「刪除」。
- `confirmIcon`：預設是垃圾桶，只留給真的刪除或移除資料的動作。其他確認（取消封存、復原、送出、匯入）傳 `confirmIcon=""`，紅色仍保留。
- `confirmText`：寫出具體動作，例如「封存此項目」，不要只寫「確認」。
- `content`：寫出會發生什麼、要恢復得做哪些事，不要只問「確定嗎？」。
- `cancelText`：預設「取消並關閉」，可以依情境改。
- `loading`：API 送出中，整個對話框鎖住：確認按鈕顯示轉圈，取消按鈕停用並顯示「處理中，完成後才能關閉」，按 Esc 也關不掉。請求已經送出，關掉擋不住它，只會讓畫面跟結果對不上。請求成功、失敗都要把 `loading` 設回 `false`（寫在 finally）；請求可能懸著不回時加逾時，否則使用者關不掉對話框。Vue 試做版 v0.4.0 起也一樣鎖住，不同的是：停用原因要點了才顯示；焦點在確認按鈕上時會先移到卡片，讀取結束再回來；讀取中確認按鈕沒有名稱，也還沒有 `loadingLabel`，報讀軟體聽不出在等什麼。

觸發確認的那一項放在選單裡時，用 <ComponentLink id="menu-item" /> 做選項，危險項目把 `tone` 設成 `danger`，見 <ComponentLink id="action-menu" /> 說明的「內容元件規範」。

### 危險按鈕用哪種外觀

危險按鈕用 <ComponentLink id="button" />，`color` 設成 `danger`。外觀看它放在哪裡：

| 放在哪裡 | 外觀 | 例子 |
| --- | --- | --- |
| 確認視窗裡，按下去就執行 | 實心紅，`variant="filled"` | 「封存此項目」 |
| 直接放在頁面上，按下去先跳確認視窗 | 外框紅，`variant="outlined"` | 提示列上的「撤回申請」 |
| 直接放在頁面上，按下去就執行，再給「復原」 | 外框紅，`variant="outlined"` | 工具列上的「移除項目」 |
| 選單裡的選項 | 紅字，用 <ComponentLink id="menu-item" />，`tone="danger"` | 「刪除此項目」 |

- 用 <ComponentLink id="dialog" /> 時，`propClass="Warning"` 的確認按鈕就是實心紅，不用自己放。
- 淺底的危險按鈕（`variant="tonal"`）先不用。它平常是淺灰底，容易看成一般按鈕；頁面上的危險操作一律用外框紅，使用者只要認一種樣子。
- 沒有框的紅字按鈕（`variant="ghost"`）不要放在頁面上。紅字只用在選單裡的選項。
- Vue 試做版 v0.4.0 還沒有外框紅：`variant="outlined"` 配 `color="danger"` 時，紅字和紅框都不會出現。要等 Vue 版換到新的本體才能照這張表做。

### 前提聲明：勾選後才能繼續

下面的範例要先勾選，「下一步」才能按。

<StoryEmbed id="inline-confirm--required-premise" :height="240" title="勾選前提後才能繼續" />

::: code-group

```html [Angular]
<app-inline-confirm
  requirement="required"
  label="發布前請確認內容已經過審核"
  description="未確認前無法發布。"
  checkLabel="我已確認內容已經過審核"
  [(confirmed)]="reviewed">
</app-inline-confirm>
<app-button text="下一步" [disabled]="!reviewed()"></app-button>
```

```text [Vue]
尚無 Vue 版：#inline-confirm
```

:::

- 文案用宣告句，例如「我已確認內容已經過審核」，不用問句。
- 元件不控制主按鈕。父層自己把主按鈕的 `disabled` 設為「還沒勾選」，寫法見上方範例（目前只有 Angular 版）。
- `requirement="required"`：主按鈕依賴這個勾選。`requirement="optional"`：複核式提醒，元件自動加上「（選填）」，主按鈕通常保持可按。
- 離開頁面再回來，父層要把勾選狀態設回 `false`。元件不會自己重置。

## 規則

<PatternBlock id="action.confirm-destructive" />

<PatternBlock id="action.precondition-acknowledge" />

## 相關

- [浮層怎麼選](./overlays)：Dialog 和 Wizard、Modal 的分界。
- [載入與回饋](./feedback)：成功與失敗的 toast、送出中的按鈕狀態。
- [表格的情境工具列](./table-toolbar)：表格列或欄的刪除靠復原，不彈確認 Dialog。
- 元件：<ComponentLink id="dialog" />、<ComponentLink id="process-toast" />、<ComponentLink id="toast-container" />、<ComponentLink id="inline-confirm" />、<ComponentLink id="process-modal" />
