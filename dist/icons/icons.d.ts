/**
 * Icon Registry
 * 每個 icon 儲存完整 inner SVG 內容（path / circle / rect 等元素）。
 * 所有填色已替換為 fill="currentColor"，使顏色可由父層 CSS color 屬性控制。
 *
 * 新增 icon 步驟：
 * 1. 在 Figma 中選取 icon → 右鍵 → Copy/Paste as → Copy as SVG
 * 2. 取出 <svg> 內層的 path/circle/rect 等元素
 * 3. 將 fill="#xxxxxx" 全部替換為 fill="currentColor"
 * 4. 以 icon 名稱（對應 Figma 的 Icons/xxx）為 key 新增至此 registry
 *
 * 大小、線寬、留邊的規則見 site/guide/icons.md「線條粗細和大小要跟其他圖示一致」，icons.spec.ts 會檢查。
 * 2026-12-01 全面校正：外層包 <g transform="matrix(s 0 0 s x y)"> 的圖示，是把原圖縮放、置中到規則範圍；
 * 線寬跟著補回 2px（描邊改 stroke-width，填色外框加同色描邊）。原本的 path 沒有改。
 */
export declare const ICON_REGISTRY: Record<string, string>;
