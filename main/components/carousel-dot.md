# Carousel Dot（carousel-dot）

分組：互動元件

圖片輪播指示、kanban 分頁點。多步驟 wizard 請改用 [Stepper](stepper.md)。

## 用法

### Angular（v0.31.1）

`app-carousel-dot`

variant: Dot|Line|Text · [active] text · (dotClick)

[在範例網站看全部 7 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.31.1/components/?path=/docs/carousel-dot--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `variant` | `'Dot' \| 'Line'` | `'Dot'` | 基礎形狀 |
| `active` | `boolean` | `false` | 選中狀態（深藍膠囊） |
| `text` | `string` | `''` | 有值時啟用 hover 展開文字行為 |
| `(dotClick)` | `EventEmitter<void>` |  | 點擊時觸發 |

#### 程式碼範例

**Dot，無文字**

```html
<app-carousel-dot [active]="i === currentIndex" (dotClick)="currentIndex = i"></app-carousel-dot>
```

**Line，無文字**

```html
<app-carousel-dot variant="Line" [active]="i === currentIndex" (dotClick)="currentIndex = i"></app-carousel-dot>
```

**Dot + text（hover 展開膠囊）**

```html
<app-carousel-dot
  [text]="col.label"
  [active]="i === currentIndex"
  (dotClick)="currentIndex = i"
></app-carousel-dot>
```

## 注意事項

- 用鍵盤移到圓點上時，點擊區裡面出現藍色焦點框，全圓角，跟圓點的形狀一致；畫在裡面，圓點貼著視窗的邊時才不會被切掉。用滑鼠點的不出現。圓點常放在淺灰底上，淺色模式用深一階的藍（calmblue/70 #2980ab）：對白 4.40:1、對 #F1F3F5 3.96:1；深色模式用一般的焦點框藍 #4fbaef。Angular v0.31.1（含）以前是瀏覽器內建的方形外框。
