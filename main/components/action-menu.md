# Action Menu（action-menu）

分組：展示元件

右鍵或 More 按鈕展開的浮層，有兩種用法。當選單用時，每一項都放 [Menu Item](menu-item.md)。放了 [Menu Item](menu-item.md) 才是選單：報讀軟體會念出「選單」和 `ariaLabel` 設的名稱，鍵盤與焦點也改照選單的規則走，規則寫在下面的無障礙說明。當篩選面板這類一般浮層用時，裡面放 [Button](button.md)、[Check Chip](check-chip.md)、輸入框，鍵盤與焦點照一般浮層的規則走（見下方無障礙說明），不會被念成選單；把 `variant` 設成 panel，外框內距從 5px 換成 12px，裡面的標題、按鈕組、輸入框不用再自己補內距。兩種都不要自己手刻 `<button>`、`<div>` 當選項。選項要等資料回來才知道有哪些時（例如要先查使用者的權限），設 `loading`：選單先打開、顯示骨架列，內容回來再換上 [Menu Item](menu-item.md)；載入中的外框也算選單。

## 部位

1. **外框**：半透明的白底加模糊、白色細框、圓角與陰影；深色模式是不透明的深底配深灰細框。數值見下面的視覺規格表；最窄 200 px。打開時搬到頁面最外層，貼在錨點下方 6 px。錨點是包著它的那一層元素，設了 `anchorEl` 就改貼它。`align` 決定跟錨點左緣對齊（預設）、右緣對齊或置中。
2. **內容**：放進來的 [Menu Item](menu-item.md)，或 [Button](button.md)、[Check Chip](check-chip.md) 這類一般元件。[Button](button.md) 和 [Check Chip](check-chip.md) 在裡面一律撐滿外框的寬，文字靠左。
3. **補充說明面板**：[Menu Item](menu-item.md) 設了 `details` 才有，畫在選單旁邊，規則見 [Menu Item](menu-item.md)。

## 狀態

| 狀態 | 長怎樣、什麼時候出現 |
| --- | --- |
| 打開 | 從錨點那一側放大淡入，0.15 秒。系統開了「減少動態」只淡入。 |
| 關閉 | 縮回錨點那一側再消失，0.1 秒。縮回的時候點不到、報讀軟體也讀不到，底下的按鈕照常點得到。縮回要使用端另外設定才會播，見動效指南「彈出元件的進出場」；沒設定時關閉直接消失。 |
| 載入中 | `loading` 為 true：外框照常打開，裡面是 `loadingRows` 條骨架列。一列骨架約等於一個單行選項（32 px），帶說明的選項算 2 列，分隔線不用算。上下方向先用骨架的高度決定。強制色彩模式下骨架畫成系統灰的實心條。 |
| 內容回來 | `loading` 變回 false：高度從骨架補間到內容，0.3 秒、--ease-enter，選項淡入 0.15 秒；減少動態時直接換上。內容比骨架矮就留在原本那一側；比骨架高、那一側放不下、另一側放得下，就換到另一側，不會蓋住觸發鈕；上下兩側都放不下時會夾在視窗內、蓋住觸發鈕：減少動態時留在原本那一側；有補間時每一幀都用當下的高度重新判斷，另一側的空間比這一側大的話，高度長到這一側放不下、另一側還放得下時會先換過去，最後停在那一側夾住，補間途中方向會跳一次。`loading` 設回 false 的同一次畫面更新，要放進至少一項 [Menu Item](menu-item.md)：沒放的話外框就不是選單了，沒有角色、也不再接得住焦點，焦點沒有選項可以移過去。 |
| 載入失敗 | 只放一項「重試」，說明寫「可用操作載入失敗」，並設 [Menu Item](menu-item.md) 的 `keepMenuOpen`：按了選單不關，使用端把 `loading` 設回 true，選單回到骨架。 |

## 可以這樣做、不要這樣做

### 可以這樣做

- 篩選面板這類裡面有輸入框、要按「套用」才算數的浮層，把 `autoCloseOnAction` 設成 false。預設點裡面任何地方都會關掉，使用者勾到一半面板就不見了。
- 把選單當面板外框、裡面自己排版時，把 `variant` 設成 panel。外框內距是 --spacing/sm（12px），第一塊是標題還是一排按鈕，離外框都一樣遠。內距算在寬度裡：外框寫了寬度時寬度不變；外框跟著內容變寬時，面板比選單寬 14px，裡面原本自己補的內距拿掉就扯平。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.32.0/components/iframe.html?id=action-menu--panel&viewMode=story)）

### 不要這樣做

- 選單沒設 `ariaLabel`。報讀軟體念得出這是一個選單，卻不知道是什麼選單。
- 要做成選單，卻把 [Menu Item](menu-item.md) 包在自己寫的元件裡再放進來。包起來的項目不算進選單：外框不是選單，項目變回一般的按鈕，報讀軟體不會念成選單項目。
- 把選單放在比按鈕寬的外層裡，又沒設 `anchorEl`。選單貼的是那一層，不是按鈕，按鈕在右邊時選單會出現在左邊。
- 載入失敗的「重試」沒設 [Menu Item](menu-item.md) 的 `keepMenuOpen`。點了選項預設會關選單，使用者按了重試，選單就不見了，看不到重新載入的結果。
- 用預設的選單內距當面板，再讓裡面每一塊自己補「12px 減 5px」。第一塊沒補到時（例如沒有標題、第一塊是一排按鈕），上緣只剩 5px；改成 `variant` 設 panel，由外框統一給。
- 當選單用的（放 [Menu Item](menu-item.md)，或一排 [Button](button.md) 當選項）設成 panel。選項離外框太遠，跟其他選單不一致。

## 用法

### Angular（v0.32.0）

`app-action-menu`

<ng-content> 直接放 app-menu-item 就是選單（要寫在同一個範本；ariaLabel 取名、選單的鍵盤與焦點規則）；選項還在載入時設 loading，載入中外框也是選單；篩選面板放 app-button、app-check-chip，設 variant="panel" 讓外框內距是 12px。點外面會發 (closeMenu)，由父層關閉

[在範例網站看全部 6 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.32.0/components/?path=/docs/action-menu--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `autoCloseOnAction` | `boolean` | `true` | 點擊選單內部子元素時是否自動 emit closeMenu。簡單操作選單用預設 true；含輸入欄或多選的複雜篩選面板設 false。放了 app-menu-item 時，只有點到可以用的選項才發，點到分隔線、空白處或停用的選項都不發；設了 opensPanel 的選項（點了在旁邊打開面板）、設了 keepMenuOpen 的選項（例如載入失敗時的「重試」）也不發。 |
| `align` | `'left' \| 'right' \| 'center'` | `'left'` | 選單相對觸發元素的水平對齊方向：left 左對齊 trigger、right 右對齊 trigger、center 水平置中 trigger。取代手動 style="right:0; left:auto" 寫法。**用綁定 [align]="'right'"，不要寫靜態 align="right"**：靜態屬性會留在 DOM，Chrome 當舊式 HTML 對齊，選單裡的純文字整個靠右（2026-10-02）。 |
| `anchorEl` | `HTMLElement \| null` | `null` | 外部 anchor element；用於 trigger 不是 host.parentElement 的情境（如 contenteditable 內的 inline chip）。傳入後走 element-anchored 模式，PortalPositioningService 自動 track scroll/resize 並即時 reposition。 |
| `fixedMode` | `boolean` | `false` | 改走座標定位（attachAtPoint）而非 element-anchored。要設成 true，並傳 fixedTop、fixedBottom、fixedLeft、fixedRight 至少一個座標才走此模式；只設 true、沒傳座標時照舊貼著錨點。此模式不追蹤捲動。 |
| `fixedTop` | `number \| null` | `null` | fixedMode 的垂直座標，與 fixedBottom 二擇一。 |
| `fixedBottom` | `number \| null` | `null` | fixedMode 的垂直座標，與 fixedTop 二擇一。 |
| `fixedRight` | `number \| null` | `null` | fixedMode 的水平座標，與 fixedLeft 二擇一。 |
| `fixedLeft` | `number \| null` | `null` | fixedMode 的水平座標，與 fixedRight 二擇一。 |
| `fixedWidth` | `number \| null` | `null` | fixedMode 下指定選單寬度。 |
| `ancestorAnchorEl` | `HTMLElement \| null` | `null` | 巢狀 flyout 用（fixedMode 加固定座標；沒走座標定位時這個值不生效）：帶入父選單裡打開這個 flyout 的元素（例如設了 opensPanel 的 app-menu-item 的元素）。點此 flyout 內容時 click-outside 的 ancestor-protection 不會誤關父選單；按下那個元素本身也不算點外面，flyout 不會在按下時先關。要再按一次就關掉，那個元素的點擊要切換 flyout 開關（開著就關），不能每次都只打開：只打開的話，再按一次 flyout 不會關，還會重新打開一次。帶了這個值，那一項按右方向鍵時也找得到這個 flyout：flyout 已經開著、焦點還在那一項時，焦點移進 flyout。 |
| `autoFocusFirst` | `boolean` | `true` | 打開時是否把焦點移到第一個選項。預設 true（More 選單：開了就用鍵盤選）。錨點是輸入框、使用者還要繼續打字時設 false（如搜尋框下方的「最近開啟」），否則游標會被搶進選單、打的字進不了輸入框；設 false 時由呼叫端負責鍵盤進入選單（如 ↓ 鍵聚焦第一項）。放了 app-menu-item 時，焦點停在 selected 為 true 的那一項，沒有選中項才停第一項；設 false 一樣不移。放了 app-menu-item、觸發鈕又是輸入框時，點外面關掉不會把焦點還給輸入框（游標不跳回去，一拿到焦點就打開的下拉也不會被重新打開），按 Esc 照樣還。沒放 app-menu-item 時先到第一顆按鈕，沒有按鈕才到第一個欄位或連結（輸入框、下拉、連結、可編輯區，含 app-select、app-date-picker、app-upload-dropzone 這類用 tabindex 做成的欄位）；tabindex="-1" 的輔助鈕（例如 app-number-input 的增減鈕）、原生停用（disabled）或看不到的元素不算；app-button 的「停用但可點」（clickableWhenDisabled，只輸出 aria-disabled）Tab 停得到，算。內容還在載入（只有骨架、沒有可以操作的東西）時，等內容出來再移，不限時間；在這之前焦點被移到別處就不移。DS v0.1.7 起。 |
| `ariaLabel` | `string` | `''` | 選單的名稱。外框是選單時（放了 app-menu-item，或 loading 為 true）輸出成外框的 aria-label，報讀軟體打開選單會先念它；用畫面上看得到的字，例如「排序」「每頁顯示筆數」。選單一定要設：沒設時載入中退回念「載入中」，內容回來後選單沒有名稱。外框不是選單時不輸出：拿 app-action-menu 當選項旁邊的面板時，外框直接寫 role="dialog" 和 aria-label 屬性取名，不要用 ariaLabel。 |
| `loading` | `boolean` | `false` | 選項還在載入（例如使用者的權限還沒回來）時設 true：選單照常打開，裡面是 loadingRows 條骨架列。載入中不要放 app-menu-item；設回 false 的同一次畫面更新放進選項，至少一項。載入失敗時只放一項「重試」：description 寫「可用操作載入失敗」（標題下方顯示這行說明），並設 keepMenuOpen，按了不關選單；使用端在 itemClick 裡把 loading 設回 true，選單回到骨架，內容回來時焦點一樣移到第一項。沒設 keepMenuOpen 的話，autoCloseOnAction 預設 true，按了「重試」會發 (closeMenu)，選單就關了。載入中外框就是選單：role="menu"、aria-busy="true"，名稱是「{ariaLabel}，載入中」（沒設 ariaLabel 時是「載入中」），打開時焦點停在外框（報讀軟體念出名稱、Esc 照樣關）；骨架列 aria-hidden 不念；強制色彩模式下骨架畫成系統灰的實心條。使用端自己在外框寫了 role（例如選項旁邊的面板寫 role="dialog"）：載入中保留使用端的 role，只加 aria-busy="true" 和 tabindex="-1"，載入完 tabindex 還原成使用端原本的值（原本沒有就拿掉）；使用端自己寫的 aria-label 也保留，但設了 ariaLabel 時載入中名稱一樣是「{ariaLabel}，載入中」，載入完才還原成使用端原本的值。內容回來後焦點移到第一項（有已選中的單選項時移到那一項；按了「重試」、下一幀之前就又失敗回來也一樣），載入中焦點已經被移到選單外就不搶；高度從骨架補間到內容（300ms、--ease-enter），選項淡入 150ms，減少動態時直接換上；往上開的選單下緣在補間的每一幀都貼著觸發鈕。打開時就在載入中的，上下方向先用骨架的高度決定：內容回來比骨架矮就留在這一側；比骨架高、這一側放不下、另一側放得下，就換到另一側，不會蓋住觸發鈕。上下兩側都放不下時會夾在視窗內、蓋住觸發鈕：減少動態時留在原本這一側；有補間時每一幀都用當下的高度重新判斷，另一側的空間比這一側大的話，高度長到這一側放不下、另一側還放得下時會先換過去，最後停在那一側夾住，補間途中方向會跳一次。DS v0.21.18 起。 |
| `loadingRows` | `number` | `3` | 載入中的骨架列數，至少 1。放這次最多可能出現的項數：一列骨架約等於一個單行選項（32px），帶說明（description）的選項算 2 列，分隔線不用算。算少了通常不會蓋住觸發鈕：內容比骨架高、這一側放不下、另一側放得下時，選單換到另一側，只是內容回來時會換一次方向（上下都放不下時夾在視窗內，會蓋住觸發鈕，跟算多算少無關）；算多了內容回來時高度往回縮。DS v0.21.18 起。 |
| `variant` | `'menu' \| 'panel'` | `'menu'` | 外框內距。menu（預設）是 5px，給放 app-menu-item 或一排按鈕當選項的選單用。panel 是 --spacing/sm（12px），給把選單當面板外框、裡面自己排版的用，例如篩選面板、通知面板：裡面的標題、按鈕組、輸入框、分隔線不用再自己補內距，第一塊是標題還是按鈕組，離外框都是 12px。只改內距，關閉時機、焦點、角色照其他設定；篩選面板通常也要設 autoCloseOnAction="false"。內距算在寬度裡（border-box）：寫了 width，或內容窄、外框停在最小寬度時，改成 panel 外框寬度不變；沒寫 width、外框跟著內容變寬時，panel 比 menu 寬 14px（左右各多 7px），裡面原本自己補的內距拿掉就扯平。當選單用的（放 app-menu-item，或一排 app-button 當選項）不要用 panel：選項離外框太遠，跟其他選單不一致。 |
| `(closeMenu)` | `EventEmitter<void>` |  | 應關閉選單時觸發：點選單外面、按 Esc，或 autoCloseOnAction=true 時點選單內部。放了 app-menu-item 時，按 Tab 也會觸發，點內部則只有點到可以用的選項才算，設了 opensPanel 或 keepMenuOpen 的選項不算。 |

#### 事件

| 名稱 | 型別 | 說明 |
| --- | --- | --- |
| `closeMenu` | `EventEmitter<void>` | 點選單外面（backdrop）、按 Esc，或 autoCloseOnAction=true 時點選單內部，發射此事件；放了 app-menu-item 時按 Tab 也會發。父層用 @if 控制顯示，監聽此事件設為 false 即可關閉。 |

#### 程式碼範例

**More 操作選單：選項用 app-menu-item（autoCloseOnAction 預設 true）**

```html
<div class="plan-header__more">
  <app-icon-btn size="16" ariaLabel="更多操作" ariaHaspopup="menu" [ariaExpanded]="isPlanMenuOpen()"
    (btnClick)="isPlanMenuOpen.set(!isPlanMenuOpen())">
    <app-icon name="More" size="16"></app-icon>
  </app-icon-btn>

  @if (isPlanMenuOpen()) {
    <app-action-menu ariaLabel="更多操作" (closeMenu)="isPlanMenuOpen.set(false)">
      <app-menu-item label="編輯此規劃" icon="Edit" (itemClick)="editPlan()"></app-menu-item>
      <app-menu-item label="刪除此規劃" icon="Trash-Del" tone="danger" (itemClick)="deletePlan()"></app-menu-item>
    </app-action-menu>
  }
</div>
```

**複雜篩選面板（variant="panel"、autoCloseOnAction="false"）：不放 app-menu-item，不會變成選單**

```html
<div class="filter-wrap">
  <button (click)="toggleFilter('kanban', $event)">看板</button>

  <app-action-menu *ngIf="activeFilter() === 'kanban'"
    variant="panel"
    style="min-width:220px"
    [autoCloseOnAction]="false"
    (closeMenu)="activeFilter.set(null)">
    <!-- 含勾選、輸入等互動元素 -->
    <app-check-chip *ngFor="let s of columns" ...></app-check-chip>
    <app-button variant="elevated" size="S" text="還原預設"></app-button>
  </app-action-menu>
</div>
```

#### Angular 注意事項

- 打開時面板從觸發鈕那一側放大淡入（150ms），關閉時縮回觸發鈕再消失（100ms）；使用者設了減少動態時只淡入淡出，不縮放。關閉動畫要使用端在 app.config 的 providers 加 { provide: REMOVE_STYLES_ON_COMPONENT_DESTROY, useValue: false }（從 @angular/platform-browser 匯入）：Angular 17 預設在元件銷毀時拿掉它的樣式，沒設的話關閉就直接消失，不播動畫。這是整個應用程式的設定：設成 false 後，每種元件的樣式第一次用到就一直留在頁面上（數量以元件種類為上限）。縮回的 100ms 裡面板還在頁面上，點不到、報讀軟體讀不到，id 與 data-testid 已經拿掉；e2e 用 class 或標籤找面板時，要排除 .ds-overlay-leaving。
- 直接放在 app-action-menu 裡的 ghost 按鈕（app-button variant="ghost"），滑過、鍵盤焦點、按下的顏色由選單統一換掉，使用端不用改（2026-12-14 提案 C）。「直接放」指按鈕是選單外框的直接子元素；中間隔著 @if、@for、ng-container 也算，這些不產生元素。包在使用端自己的 div 裡的按鈕（例如把 app-action-menu 當面板外框、裡面自己排版的通知面板）算面板內容，顏色跟選單外的按鈕一樣。要讓一排選項照選單的顏色，就不要再包一層 div。藍色款跟 app-menu-item 一樣：滑過、鍵盤焦點中藍底白字（--option/hover），按下深一階（--option/pressed）。紅色款滑過紅底白字（--option/danger-hover），按下深一階（--option/danger-pressed）。灰色款是中性動作，維持灰色：滑過、鍵盤焦點深灰底白字（--button/neutral-darker-hover），按下深一階（--button/neutral-darkest-actived）。有說明的按鈕，說明字平常用 --text/body，有底色時跟標題一起變白。按鈕裡的 app-label：透明底的（LightWhite、Transparent、GreyOutline）有底色時字變白；有自己底色的（White、Grey16 這類）字色不變。停用的按鈕不變。選單外的同款按鈕不受影響。強制色彩模式（Windows 高對比）下三種都改畫系統醒目色內框。焦點跟 app-menu-item 一樣跟著滑鼠：滑鼠移到這些按鈕，焦點就移過去；焦點在浮層裡的欄位時不移（輸入框、多行輸入框、下拉、日期欄位、可編輯區；勾選框和單選鈕不算）；鍵盤焦點的底色和外側焦點框只在最後一次操作是鍵盤時才有，滑鼠點開時第一顆不塗色；滑鼠停在一顆上改按鍵盤時，那顆不算滑過。停用的、包在使用端 div 裡的按鈕、其他款式的按鈕（例如實心的「套用」）焦點不跟過去。
- 本體說明裡負責 anchor 追蹤與 z-index 遞增的「浮層定位服務」，在 Angular 是 PortalPositioningService；app-action-menu 內部用它做定位與 anchor 追蹤。
- 父層不需要額外寫 @HostListener 處理 click-outside：PortalPositioningService 在 document 上以 capture-phase pointerdown 偵測外部點擊，點到外部時 app-action-menu emit (closeMenu)。
- z-index 的下限是 PortalPositioningService 裡的常數 Z_INDEX_FLOOR（9999），每開一個 portal +1。
- 「是不是選單」不用另外設定：app-menu-item 透過注入（MENU_CONTEXT）向外層的 app-action-menu 登記，有一個登記就進選單模式；loading 為 true 時還沒有選項，外框也先當選單。哪些 app-menu-item 登記得到，見下一條。
- **注意**：只有跟 app-action-menu 寫在同一個範本、包在它標籤裡面的 app-menu-item 才會登記（包在 @if、@for、*ngFor 裡也算）。下面三種不會登記，app-menu-item 會變回選單外的按鈕，外框也不會變成選單：寫在你自己元件的範本裡、再把那個元件放進 app-action-menu；用 ng-template 宣告在 app-action-menu 外面、再用 ngTemplateOutlet 插進去；用 ViewContainerRef.createComponent 或 NgComponentOutlet 動態建立。要做選單時，app-menu-item 直接寫在 app-action-menu 裡。
- **注意**：選單的名稱寫成元件設定 ariaLabel。外框不是選單時（沒放 app-menu-item、也不在載入中）ariaLabel 不會輸出，元件也不會幫外框加角色。這種浮層要名稱時（例如選項旁邊的面板），外框直接寫 role="dialog" 和 aria-label 屬性；元件不會拿掉使用端自己寫的這兩個屬性，設了 loading 也一樣：載入中保留使用端的 role，載入完 role、aria-label 都還在（外框同時設了 ariaLabel 時，載入中名稱是「{ariaLabel}，載入中」，載入完還原成使用端寫的 aria-label）。
- 放了 app-menu-item 的選單關掉後，焦點要還給觸發鈕。Safari 用滑鼠點按鈕時不會把焦點給它，這時要靠 aria-haspopup 和 aria-expanded 認出觸發鈕，兩個都要設：觸發鈕是 app-button 或 app-icon-btn 就設 ariaHaspopup="menu" 和 [ariaExpanded]（屬性會落在它們裡面那顆 button 上），原生 <button> 直接寫 aria-haspopup="menu" 和 [attr.aria-expanded]，aria-expanded 跟著選單開關變。認的範圍是 app-action-menu 原本的上一層元素；有傳 anchorEl 時改成 anchorEl 本身與它裡面，anchorEl 本身就是 aria-haspopup 為 menu 或 true 的按鈕時直接用它。範圍裡認的是 aria-haspopup 為 menu 或 true、選單開著時標著 aria-expanded="true" 的那顆；打開對話框（dialog）、清單（listbox）的按鈕不算。同時有好幾顆標著時（例如同一個外層裡另一個選單也開著），取打開前有焦點的那顆；打開前的焦點不在其中任何一顆上，就不從裡面挑。只有一顆標著、但打開前的焦點在範圍裡別的地方時，也不認它：例如上一層的浮層一直開著，打開浮層的按鈕（aria-haspopup 是 menu）一直標著，這個選單是從浮層裡的元素打開的。焦點停在包著那顆標著的按鈕的外框上，不算別的地方：只開一個選單時，Safari 點觸發鈕，焦點會停在這種外框上（例如加了 tabindex="-1" 的 role="gridcell" 格子）。這一條要打開前的焦點落在打開選單的元素上才認得出來，也就是用 Chrome 滑鼠點、用鍵盤打開，或點的是 tabindex="0" 這類 Safari 也會給焦點的元素。Safari 用滑鼠點、iPhone 用手指點原生按鈕時，按鈕拿不到焦點，這一條認不出來，焦點可能跳到打開浮層的按鈕。所以打開選單的按鈕一定要照規格設 aria-expanded：設了就有兩顆標著，照前面好幾顆標著的規則挑，不會還到打開浮層的按鈕。認出來的觸發鈕優先於打開前有焦點的元素：Safari 點按鈕時，焦點會落到外面那層點得到焦點的元素（例如 tabindex="-1" 的對話框卡片），打開前有焦點的可能是那一層。認不出來時，才還給打開前有焦點的元素；Safari 用滑鼠點、打開前沒有元素有焦點時，焦點就不還。沒有一顆標著 aria-expanded="true" 就不猜，範圍裡只有一顆選單按鈕也一樣，因為用 fixedMode 放在範本最外層、由鍵盤快捷鍵或右鍵打開的選單，那顆可能跟它無關。用 Chrome 滑鼠點、或用鍵盤打開時，打開前焦點就在觸發鈕上，漏設 aria-expanded 看不出來，要用 Safari 滑鼠點來驗。同一個外層裡放好幾個選單、用同一個狀態切換（打開 B 就關掉 A）時，按 B 的觸發鈕關掉 A 不會把焦點拉回 A 的觸發鈕，B 關掉後焦點回到 B 的觸發鈕。

## 無障礙

### 網頁和 APP 都要做到

- **鍵盤**：放了 [Menu Item](menu-item.md) 的選單：上下方向鍵只在選單項目之間移動，停用的項目也停得到；在最後一項按下會回到第一項，在第一項按上會跳到最後一項。Home、End 分別跳到第一項、最後一項。
- **鍵盤**：放了 [Menu Item](menu-item.md) 的選單：Enter 或空白鍵執行目前這一項。按住不放也只執行一次：放開之前的連發不會讓打開選單的按鈕再打開選單，也不會按到接著拿到焦點的按鈕（例如選的那一項打開的對話框裡的按鈕）。Esc 關閉選單，焦點回到打開選單的按鈕。Tab 也會關閉選單，焦點接著移到打開選單那顆按鈕的下一個元素。
- **鍵盤**：放了 [Menu Item](menu-item.md) 的選單：焦點在設了 `opensPanel` 的項目上時，按右方向鍵跟按 Enter 一樣，打開旁邊的面板。面板已經開著時，按右方向鍵把焦點移進面板，面板不會被關掉；這要面板用 `fixedMode` 加固定座標打開、把 `ancestorAnchorEl` 設成這一項，而且面板裡已經有可以操作的東西，不然沒有反應。項目停用時也沒有反應。其他項目按左右方向鍵都沒有作用。
- **鍵盤**：沒放 [Menu Item](menu-item.md) 的浮層（篩選面板、選項還是 [Button](button.md) 的選單）：上下方向鍵在可以按的按鈕之間移動，焦點在輸入框、多行輸入框、可編輯區裡時，方向鍵照常移動游標，Enter、空白鍵也照常輸入；焦點在 [Select](select.md)、[Date Picker](date-picker.md) 這類自己處理方向鍵或 Enter 的欄位上時，這些鍵交給欄位（例如打開它的下拉），浮層不動；Enter 或空白鍵觸發目前這一項，按住不放也只觸發一次：用鍵盤快捷鍵打開浮層時按著沒放，連發不會按到浮層裡的第一項，放開之前的連發也不會按到接著拿到焦點的按鈕；Esc 關閉，焦點還給打開前有焦點的元素。按住 Esc 不放也只關這一層：拿它當 [Menu Item](menu-item.md) 旁邊的面板時，連發不會接著關掉選單。在輸入框裡用輸入法選字時按 Esc 是取消選字，浮層不關，這個 Esc 也不會傳到外層（外層的對話框不會跟著關）。Tab 不會關閉浮層，Home、End 也沒有特別的作用。
- **焦點**：沒放 [Menu Item](menu-item.md) 的浮層，打開時焦點移到第一顆按鈕；裡面沒有按鈕時，移到第一個欄位或連結，包含 [Select](select.md)、[Date Picker](date-picker.md)、[Upload Dropzone](upload-dropzone.md) 這類用 tabindex 做成的欄位。Tab 停不到的元素（例如 [Number Input](number-input.md) 的增減鈕）、原生停用或看不到的元素都不算；[Button](button.md) 的「停用但可點」Tab 停得到，算。內容還在載入、只有骨架時，等內容出來再移，不限時間；在這之前焦點被移到別處（例如使用者回到選單換了一項）就不移。`autoFocusFirst` 設成 false 時不移，由呼叫端自己帶進去，例如錨點是輸入框、打開後還要繼續打字的時候。
- **焦點**：放了 [Menu Item](menu-item.md) 的選單，打開時焦點停在 `selected` 為 true 的那一項；沒有選中項才停在第一項。`autoFocusFirst` 設成 false 時一樣不移，由呼叫端自己帶進去。
- **焦點**：選單裡的焦點跟著滑鼠：滑鼠真的移到一個可用的 [Menu Item](menu-item.md)，或直接放在選單外框裡的 ghost [Button](button.md)（藍、紅、灰三款），焦點就移過去，選單裡永遠只有一列有底色。用鍵盤移到時的底色和外圍焦點框，只在最後一次操作是鍵盤時才出現；這時滑鼠底下那一項不算滑過，連按鈕自己的滑過底色也不顯示，滑鼠一動就恢復。停用的項目、包在頁面自己區塊裡的按鈕、其他款式的按鈕（例如面板底部實心的「套用」），焦點不跟過去。焦點在浮層裡的欄位時也不跟過去，包含輸入框、多行輸入框、[Select](select.md)、[Date Picker](date-picker.md)、可編輯區：使用者正在打字或選選項，焦點被搶走，接著按的鍵會落到按鈕上。勾選框、單選鈕和 [Upload Dropzone](upload-dropzone.md) 不算，照舊跟著滑鼠。細節見 [Menu Item](menu-item.md) 的焦點狀態。
- **焦點**：放了 [Menu Item](menu-item.md) 的選單，選完一項或點外面空白處關掉之後，焦點回到打開選單的按鈕。要是焦點已經被別的東西拿走，例如選的那一項打開了對話框，就不會把焦點搶回來。點外面時按到的是別的按鈕、連結、輸入框這類可以操作的元素，也當成使用者換去操作那個東西，焦點交給瀏覽器處理，不拉回打開選單的按鈕。選單是被這樣一個元素的動作關掉的也一樣，例如同一排工具列裡另一個選單的按鈕，打開它的時候把這個選單關掉；按的是打開這個選單的那顆按鈕本身時，焦點照樣回到它。點到對話框卡片這類外框裡的空白處，就算瀏覽器把焦點給了外框，也當成點空白處，焦點照樣還給打開選單的按鈕。按下去那一刻焦點本來就不在選單裡時也一樣不拉回，例如 `autoFocusFirst` 設成 false、焦點一直留在錨點的輸入框。打開選單的是輸入框時，點外面關掉一律不把焦點還給它：使用者是點走了，游標不該跳回輸入框，一拿到焦點就打開的下拉也不會被重新打開；按 Esc 關掉時照樣還。
- **焦點**：放了 [Menu Item](menu-item.md) 的選單開著時，項目全被拿掉（例如清單重新載入後變成空的），外框就不再是選單、接不住焦點，焦點還給打開選單的按鈕。`loading` 為 true 時例外：外框還是選單，焦點補回外框，等內容回來再移進去。
- **焦點**：`loading` 為 true 時打開的選單，焦點先停在外框，報讀軟體念出選單名稱，Esc 照樣關得掉。內容回來後焦點移到 `selected` 為 true 的那一項，沒有就第一項；載入中焦點已經被移到選單外就不搶。按了設 `keepMenuOpen` 的「重試」、選單回到載入中時也一樣。
- **焦點**：點外面關掉、把焦點還給打開選單的按鈕時，頁面不會跟著捲動，按鈕已經捲出畫面也不會被捲回來。Esc、Tab 或選完一項關掉時，頁面照常捲到看得到那顆按鈕，用鍵盤的人才知道焦點在哪。
- **焦點**：焦點要還給哪顆按鈕，先認跟選單放在同一個外層元素裡、aria-haspopup 是 menu 或 true，而且選單開著時標著 aria-expanded="true" 的那顆；打開對話框、清單的按鈕（aria-haspopup 是 dialog、listbox 等）不算。有另外指定錨點元素（`anchorEl`）時，改認錨點元素本身和它裡面，錨點元素本身就是這種按鈕時直接用它。同時有好幾顆標著 aria-expanded="true" 時（例如同一個外層裡另一個選單也開著），取打開前有焦點的那顆；打開前的焦點不在其中任何一顆上，就不從裡面挑。只有一顆標著、但打開前的焦點在外層裡別的地方時，也不認它：例如上一層的浮層一直開著，打開浮層的按鈕（aria-haspopup 是 menu）一直標著，這個選單是從浮層裡的元素打開的。焦點停在包著那顆標著的按鈕的外框上，不算別的地方：只開一個選單時，Safari 點觸發鈕，焦點會停在這種外框上（例如加了 tabindex="-1" 的 role="gridcell" 格子）。這一條要打開前的焦點落在打開選單的元素上才認得出來，也就是用 Chrome 滑鼠點、用鍵盤打開，或點的是 tabindex="0" 這類 Safari 也會給焦點的元素。Safari 用滑鼠點、iPhone 用手指點原生按鈕時，按鈕拿不到焦點，這一條認不出來，焦點可能跳到打開浮層的按鈕。所以打開選單的按鈕一定要照規格設 aria-expanded：設了就有兩顆標著，照前面好幾顆標著的規則挑，不會還到打開浮層的按鈕。這樣認出來的按鈕優先於打開選單前有焦點的元素：Safari 用滑鼠點按鈕時按鈕不會取得焦點，焦點會落到外面那層點得到焦點的元素（例如 tabindex="-1" 的對話框卡片），打開前有焦點的可能是那一層。認不出來時，才把焦點還給打開前有焦點的元素；Safari 用滑鼠點按鈕、打開前沒有元素有焦點時，焦點就不還。沒有一顆標著 aria-expanded="true" 時不猜，外層裡只有一顆 aria-haspopup 是 menu 的按鈕也一樣：用鍵盤快捷鍵、右鍵打開的選單，那顆按鈕可能跟它無關。用 Chrome 滑鼠點、或用鍵盤打開時，打開前焦點就在按鈕上，漏設 aria-expanded 看不出來，要用 Safari 滑鼠點來驗。
- **焦點**：放了 [Menu Item](menu-item.md) 的選單，點到分隔線或空白處時不會關閉，焦點留在選單外框上，方向鍵照樣能用。外框接得住焦點，但不在 Tab 順序裡。
- **報讀軟體**：放了 [Menu Item](menu-item.md) 的選單，或 `loading` 為 true 的選單，報讀軟體會念出「選單」和它的名稱。名稱來自 `ariaLabel`，用畫面上看得到的字，例如「排序」「每頁顯示筆數」。載入中名稱後面加「，載入中」，外框也標 aria-busy="true"，骨架列不念；沒設 `ariaLabel` 時載入中念「載入中」。
- **報讀軟體**：沒放 [Menu Item](menu-item.md)、也不在載入中的浮層不會被念成選單：元件不會幫外框加角色，`ariaLabel` 也不會輸出，報讀軟體照裡面每個元件自己的角色念。這種浮層要名稱時，例如拿它當 [Menu Item](menu-item.md) 旁邊的面板，外框直接寫 role="dialog" 和 aria-label 屬性，元件不會拿掉它們。這種面板設了 `loading` 也一樣：載入中保留使用端寫的 role 和 aria-label，報讀軟體照樣念成對話框，只另外標 aria-busy="true"；載入完 role、aria-label 都還在。外框同時設了 `ariaLabel` 的話，載入中名稱是「{ariaLabel}，載入中」，載入完才還原成使用端寫的 aria-label。
- **報讀軟體**：打開選單的按鈕要讓報讀軟體知道它會打開選單、選單現在開著沒有。用 [Button](button.md) 或 [Icon Button](icon-btn.md) 當觸發鈕時，設 `ariaHaspopup` 和 `ariaExpanded`。

### 網頁專屬

- **ARIA 與 HTML 語意**：放了 [Menu Item](menu-item.md) 或 `loading` 為 true 時，外框是 role="menu"，`ariaLabel` 輸出成 aria-label，外框也加上 tabindex="-1"；載入中另外加 aria-busy="true"。兩者都不是時元件不會加這些；使用端自己寫在外框上的 role、aria-label 屬性照樣保留。使用端自己寫了 role 的外框（例如旁邊面板的 role="dialog"）：沒放 [Menu Item](menu-item.md)、只是在載入中時，保留使用端的 role 和 aria-label（設了 `ariaLabel` 時，載入中名稱一樣換成「{ariaLabel}，載入中」，載入完還原），只加 aria-busy="true" 和 tabindex="-1"；載入完 tabindex 還原成使用端原本的值，原本沒寫就拿掉。
- **ARIA 與 HTML 語意**：選單裡的分隔線要標 role="separator"。
- **ARIA 與 HTML 語意**：打開選單的按鈕標 aria-haspopup="menu"，再用 aria-expanded 跟著選單開關變。

## 注意事項

- （2026-08-13 使用者拍板）卡片底色與邊框以實作為準：底色 rgba(255,255,255,0.45)（不是 0.72）、邊框用 --border/white 純白（不是 0.85 半透明）。這是淺色模式的值，深色模式見視覺規格表。已寫進上方視覺規格表，勿再視為漂移回報。
- （2026-04 更新，2026-12 修訂）元件自動 portal 到 document.body，父層不再需要 position:relative。使用 position:fixed 定位，解決 transform/overflow:hidden 容器裁切問題。anchor 追蹤由浮層定位服務以事件驅動完成（document capture-phase scroll、window resize、trigger 和面板自己的 ResizeObserver、visualViewport 變化），非 rAF 輪詢；rAF 用於 attach 後的初始定位與同幀節流，載入完成的高度補間（0.3 秒）期間也每一幀重算一次。面板自己變了大小、觸發鈕沒動時（內容晚到、篩選後變矮），留在現在開的那一側，這一側放不下、另一側放得下才換到另一側，不會在觸發鈕上下來回跳；上下兩側都放不下時留在這一側、夾在視窗內，這時會蓋住觸發鈕。右邊界用扣掉捲軸的視窗寬度夾，頁面有佔寬度的捲軸時，沒固定寬度的面板不會被擠窄。context-menu 模式（attachAtPoint）不追蹤捲動。
- autoCloseOnAction=true（預設）：適合點選即執行的 More 操作選單，點任何選項後自動關閉。放了 [Menu Item](menu-item.md) 的選單只有點到可以用的選項才關，點到分隔線、空白處或停用的選項都不會關。設了 `opensPanel` 的 [Menu Item](menu-item.md) 點了也不會關，選單留著，旁邊打開面板。設了 `keepMenuOpen` 的 [Menu Item](menu-item.md)（載入失敗的「重試」）點了也不會關。面板用另一個 [Action Menu](action-menu.md)、以 `fixedMode` 的固定座標打開時，把打開它的那一項傳給面板的 `ancestorAnchorEl`：點面板裡面不會關掉這個選單，再按一次那一項時，面板也不會先被當成點外面關掉。要再按一次就關掉，那一項的點擊要切換面板開關（開著就關），不能每次都只打開：只打開的話，再按一次面板不會關，還會重新打開一次。
- 直接放在選單外框裡、`variant` 是 ghost 的 [Button](button.md)，滑過、用鍵盤移到、按下的顏色會換成跟 [Menu Item](menu-item.md) 一致，頁面不用另外寫樣式。「直接放」指按鈕是選單外框的直接子元素，中間只隔著條件或迴圈這類不產生元素的寫法也算。按鈕包在頁面自己的區塊裡（例如把 [Action Menu](action-menu.md) 當外框、裡面自己排版的通知面板），算面板內容，顏色跟選單外的按鈕一樣；要讓一排選項照選單的顏色，就不要再包一層。`color` 是 primary 的，滑過、用鍵盤移到是中藍底（`--option/hover`）配白字，按下深一階（`--option/pressed`）。danger 的滑過、用鍵盤移到是紅底（`--option/danger-hover`）配白字，按下深一階（`--option/danger-pressed`）。neutral 是不往前推進的中性動作，維持灰色：滑過、用鍵盤移到是深灰底 #686868（`--button/neutral-darker-hover`）配白字，對比 5.57:1；按下是更深的 #535353（`--button/neutral-darkest-actived`），對比 7.69:1。深色模式這兩個是 #6c7683（4.61:1）和 #4b5461（7.66:1）。有說明的按鈕，說明字平常是 `--text/body`（#686868，深色模式是 #b3bac5），有底色時跟標題一起變白。有底色時按鈕也把 `--text/body`、`--text/title`、`--text/body-light` 三個變數換成白色，按鈕裡透明底的 [Label](label.md) 跟著變白，有自己底色的 [Label](label.md) 維持原本的字色。停用的按鈕不變，外圍的鍵盤焦點框照舊。在 Windows 高對比這類強制色彩模式下，三種都改在裡面畫一圈 2 px 的系統醒目色框。
- autoCloseOnAction=false：適合含輸入欄、多選 chip、套用按鈕的複雜篩選面板，讓使用者操作完再手動關閉
- 不需要在父層自己偵測外部點擊：浮層定位服務以 capture-phase pointerdown 偵測，點到外部時元件送出 closeMenu 事件，父層接這個事件關閉選單

## 對照表

### 視覺規格

| 項目 | 值 |
| --- | --- |
| background | rgba(255,255,255,0.45) + backdrop-filter: blur(15px)。深色模式是不透明的 --surface/panel（#232932）：半透明的底，後面是淺色時字會看不清楚。Angular v0.31.1（含）以前的版本還沒有這個深色樣式 |
| border | 1px solid var(--border/white)（＝#ffffff 純白，非半透明；深色模式是 #323a45） |
| box-shadow | 0 4px 40px -10px rgba(0,0,0,0.28) |
| border-radius / padding | 10px / 選單 5px；面板（`variant` 設 panel）--spacing/sm（12px）。內距算在寬度裡（border-box）：寫了寬度、或停在最窄 200px 時兩種外框一樣寬；跟著內容變寬時，面板比選單寬 14px |
| 寬度 | 最窄 200px，再寬就跟著最寬的一項走，不設上限。[Menu Item](menu-item.md) 的說明一行最多約 16 個字，超過就換行，不會把選單撐寬 |
| z-index / 定位 | 9999 起遞增（浮層定位服務以 inline style 指定，下限 9999、每開一個 portal +1；元件 CSS 的 z-index:1000 被 inline 蓋掉、不生效）/ position:fixed; portal 到 document.body，anchor 追蹤為事件驅動（非 rAF 輪詢） |
| 進出場動畫 | 打開：opacity 0→1 + scale 0.9→1，150ms var(--ease-enter)；關閉：1→0 + 1→0.9，100ms var(--ease-exit)。縮放原點在觸發點那一側，面板翻到上方時跟著翻；減少動態只淡入淡出。規則見動效指南「彈出元件的進出場」 |
| 父層需求 | 無（portal 模式下父層無定位需求） |

### 內容元件規範

| 使用情境 | 元件 | 規格 |
| --- | --- | --- |
| 選單的選項（執行一個動作，或從幾個值裡選一個） | [Menu Item](menu-item.md) | 一般動作不設 selected；單選項選中的設 selected 為 true，其他設 false |
| 危險操作（刪除、封存、撤回已送出的申請） | [Menu Item](menu-item.md) | tone="danger" icon="Trash-Del" |
| 篩選面板的一般操作（清除篩選） | [Button](button.md) | variant="elevated" size="S" |
| 搭配 check-chip 的確認動作 | [Button](button.md) | variant="filled" color="primary" size="S" |
| 多選篩選項目 | [Check Chip](check-chip.md) | theme="transparent-grey" |
