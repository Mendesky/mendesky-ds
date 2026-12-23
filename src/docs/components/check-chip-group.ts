import type { ComponentSpec } from '../component-spec.js';

export const checkChipGroupSpec: ComponentSpec = {
  id: 'check-chip-group',
  name: 'Check Chip Group',
  group: '互動元件',
  when: '把一組可複選的 #check-chip 包成一組：整組只佔一個 Tab 停點，用方向鍵在標籤之間移動。標籤有好幾個、或後面接 #inline-add 新增自訂項時用。意思各自獨立的開關（例如同意條款、通知開關）不要包，各自放。',
  notes: [
    '群組只管鍵盤與名稱。每個標籤的勾選照舊各自綁值，群組不持有勾選狀態。',
    '放在 #field 裡時，群組自動用欄位標題當名稱。不在欄位裡要設 `ariaLabel`；設了 `ariaLabel` 就以它為準。',
    'Tab 停點一開始是第一個可用的標籤。使用者用方向鍵移到、或點到哪個標籤，之後 Tab 回到這組就停在那個。那個標籤被移除或停用時，改停第一個可用的。',
    '停用的標籤，方向鍵會跳過。整組都停用時，Tab 直接跳過這組。',
    '標籤增減（例如用 #inline-add 新增一項）時，新標籤馬上可以用方向鍵到，Tab 停點數不變。',
    '群組裡的其他內容（例如 #inline-add）不參與方向鍵，維持自己的 Tab 停點。焦點在它們上面時，方向鍵照原本的作用，例如在新增的輸入框裡移動游標。',
    '只認直接寫在群組裡的標籤（包在迴圈或條件判斷裡也算）。用自己的包裝元件再轉放進來的標籤不算。',
    {
      type: 'warn',
      content: '焦點停在某個標籤上時，不要把整組改成停用（例如操作中途切成唯讀）。那個標籤停用後焦點會掉到頁面最外層，用鍵盤的人得從頭找。唯讀要在打開畫面時就決定。',
    },
    'Safari 預設的 Tab 只停在輸入框和設了 tabindex 的元素，一般按鈕會跳過；按 Option+Tab 才每個都停。沒包群組的標籤，Safari 一般 Tab 一個都不停。包進群組後，停點那個標籤設了 tabindex，Safari 一般 Tab 會在每組停一次。',
    '群組後面的 #inline-add 新增鈕沒有 tabindex，Safari 一般 Tab 照樣跳過，要按 Option+Tab 才到得了。',
    'Safari 用滑鼠點標籤時，標籤會拿到焦點。接著按方向鍵可以直接在組內移動，移過去的標籤照常畫焦點框。',
  ],
  anatomy: [
    { name: '勾選標籤', description: '一個以上的 #check-chip，依序排開，放不下就換行，間距 8 px，垂直置中。群組本身不畫外框、不加底色。' },
    { name: '其他內容', description: '選填。例如接在最後的 #inline-add，排在標籤後面，不參與方向鍵。' },
  ],
  states: [
    { name: '一般', description: '整組一個 Tab 停點，方向鍵在可用的標籤之間移動。' },
    { name: '部分停用', description: '停用的標籤方向鍵跳過；Tab 停點不會落在停用的標籤上。' },
    { name: '全部停用', description: '整組不佔 Tab 停點，方向鍵沒有作用。' },
  ],
  a11y: {
    keyboard: [
      'Tab 移進這組時，停在上次停的標籤；第一次是第一個可用的標籤。',
      '→ 或 ↓ 到下一個標籤，← 或 ↑ 到上一個；到最後一個再按會回到第一個，反過來也是。',
      'Home 到第一個可用的標籤，End 到最後一個。',
      '空白鍵或 Enter 切換選取，跟單獨的 #check-chip 一樣。',
      '再按 Tab 離開這組，到下一個元素（例如 #inline-add 的新增鈕；Safari 一般 Tab 會跳過新增鈕，見上方說明）；Shift+Tab 回來時停在剛才那個標籤。',
    ],
    focus: ['沿用 #check-chip 的焦點框。群組本身不畫焦點框。', '用方向鍵移到的標籤一定畫焦點框，先用滑鼠點過標籤也一樣。'],
    screenReader: ['移進這組時先念群組名稱（欄位標題或 `ariaLabel`），再念標籤的文字與是否已選。'],
    aria: [
      '群組 `role="group"`。在 #field 裡時用 `aria-labelledby` 指向欄位標題；設了 `ariaLabel` 時改輸出 `aria-label`。',
      'Tab 停點以外的可用標籤設 `tabindex="-1"`；停點那個設 `tabindex="0"`。',
    ],
  },
  dos: [
    { text: '一組可複選的標籤後面接新增項目，包進群組。用鍵盤的人進來只按一次 Tab，用方向鍵挑。', story: 'with-inline-add' },
  ],
  donts: [
    { text: '把意思不同的開關（例如同意條款、通知開關）包成一組。使用者會以為是同一組選項，而且要用方向鍵才找得到後面那個開關。' },
  ],
};
