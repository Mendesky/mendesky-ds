import type { ComponentSpec } from '../component-spec.js';

export const modalCloseBtnSpec: ComponentSpec = {
  id: 'modal-close-btn',
  name: 'Modal Close Button',
  group: '浮層元件',
  when: '所有 modal / dialog 的關閉 X 鈕。放進各 modal 自己的 header，關閉決策交 parent。禁止自刻 X button 或散用 #icon-btn 當關閉鈕。',
  notes: [
    {
      type: 'info',
      content: '搭配 #modal-shell 的 canDismiss（設為「沒有未儲存的變更」）：backdrop 受 dirty gate，X 鈕走 closeClick。X/ESC 行為分層（小 modal 直接關 / 大 wizard 二次確認）見 pattern modal.dismissal。',
    },
    {
      type: 'info',
      content: '放在 #modal-shell 裡時，外殼設了 busy（送出中）就自動鎖住：點擊、Enter、空白鍵都不送出 closeClick，外觀跟一般停用一樣。用 aria-disabled 不用原生停用，焦點在 X 上時留著、不會掉出對話框。從外層轉放進來的 X 接不上，見下一則。',
    },
    {
      type: 'warning',
      content: 'X 接的是「寫這顆 X 的那份 template」裡最近的 #modal-shell，不是畫面上包住它的那一個。直接寫在外殼裡、或寫在放進去的子元件自己的 template 裡，都會跟著鎖，不用另外設停用。有兩種寫法接不上，不會鎖、也沒有警告：X 寫在外殼外面的範本裡，再轉放進外殼；或是包了一層元件，把使用端給的內容（含 X）轉放進它自己的外殼（外面若還有別的對話框，X 反而跟著外面那個鎖）。各框架的寫法見元件頁的框架分頁。這兩種情況要自己擋。外殼送出中時，卡片裡每一顆 X 都會鎖，包含不是用來關這個外殼的。',
    },
  ],
};
