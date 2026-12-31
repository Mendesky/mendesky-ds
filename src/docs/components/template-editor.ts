import type { ComponentSpec } from '../component-spec.js';

export const templateEditorSpec: ComponentSpec = {
  id: 'template-editor',
  name: 'Template Editor',
  group: '表單元件',
  when: '含範本變數的可編輯文字欄位（如信件內容、備註）。與 #textarea 功能相似但支援 inline badge。',
  notes: [
    '%key% 標記渲染為藍色圓角 badge（background: rgba(58,156,205,0.1)；深色模式是 `--surface/selected` 底配 `--text/link` 字，8.12:1），contenteditable="false" 讓 badge 成原子元素（整刪不能部分編輯）',
    'variableDefs 中有 options 的變數渲染為 .tpl--select chip（右側顯示下拉 caret），點擊展開 #action-menu；切換後以 atomic replace 更新該 chip textContent，不影響旁邊的純文字，並 emit optionSelect 事件',
    '使用者刪除 badge 後轉為普通文字，失去自動同步效果',
    '打 %% 觸發 inline autocomplete：游標旁彈出 template-var-panel，可打中文/英文過濾、↑↓ 移動、Enter/點擊 選取插入 chip（ⓘ 面板亦保留）；打字輸入已知 %Key% 也會即時轉 chip',
    '插入 chip 以明確 Range 插入「chip + 後置 text node」，確保末尾 contenteditable=false chip 之後有游標落點（勿用 execCommand insertHTML，末尾會卡游標）',
    'variables 變更時只更新 span.textContent，不重建 innerHTML（保留游標位置）',
    'paste 事件攔截，只貼純文字防 XSS',
    '支援 Enter 斷行（white-space: pre-wrap）',
    '變數清單與分組由使用端定義：變數面板的分組標題與順序、兩層選擇器的文字，都由使用端在 app 層設定一次',
    '深色模式：框線、底、佔位字跟 #textarea 相同；變數面板是 `--surface/panel` 底，搜尋欄輸入中跟 #input 一樣，外面一圈焦點框。這一頁寫的深色模式樣式，Angular v0.31.1（含）以前的版本還沒有全部做好。',
    '變數面板的鍵盤焦點：開面板的圓鈕、搜尋欄、選項都有圓角的焦點框。用 ↑↓ 選到的選項也是同樣的框，4px 圓角，畫在選項裡面。選項在淺色模式用深一階的藍（calmblue/70 #2980ab）：在選到時的淺藍底 #e7f3f9 上 3.90:1，一般的焦點框藍 #3a9ccd 只有 2.73:1；深色模式用一般的焦點框藍。Angular v0.32.0（含）以前，圓鈕是瀏覽器內建的外框，搜尋欄只有框線變色，選項是直角。',
  ],
  customTables: [],
};
