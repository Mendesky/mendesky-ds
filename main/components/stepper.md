# Stepper（stepper）

分組：互動元件

horizontal：多步驟 Wizard 進度指示。nav：Modal 左側多層導覽面板。

## 用法

### Angular（v0.32.0）

`app-stepper`

variant: 'horizontal'|'nav' · horizontal: steps: string[] currentStep: number (stepClick) · nav: navSections activePage expandedPageIds lockedPageIds sectionStatuses (navPageClick) (navSubItemClick)

[在範例網站看全部 5 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.32.0/components/?path=/docs/stepper--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `variant` | `'horizontal' \| 'nav'` | `'horizontal'` | 切換呈現模式 |
| `steps` | `string[]` | `[]` | 步驟標籤清單（依序顯示） |
| `currentStep` | `number` | `0` | 當前步驟 index（0-based） |
| `(stepClick)` | `EventEmitter<number>` |  | 點擊已完成步驟（done）時 emit index |
| `navSections` | `NavSection[]` | `[]` | 導覽區段陣列；每個區段有 label?（區段標題）與 pages（NavPage[]） |
| `activePage` | `string` | `''` | 目前 active 的 page id 或 sub-item id |
| `expandedPageIds` | `string[]` | `[]` | 已展開顯示子項目的頂層 page ids |
| `lockedPageIds` | `string[]` | `[]` | 尚未解鎖（不可點擊）的頂層 page ids |
| `sectionStatuses` | `Record<string, string>` | `{}` | 頁和子項目的狀態 map（key = page id 或 subItemId，值 = 'empty' \| 'in-progress' \| 'complete'）。有小節的頁也要傳整頁的狀態：complete 時頁碼顯示綠勾；沒傳的話，小節都完成但整頁還沒完成時，頁碼不會變紅 |
| `validationTriggeredIds` | `string[]` | `[]` | 已觸發驗證的 section / page ids；列在此而且未完成的項目顯示紅色警告狀態，目前所在的項目除外。有小節的頁：任一小節有警告，或 page id 在此、sectionStatuses 傳了這一頁的狀態而且不是 complete（小節都完成但整頁還沒完成），頁碼就變紅。搭配 modal.nonlinear-completion pattern 使用 |
| `hideNum` | `boolean` | `false` | 隱藏 nav pill 內的數字文字（完成態的綠勾仍保留） |
| `(navPageClick)` | `EventEmitter<NavPage>` |  | 點擊頂層 pill 時 emit（已排除 locked 頁面） |
| `(navSubItemClick)` | `EventEmitter<{subId, parentId}>` |  | 點擊子項目時 emit |

#### 程式碼範例

**horizontal — Wizard 步驟指示器**

```html
<app-stepper
  [steps]="['選擇類型', '身分驗證', '基本資料', '偏好設定']"
  [currentStep]="stepIndex"
  (stepClick)="goToStep($event)"
></app-stepper>
```

**nav — 多層導覽面板**

```html
<app-stepper
  variant="nav"
  [navSections]="navSections()"
  [activePage]="activePage()"
  [expandedPageIds]="expandedPageIdsArray()"
  [lockedPageIds]="lockedPageIdsArray()"
  [sectionStatuses]="navSectionStatuses()"
  (navPageClick)="onPageClick($event)"
  (navSubItemClick)="navigateTo($event.subId, $event.parentId)"
></app-stepper>

// 消費端 computed 範例
navSections = computed((): NavSection[] => [
  { label: memberName, pages: memberPages() },
  ...(hasSharedPages ? [{ label: '共用資料', pages: sharedPages() }] : []),
]);
expandedPageIdsArray = computed(() => Array.from(expandedPages()));
lockedPageIdsArray   = computed(() => PAGE_ORDER.filter(id => isPageLocked(id)));
navSectionStatuses   = computed(() => ({ ...formState.sectionStatuses(), ...formState.pageStatuses() })); // 小節＋整頁
```

**介面定義**

```html
// 從 stepper 元件 import
import { NavPage, NavSection, NavSubItem } from '...stepper/stepper.component';

interface NavSubItem { id: string; label: string; }
interface NavPage    { id: string; num: string; label: string; subItems?: NavSubItem[]; }
interface NavSection { label?: string; pages: NavPage[]; }
```

## 注意事項

- 深色模式：橫向的完成是亮綠字（`--text/success`）、目前是藍底深字、還沒做是 `--text/body-light`。左側導覽目前那一項是 `--button/neutral-darker-hover`（#6c7683）底白字，滑過、按下底色不變，裡面加白線（1px、2px）：再深一階會跟頁面黏在一起。這一頁寫的深色模式樣式，Angular v0.31.1（含）以前的版本還沒有全部做好。
- 用鍵盤移到可以點的步驟時，外圍出現藍色焦點框，用滑鼠點的不出現。焦點框有圓角：橫向完成的步驟 4px（Angular v0.31.1（含）以前是直角），左側導覽跟著膠囊。左側導覽的子項目，焦點框畫在項目裡面，淺色模式用深一階的藍（calmblue/70 #2980ab），滑過變淺灰時還有 3.56:1；按住時底是深灰，改成白框；Angular v0.31.1（含）以前畫在外面，右邊會被切掉。
