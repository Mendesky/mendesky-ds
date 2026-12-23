// 元件頁屬性表的型別要在哪裡換行（site/.vitepress/theme/components/ComponentPage.vue）。
// 型別拆成幾段，段與段之間才能換行：「|」的前後、物件型別裡「;」的後面。每一段畫成不換行，型別名稱不會從中間斷開。
// 為什麼要在「;」後面也能換：`EventEmitter<{ contextId: string; optionId: string }>` 這種物件型別只有一段，
// 手機寬度（390px，內容區 342px）放不下，整張表會被撐出內容區（2026-12-22 量全部元件頁時發現）。

/** 把型別拆成可以換行的幾段；用一個空白接回去就是原本的字串 */
export function typeParts(type) {
  return type.split(/ (?=\| )|(?<=\|) |(?<=;) /);
}
