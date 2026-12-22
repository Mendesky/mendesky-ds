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
      content: '放在 #modal-shell 裡時，外殼設了 busy（送出中）就自動鎖住：點擊、Enter、空白鍵都不送出 closeClick，外觀跟一般停用一樣。用 aria-disabled 不用原生停用，焦點在 X 上時留著、不會掉出對話框。不用另外設 X 的停用。',
    },
  ],
};
