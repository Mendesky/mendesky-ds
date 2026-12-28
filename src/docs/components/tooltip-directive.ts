import type { ComponentSpec } from '../component-spec.js';

export const tooltipDirectiveSpec: ComponentSpec = {
  id: 'tooltip-directive',
  name: 'Tooltip Directive (Portal)',
  group: '浮層元件',
  when: '替代 #tooltips 元件的 portal 版本。hover/focus 時自動顯示 tooltip，portal 到 body 避免容器裁切。',
  notes: [
    '動態建立 tooltip 浮層元素，portal 到 document.body，position:fixed',
    '顯示延遲 300ms（mouseenter/focus 觸發），mouseleave/blur 立即隱藏；例外是因為焦點出現的提示，焦點還在時滑鼠經過再移開不隱藏，失焦才隱藏（WCAG 1.4.13 持續）。可以設成只有最後一次操作是鍵盤時，拿到焦點才顯示：滑鼠點開選單後程式把焦點放上去、滑鼠點過之後程式移焦點都不顯示，要滑過才出現（2026-12-16 起，停用原因用這個）。觸發元素是外框、真正拿焦點的是裡面的按鈕時，可以設成外框裡面的元素拿到焦點也算，焦點在外框裡面移動不算離開，移到外框外面才收起（2026-12-28 起，#icon-btn 用這個）。也可以設成按下觸發元素（點擊；觸發元素是按鈕、或裡面有按鈕時，在按鈕上按 Enter、空白鍵也算）時收起因為焦點出現的提示，焦點留著，要離開再回來才會再出現，收起後字變了照焦點顯示新的字；滑過出現的不收（2026-12-28 起，#icon-btn 用這個，按下去打開的浮層沒搬焦點時提示才不會浮在上面）',
    '觸發元素捲出可視範圍時自動隱藏 tooltip',
    '只在文字被截斷時顯示的用法，「有沒有被截斷」預設量觸發元素本身有沒有溢出。使用端自己把字裁好才放進畫面時（例如 #select 的 `truncate` 設成 middle，畫面上已經是「開頭…結尾」，元素不會溢出），可以改由使用端告訴它有沒有被截斷；這時觸發元素能不能用 Tab 停到也由使用端決定。使用端要自己接 Esc 時，可以查提示現在開著、而且看得到沒有（觸控裝置藏起來、捲出可捲動區塊被藏起來的不算）：例如 #select 的選取框，提示看得到時第一次 Esc 只關提示（2026-12-22 起，看得到的條件 2026-12-23 起）。滑過的範圍預設是觸發元素本身，可以改成外層一整塊：例如 #select 的選項滑過整列、選取框滑過整格（含箭頭與留白）就顯示（2026-12-23 起）',
    '觸控裝置（手機、平板這類沒有滑鼠的裝置）上不顯示，tooltip 浮層的外層元素設為 `display:none !important`。判斷看的是有沒有滑鼠（`(hover: none) and (pointer: coarse)`），不是視窗寬度：電腦把視窗拉窄照樣顯示，iPad 不論直放橫放都不顯示。這個條件跟 mendesky-web 判斷觸控裝置的方式一樣。2026-11-04 起改成這樣，之前是寬度小於 1024px 就隱藏。只靠 tooltip 傳達的資訊，在觸控裝置上要另外找地方放。例外：停用的原因（#button、#menu-item 的 `disabledReason`）在觸控裝置點一下就顯示，點別的地方或 4 秒後收起（2026-12-16 起）',
    '寫測試量 tooltip 尺寸時，要另外檢查寬度大於 0。tooltip 被藏起來時量到的是 0，「寬度 ≤ N」這類斷言會恆真、測試假綠',
    '#icon-btn 已內建本 tooltip 支援（透過 tooltip、tooltipPos 屬性），disabled 狀態下 tooltip 仍正常顯示（綁在 wrapper div 上）。用鍵盤移到裡面的按鈕上也會出現（2026-12-28 起）',
    '長內容：`.tooltip__text` 預設只有 `white-space: pre-line`（讓呼叫端字串裡的 `\\n` 保留，多行 tooltip 如 #button 的 disabledMessage 靠它），**沒有 max-width**——一個 90 字的無空白 ASCII 檔名實測會撐到 1735px。長字串請開啟換行選項（2026-10-13 加回，選用、不改預設）：加上 `.tooltip__text--wrap`（`max-width:520px` + `overflow-wrap:anywhere`）',
  ],
  customTables: [],
};
