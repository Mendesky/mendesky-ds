# 動效

這篇說明動畫的時長怎麼選、緩動曲線怎麼套，以及收合／展開動畫怎麼做。
寫任何 `transition` 或 `animation` 之前讀一次。

## 時長分級

時長分四級：Micro、Component、Panel、Page。依元素的規模挑一級。
各級的時長與適用場景見下方[時長與曲線一覽](#時長與曲線一覽)。

- 時長直接寫毫秒值。DS 不提供時長的 utility class。
- 進場與退場可以用不同等級。例如 <ComponentLink id="drawer-shell" /> 進場是 Panel 的 450ms，退場是 300ms。

## 緩動曲線

緩動曲線只有兩個 token：

- `var(--ease-enter)`：進場，以及大小、位置的位移。
- `var(--ease-exit)`：退場。

Micro 等級（hover、focus、toggle 這類）進出場都可以用減速（ease-out）曲線。DS 自己的 hover 轉場寫成 `150ms var(--ease-enter)`。

### 不可以硬寫 `cubic-bezier`

曲線一律用 token，不要寫 `cubic-bezier(...)` 數值。token 定義在 DS 的 `core.scss`；要調整手感時改 token 一處，全站一起生效。

### 大小與位置的轉場一定要帶曲線

`width`、`height`、`transform`、`margin`、`grid-template-rows` 這類大小或位置的轉場，一律帶 `var(--ease-enter)`。
不要省略曲線。省略時瀏覽器會用預設的 `ease`。

```scss
// ✅ 用 token
.panel {
  transition: transform 450ms var(--ease-enter);
}
.panel--leaving {
  transition: transform 300ms var(--ease-exit);
}

// ❌ 硬寫曲線數值
.panel {
  transition: transform 450ms cubic-bezier(0.215, 0.61, 0.355, 1);
}

// ❌ 省略曲線（瀏覽器會用預設的 ease）
.section {
  transition: height 300ms;
}
```

### 漸變不用 `linear`

有時長的 `transition`、`animation` 一律用上面兩個 token，不要寫 `linear`。

### 例外

- 即時跟著使用者操作的動畫，例如拖曳時跟著游標的指示、捲動時跟著捲動位置的小地圖框，可以用 `linear`。
- 會一直重複播放的動畫，不受上面兩個 token 的限制，曲線依動畫選。例如骨架閃光、不確定進度條、空狀態的放大鏡擺動、載入中的轉圈。
  - 原因：兩個 token 都只在一頭慢下來。`--ease-enter` 結尾慢、`--ease-exit` 開頭慢。重複播放時，每一輪結尾會頓一下，再跳回起點。
  - 轉圈用 `linear`。DS 的 <ComponentLink id="spinner" /> 和按鈕的載入中就是這樣寫。
  - 來回擺動、掃過的動畫，用 `ease-in-out` 這類兩頭都慢下來的曲線。DS 的不確定進度條和空狀態的放大鏡就是這樣寫。
- `0s` 的瞬間切換不套曲線。

## 時長與曲線一覽

<MotionTable />

## 收合／展開

內容區塊的收合與展開，用 CSS Grid 的 `grid-template-rows` 從 `0fr` 轉到 `1fr`，子層設 `overflow: hidden`。

整個收合區塊（可以點的標頭加上內容）直接用 <ComponentLink id="collapsible" />。它已經用了下面這組 class，鍵盤和報讀軟體也處理好了。只有標頭由別的東西負責、你只需要內容開合時，才自己套 `.ds-collapse`。

::: danger 不要用 max-height
不要用 `max-height` 做收合動畫。設一個大值（例如 2000px）時，展開看起來像沒有動畫，收合也不是線性的。
:::

### 用 `.ds-collapse`

DS 提供現成的工具 class <ComponentLink id="ds-collapse" />。它是 Component 等級的 300ms，進出場共用 `var(--ease-enter)`。

::: code-group

```html [Angular]
<div class="ds-collapse" [class.ds-collapse--expanded]="isExpanded">
  <div class="ds-collapse__inner">
    <!-- 可收合的內容 -->
  </div>
</div>
```

```vue [Vue]
<div class="ds-collapse" :class="{ 'ds-collapse--expanded': isExpanded }">
  <div class="ds-collapse__inner">
    <!-- 可收合的內容 -->
  </div>
</div>
```

:::

- `.ds-collapse`：外殼，負責 `grid-template-rows` 的轉場。
- `.ds-collapse--expanded`：加上就展開，拿掉就收合。
- `.ds-collapse__inner`：內層，設 `overflow: hidden`。

<StoryEmbed id="ds-collapse--interactive" :height="260" title=".ds-collapse 互動範例" />

### 內層不能少

`.ds-collapse__inner` 一定要有。grid 列高的下限預設是內容高度；內層沒有 `overflow: hidden` 時，`0fr` 壓不下去，區塊收不起來。

<StoryEmbed id="ds-collapse--missing-inner" :height="260" title="少了內層就收不起來" />

### 減少動態

使用者在系統設了「減少動態」時，`.ds-collapse` 不轉場，直接開合。這條寫在 DS 的全域樣式裡，套了 `.ds-collapse` 就有。

用自己的 class 名稱時不會套到。請在 `@media (prefers-reduced-motion: reduce)` 裡自己把轉場拿掉。

### 用自己的 class 名稱

元件也可以用自己的 class 名稱，只要沿用同樣的 CSS Grid 做法：

```scss
.contact-content {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 300ms var(--ease-enter);
}

.contact-content--expanded {
  grid-template-rows: 1fr;
}

.contact-content__inner {
  overflow: hidden;
}

// 減少動態：自己的 class 要自己拿掉轉場
@media (prefers-reduced-motion: reduce) {
  .contact-content {
    transition-duration: 0ms;
  }
}
```

## 項目加入、移除或寬度改變

一排項目（例如並排的卡片）加入、移除一個，旁邊的項目會跟著變寬或變窄。這種變化用真的版面做漸變，不要用瀏覽器的 View Transitions（`document.startViewTransition`）。

這條也包含：

- 換位置：拖曳放下、用 <ComponentLink id="reorder-handle" /> 的選單移動，項目換了列、寬度跟著變的時候。
- 自己佔一列的項目加入或移除：同一列沒有別的項目要變寬，也一樣不用 View Transitions。

View Transitions 是拿新舊兩張畫面的截圖互相淡化。元素寬度改變時，舊的寬內容會疊在新的窄內容和旁邊新出現的元素上，看起來閃一下。改成只顯示新畫面，又會先跳成新寬度，旁邊空一格。

### 做法

下面的做法假設項目排在會換行的 flex 版面（`flex-wrap: wrap`），每個項目的寬度由 `flex-basis` 決定，同一列的項目一樣寬。

時長 300ms（Component 等級），曲線 `var(--ease-enter)`。這些都是大小、位置的轉場，加入、移除、換位置都用同一條曲線。

加入：

- 同一列原有的項目，`flex-basis` 從原本的寬度平順變窄到新寬度。
- 新項目的 `flex-basis` 從 0 長到定位，同時淡入（透明度 0 → 1）。
- 起點要讓出新項目前面那一格間距：原有項目的起始寬度各扣掉「間距 ÷ 原有項目數」再多 1px。不扣的話，那一列的總寬加上新的間距會放不下，新項目先掉到下一列。

移除：

- 跟加入倒過來：被移除的項目寬度縮到 0、同時淡出，同一列其他項目同時變寬。
- 被移除的項目把它旁邊那一格間距一起收掉（例如右邊距從 0 縮到負的間距），其他項目才剛好長到定位。
- 播完才真的把項目從資料裡拿掉。播放期間它已經點不到，再按一次移除也不重複處理。

### 自己佔一列的項目

同一列沒有別的項目要變寬時，改成變高度。播放前先替項目設 `overflow: hidden`。

- 加入：高度從 0 長到定位、同時淡入，播完拿掉 `overflow` 的設定。
- 移除：倒過來，高度縮到 0、同時淡出。跟上面一樣，播放期間點不到、再按一次移除不重複處理，播完才從資料裡拿掉。
- 項目下方的間距（例如下邊距 12px）要跟著高度一起從 0 長出來、或縮到 0。只變高度的話，播完會跳一下。

這段有兩個前提：

- 列和列之間的距離要用項目的下邊距做：容器只設 `column-gap`，每個項目設 `margin-bottom`，容器再用負的 `margin-bottom` 抵掉最後一列多出來的那段。用 `row-gap` 的話，列距屬於容器，不會跟著項目的高度一起變，播完一樣會跳一下。
- 做漸變的那個元素本身不能有 `padding` 和 `border`，不然高度縮不到 0。卡片的內距和外框放在裡面那一層。

### 換位置

- 換位置之前，先記下每個項目的位置和寬度。換好之後，每個項目從舊位置滑到新位置，寬度同時從舊的變到新的。位置和寬度都沒變的項目不動。
- 寬度用 `min-width` 和 `max-width` 壓成同一個值來變。右邊距同時從「新寬度減舊寬度」變到 0，項目佔的空間從頭到尾都是新寬度，播到一半不會換列。
- 拖曳放下時，要在拖曳工具把項目放回拖曳前的位置之前記位置。被拖的項目才會從放下的地方滑到新位置。拖曳工具一放回去，量到的就是拖曳前的位置，畫面會從頭再滑一次。
- 拖曳沒有落點時，一樣先在放下的地方記位置，再讓拖曳工具把項目放回原位，項目從放下的地方滑回去。時長跟其他換位置一樣是 300ms。
- 選單移動也用這套做法，不用本體的 `captureReorder`。被移動的項目照 <ComponentLink id="reorder-handle" /> 的規定，換好之後用 `settleReorder` 發一次光。

適用範圍：這套做法給「頁面自己算落點、自己決定放回去的時機」的拖曳用，例如項目會換行、拖曳工具排不了的版面。只往一個方向排、用 `ds-sortable` 的清單，照 <ComponentLink id="reorder-handle" /> 的做法：拖曳放下用 `settleReorder`，讓位和放下時滑回落點由拖曳工具做（250ms），選單移動用 `captureReorder`。

### 播放中又來一次操作

前一段漸變還在播的時候，使用者又加入、移除或換位置：

- 每一段等前一段播完才開始。連續操作好幾次時，依序排隊，一段播完再播下一段。
- 不要在前一段播到一半時直接開始下一段。下一段會把還沒拿掉的項目算進同一列，又從樣式上寫的寬度起跳，旁邊的項目會先倒退、最後再跳一下，甚至被擠到下一列。
- 拿起項目開始拖曳時，如果它的換位置漸變還在播，先讓那段漸變直接跳到結尾（`animation.finish()`），再開始拖。漸變裡的位移會蓋過拖曳工具設的位置，不先結束的話，項目要等漸變播完才開始跟著游標，而且會一下跳過去。

### 很窄的那個項目

寬度從 0 長起來（或縮到 0）的那個項目，很窄的時候內容會擠成好幾行、整個變高，把下面的內容推來推去。播放期間把它的高度固定成定位後的高度、超出的裁掉（`overflow: hidden`），播完再拿掉這兩個設定。

### 用 JavaScript 播放

這套漸變的起點要量了才知道，所以用 `element.animate()` 播，不寫在 CSS 裡。

- `element.animate()` 的 `easing` 不能寫 `var(--ease-enter)`，瀏覽器會報錯。先用 `getComputedStyle(document.documentElement).getPropertyValue('--ease-enter')` 讀出曲線的值，再傳進去。
- 量舊位置要在資料改變之前。資料改變之後，先讓框架把新版面畫進頁面，再量新位置、開始播。這幾步要在同一次畫面更新前做完，畫面才不會先閃一下新版面。
- 移除時，被移除的項目和同一列其他項目的漸變都要停在終點（`fill: 'forwards'`）。播完先從資料拿掉項目，再停掉這些漸變。不停在終點的話，播完到真的拿掉之間，畫面會跳回原本的樣子一下。

### 減少動態

使用者在系統設了「減少動態」時，加入、移除、換位置都不播漸變，直接換成新版面。

這套漸變是 JavaScript 播的，上面「收合／展開」用的 `@media (prefers-reduced-motion: reduce)` 管不到。要在開始播之前用 `matchMedia('(prefers-reduced-motion: reduce)').matches` 判斷，成立就直接換。

### DS 現成的工具為什麼不夠

DS 有兩個讓項目滑到新位置的工具，都只處理位移，不處理寬度：

- 本體的 `captureReorder`：只量每個項目的上下位置，只做上下滑動（`translateY`）。項目在橫排裡左右換位置、或寬度跟著變時，它沒有動畫。
- Angular 套件的 `appFlipReorder`：清單資料重排時，讓項目從舊位置滑到新位置（上下左右都可以），一樣不處理寬度。

加入、移除項目的漸變，DS 沒有提供工具。項目會換行、寬度會變的版面，照上面的步驟自己做。

## 彈出元件的進出場

<ComponentLink id="action-menu" />、<ComponentLink id="select" />、<ComponentLink id="autocomplete" />、<ComponentLink id="date-picker" />，以及 <ComponentLink id="template-editor" /> 裡插入變數的面板，這類「按一下或打字才跳出來」的面板，叫做彈出元件。
它們打開時從觸發點那一側展開，關閉時縮回觸發點。使用者看得出面板是從哪個按鈕來的、收回哪裡去。

| | 時長 | 曲線 | 變化 |
|---|---|---|---|
| 打開 | 150ms | `var(--ease-enter)` | 透明度 0 → 1，縮放 0.9 → 1 |
| 關閉 | 100ms | `var(--ease-exit)` | 透明度 1 → 0，縮放 1 → 0.9 |

- 關閉比打開快。使用者已經決定離開，面板不該讓他等。100ms 不在[時長分級](#時長分級)的四級裡，只用在這裡。
- 縮放的原點放在觸發點那一側。面板往下開時，原點在面板上緣外、對齊觸發點的中線；下方空間不夠、面板翻到上方時，原點改到面板下緣外。
- 使用者在系統設了「減少動態」時，只淡入淡出，不縮放。
- 關閉動畫播放期間，面板已經點不到，報讀軟體也讀不到。

### Angular 套件

上面五個元件都已經內建這組動畫，使用端不用另外寫。

<ComponentLink id="doc-preview" /> 的關閉動畫也要下面這個設定才會播。它的動畫不同：打開淡入 0.45 秒，關閉淡出 0.3 秒。

關閉動畫要多做一個設定。面板關閉時，面板元件或面板裡的元件（例如變數面板裡的下拉選單）已經銷毀。Angular 17 預設在某種元件最後一個實例銷毀時把它的樣式從頁面拿掉，留在畫面上縮回的面板可能變成沒有樣式的內容。所以使用端要在應用程式的 providers 把這個設定關掉，元件才會播關閉動畫：

```ts
import { ApplicationConfig } from '@angular/core';
import { REMOVE_STYLES_ON_COMPONENT_DESTROY } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    { provide: REMOVE_STYLES_ON_COMPONENT_DESTROY, useValue: false },
  ],
};
```

這六個元件都看這個設定決定播不播：沒有設定時，打開照樣有動畫，關閉時直接消失，畫面不會壞。

這是整個應用程式的設定，不只影響 DS 元件。設成 `false` 後，每一種元件的樣式第一次用到時放進頁面，之後就一直留著，不會在元件銷毀時拿掉。樣式的數量以元件種類為上限，不會隨著開關次數變多。

### 其他框架

Vue 套件目前停在試做，它的下拉選單還沒有這組動畫。

## 相關

- [色彩與 token](./tokens)：緩動曲線也列在 token 的「動效緩動」分組
- [浮層怎麼選](./overlays)
- [元件怎麼選](./choosing-components)
