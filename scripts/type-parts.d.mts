// type-parts.mjs 的型別：讓文件網站的 Vue 元件（ComponentPage.vue）可以直接 import。

/** 把型別拆成可以換行的幾段（「|」前面，「|」跟著後面的成員；「;」後面）；用一個空白接回去就是原本的字串 */
export function typeParts(type: string): string[];
