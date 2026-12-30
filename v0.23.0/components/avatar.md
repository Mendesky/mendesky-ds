# Avatar（avatar）

分組：展示元件

用戶頭像、個人資料。可點擊（例如右上角打開個人面板）時 clickable 設為 true 並給 ariaLabel，直接監聽本元件的 click 事件。

## 部位

1. **圓形外框**：頭像本身，直徑等於 `size`：28、36、44、56、64、96、128、240 px。可點擊時外框是按鈕。
2. **照片**：照片頭像（Thumb）才有，填滿整個圓、裁成圓形。有給名字時疊在文字上面，載完前看不到。
3. **文字**：文字頭像（Text），以及照片頭像的照片不在時才有。藍綠底（--color-avatar-text-default，指到 Color/SoftBlue/85 #2e7f8b）白字，對比 4.64:1，取哪幾個字見注意事項。兩個字時改用兩個字的字級，四個角都要在圓裡；有的尺寸比一個字小，有的一樣或比較大，見「文字的字級」表。
4. **圖示**：圖示頭像（Icon）才有，灰底（#939393）白色 [Icon](icon.md)，大小跟著 `size`。

## 狀態

| 狀態 | 長怎樣、什麼時候出現 |
| --- | --- |
| 平常 | 照片、文字或圖示填滿整個圓。 |
| 照片載入中、沒有照片、照片載入失敗 | 照片頭像有給名字時顯示文字，跟文字頭像一樣。照片載完才換成照片。 |
| 滑過 | 可點擊時才有。照片放大 1.2 倍（圓的大小不變，超出的部分裁掉）。文字頭像的底色蓋上一層 30% 的黑色，字畫在黑色層上面、維持白色：色盤 8 色、沒有對應色的灰和預設色共 10 色，滑過時白字 7.81:1 以上（疊色公式算的下限；ng 的 check-avatar 在瀏覽器實量 7.94～11.59）。圖示頭像的底色變深成 #686868 再蓋上 30% 的黑色，圖示一樣畫在黑色層上面、維持白色。 |
| 按下 | 可點擊時才有。外框加 1 px 淺灰（#e7e7e7）邊。 |
| 鍵盤焦點 | 可點擊時才有。用鍵盤移到頭像上，外面出現 2 px 主色（#3a9ccd）焦點框，跟頭像隔 2 px。 |

## 可以這樣做、不要這樣做

### 可以這樣做

- 顯示同事、客戶這類人名時用 `lastTwo`：中文名的最後兩個字比第一個字（多半是姓）更認得出是誰。
- 照片頭像一起給完整名字：照片還沒載完或載不到時會顯示名字，不會是破圖。
- 依人給不同底色時，用公開的工具函式 `getAvatarColorByUserId(userId)` 取色，傳給 `bgColor`：同一個人每次拿到同一色（`--color-avatar-1`～`8`），沒有 id 時拿到 `AVATAR_COLOR_FALLBACK`（`--color-avatar-fallback`）。不要自己寫死色碼，換版時才會跟著新色盤。

### 不要這樣做

- 自己先把名字切成一兩個字再傳進來。這樣 `lastTwo` 去括號、英文名取字首的規則用不到，報讀軟體也只念得出切過的字。傳完整名字，讓頭像自己取字。公開的工具函式 `getInitialFromName` 也是先把名字切成第一個字，是給還沒改用 `textMode` 的舊寫法；新寫法不要先用它切，把完整名字直接傳給 `text`。
- 為了擠進兩個字，自己把字級調大。表裡兩個字的字級是四個角都在圓裡的大小，調大了字的角會被圓切掉。

## 用法

### Angular（v0.28.1）

`app-avatar`

propClass: Text|Thumb|Icon · [size]: 28|36|44|56|64|96|128|240 · src text textMode: 'first'|'lastTwo' iconName [clickable] ariaLabel

[在範例網站看全部 12 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.28.1/components/?path=/docs/avatar--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `propClass` | `'Text' \| 'Thumb' \| 'Icon'` |  | 文字（依 textMode 取字）/ 照片 / icon 符號 |
| `size` | `number` |  | 28 \| 36 \| 44 \| 56 \| 64 \| 96 \| 128 \| 240（px） |
| `text` | `string` |  | 完整名字，依 textMode 取字顯示；用「+」開頭（例如「+3」）整段顯示。Thumb 也可以給：沒有 src、照片還在載入或載入失敗時改顯示文字 |
| `textMode` | `'first' \| 'lastTwo'` | `'first'` | 取哪幾個字。'first' 第一個字；'lastTwo' 最後兩個字：先去掉括號和括號裡的字（半形、全形的 ()（）【】[]［］〔〕都算），去掉後沒剩字就改用括號裡的字（(外部) → 外部）；有英文單字時只看英文單字，取第一個和最後一個的字首、大寫，中文字不取（Alex Chen、嘉威 Annie Chen → AC，Annie 陳 → A）；沒有英文單字時去掉空白、取最後兩個字 |
| `src` | `string` |  | Thumb 模式：照片網址。有給 text 時，照片載完前先顯示文字，載入失敗就一直顯示文字 |
| `iconName` | `string` |  | Icon 模式：icon 名稱 |
| `clickable` | `boolean` | `false` | 可點擊：根元素改為 <button>（鍵盤可聚焦、Enter／空白鍵觸發、鍵盤聚焦時顯示主色外框），含 hover／press 效果。點擊綁在外層 (click) 即可（v0.1.8 起） |
| `ariaLabel` | `string` | `''` | 給報讀軟體的名稱；未提供時用 text。可點擊時是按鈕的名稱；不可點擊時，lastTwo 的文字頭像和有給 text 的照片頭像用它當頭像的名稱；其他不可點擊的頭像不用它，照片頭像只給 ariaLabel、沒給 text 時報讀念不到名稱 |
| `bgColor` | `string` | `''` | 自訂背景色（Text／Icon 模式，以及 Thumb 改顯示文字時）；有值時覆蓋預設底色（Text 預設 --color-avatar-text-default #2E7F8B）。依人選色用本體 @mendesky/ds 的 getAvatarColorByUserId(userId)（回傳 --color-avatar-1～8；沒有 id 時回傳 AVATAR_COLOR_FALLBACK，即 --color-avatar-fallback），配白字都過 4.5:1 |

#### 程式碼範例

**各模式用法**

```html
<app-avatar propClass="Text"  [size]="96" text="陳安安"></app-avatar>
<app-avatar propClass="Thumb" [size]="44" src="..." [clickable]="true" ariaLabel="個人面板" (click)="open()"></app-avatar>
<app-avatar propClass="Icon"  [size]="36" iconName="User"></app-avatar>
```

**取最後兩個字、照片退回文字**

```html
<app-avatar propClass="Text"  [size]="44" text="陳安安" textMode="lastTwo"></app-avatar>
<app-avatar propClass="Thumb" [size]="44" [src]="photoUrl" text="陳安安" textMode="lastTwo"></app-avatar>
```

#### Angular 注意事項

- 可點擊頭像寫 [clickable]="true" 並給 ariaLabel，點擊綁在 <app-avatar> 外層的 (click)，例如 <app-avatar [clickable]="true" ariaLabel="個人面板" (click)="open()">。

## 無障礙

### 網頁和 APP 都要做到

- **鍵盤**：可點擊時按 Enter 或空白鍵，跟點一下一樣。
- **焦點**：可點擊時，按 Tab 會停在頭像上；不可點擊時不會停。
- **報讀軟體**：可點擊時念成按鈕，名稱是 `ariaLabel`；沒設就念完整名字（`text`）。
- **報讀軟體**：不可點擊時，`lastTwo` 的文字頭像和有給名字的照片頭像念成圖片，名稱是完整名字（有設 `ariaLabel` 就念它），畫面上的字不念。只念畫面上的兩個字（例如「安安」），聽不出是誰。
- **報讀軟體**：不可點擊、`first` 的文字頭像維持原樣，念畫面上的那個字。
- **報讀軟體**：頭像旁邊已經寫著名字時，報讀軟體會念兩次名字。
- **動態**：滑過時照片放大、文字和圖示頭像變暗，都有很短的動畫（0.2 秒以內）。使用者在系統裡開了「減少動態」時，直接變成滑過的樣子，不播動畫。

### 網頁專屬

- **ARIA 與 HTML 語意**：可點擊時是原生 `<button type="button">`，名稱放在 `aria-label`。
- **ARIA 與 HTML 語意**：不可點擊時念完整名字的頭像，外框加 `role="img"` 和 `aria-label`，畫面上的字加 `aria-hidden="true"`。照片的 `alt` 一律是空字串，名稱由外框提供。照片頭像沒給名字（`text`）時外框沒有名稱，只設 `ariaLabel` 也一樣，報讀念不到，跟改之前相同。

## 注意事項

- 可點擊頭像不要再外包 div 或自己加 role="button"／tabindex：clickable 設為 true 就是原生按鈕。
- 文字取哪幾個字由 `textMode` 決定。`first`（預設）取第一個字。`lastTwo` 依序這樣取：（1）先去掉括號和括號裡的字，半形、全形的 ()（）【】[]［］〔〕都算，例如「陳安安【台北】」先變成「陳安安」。去掉後沒剩任何字時，改用括號裡的字，例如「(外部)」顯示「外部」。（2）剩下的名字裡有英文單字時，只看英文單字，取第一個和最後一個英文單字的字首、大寫，中文字不取：Alex Chen、嘉威 Annie Chen 都顯示 AC；只有一個英文單字就只取一個字首，Alex、Annie 陳、陳 Annie 都顯示 A。（3）沒有英文單字時，去掉空白、取最後兩個字，例如「陳安安（部門）」顯示「安安」；名字只有一個字就只顯示一個字。用「+」開頭的字（溢出計數，例如「+3」）兩種模式都整段顯示。
- 名字前面要不要帶單位簡稱這類業務內容，由使用端決定傳進來的名字；頭像只照上面的規則取字。
- 照片頭像有給名字（`text`）時，照片不在就改顯示文字：沒有照片網址、照片還在載入、照片載入失敗，都顯示依 `textMode` 取的字。照片載完才換成照片；照片和文字是同一個圓、同一個大小，換的時候不會跳。沒給名字時維持原樣，照片載入失敗會是破圖，所以照片頭像要一起給名字。

## 對照表

### 文字的字級

| 尺寸（px） | 一個字 | 兩個字 |
| --- | --- | --- |
| 28 | 跟著外層的字級 | 11 px |
| 36 | 16 px | 13 px |
| 44 | 20 px | 16 px |
| 56 | 20 px | 21 px |
| 64 | 24 px | 24 px |
| 96 | 36 px | 36 px |
| 128 | 50 px | 48 px |
| 240 | 75 px | 90 px |
