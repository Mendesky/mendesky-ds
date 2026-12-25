// 動效規範（正本）。
// tiers 只定義「時長分級」，不提供 CSS utility class：時長直接寫毫秒值，
// 緩動一律用 easing 的 var(--ease-enter) / var(--ease-exit) token。
// 原有的 cssClass 欄位從未被任何一方使用，2026-08-14 拍板移除；要新增便利 class 需先重新立契約。
import type { MotionDoc } from '../foundation-doc.js';

export const DS_MOTION: MotionDoc = {
  tiers: [
    {
      name: 'Micro',
      duration: '150ms',
      desc: 'hover · focus · toggle · checkbox · icon 旋轉 · 彈出元件打開（關閉 100ms）',
      examples: [
        'button hover',
        'checkbox check',
        'icon spin',
        'focus ring',
        'dropdown open',
      ],
    },
    {
      name: 'Component',
      duration: '300ms',
      desc: '原子元件：toast · tooltip · 小 modal',
      examples: [
        'toast appear',
        'tooltip show',
        'small modal',
      ],
    },
    {
      name: 'Panel',
      duration: '450ms',
      desc: '面板元件：drawer · sidebar · 大型 modal',
      examples: [
        'drawer slide',
        'sidebar expand',
        'large modal',
      ],
    },
    {
      name: 'Page',
      duration: '600ms',
      desc: '頁面轉場 · onboarding · 複雜多步驟動畫',
      examples: [
        'page transition',
        'onboarding flow',
        'multi-step wizard',
      ],
    },
  ],
  easing: {
    enter: {
      name: 'Enter（減速進場）',
      value: 'cubic-bezier(0.215, 0.61, 0.355, 1)',
      token: 'var(--ease-enter)',
      desc: '元素進場與大小／位置位移時，起步略緩、收尾平滑停下（easeOutCubic），比舊 (0,0,0.2,1) 起步更柔，layout 位移更不生硬',
    },
    exit: {
      name: 'Exit（加速離場）',
      value: 'cubic-bezier(0.4, 0, 1, 1)',
      token: 'var(--ease-exit)',
      desc: '元素離場時從緩慢開始到快速消失，感覺「果斷離開」',
    },
  },
  rule: 'Enter 動畫用 enter easing；Exit 動畫用 exit easing。Micro tier 兩者皆可用 ease-out。一律以 token var(--ease-enter)/var(--ease-exit) 套用（定義於 styles/core.scss :root），禁止硬寫 cubic-bezier 數值；size/位置 transition 一律帶 var(--ease-enter)。漸變不用 linear：有時長的 transition、animation 一律用上面兩個 token；linear 只留給即時跟著使用者操作的動畫（例如跟著游標、跟著捲動位置）。例外：會一直重複播放的動畫（骨架閃光、不確定進度條、空狀態放大鏡擺動、載入中轉圈這類）不受上面兩個 token 的限制，曲線依動畫選：轉圈用 linear，來回擺動、掃過用 ease-in-out 這類兩頭都慢下來的曲線。原因是兩個 token 都只在一頭慢下來，重複播放時每一輪結尾會頓一下，再跳回起點。項目加入、移除或寬度會變時，用真的版面做漸變（300ms、var(--ease-enter)），不用瀏覽器的 View Transitions：它拿新舊兩張畫面互相淡化，寬度一變就會疊影、閃一下。換位置（拖曳放下、選單移動）、自己佔一列的項目加入或移除也一樣不用 View Transitions。使用者設了「減少動態」時，加入、移除、換位置都不播漸變，直接換成新版面。',
};
