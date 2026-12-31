export const inlineConfirmSpec = {
    id: 'inline-confirm',
    name: 'Inline Confirm',
    group: '互動元件',
    when: '前提依賴型確認（contextualInline）：父層需要使用者在主操作前先勾選「已確認 XXX」。對應 ds-patterns action.precondition-acknowledge.scenarios[0]。',
    notes: [
        {
            type: 'info',
            content: '元件不控制外部主按鈕 disabled，消費者自行把主按鈕的 disabled 設為「還沒勾選」（confirmed 為 false 時停用）',
        },
        {
            type: 'info',
            content: 'bullets 以放入自訂內容的方式提供，支援超連結 / `<strong>` / #label 等 rich markup',
        },
        {
            type: 'warn',
            content: '父層職責：離開頁面再回來必須把 confirmed 重設為 false，清空 stale state；元件不自動重置',
        },
        {
            type: 'info',
            content: '深色模式：勾選後是 `--button/action-fill`（#287ea9）底白字，滑過加一圈 1px 白線；淺色模式是整體壓暗 8%。「（選填）」用 `--text/body-light`，勾選後是全白，不變淡。這一頁寫的深色模式樣式，Angular v0.31.1（含）以前的版本還沒有全部做好。',
        },
        {
            type: 'info',
            content: '**鍵盤焦點**：確認列外圍一圈 2px 的藍色焦點框，距離 2px；用滑鼠點不會出現。淺色模式是深一階的藍（calmblue/70 #2980ab）：對白 4.40:1、對頁面底 #eef1f5 3.89:1；深色模式用一般的焦點框藍 #4fbaef。放在淺灰底 #f1f3f5 上是 3.96:1。Angular v0.32.0（含）以前是淺藍 #79d1fc，對白只有 1.70:1。',
        },
    ],
    customTables: [
        {
            title: 'requirement 使用情境',
            columns: [
                'requirement',
                '視覺',
                '主按鈕',
                '適用場景',
            ],
            rows: [
                [
                    'required',
                    '`--surface/subtle` 底（淡灰，深色模式是 #262d37）+ Alert-Info icon（圓圈裡一個驚嘆號）+ label 加重',
                    '還沒勾選時 disabled',
                    '阻塞型前提：發布前確認已審核、匯入前確認格式、同意條款後才能繼續',
                ],
                [
                    'optional',
                    '透明底 + 細邊框 + 「（選填）」suffix',
                    '常 enabled',
                    '複核式提醒：送出前逐項 review、風險提示',
                ],
            ],
        },
    ],
};
