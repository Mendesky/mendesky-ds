// 範例框跟著內容變高：文件網站把範例網站（Storybook）的單一範例嵌在框（iframe.ds-story）裡。
// 框原本是固定高度，內容高過框就被切掉；範例網站會量出內容的高度，用 postMessage 告訴外面的頁面，
// 這裡收到後把送訊息的那一個框調成那個高度。範例網站那一邊在 mendesky-ds-angular 的 scripts/story-height.mjs。
//
// 訊息格式（兩個 repo 共用，改了要兩邊一起改）：
//   { type: 'mendesky-ds:story-height', id: '<範例代號，例如 button--default>', height: <內容高度，px> }
//
// 收訊息時三件事都要對才調整：
//   1. 訊息的 origin 等於那個框網址的 origin（框的網址來自 site/frameworks.json 的範例網站網址）
//   2. 訊息的發送者正好是頁面上那一個範例框的視窗：上線時文件網站和範例網站同在 mendesky.github.io，
//      同網域的其他頁面也是這個 origin，只看 origin 擋不住
//   3. 格式對：類型名稱正確，高度是有限的正數
// 收不到訊息（舊版範例網站、Vue 版範例網站、範例載入失敗）就維持框原本的高度。
//
// 補問：範例可能比這裡先載入完、先送了高度，那時還沒有人在收，那一則就掉了（範例只在高度改變時才送）。
// 所以開始收時，對頁面上每個範例框問一次：{ type: 'mendesky-ds:story-height-request' }，範例會再送一次目前的高度。
// 詢問沒有任何資料，送給任何 origin（'*'）：還沒載入完的框，視窗還是 about:blank，指定 origin 會在主控台報錯；
// 那些框載入完會自己送，不需要問。範例那邊只回應 window.parent 送來、格式正確的詢問，回覆也只送給 window.parent。
// 框的高度跟著回報變：內容變矮時框也跟著變矮，但不會比框的 height 屬性矮（height 屬性是最小值；
// 沒寫 height 屬性的框沒有最小值，所以範例框一律要寫 height）。最高 MAX_FRAME_HEIGHT，再高就在框裡捲動。
//
// 這支檔案不依賴 Node，文件網站的瀏覽器端（site/.vitepress/theme/index.ts）直接用；測試在 story-frame-height.test.mjs。

export const STORY_HEIGHT_MESSAGE = 'mendesky-ds:story-height';
export const STORY_HEIGHT_REQUEST = 'mendesky-ds:story-height-request';

/** 框的最大高度（px）。萬一某支範例的高度跟著框高走，每次回報都更高，到這裡就停 */
export const MAX_FRAME_HEIGHT = 1000;

/** 文件網站裡會跟著內容變高的範例框 */
export const STORY_FRAME_SELECTOR = 'iframe.ds-story';

/**
 * 框要調成的 CSS 高度（px）：回報的內容高度加上框線，最少 minHeight（框原本的高度），最多 MAX_FRAME_HEIGHT。
 * minHeight 比上限還高時照 minHeight，不縮。
 */
export function frameHeight(reported, minHeight, border) {
  return Math.max(minHeight, Math.min(MAX_FRAME_HEIGHT, Math.ceil(reported + border)));
}

/** 網址的 origin；不是正確的網址就回傳 null */
function originOf(src) {
  try {
    return new URL(src).origin;
  } catch {
    return null;
  }
}

/**
 * 這則訊息是不是頁面上某個範例框送來的高度。是的話回傳 { frame, height }，不是回傳 null。
 * event：message 事件（用到 origin、source、data）；frames：頁面上的範例框（用到 src、contentWindow）。
 */
export function findReportingFrame(event, frames) {
  const data = event.data;
  if (!data || typeof data !== 'object' || data.type !== STORY_HEIGHT_MESSAGE) return null;
  const height = data.height;
  if (typeof height !== 'number' || !Number.isFinite(height) || height <= 0) return null;
  for (const frame of frames) {
    if (frame.contentWindow !== event.source) continue;
    return originOf(frame.src) === event.origin ? { frame, height } : null;
  }
  return null;
}

/** 請頁面上每個範例框再送一次目前的高度（補問）。frames：用到 contentWindow */
export function requestStoryHeights(frames) {
  for (const frame of frames) frame.contentWindow?.postMessage({ type: STORY_HEIGHT_REQUEST }, '*');
}

/**
 * 開始收範例框的高度，並補問一次已經在頁面上的範例框；回傳停止收的函式。
 * 框原本的 height 屬性是最小值；調整時改框的 style.height，height 屬性不動。
 */
export function startStoryFrameHeights(win) {
  const onMessage = (event) => {
    const found = findReportingFrame(event, win.document.querySelectorAll(STORY_FRAME_SELECTOR));
    if (!found) return;
    const { frame, height } = found;
    const style = win.getComputedStyle(frame);
    // 框線算在高度裡（border-box）時，要把上下框線加回去，內容才放得下
    const border = style.boxSizing === 'border-box' ? (parseFloat(style.borderTopWidth) || 0) + (parseFloat(style.borderBottomWidth) || 0) : 0;
    const minHeight = Number(frame.getAttribute('height')) || 0;
    frame.style.height = `${frameHeight(height, minHeight, border)}px`;
  };
  win.addEventListener('message', onMessage);
  requestStoryHeights(win.document.querySelectorAll(STORY_FRAME_SELECTOR));
  return () => win.removeEventListener('message', onMessage);
}
