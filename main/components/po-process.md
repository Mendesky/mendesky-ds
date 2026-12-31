# Po Process（po-process）

分組：展示元件

採購/流程節點狀態顯示。

## 用法

### Angular（v0.31.1）

`app-po-process`

status: Running|Success|Error|Congratulation · message

[在範例網站看全部 5 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.31.1/components/?path=/docs/po-process--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `status` | `PoProcessStatus` | `'Running'` | Running \| Success \| Error \| Congratulation |
| `message` | `string` | `''` | 狀態文字；空字串時顯示各狀態的預設文字 |

## 注意事項

- 採購訂單流程元件，顯示 PO 審核狀態步驟條。Props 與狀態定義待業務確認後補充。
- 深色模式：處理中是 `--surface/card` 底配 `--text/body` 字（8.48:1）；成功、失敗的綠底、紅底白字跟淺色一樣。這一頁寫的深色模式樣式，Angular v0.31.1（含）以前的版本還沒有全部做好。
