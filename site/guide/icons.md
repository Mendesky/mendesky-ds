# 圖示

這篇說明圖示怎麼用：<ComponentLink id="icon" /> 的寫法、尺寸、顏色、怎麼查名稱，以及要新增圖示時的流程。
第一次放圖示之前讀一次。找不到想要的圖示時，回來看[新增圖示](#新增圖示)。

## 用法

所有圖示都用 <ComponentLink id="icon" />，給 `name` 與 `size`：

::: code-group

```html [Angular]
<app-icon name="DownArrow" size="16"></app-icon>
```

```vue [Vue]
<DsIcon name="DownArrow" size="16" />
```

:::

- `name`：圖示名稱。查法見[查名稱](#查名稱)。
- `size`：顯示尺寸，字串。不給時是 `"24"`。
- 每個圖示都畫在 24×24 的格線上（`viewBox="0 0 24 24"`）。`size` 只決定顯示多大。

## 尺寸

| `size` | 像素 | 適用場景 |
|---|---|---|
| `"12"` | 12px | 卡片內的小圖示、badge |
| `"16"` | 16px | 控制列按鈕、表格操作 |
| `"24"` | 24px | 側欄導覽、一般圖示（預設） |
| `"32"` | 32px | 較大的圖示 |
| `"36"` | 36px | Toast 圖示 |
| `"48"` | 48px | 空狀態插圖 |

`size` 另外接受 `"20"` 與 `"28"`，這兩個是 <ComponentLink id="checkbox" /> 專用。

大小一律用 `size` 控制。不要用 inline style 的 `width`／`height` 或 `font-size`。

::: code-group

```html [Angular]
<!-- ✅ 用 size -->
<app-icon name="DownArrow" size="16"></app-icon>

<!-- ❌ 用 inline style 控制大小 -->
<app-icon name="DownArrow" style="width: 16px; height: 16px"></app-icon>
```

```vue [Vue]
<!-- ✅ 用 size -->
<DsIcon name="DownArrow" size="16" />

<!-- ❌ 用 inline style 控制大小 -->
<DsIcon name="DownArrow" style="width: 16px; height: 16px" />
```

:::

## 顏色

圖示用 `currentColor` 上色，顏色跟著 CSS 的 `color` 走。
在圖示本身或父層設 `color` 即可；顏色用 token。

::: code-group

```html [Angular]
<!-- 設在圖示本身 -->
<app-icon name="Search" size="24" style="color: var(--icon\/body)"></app-icon>
```

```vue [Vue]
<!-- 設在圖示本身 -->
<DsIcon name="Search" size="24" style="color: var(--icon\/body)" />
```

:::

```scss
// 設在父層：裡面的圖示跟著變色
.toolbar {
  color: var(--icon\/body);
}
```

- 圖示放在按鈕或 chip 裡時，會跟著文字色變色。
- 少數圖示帶固定顏色，不會跟著 `color` 變。例如多色品牌 logo `M365Color`，以及右上角帶紅點的 `Alerts`。要放一個會跟著變色、沒有紅點的響鈴（例如導覽列），用 `BellRing`。

圖示專用的顏色 token：

<TokenTable groups="Icon 色" />

## 查名稱

下面是 DS 的全部圖示。輸入名稱可以篩選，點一下圖示會複製名稱。

<IconGallery />

- 名稱要和清單上的寫法完全一樣，大小寫也要相同。
- 名稱不存在時，畫面上什麼都不顯示；開發模式會在 console 印出警告。
- 名稱可能含連字號或是小寫，例如 `Trash-Del`、`Done-OK`、`eye-off`。判定「沒有」之前，用名稱的一部分再篩一次。

## 不要安裝其他圖示庫

不要安裝 Font Awesome、Material Icons 等任何圖示庫。圖示一律用 <ComponentLink id="icon" /> 與 DS 的圖示清單。

## 新增圖示

圖示加在本體 repo（mendesky-ds）的 `src/icons/icons.ts`。本體發新版、框架套件跟著升級後，使用端升級框架套件就能用新名稱。

### 去哪裡找圖示

總覽裡沒有合用的圖示時，照這個順序找：

1. **Figma**：設計稿裡已經畫好的圖示，照下面的步驟從 Figma 複製。
2. **Lucide**（[Lucide 網站](https://lucide.dev/icons/)）：Figma 沒有時先找這裡。Lucide 預設就是 2px 線寬、圓端點，跟 DS 的圖示一樣，線寬不用調。
3. **Heroicons**（[Heroicons 網站](https://heroicons.com/)）：Lucide 也沒有時才用，而且要選 Outline，不要選 Solid。Heroicons outline 的線寬是 1.5px，取來後要把 `stroke-width` 改成 `2`。

不管從哪裡取，都只複製那一個圖示的 SVG，不安裝圖示套件（見[不要安裝其他圖示庫](#不要安裝其他圖示庫)）。從 Lucide、Heroicons 取的圖示要標註授權，做法見[第三方來源要標註授權](#第三方來源要標註授權)。

### 步驟

第 2 步只有 Figma 的圖示要做；Lucide、Heroicons 的圖示在網站上複製 SVG，接著做第 3 步。

第三方圖示做第 3 步時要多一件事：線條屬性有一部分寫在外層的 `<svg>` 上，只取內層的元素會把它們一起丟掉，加進 registry 後就變成實心色塊。

- Lucide：`fill="none"`、`stroke="currentColor"`、`stroke-width`、`stroke-linecap`、`stroke-linejoin` 全都在外層。
- Heroicons：`fill="none"`、`stroke="currentColor"`、`stroke-width` 在外層，`stroke-linecap`、`stroke-linejoin` 已經寫在每個 `path` 上。

把外層的這幾個屬性搬到每個元素上，Heroicons 的 `stroke-width` 同時改成 `2`。`FolderArchive` 是現成的例子。

1. 先在[圖示總覽](#查名稱)確認沒有同樣意思的圖示。
2. 在 Figma 選取圖示，按右鍵，選 Copy/Paste as → Copy as SVG。
3. 只取 `<svg>` 內層的元素（`path`、`circle`、`rect` 等）。
4. 把寫死的顏色換成 `currentColor`，例如 `fill="#7D7D7D"` 改成 `fill="currentColor"`。描邊的 `stroke` 也一樣。
5. 以圖示名稱為 key 加進 registry。名稱對應 Figma 的 `Icons/xxx`（不含 `Icons/`）。
6. 來源不是 24×24 時，用 `transform` 把圖形縮放或置中到 24×24 格線。registry 裡有前例可以參考。

```ts
export const ICON_REGISTRY: Record<string, string> = {
  // ...
  'DownArrow': `<path fill-rule="evenodd" clip-rule="evenodd" d="..." fill="currentColor"/>`,
};
```

### 線條粗細和大小要跟其他圖示一致

DS 的圖示是線條畫法：在 24×24 格線上線寬 2px，端點和轉角都是圓的，裡面不塗實心色塊。側欄一排圖示並在一起時，只要有一個線寬不同、或多了一塊實心，看起來就是亂。

- 從 Figma 複製下來的圖示，線條通常已經轉成填色的外框。量一下外框內外兩條邊的距離，要是 2px。
- 要從第三方補圖示，先找 Lucide。Lucide 預設就是 2px、圓端點，放進來不用調。線條屬性寫在每個元素上，`FolderArchive` 是現成的例子。
- Heroicons outline 的線寬是 1.5px，會比旁邊的圖示細。從 Heroicons 取圖示時，把 `stroke-width` 改成 `2`。

大小也一樣要對齊。之前 `Key` 畫滿整個 24×24，放在側欄就比旁邊的圖示大一號。反過來也會出事：Lucide 0.460.0 的喇叭寬 20px、高只有 15px，沒有超出範圍，放在側欄卻小一截。

### 大小、線寬、留邊的規則

每個圖示都要符合下面四條。數字指畫出來的樣子，也就是連同線寬一起量。

| 項目 | 規則 |
|---|---|
| 置中 | 圖形在 24×24 格子裡置中，誤差 0.5px 以內 |
| 留邊 | 四邊至少空 1px，也就是畫出來不超出中間 22×22；線條中心線留在中間 20×20 |
| 大小 | 最長的一邊 20～22px。圓形大約 22px，正方形的框大約 20px |
| 線寬 | 2px |

這幾類不用撐到 20px，但仍要置中、線寬 2px：

- 箭頭與符號：`DownArrow`、`UpArrow`、`LeftArrow`、`RightArrow`、`Expand`、`Fold`、`ArrowUpRight`、`Enter-Into-Right`、`Plus`、`Minus`、`Cross`、`No-X-Cancel`、`More`、`DragDrop`、`Sort`、`Done-OK`。
  - 其中 `More`（三個實心圓點）與 `Sort`（兩個實心三角形）本來就是實心，只要置中，不看線寬。
- 編輯器工具列的文字符號：`Italic`、`Underline`、`Strikethrough`、`Heading`、`TextColor`、`BulletList`、`OrderedList`、`TableCells`。

`Line` 是 LINE 的對話框標誌，本來就是實心，要符合大小和置中，不看線寬。改色不符合 [LINE 的標誌規範](https://line.me/en/logo)，只用在內部系統。

這幾個不套用規則：

- 品牌 logo：`M365Color`、`M365`。
- 元件專用：`CheckBox`、`CheckedBox`、`CheckBoxOn`、`CheckBoxMixed`、`Round-Circle`、`Round-Circle-Selected`。
- 刻意偏一邊：`Sort-Asc`、`Sort-Desc`（排序箭頭分在上下半）、`Alerts`（紅點在右上）。
- 刻意加粗：`Bold`。

`src/icons/icons.spec.ts` 會把每個圖示畫出來，量置中、留邊、大小與線寬，不符合就失敗。所以新增圖示後先跑 `npm test`，再跟要並排的那幾個圖示擺在一起看一次。測試只量數字，兩個大小都合格的圖示放在一起，仍可能一個看起來比較大。

要新增例外時，同時改 `icons.spec.ts` 的清單和這一節：完全不套用規則的放 `EXEMPT`，不用撐到 20px 的符號放 `GLYPH`，實心、不看線寬的放 `SOLID`。

來源圖示不符合規則時，依情況改：

- 第三方線條圖示（例如 Lucide）：改座標，或在外層包 `<g transform="translate(x y)">` 移到正中間。
- 從 Figma 複製、線條已經轉成填色外框的圖示：外層包 `<g transform="matrix(s 0 0 s x y)">` 縮放並置中。縮小後線條會變細，要在外框加同色描邊補回 2px，例如縮成 0.9 倍時補 `stroke="currentColor" stroke-width="0.22"`。registry 裡 2026-12-01 校正過的圖示都是這樣做的。
- 圖示帶實心色塊，或線條本來就比 2px 粗時，縮放補不回來，要換成線條版。例如 `Crown`、`CustomerDevelopment`、`AddressBook`、`Menu` 已經換成 Lucide。

### 第三方來源要標註授權

取自第三方圖示庫的圖示，依其原授權使用。新增時：

1. 在 registry 的註解寫明來源與授權，例如 `Lucide megaphone, lucide-static 1.80.0, ISC`。
2. 同步更新 repo 根目錄的 `THIRD-PARTY-NOTICES.md`，在表格加上圖示 key、來源與授權。
3. Lucide 的圖示要先查是不是衍生自 Feather：打開 Lucide repo 的 `icons/<名稱>.json`，`contributors` 裡有 Feather 的作者 `colebemis`，就放進「衍生自 Feather」那一列，授權是 MIT。例如 `Person`（user）、`Pulse`（activity）。

目前用到的第三方來源：

| 來源 | 授權 |
|---|---|
| Heroicons v2 outline | MIT |
| Lucide | ISC |
| Lucide 中衍生自 Feather 的圖示 | MIT（Feather） |

## 相關

- <ComponentLink id="icon" />：屬性與範例
- <ComponentLink id="icon-btn" />：純圖示的按鈕
- [色彩與 token](./tokens)
- [元件怎麼選](./choosing-components)
