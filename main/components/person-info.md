# Person Info 人員資訊（person-info）

分組：展示元件

介紹一位同事是誰、在哪個單位、怎麼聯絡：頭像、單位標籤、姓名、職稱和分機。用在個人選單、負責人這類欄位。只要頭像時用 [Avatar](avatar.md)；要從很多人裡選一位時用 [Select](select.md)。

## 部位

1. **頭像**：[Avatar](avatar.md)，44 px。有照片就放照片；沒有照片、照片還在載入或載入失敗時，顯示姓名的最後兩個字，英文姓名顯示字首。
2. **單位標籤**：姓名上面的一排 [Label](label.md)（GreyOutline、XS）。放不下時換到下一行，單一標籤太長時在標籤裡換行。沒有單位時整排不出現。
3. **姓名**：一定會有。太長時換行，不截斷。
4. **職稱和分機**：接在姓名後面。兩個都有時，職稱和分機之間用「・」隔開；姓名後面只留空，沒有「・」。放不下時整段換到姓名下面。
5. **備註**：最下面一行，補充說明，例如代理期間。

## 狀態

| 狀態 | 長怎樣、什麼時候出現 |
| --- | --- |
| 資料齊全 | 單位標籤、姓名、職稱、分機都有，分成上下兩排。 |
| 只有姓名 | 頭像右邊只有姓名一行，跟頭像上下置中。 |

## 可以這樣做、不要這樣做

### 可以這樣做

- 同一個清單裡，每個人都用一樣的單位層級和順序，使用者才能上下比較。（範例：[Angular 版](https://mendesky.github.io/mendesky-ds-angular/v0.32.1/components/iframe.html?id=person-info--list&viewMode=story)）

### 不要這樣做

- 把姓名以外的資料塞進姓名，例如「陳小明（組長）」。職稱有自己的位置，塞進姓名會跟著變粗。
- 用單位標籤表示狀態，例如「請假中」。標籤是單位，臨時的狀況寫在備註。

## 用法

### Angular（v0.32.1）

`app-person-info`

name（必填）· photo · departments: string[] · jobTitle · extension · note

[在範例網站看全部 4 個範例](https://mendesky.github.io/mendesky-ds-angular/v0.32.1/components/?path=/docs/person-info--%E8%AA%AA%E6%98%8E)

#### 屬性

| 名稱 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `name` | `string` |  | 姓名，必填。沒有照片時，頭像用它取字 |
| `photo` | `string` | `''` | 照片網址。沒有、還在載入或載入失敗時，頭像顯示姓名取的字 |
| `departments` | `readonly string[] \| null \| undefined` | `[]` | 單位，從大到小，一個一枚標籤。空字串略過；傳 null 等於沒有 |
| `jobTitle` | `string` | `''` | 職稱。不叫 title，因為瀏覽器會把 title 當成提示框 |
| `extension` | `string` | `''` | 分機號碼。只傳號碼，「分機」由元件加上 |
| `note` | `string` | `''` | 最下面一行的補充說明 |

#### 程式碼範例

**資料齊全**

```html
<app-person-info name="陳安安" [departments]="['台北', '一組']" jobTitle="組長" extension="123"></app-person-info>
```

**好幾個人時用清單**

```html
<ul role="list">
  @for (p of people; track p.id) {
    <li><app-person-info [name]="p.name" [departments]="p.departments" [jobTitle]="p.jobTitle"></app-person-info></li>
  }
</ul>
```

## 無障礙

### 網頁和 APP 都要做到

- **焦點**：拿不到焦點，也不能點。整塊要能點時，外層用連結或清單的一列，而且滑過、按下的底色都要是上面列的淺色底。不要放進 [Button](button.md)。
- **報讀軟體**：依畫面順序念：單位、姓名、職稱、分機、備註。
- **報讀軟體**：頭像不念，因為姓名就在旁邊，念了會重複。

### 網頁專屬

- **ARIA 與 HTML 語意**：頭像外層是 `aria-hidden="true"`，其他都是普通文字，沒有 `role`。
- **ARIA 與 HTML 語意**：列出好幾個人時，外層自己用清單（`ul`、`li`），報讀軟體才會說有幾位。

## 注意事項

- 只有姓名是必填。沒有的資料不要傳，那一段會直接省略，不留空位，也不要自己填「無」或「-」。
- 分機只傳號碼，「分機」兩個字由元件加上，例如傳「123」會顯示「分機 123」。
- 單位標籤照傳進來的順序排，從大到小放，例如先放分公司、再放組別。要顯示簡稱還是全名，由使用端決定。
- 行高和字重沒有對應的 token，直接寫數值：文字的行高 1.35，頭像裡的字行高 1；姓名的字重是 500，其他是 400。
- **注意**：只放在頁面底、卡片底這類淺色底上（深色模式是對應的深底），也就是 `--surface/page`、`--surface/card`、`--surface/panel`、`--surface/subtle`、`--surface/strong`、`--surface/selected`。字的顏色是固定的，不跟著外層變。放進按鈕，滑過變成深色底時會看不清楚。

## 對照表

### 文字

| 部位 | 字級 | 顏色 | 對白底 |
| --- | --- | --- | --- |
| 姓名 | `--font-size/md` 14 px，中粗 | `--text/title` #1c1c2e | 16.73 |
| 職稱、分機、備註 | `--font-size/sm` 12 px | `--text/body` #686868 | 5.57 |
| 單位標籤 | `--font-size/md` 14 px，由人員資訊固定，不跟著外層 | `--text/body` #686868 | 5.57 |
| 頭像的字 | 兩個字 `--font-size/lg` 16 px；一個字（例如 Alex 的 A）`--font-size/xl` 20 px | 白字，底色 `--color/softblue/85` #2e7f8b | 白字對底色 4.64 |

### 距離

| 位置 | 值 |
| --- | --- |
| 頭像和右邊的文字 | `--spacing/sm` 12 px |
| 標籤和標籤、標籤和姓名、姓名和備註 | `--spacing/xxs` 4 px |
| 姓名和職稱 | `--spacing/xs` 8 px |
