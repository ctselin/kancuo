// 菜鳥建築師：猜業主風格的資料。改完請跑 node ../check.js
(function (root) {
  const TOPICS = {
    color: ['顏色', '色', '白', '黑', '木頭色', '深', '淺'],
    material: ['材料', '材質', '石', '木', '磚', '水泥', '金屬', '地板', '牆'],
    money: ['預算', '錢', '多少', '貴'],
    family: ['家人', '誰住', '幾個人', '小孩', '老婆', '老公', '寵物', '貓', '狗', '一起住', '家裡有'],
    hobby: ['興趣', '嗜好', '平常', '假日', '工作', '職業', '在家做', '休閒', '收藏'],
    travel: ['旅行', '旅遊', '出國', '去過', '國家', '玩', '度假'],
    hate: ['討厭', '不喜歡', '不要', '不想', '受不了', '害怕', '最怕'],
    tidy: ['收納', '打掃', '東西多', '整理', '雜物', '乾淨'],
    light: ['燈', '光', '亮', '暗', '窗'],
    furniture: ['家具', '沙發', '椅', '桌', '床', '櫃'],
    shape: ['線條', '造型', '形狀', '圓', '直', '拱', '裝飾', '花紋', '簡單', '複雜'],
    ref: ['參考', '照片', '圖片', '店', '餐廳', '電影', '飯店', '看過', '網紅', '朋友家', '咖啡'],
    feel: ['感覺', '氣氛', '氛圍', '風格', '想要', '喜歡', '期待', '理想', '形容']
  };

  const SAMPLES = [
    { id: 'concrete', name: '清水模牆' }, { id: 'oak', name: '淺色木地板' }, { id: 'pipe', name: '外露管線' },
    { id: 'molding', name: '白色線板' }, { id: 'terrazzo', name: '磨石子' }, { id: 'arch', name: '圓拱門' },
    { id: 'rattan', name: '藤編椅' }, { id: 'plaster', name: '手抹灰泥牆' }, { id: 'flat', name: '無把手白櫃' },
    { id: 'gold', name: '金色水晶燈' }
  ];

  const STYLES = [
    { id: 'minimal', name: '現代極簡' }, { id: 'nordic', name: '北歐風' }, { id: 'wabi', name: '侘寂風' },
    { id: 'industrial', name: '工業風' }, { id: 'classic', name: '新古典' }, { id: 'med', name: '地中海' },
    { id: 'taiwan', name: '台式復古' }, { id: 'tropic', name: '南洋度假' }, { id: 'country', name: '美式鄉村' }
  ];

  const CLIENTS = [
    {
      id: 's1', style: 'wabi', who: '周董', house: '45 坪，自己住', title: '要很貴，但看起來很破',
      open: '我要那種…很貴，可是看起來像沒裝潢的感覺。你懂吧？不懂沒關係，你先畫。',
      a: {
        color: '土的顏色。不是髒，是土。這兩個不一樣，你要分清楚。',
        material: '要粗粗的，摸得到手的痕跡。太平整就像醫院。',
        money: '預算不是問題。但是客人來要覺得我沒花錢。',
        family: '我一個人住，加一顆石頭。石頭有名字，叫阿靜。',
        hobby: '喝茶。看牆壁。',
        travel: '京都。我對著一間破茶室坐了三小時，導遊差點報警。',
        hate: '亮亮的東西我都不要。金色的拿來，我就走。',
        tidy: '東西很少。一個破碗，一根樹枝，沒了。',
        light: '暗一點，光從旁邊慢慢進來就好。',
        furniture: '矮矮的，舊木頭，有裂縫更好。裂縫不要補。',
        shape: '不要太直，也不要太圓。要像自然長出來的。',
        ref: '我傳過照片給你啊，就一面空牆那張。不是沒拍到東西，那就是重點。',
        feel: '安靜。時間經過的感覺。'
      },
      r: {
        plaster: '（摸了五分鐘）…就是這個。不要跟我講話。', concrete: '方向可以，可是太冷，太工整了。',
        gold: '你是不是不尊重我？', flat: '太新了，像剛拆封。', oak: '太年輕了。有沒有老一點的木頭？',
        pipe: '破是破，但是這個太吵了。', rattan: '嗯，自然的東西，還可以。'
      },
      no: { minimal: '太乾淨了，沒有歲月。', industrial: '破得太用力了，我要安靜的破。', nordic: '這是給年輕夫妻的吧？' },
      hint: '不完美、舊的、安靜的，還有京都茶室。日文有個詞專門講這種美。',
      why: '粗糙的手工牆、老木頭、昏暗的光，還有「裂縫不要補」。他欣賞的是不完美和時間的痕跡。'
    },
    {
      id: 's2', style: 'classic', who: '黃董娘', house: '60 坪，大樓', title: '低調，像皇宮那種低調',
      open: '我這個人很簡單，很低調的。就像皇宮那種低調，你隨便弄就好。',
      a: {
        color: '白色跟金色。金色一點點就好，每個地方都一點點。',
        material: '大理石啊，不然客人踩什麼？',
        money: '錢要花在看得到的地方。看不到的管子，隨便啦。',
        family: '我跟先生，還有一隻貴賓狗，牠有自己的房間。',
        hobby: '請姊妹來喝下午茶，然後讓她們嫉妒。',
        travel: '凡爾賽宮！我一進去就覺得，我上輩子住過這裡。',
        hate: '不要水泥牆！我又不是沒錢做完。',
        tidy: '杯子要展示出來，全部，三百個。',
        light: '燈要會閃，一串一串垂下來的。',
        furniture: '椅子腳要彎彎的，椅背要有釦子。',
        shape: '左右要對稱，牆上要有一框一框的線。雕花不用太多，我很低調。',
        ref: '就婚宴會館啊，可是要比它更像家。',
        feel: '優雅。人家一進門會先安靜三秒的那種。'
      },
      r: {
        gold: '哎唷這個好！低調！有沒有大三倍的？', molding: '對對對，牆壁就是要穿衣服。',
        concrete: '你們工地還沒做完喔？', pipe: '我先生開工廠的，我不要回家又看到工廠。',
        flat: '把手呢？金色的把手呢？', arch: '不錯，可是有沒有再華麗一點點？'
      },
      no: { country: '有點像，可是這個比較像農場，我要的是宮殿。', minimal: '東西呢？被偷了喔？', med: '拱門可以，但我不是要去海邊。' },
      hint: '對稱、線板、彎腳椅、水晶燈。她嘴上說低調，每一樣卻都來自歐洲宮殿。',
      why: '她要宮殿的線板、對稱和彎腳椅，但雕花少一點，這就是簡化過的古典。水晶燈是她自己加碼的，「低調」兩個字可以忽略。'
    },
    {
      id: 's3', style: 'industrial', who: '阿凱', house: '25 坪，挑高', title: '做一半就停，謝謝',
      open: '建築師，我想要裝潢做到一半就停下來的感覺。這樣是不是可以打對折？',
      a: {
        color: '黑、灰、鐵鏽色。粉紅色出現我就報警。',
        material: '鐵、紅磚、水泥，越硬越好。我老婆說像停車場，我說謝謝。',
        money: '既然沒做完，應該比較便宜吧？…比較貴？為什麼！',
        family: '我、老婆，還有一台重機。重機要停客廳。',
        hobby: '修重機、手沖咖啡。',
        travel: '紐約，我朋友住在舊工廠改的房子，超帥。',
        hate: '不要天花板！把管子遮起來是在怕什麼？',
        tidy: '工具全部掛牆上，那就是裝飾。',
        light: '燈泡要看得到裡面那條絲，黃黃的。',
        furniture: '舊皮沙發，有刮痕的。沒有的話我自己刮。',
        shape: '直的、粗的、看得到螺絲的。',
        ref: '那種咖啡店啊，椅子很難坐，咖啡一杯兩百。',
        feel: '很男人，很倉庫。'
      },
      r: {
        pipe: '帥！這根可以再粗一點嗎？', concrete: '這個好，可是旁邊要配鐵。',
        gold: '我奶奶可能會喜歡。', molding: '這要送我丈母娘的嗎？', rattan: '會勾到我的皮衣。', plaster: '不錯，但是太溫柔了。'
      },
      no: { wabi: '太安靜了，我的重機會很尷尬。', minimal: '太乾淨了，機油滴下去怎麼辦？', taiwan: '這是我阿公家，不是工廠。' },
      hint: '別人想包起來的管子和磚牆，他反而想讓客人看見。這種房子以前是做什麼用的？',
      why: '外露管線、磚牆、鐵件和看得到燈絲的燈泡，營造出舊廠房改成住家的感覺。管線露出來要排得漂亮，所以不一定比較便宜。'
    },
    {
      id: 's4', style: 'taiwan', who: '小美', house: '30 坪老公寓', title: '像阿嬤家，但不要像阿嬤家',
      open: '我想要阿嬤家的味道，可是不要真的像阿嬤家。然後要很好拍照。',
      a: {
        color: '那種舊舊的綠色！還有一點紅，像辦桌的紅。',
        material: '地板要一點一點小石頭的那種，夏天躺在上面超涼。',
        money: '不多耶。舊東西應該不用錢吧？',
        family: '我跟兩隻貓，一隻叫米粉，一隻叫貢丸。',
        hobby: '逛老市場，撿人家不要的椅子。',
        travel: '我不太出國，我都去台南，一年去八次。',
        hate: '不要白白空空的，像牙醫診所。',
        tidy: '我有四十個大同寶寶，都要擺出來。',
        light: '窗戶要有那種鐵的花花，太陽照進來，影子超美。',
        furniture: '藤椅、圓板凳、玻璃櫃，還要一台不能看的電視。',
        shape: '鐵窗上面的花，或是富士山那種圖案。',
        ref: '就是老房子改的冰店啊，排隊兩小時那間。',
        feel: '小時候放暑假的感覺。'
      },
      r: {
        terrazzo: '啊啊啊就是這個！我阿嬤家的地板！', rattan: '有！阿嬤都坐這個看八點檔！',
        flat: '好像牙醫診所…', gold: '這是我大伯母家。', concrete: '有點冷，貢丸會不喜歡。', arch: '可愛，但不是這個味道。'
      },
      no: { tropic: '藤椅對了，可是我不是要去峇里島，我要去台南。', country: '這是美國阿嬤，不是我阿嬤。', industrial: '貓會撞到頭。' },
      hint: '磨石子、鐵窗花、藤椅、大同寶寶，一年去八次台南。這是哪裡的老家？',
      why: '磨石子地板、鐵窗花、舊綠色和藤椅，是台灣老公寓和阿嬤家的共同回憶。'
    },
    {
      id: 's5', style: 'minimal', who: '工程師 Kevin', house: '22 坪新成屋', title: '什麼都不要，但要有設計感',
      open: '需求很簡單：什麼都不要。但是要看得出來有設計。',
      a: {
        color: '白。三種白也可以，不過我會檢查色號。',
        material: '平的，不反光，看不到接縫。',
        money: '合理就好。請附試算表。',
        family: '一個人，加一台掃地機器人。它的動線優先。',
        hobby: '刪除沒用到的檔案。',
        travel: '機場。我喜歡機場。',
        hate: '不要木頭節眼、不要花紋、不要故事。',
        tidy: '全部藏起來。我不要看到任何一條電線。',
        light: '光要有，燈不要被看到。',
        furniture: '一張沙發、一張桌子。椅子要討論。',
        shape: '直線。九十度就是九十度。',
        ref: '手機店。桌上只有手機的那種。',
        feel: '像剛重灌好的電腦。'
      },
      r: {
        flat: '沒有把手。很好。這是今天第一個合理的東西。', concrete: '可以，但是每一顆氣泡都要對齊格線。',
        oak: '木紋沒有規律，我會一直看它。', plaster: '這個做完了嗎？', gold: '這個有開關嗎？可以關掉嗎？', pipe: '請把 bug 藏好。', molding: '這條線的功能是什麼？'
      },
      no: { nordic: '很接近，但是有抱枕。抱枕沒有功能。', wabi: '牆壁不平，請退件。', industrial: '電線都露出來了，我會失眠。' },
      hint: '白、直線、全部藏起來。他想要的東西，比誰都「少」。',
      why: '無把手櫃、隱藏燈光、看不到接縫，把多餘的東西都拿掉。看起來最簡單，施工卻很難，因為沒有地方可以遮醜。'
    },
    {
      id: 's6', style: 'med', who: '退休的許老師', house: '透天，在彰化', title: '在彰化看到海',
      open: '老師退休了，想每天都像在海邊。可是房子在彰化市區，旁邊是機車行。',
      a: {
        color: '藍的跟白的。隔壁機車行也是藍白的，但不是那種。',
        material: '白白的牆，厚厚的，彩色小磁磚貼一點。',
        money: '退休金有限，海可以小一點。',
        family: '跟我先生。他說他只要有電視就好。',
        hobby: '畫水彩，種迷迭香，教隔壁老闆英文。',
        travel: '希臘！我在小島上迷路了一下午，太幸福了。',
        hate: '不要灰灰暗暗的，我教書教了三十年，灰夠了。',
        tidy: '貝殼有三箱，都要擺。',
        light: '要很亮，太陽曬進來，牆會發光那種。',
        furniture: '木頭桌子漆成藍色，椅子不用成套。',
        shape: '門要圓圓的，上面像半個月亮。',
        ref: '就月曆上面那張啊，白房子，藍屋頂，下面是海。',
        feel: '午睡醒來，不知道今天星期幾。'
      },
      r: {
        arch: '對！就是這種圓圓的門！我那天就在這種門下面迷路！', plaster: '這個牆好，可以再白一點嗎？',
        rattan: '不錯，可是這是另外一個海邊。', concrete: '灰的。老師說過了，灰夠了。', terrazzo: '這是我們學校的走廊。', gold: '太亮了，不是太陽那種亮。'
      },
      no: { tropic: '也是海邊，可是要去希臘的那個海。', nordic: '亮是亮，可是太冷了，我要曬太陽。', country: '很溫馨，但海在哪裡？' },
      hint: '白牆、藍色、圓拱門。她也喜歡海邊，為什麼看到藤椅，卻說是「另外一個海邊」？',
      why: '白色厚牆、藍色木作、圓拱門和彩色小磁磚，讓人想起希臘小島，是地中海風格裡最有名的一種。至於海，真的沒辦法。'
    }
  ];

  const unknown = ['嗯…你先畫三個版本給我選好了。', '這個問題好專業，下一題。', '你問這個，跟我家有關係嗎？'];
  const none = ['這個你是專業的，你決定就好。', '都可以啊，我很隨和。', '這個再說，先看圖。'];

  // 房間示意圖：每種風格一張
  const ROOM = {
    empty: { w: '#eef1ef', f: '#cfd6d3', x: '<text x="160" y="105" font-size="64" text-anchor="middle" fill="#9aaaa6">？</text>' },
    minimal: { w: '#fafafa', f: '#e6e6e4', s: '#c9ccce', x: '<path d="M20 30H300" stroke="#fff3c9" stroke-width="4"/><path d="M215 45h85v105h-85zM257 45v105" fill="#f1f1f0" stroke="#dcdcda"/>' },
    nordic: { w: '#f3f3ee', f: '#e0c49c', s: '#8fa9b5', x: '<path d="M225 35h60v60h-60zM255 35v60M225 65h60" fill="#cfe6ee" stroke="#fff" stroke-width="4"/><path d="M160 0v30M144 44a16 14 0 0 1 32 0z" fill="#e8b84a" stroke="#555"/><path d="M95 112h22v18H95z" fill="#e8b84a"/><path d="M276 150v-24M276 130q-16-6-14-20q14 2 14 20q0-18 14-20q2 14-14 20" fill="#5d8a62" stroke="#5d8a62"/>' },
    wabi: { w: '#c4b5a0', f: '#8d7a66', s: '#a5937c', x: '<path d="M0 40q90 14 160 2t160 6M20 95q80-10 150 4t140-6" fill="none" stroke="#b3a38d" stroke-width="5"/><path d="M190 0L320 0V60z" fill="#d8cbb7" opacity=".6"/><path d="M235 138h50v12h-50z" fill="#54432f"/><path d="M252 138q-4-18 8-18t8 18zM260 120q2-40 24-58M264 98q-10-14-18-18" fill="#6a5947" stroke="#4a3b2b" stroke-width="2"/>' },
    industrial: { w: '#9b4f3a', f: '#6f7274', s: '#5a3824', x: '<path d="M0 45H320M0 70H320M0 95H320M0 120H320M40 45v25M120 45v25M200 45v25M280 45v25M80 70v25M160 70v25M240 70v25M40 95v25M120 95v25M200 95v25M280 95v25" stroke="#b87966" stroke-width="2"/><path d="M0 0H320V34H0z" fill="#55595b"/><path d="M0 14H320M60 14V34M250 14V34" stroke="#22282b" stroke-width="8"/><path d="M150 34v24M190 34v36" stroke="#111" stroke-width="2"/><circle cx="150" cy="64" r="7" fill="#ffc45a"/><circle cx="190" cy="76" r="7" fill="#ffc45a"/><g fill="none" stroke="#111" stroke-width="5"><circle cx="232" cy="146" r="14"/><circle cx="286" cy="146" r="14"/><path d="M232 146l18-24h26l10 24M250 122l-6-10"/></g>' },
    classic: { w: '#f4efe4', f: '#d9d3cc', s: '#8c6a86', x: '<path d="M18 40h70v55H18zM232 40h70v55h-70zM108 40h104v55H108z" fill="none" stroke="#c9a24a" stroke-width="3"/><path d="M160 0v22M128 28q32 26 64 0M138 34v12M150 40v14M160 42v16M170 40v14M182 34v12" fill="none" stroke="#c9a24a" stroke-width="4"/><path d="M0 170h320M60 152l-30 48M160 152v48M260 152l30 48" stroke="#bfb7ae"/><path d="M246 150q-8-20 4-34h32q12 14 4 34M254 116q12-22 24 0" fill="#e8d9e4" stroke="#c9a24a" stroke-width="3"/>' },
    med: { w: '#fdfdfb', f: '#d9b48a', s: '#f2f2ea', x: '<path d="M215 150V80a38 38 0 0 1 76 0v70z" fill="#8fd0ea"/><path d="M215 112h76v38h-76z" fill="#2272b4"/><path d="M215 150V80a38 38 0 0 1 76 0v70" fill="none" stroke="#1f5fa8" stroke-width="6"/><path d="M36 40h40v40H36z" fill="#8fd0ea" stroke="#1f5fa8" stroke-width="6"/><path d="M0 142h200v10H0z" fill="#1f5fa8"/><path d="M10 142l10 10 10-10zM50 142l10 10 10-10zM90 142l10 10 10-10zM130 142l10 10 10-10zM170 142l10 10 10-10z" fill="#f2c14e"/>' },
    taiwan: { w: '#dfe5cf', f: '#c9c4b8', s: '#b98a4e', x: '<path d="M0 105h320v47H0z" fill="#7fa58a"/><path d="M205 25h95v70h-95z" fill="#cfe6ee" stroke="#3c6b50" stroke-width="4"/><path d="M205 60h95M236 25v70M268 25v70M252 44q-16-14 0-16q16 2 0 16M252 76q-16-14 0-16q16 2 0 16" fill="none" stroke="#3c6b50" stroke-width="3"/><path d="M225 118h54v34h-54zM232 124h30v22h-30zM240 118l-12-16M250 118l14-16" fill="#8b5a34" stroke="#3a2a1c" stroke-width="2"/><g fill="#7d766a"><circle cx="30" cy="170" r="3"/><circle cx="75" cy="184" r="2"/><circle cx="120" cy="172" r="3"/><circle cx="180" cy="188" r="3"/><circle cx="230" cy="170" r="2"/><circle cx="285" cy="182" r="3"/></g><path d="M150 0v18M138 18h24l-4 14h-16z" fill="#c8402f" stroke="#7a2017"/>' },
    tropic: { w: '#efe3c8', f: '#a86f3f', s: '#efe9da', x: '<path d="M205 30h95v120h-95z" fill="#a9d8c0"/><path d="M205 30h95v120h-95zM252 30v120" fill="none" stroke="#6b4323" stroke-width="6"/><path d="M160 0v18M110 20q50-12 100 0q-50 10-100 0" fill="#6b4323" stroke="#6b4323"/><path d="M22 150q0-60-14-80M22 150q4-70 34-86M22 150q-2-60 8-100M22 150q14-44 44-46" fill="none" stroke="#2f7a4c" stroke-width="7"/>' },
    country: { w: '#e6dcc4', f: '#a9774a', s: '#a34a3e', x: '<path d="M0 95h320v57H0z" fill="#f6f1e4"/><path d="M30 95v57M70 95v57M110 95v57M150 95v57M190 95v57" stroke="#d9d0b9"/><path d="M210 60h95v92h-95z" fill="#b0654c"/><path d="M232 152v-44h50v44z" fill="#2c211b"/><path d="M257 150q-16-12 0-32q16 20 0 32" fill="#f09a3c"/><path d="M203 52h109v10H203z" fill="#6b4323"/><path d="M60 25h60v50H60zM90 25v50M60 50h60" fill="#cfe6ee" stroke="#fff" stroke-width="5"/>' }
  };
  function room(id) {
    const r = ROOM[id];
    const sofa = r.s ? `<path d="M40 122q0-12 12-12h96q12 0 12 12v14h8v26h-6v8h-8v-8H46v8h-8v-8h-6v-26h8z" fill="${r.s}" stroke="#2b2b2b" stroke-opacity=".35" stroke-width="2"/><path d="M42 138h116" stroke="#2b2b2b" stroke-opacity=".3" stroke-width="2"/>` : '';
    const n = (STYLES.find(s => s.id === id) || { name: '空房間' }).name;
    return `<svg viewBox="0 0 320 200" role="img" aria-label="${n}"><path d="M0 0H320V152H0z" fill="${r.w}"/><path d="M0 152H320V200H0z" fill="${r.f}"/>${r.x}${sofa}</svg>`;
  }

  const api = { CLIENTS, STYLES, SAMPLES, TOPICS, TEXT: { unknown, none }, room, MAX_Q: 8, MAX_S: 4, MAX_G: 3 };
  if (typeof module !== 'undefined') module.exports = api; else root.ST = api;
})(this);
