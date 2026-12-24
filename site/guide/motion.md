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

- 即時跟隨的動畫，例如拖曳時跟著游標移動的指示，可以用 `linear`。
- 無限重複的旋轉，例如載入中的轉圈，可以用 `linear`。DS 的 <ComponentLink id="spinner" /> 和按鈕的載入中就是這樣寫。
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

- 拖曳換位置。
- 自己佔一列的項目加入或移除：同一列沒有別的項目要變寬，也一樣不用 View Transitions。

View Transitions 是拿新舊兩張畫面的截圖互相淡化。元素寬度改變時，舊的寬內容會疊在新的窄內容和旁邊新出現的元素上，看起來閃一下。改成只顯示新畫面，又會先跳成新寬度，旁邊空一格。

### 做法

時長 300ms（Component 等級），曲線 `var(--ease-enter)`。這些都是大小、位置的轉場，加入、移除、換位置都用同一條曲線。

加入：

- 同一列原有的項目，從原本的寬度平順變窄到新寬度。
- 新項目的寬度從 0 長到定位，同時淡入（透明度 0 → 1）。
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

### 拖曳換位置

- 換位置之前，先記下每個項目的位置和寬度。換好之後，每個項目從舊位置滑到新位置，寬度同時從舊的變到新的。位置和寬度都沒變的項目不動。
- 寬度用 `min-width` 和 `max-width` 壓成同一個值來變。右邊距同時從「新寬度減舊寬度」變到 0，項目佔的空間從頭到尾都是新寬度，播到一半不會換列。
- 拖曳沒有落點、項目滑回原位時，也用同一套做法。

### 很窄的那個項目

寬度從 0 長起來（或縮到 0）的那個項目，很窄的時候內容會擠成好幾行、整個變高，把下面的內容推來推去。播放期間把它的高度固定成定位後的高度、超出的裁掉（`overflow: hidden`），播完再拿掉這兩個設定。

### 減少動態

使用者在系統設了「減少動態」時，不播這段漸變，直接換成新版面。

### 目前不是共用元件

這是規則和做法，DS 沒有提供共用的元件或工具。目前只有一個頁面用到；要用時照上面的步驟自己做。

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

五個元件都看這個設定決定播不播：沒有設定時，打開照樣有動畫，關閉時面板直接消失，畫面不會壞。

這是整個應用程式的設定，不只影響 DS 元件。設成 `false` 後，每一種元件的樣式第一次用到時放進頁面，之後就一直留著，不會在元件銷毀時拿掉。樣式的數量以元件種類為上限，不會隨著開關次數變多。

### 其他框架

Vue 套件目前停在試做，它的下拉選單還沒有這組動畫。

## 相關

- [色彩與 token](./tokens)：緩動曲線也列在 token 的「動效緩動」分組
- [浮層怎麼選](./overlays)
- [元件怎麼選](./choosing-components)
