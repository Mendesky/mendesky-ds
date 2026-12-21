// story-frame-height.mjs 的型別：讓文件網站的 TypeScript（site/.vitepress/theme/index.ts）可以直接 import。

export const STORY_HEIGHT_MESSAGE: 'mendesky-ds:story-height';
export const STORY_HEIGHT_REQUEST: 'mendesky-ds:story-height-request';

/** 框的最大高度（px） */
export const MAX_FRAME_HEIGHT: number;

/** 文件網站裡會跟著內容變高的範例框 */
export const STORY_FRAME_SELECTOR: string;

/** 框要調成的 CSS 高度（px）：回報＋框線，最少 minHeight，最多 MAX_FRAME_HEIGHT */
export function frameHeight(reported: number, minHeight: number, border: number): number;

/** 這則訊息是不是頁面上某個範例框送來的高度 */
export function findReportingFrame<F extends { src: string; contentWindow: unknown }>(
  event: { origin: string; source: unknown; data: unknown },
  frames: Iterable<F>,
): { frame: F; height: number } | null;

/** 請頁面上每個範例框再送一次目前的高度（補問） */
export function requestStoryHeights(frames: Iterable<{ contentWindow: { postMessage(message: unknown, targetOrigin: string): void } | null }>): void;

/** 開始收範例框的高度，並補問一次已經在頁面上的範例框；回傳停止收的函式 */
export function startStoryFrameHeights(win: Window): () => void;
