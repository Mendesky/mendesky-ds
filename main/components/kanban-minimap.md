# Kanban Minimap（kanban-minimap）

分組：展示元件

Kanban 欄位縮略導覽。

## 用法

### Angular（v0.31.1）

`app-kanban-minimap`

columns: MinimapColumn[] · boardContainer: HTMLElement

[在範例網站看全部 2 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.31.1/components/?path=/docs/kanban-minimap--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `boardContainer` | `HTMLElement \| null` | `null` | 看板的捲動容器（傳入 ViewChild 的 nativeElement） |
| `columns` | `MinimapColumn[]` | `[]` | 欄位資料，每項含 label、color、cardCount |

#### 程式碼範例

**看板視圖整合**

```html
<!-- 在 kanban 視圖區塊內 -->
<div class="kb-area" #kbArea *ngIf="isKanban">
  <!-- kanban board ... -->
  <app-kanban-minimap
    [boardContainer]="kbAreaRef?.nativeElement"
    [columns]="minimapColumns()"
  ></app-kanban-minimap>
</div>

// TS: minimapColumns
minimapColumns = computed(() =>
  columns().map(col => ({
    label: col.label,
    color: col.dotColor,
    cardCount: col.cards.length,
  }))
);
```

## 注意事項

- 深色模式：外框是 `--border/control`（對頁面 4.04:1），目前看到的範圍是 `--button/action` 的框（6.05:1）。欄和卡片用深灰，只表示位置，不用讀內容。這一頁寫的深色模式樣式，Angular v0.31.1（含）以前的版本還沒有全部做好。
