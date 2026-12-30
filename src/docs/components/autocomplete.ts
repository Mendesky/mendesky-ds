import type { ComponentSpec } from '../component-spec.js';

export const autocompleteSpec: ComponentSpec = {
  id: 'autocomplete',
  name: 'Autocomplete',
  group: '表單元件',
  when: '搜尋後動態篩選選項的輸入框。',
  notes: [
    '下拉清單和選項的底是 `--surface/panel`（淺灰，深色模式是 #232932），選項平常是灰字。滑過或用方向鍵移到的選項變成中藍底（`--option/hover`）配白字，按下時深一階（`--option/pressed`），跟 #menu-item、#select 的選項和 #result-list 的列同一組顏色。',
    '已經選的值顯示成輸入框裡的標籤，下拉清單不會再列出來，所以清單裡沒有「目前的值」的樣子。這點跟 #select 不同。',
    '選項名稱太長時換行，不會用刪節號切掉。',
    '在 Windows 高對比這類強制色彩模式下，底色會被系統換掉，滑過、移到、按下的選項改在裡面畫一圈 2 px 的系統醒目色框。選項換色有 0.15 秒的過渡，使用者在系統裡開了「減少動態」就直接換色。',
  ],
  customTables: [],
};
