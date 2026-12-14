export const actionMenuSpec = {
    id: 'action-menu',
    name: 'Action Menu',
    group: '展示元件',
    when: '右鍵或 More 按鈕展開的浮層，有兩種用法。當選單用時，每一項都放 #menu-item。放了 #menu-item 才是選單：報讀軟體會念出「選單」和 `ariaLabel` 設的名稱，鍵盤與焦點也改照選單的規則走，規則寫在下面的無障礙說明。當篩選面板這類一般浮層用時，裡面放 #button、#check-chip、輸入框，鍵盤與焦點照一般浮層的規則走（見下方無障礙說明），不會被念成選單。兩種都不要自己手刻 `<button>`、`<div>` 當選項。選項要等資料回來才知道有哪些時（例如要先查使用者的權限），設 `loading`：選單先打開、顯示骨架列，內容回來再換上 #menu-item；載入中的外框也算選單。',
    notes: [
        '（2026-08-13 使用者拍板）卡片底色與邊框以實作為準：底色 rgba(255,255,255,0.45)（不是 0.72）、邊框用 --border/white 純白（不是 0.85 半透明）。已寫進上方視覺規格表，勿再視為漂移回報。',
        '（2026-04 更新，2026-12 修訂）元件自動 portal 到 document.body，父層不再需要 position:relative。使用 position:fixed 定位，解決 transform/overflow:hidden 容器裁切問題。anchor 追蹤由浮層定位服務以事件驅動完成（document capture-phase scroll、window resize、trigger 和面板自己的 ResizeObserver、visualViewport 變化），非 rAF 輪詢；rAF 用於 attach 後的初始定位與同幀節流，載入完成的高度補間（0.3 秒）期間也每一幀重算一次。面板自己變了大小、觸發鈕沒動時（內容晚到、篩選後變矮），留在現在開的那一側，這一側放不下、另一側放得下才換到另一側，不會在觸發鈕上下來回跳；上下兩側都放不下時留在這一側、夾在視窗內，這時會蓋住觸發鈕。右邊界用扣掉捲軸的視窗寬度夾，頁面有佔寬度的捲軸時，沒固定寬度的面板不會被擠窄。context-menu 模式（attachAtPoint）不追蹤捲動。',
        'autoCloseOnAction=true（預設）：適合點選即執行的 More 操作選單，點任何選項後自動關閉。放了 #menu-item 的選單只有點到可以用的選項才關，點到分隔線、空白處或停用的選項都不會關。設了 `opensPanel` 的 #menu-item 點了也不會關，選單留著，旁邊打開面板。設了 `keepMenuOpen` 的 #menu-item（載入失敗的「重試」）點了也不會關。面板用另一個 #action-menu、以 `fixedMode` 的固定座標打開時，把打開它的那一項傳給面板的 `ancestorAnchorEl`：點面板裡面不會關掉這個選單，再按一次那一項時，面板也不會先被當成點外面關掉。要再按一次就關掉，那一項的點擊要切換面板開關（開著就關），不能每次都只打開：只打開的話，再按一次面板不會關，還會重新打開一次。',
        '放在裡面、`variant` 是 ghost 的 #button，滑過、用鍵盤移到、按下的顏色會換成跟 #menu-item 一致，頁面不用另外寫樣式；同一顆按鈕放在 #action-menu 外面時不受影響。`color` 是 primary 的，滑過、用鍵盤移到是中藍底（`--option/hover`）配白字，按下深一階（`--option/pressed`）。danger 的滑過、用鍵盤移到是紅底（`--option/danger-hover`）配白字，按下深一階（`--option/danger-pressed`）。neutral 是不往前推進的中性動作，維持灰色：滑過、用鍵盤移到是深灰底 #686868（`--button/neutral-darker-hover`）配白字，對比 5.57:1；按下是更深的 #535353（`--button/neutral-darkest-actived`），對比 7.69:1。有說明的按鈕，說明字平常是 `--text/body`（#686868），有底色時跟標題一起變白。停用的按鈕不變，外圍的鍵盤焦點框照舊。在 Windows 高對比這類強制色彩模式下，三種都改在裡面畫一圈 2 px 的系統醒目色框。',
        'autoCloseOnAction=false：適合含輸入欄、多選 chip、套用按鈕的複雜篩選面板，讓使用者操作完再手動關閉',
        '不需要在父層自己偵測外部點擊：浮層定位服務以 capture-phase pointerdown 偵測，點到外部時元件送出 closeMenu 事件，父層接這個事件關閉選單',
    ],
    anatomy: [
        { name: '外框', description: '半透明的白底加模糊、白色細框、圓角與陰影，數值見下面的視覺規格表；最窄 200 px。打開時搬到頁面最外層，貼在錨點下方 6 px。錨點是包著它的那一層元素，設了 `anchorEl` 就改貼它。`align` 決定跟錨點左緣對齊（預設）、右緣對齊或置中。' },
        { name: '內容', description: '放進來的 #menu-item，或 #button、#check-chip 這類一般元件。#button 和 #check-chip 在裡面一律撐滿外框的寬，文字靠左。' },
        { name: '補充說明面板', description: '#menu-item 設了 `details` 才有，畫在選單旁邊，規則見 #menu-item。' },
    ],
    states: [
        { name: '打開', description: '從錨點那一側放大淡入，0.15 秒。系統開了「減少動態」只淡入。' },
        { name: '關閉', description: '縮回錨點那一側再消失，0.1 秒。縮回的時候點不到、報讀軟體也讀不到，底下的按鈕照常點得到。縮回要使用端另外設定才會播，見動效指南「彈出元件的進出場」；沒設定時關閉直接消失。' },
        { name: '載入中', description: '`loading` 為 true：外框照常打開，裡面是 `loadingRows` 條骨架列。一列骨架約等於一個單行選項（32 px），帶說明的選項算 2 列，分隔線不用算。上下方向先用骨架的高度決定。強制色彩模式下骨架畫成系統灰的實心條。' },
        { name: '內容回來', description: '`loading` 變回 false：高度從骨架補間到內容，0.3 秒、--ease-enter，選項淡入 0.15 秒；減少動態時直接換上。內容比骨架矮就留在原本那一側；比骨架高、那一側放不下、另一側放得下，就換到另一側，不會蓋住觸發鈕；上下兩側都放不下時會夾在視窗內、蓋住觸發鈕：減少動態時留在原本那一側；有補間時每一幀都用當下的高度重新判斷，另一側的空間比這一側大的話，高度長到這一側放不下、另一側還放得下時會先換過去，最後停在那一側夾住，補間途中方向會跳一次。`loading` 設回 false 的同一次畫面更新，要放進至少一項 #menu-item：沒放的話外框就不是選單了，沒有角色、也不再接得住焦點，焦點沒有選項可以移過去。' },
        { name: '載入失敗', description: '只放一項「重試」，說明寫「可用操作載入失敗」，並設 #menu-item 的 `keepMenuOpen`：按了選單不關，使用端把 `loading` 設回 true，選單回到骨架。' },
    ],
    dos: [
        { text: '篩選面板這類裡面有輸入框、要按「套用」才算數的浮層，把 `autoCloseOnAction` 設成 false。預設點裡面任何地方都會關掉，使用者勾到一半面板就不見了。' },
    ],
    donts: [
        { text: '選單沒設 `ariaLabel`。報讀軟體念得出這是一個選單，卻不知道是什麼選單。' },
        { text: '要做成選單，卻把 #menu-item 包在自己寫的元件裡再放進來。包起來的項目不算進選單：外框不是選單，項目變回一般的按鈕，報讀軟體不會念成選單項目。' },
        { text: '把選單放在比按鈕寬的外層裡，又沒設 `anchorEl`。選單貼的是那一層，不是按鈕，按鈕在右邊時選單會出現在左邊。' },
        { text: '載入失敗的「重試」沒設 #menu-item 的 `keepMenuOpen`。點了選項預設會關選單，使用者按了重試，選單就不見了，看不到重新載入的結果。' },
    ],
    a11y: {
        keyboard: [
            '放了 #menu-item 的選單：上下方向鍵只在選單項目之間移動，停用的項目也停得到；在最後一項按下會回到第一項，在第一項按上會跳到最後一項。Home、End 分別跳到第一項、最後一項。',
            '放了 #menu-item 的選單：Enter 或空白鍵執行目前這一項。按住不放也只執行一次：放開之前的連發不會讓打開選單的按鈕再打開選單，也不會按到接著拿到焦點的按鈕（例如選的那一項打開的對話框裡的按鈕）。Esc 關閉選單，焦點回到打開選單的按鈕。Tab 也會關閉選單，焦點接著移到打開選單那顆按鈕的下一個元素。',
            '放了 #menu-item 的選單：焦點在設了 `opensPanel` 的項目上時，按右方向鍵跟按 Enter 一樣，打開旁邊的面板。面板已經開著時，按右方向鍵把焦點移進面板，面板不會被關掉；這要面板用 `fixedMode` 加固定座標打開、把 `ancestorAnchorEl` 設成這一項，而且面板裡已經有可以操作的東西，不然沒有反應。項目停用時也沒有反應。其他項目按左右方向鍵都沒有作用。',
            '沒放 #menu-item 的浮層（篩選面板、選項還是 #button 的選單）：上下方向鍵在可以按的按鈕之間移動，焦點在輸入框、多行輸入框、可編輯區裡時，方向鍵照常移動游標，Enter、空白鍵也照常輸入；焦點在 #select、#date-picker 這類自己處理方向鍵或 Enter 的欄位上時，這些鍵交給欄位（例如打開它的下拉），浮層不動；Enter 或空白鍵觸發目前這一項，按住不放也只觸發一次：用鍵盤快捷鍵打開浮層時按著沒放，連發不會按到浮層裡的第一項，放開之前的連發也不會按到接著拿到焦點的按鈕；Esc 關閉，焦點還給打開前有焦點的元素。按住 Esc 不放也只關這一層：拿它當 #menu-item 旁邊的面板時，連發不會接著關掉選單。在輸入框裡用輸入法選字時按 Esc 是取消選字，浮層不關，這個 Esc 也不會傳到外層（外層的對話框不會跟著關）。Tab 不會關閉浮層，Home、End 也沒有特別的作用。',
        ],
        focus: [
            '沒放 #menu-item 的浮層，打開時焦點移到第一顆按鈕；裡面沒有按鈕時，移到第一個欄位或連結，包含 #select、#date-picker、#upload-dropzone 這類用 tabindex 做成的欄位。Tab 停不到的元素（例如 #number-input 的增減鈕）、原生停用或看不到的元素都不算；#button 的「停用但可點」Tab 停得到，算。內容還在載入、只有骨架時，等內容出來再移，不限時間；在這之前焦點被移到別處（例如使用者回到選單換了一項）就不移。`autoFocusFirst` 設成 false 時不移，由呼叫端自己帶進去，例如錨點是輸入框、打開後還要繼續打字的時候。',
            '放了 #menu-item 的選單，打開時焦點停在 `selected` 為 true 的那一項；沒有選中項才停在第一項。`autoFocusFirst` 設成 false 時一樣不移，由呼叫端自己帶進去。',
            '放了 #menu-item 的選單，選完一項或點外面空白處關掉之後，焦點回到打開選單的按鈕。要是焦點已經被別的東西拿走，例如選的那一項打開了對話框，就不會把焦點搶回來。點外面時按到的是別的按鈕、連結、輸入框這類可以操作的元素，也當成使用者換去操作那個東西，焦點交給瀏覽器處理，不拉回打開選單的按鈕。選單是被這樣一個元素的動作關掉的也一樣，例如同一排工具列裡另一個選單的按鈕，打開它的時候把這個選單關掉；按的是打開這個選單的那顆按鈕本身時，焦點照樣回到它。點到對話框卡片這類外框裡的空白處，就算瀏覽器把焦點給了外框，也當成點空白處，焦點照樣還給打開選單的按鈕。按下去那一刻焦點本來就不在選單裡時也一樣不拉回，例如 `autoFocusFirst` 設成 false、焦點一直留在錨點的輸入框。打開選單的是輸入框時，點外面關掉一律不把焦點還給它：使用者是點走了，游標不該跳回輸入框，一拿到焦點就打開的下拉也不會被重新打開；按 Esc 關掉時照樣還。',
            '放了 #menu-item 的選單開著時，項目全被拿掉（例如清單重新載入後變成空的），外框就不再是選單、接不住焦點，焦點還給打開選單的按鈕。`loading` 為 true 時例外：外框還是選單，焦點補回外框，等內容回來再移進去。',
            '`loading` 為 true 時打開的選單，焦點先停在外框，報讀軟體念出選單名稱，Esc 照樣關得掉。內容回來後焦點移到 `selected` 為 true 的那一項，沒有就第一項；載入中焦點已經被移到選單外就不搶。按了設 `keepMenuOpen` 的「重試」、選單回到載入中時也一樣。',
            '點外面關掉、把焦點還給打開選單的按鈕時，頁面不會跟著捲動，按鈕已經捲出畫面也不會被捲回來。Esc、Tab 或選完一項關掉時，頁面照常捲到看得到那顆按鈕，用鍵盤的人才知道焦點在哪。',
            '焦點要還給哪顆按鈕，先認跟選單放在同一個外層元素裡、aria-haspopup 是 menu 或 true，而且選單開著時標著 aria-expanded="true" 的那顆；打開對話框、清單的按鈕（aria-haspopup 是 dialog、listbox 等）不算。有另外指定錨點元素（`anchorEl`）時，改認錨點元素本身和它裡面，錨點元素本身就是這種按鈕時直接用它。同時有好幾顆標著 aria-expanded="true" 時（例如同一個外層裡另一個選單也開著），取打開前有焦點的那顆；打開前的焦點不在其中任何一顆上，就不從裡面挑。只有一顆標著、但打開前的焦點在外層裡別的地方時，也不認它：例如上一層的浮層一直開著，打開浮層的按鈕（aria-haspopup 是 menu）一直標著，這個選單是從浮層裡的元素打開的。焦點停在包著那顆標著的按鈕的外框上，不算別的地方：只開一個選單時，Safari 點觸發鈕，焦點會停在這種外框上（例如加了 tabindex="-1" 的 role="gridcell" 格子）。這一條要打開前的焦點落在打開選單的元素上才認得出來，也就是用 Chrome 滑鼠點、用鍵盤打開，或點的是 tabindex="0" 這類 Safari 也會給焦點的元素。Safari 用滑鼠點、iPhone 用手指點原生按鈕時，按鈕拿不到焦點，這一條認不出來，焦點可能跳到打開浮層的按鈕。所以打開選單的按鈕一定要照規格設 aria-expanded：設了就有兩顆標著，照前面好幾顆標著的規則挑，不會還到打開浮層的按鈕。這樣認出來的按鈕優先於打開選單前有焦點的元素：Safari 用滑鼠點按鈕時按鈕不會取得焦點，焦點會落到外面那層點得到焦點的元素（例如 tabindex="-1" 的對話框卡片），打開前有焦點的可能是那一層。認不出來時，才把焦點還給打開前有焦點的元素；Safari 用滑鼠點按鈕、打開前沒有元素有焦點時，焦點就不還。沒有一顆標著 aria-expanded="true" 時不猜，外層裡只有一顆 aria-haspopup 是 menu 的按鈕也一樣：用鍵盤快捷鍵、右鍵打開的選單，那顆按鈕可能跟它無關。用 Chrome 滑鼠點、或用鍵盤打開時，打開前焦點就在按鈕上，漏設 aria-expanded 看不出來，要用 Safari 滑鼠點來驗。',
            '放了 #menu-item 的選單，點到分隔線或空白處時不會關閉，焦點留在選單外框上，方向鍵照樣能用。外框接得住焦點，但不在 Tab 順序裡。',
        ],
        screenReader: [
            '放了 #menu-item 的選單，或 `loading` 為 true 的選單，報讀軟體會念出「選單」和它的名稱。名稱來自 `ariaLabel`，用畫面上看得到的字，例如「排序」「每頁顯示筆數」。載入中名稱後面加「，載入中」，外框也標 aria-busy="true"，骨架列不念；沒設 `ariaLabel` 時載入中念「載入中」。',
            '沒放 #menu-item、也不在載入中的浮層不會被念成選單：元件不會幫外框加角色，`ariaLabel` 也不會輸出，報讀軟體照裡面每個元件自己的角色念。這種浮層要名稱時，例如拿它當 #menu-item 旁邊的面板，外框直接寫 role="dialog" 和 aria-label 屬性，元件不會拿掉它們。這種面板設了 `loading` 也一樣：載入中保留使用端寫的 role 和 aria-label，報讀軟體照樣念成對話框，只另外標 aria-busy="true"；載入完 role、aria-label 都還在。外框同時設了 `ariaLabel` 的話，載入中名稱是「{ariaLabel}，載入中」，載入完才還原成使用端寫的 aria-label。',
            '打開選單的按鈕要讓報讀軟體知道它會打開選單、選單現在開著沒有。用 #button 或 #icon-btn 當觸發鈕時，設 `ariaHaspopup` 和 `ariaExpanded`。',
        ],
        aria: [
            '放了 #menu-item 或 `loading` 為 true 時，外框是 role="menu"，`ariaLabel` 輸出成 aria-label，外框也加上 tabindex="-1"；載入中另外加 aria-busy="true"。兩者都不是時元件不會加這些；使用端自己寫在外框上的 role、aria-label 屬性照樣保留。使用端自己寫了 role 的外框（例如旁邊面板的 role="dialog"）：沒放 #menu-item、只是在載入中時，保留使用端的 role 和 aria-label（設了 `ariaLabel` 時，載入中名稱一樣換成「{ariaLabel}，載入中」，載入完還原），只加 aria-busy="true" 和 tabindex="-1"；載入完 tabindex 還原成使用端原本的值，原本沒寫就拿掉。',
            '選單裡的分隔線要標 role="separator"。',
            '打開選單的按鈕標 aria-haspopup="menu"，再用 aria-expanded 跟著選單開關變。',
        ],
    },
    customTables: [
        {
            title: '視覺規格',
            columns: [
                '項目',
                '值',
            ],
            rows: [
                [
                    'background',
                    'rgba(255,255,255,0.45) + backdrop-filter: blur(15px)',
                ],
                [
                    'border',
                    '1px solid var(--border/white)（＝#ffffff 純白，非半透明）',
                ],
                [
                    'box-shadow',
                    '0 4px 40px -10px rgba(0,0,0,0.28)',
                ],
                [
                    'border-radius / padding',
                    '10px / 5px',
                ],
                [
                    '寬度',
                    '最窄 200px，再寬就跟著最寬的一項走，不設上限。#menu-item 的說明一行最多約 16 個字，超過就換行，不會把選單撐寬',
                ],
                [
                    'z-index / 定位',
                    '9999 起遞增（浮層定位服務以 inline style 指定，下限 9999、每開一個 portal +1；元件 CSS 的 z-index:1000 被 inline 蓋掉、不生效）/ position:fixed; portal 到 document.body，anchor 追蹤為事件驅動（非 rAF 輪詢）',
                ],
                [
                    '進出場動畫',
                    '打開：opacity 0→1 + scale 0.9→1，150ms var(--ease-enter)；關閉：1→0 + 1→0.9，100ms var(--ease-exit)。縮放原點在觸發點那一側，面板翻到上方時跟著翻；減少動態只淡入淡出。規則見動效指南「彈出元件的進出場」',
                ],
                [
                    '父層需求',
                    '無（portal 模式下父層無定位需求）',
                ],
            ],
        },
        {
            title: '內容元件規範',
            columns: [
                '使用情境',
                '元件',
                '規格',
            ],
            rows: [
                [
                    '選單的選項（執行一個動作，或從幾個值裡選一個）',
                    '#menu-item',
                    '一般動作不設 selected；單選項選中的設 selected 為 true，其他設 false',
                ],
                [
                    '危險操作（刪除、封存、撤回已送出的申請）',
                    '#menu-item',
                    'tone="danger" icon="Trash-Del"',
                ],
                [
                    '篩選面板的一般操作（清除篩選）',
                    '#button',
                    'variant="elevated" size="S"',
                ],
                [
                    '搭配 check-chip 的確認動作',
                    '#button',
                    'variant="filled" color="primary" size="S"',
                ],
                [
                    '多選篩選項目',
                    '#check-chip',
                    'theme="transparent-grey"',
                ],
            ],
        },
    ],
};
