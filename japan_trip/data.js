// 日本 10 天行程資料
// 2026 年 1 月 19 日（一）~ 1 月 28 日（三）
const TRIP_DATA = [
  // ===== Day 1 =====
  {
    num: 1,
    weekday: 'MON',
    day: 19,
    month: '01',
    title: '抵達 → 苗場',
    subtitle: '羽田 → 越後湯澤 → 苗場王子',
    items: [
      {
        time: '10:00', title: '抵達羽田機場',
        tags: ['抵達', '機場'],
        location: '羽田機場第 3 航廈',
        note: '入境、領行李、買 Suica IC 卡（儲值 ¥3,000~5,000）、開通 eSIM'
      },
      {
        time: '11:00', title: '羽田 → 東京車站', transit: true,
        tags: ['交通'],
        location: '京急機場線（15 分）→ 品川 → JR 山手線（12 分）→ 東京站',
        price: '35 分 ｜ ¥620',
        backup: '備案：東京單軌電車（40 分、¥680）'
      },
      {
        time: '12:30', title: '東京車站坐下吃午餐',
        tags: ['餐廳', '東京站'],
        location: '東京駅一番街 B1F',
        note: '六厘舍沾麵 ¥1,500 ⭐ / 斑鳩鯛魚白湯 ¥1,300',
        backup: '備案：駅弁屋 祭買便當外帶'
      },
      {
        time: '14:00', title: '東京 → 越後湯澤', transit: true,
        tags: ['交通', '新幹線'],
        location: '上越新幹線 とき 313 号 ｜ 月台 20-23 番線',
        price: '75 分 ｜ ¥6,790（自由席）',
        backup: '備案：14:40 とき 317 号'
      },
      {
        time: '16:30', title: '越後湯澤 → 苗場', transit: true,
        tags: ['交通', '免費接駁'],
        location: '苗場王子免費接駁巴士（東口 6 號站）',
        price: '50 分 ｜ 免費',
        note: '⚠️ 必須事先預約（電話 025-789-2211）。空檔可去ぽんしゅ館 ¥500 喝 5 種地酒 ⭐',
        backup: '備案：西武觀光巴士 ¥670 / 計程車 ¥8,000~10,000'
      },
      {
        time: '17:30', title: 'Check-in 苗場王子大飯店',
        tags: ['住宿', '苗場'],
        location: '苗場王子大飯店',
        note: '辦理 check-in、領雪具租借'
      },
      {
        time: '18:00', title: '大浴場泡湯',
        tags: ['溫泉'],
        location: '飯店大浴場',
        note: '消除舟車勞頓'
      },
      {
        time: '19:30', title: '苗場村燒肉居酒屋',
        tags: ['餐廳', '苗場村'],
        location: '苗場食堂「ジャイアント」⭐ ｜ 燒肉ハウス 太陽',
        price: '¥1,500~3,500',
        backup: '備案：飯店自助餐 ¥4,500'
      },
      {
        time: '21:30', title: '早睡',
        tags: ['住宿'],
        location: '苗場王子大飯店',
        note: '明天 09:00 教練集合'
      }
    ],
    summary: [
      { label: 'Suica 儲值', price: '¥3,000' },
      { label: '機場交通', price: '¥620' },
      { label: '午餐', price: '¥2,000' },
      { label: '上越新幹線', price: '¥6,790' },
      { label: '飯店（雙人房 ÷ 2）', price: '¥16,000' },
      { label: '苗場村晚餐', price: '¥3,000' },
      { label: '小計', price: '¥31,410 / 人' }
    ]
  },

  // ===== Day 2 =====
  {
    num: 2,
    weekday: 'TUE',
    day: 20,
    month: '01',
    title: '苗場滑雪 Day 1',
    subtitle: '教練半日 + 雪場山頂午餐',
    items: [
      {
        time: '07:30', title: '起床、簡單伸展',
        tags: ['起床'],
        location: '飯店房間',
        note: '拉筋：大腿前後、小腿、腰部'
      },
      {
        time: '08:00', title: '飯店自助早餐',
        tags: ['早餐'],
        location: '飯店 2F アゼリア大廳早餐會場',
        note: '多吃碳水（飯、麵包、味噌湯）。帶 2 顆水煮蛋當山上點心'
      },
      {
        time: '08:30', title: '換裝備下樓',
        tags: ['準備'],
        location: '房間 → 雪具租借中心',
        note: '穿著順序：HEATTECH → 滑雪襪 → 中層 → 雪衣雪褲 → 護臀護膝 → 手套頸圍'
      },
      {
        time: '09:00', title: 'Snow Steps 教練 Day 1',
        tags: ['滑雪課', '教練'],
        location: '雪場集合點（依教練 LINE 通知）',
        price: '3 小時 ｜ ¥15,000 / 人',
        note: '基礎：認識裝備、跌倒爬起、Heel Side 側煞車、初級坡道下滑'
      },
      {
        time: '12:00', title: '苗場食堂午餐',
        tags: ['餐廳', '雪場山頂'],
        location: '第 4 高速纜車山頂 苗場食堂',
        price: '¥1,200~1,800',
        note: '苗場咖哩飯 ¥1,200 ⭐ / 味噌拉麵 ¥1,500',
        backup: '備案：山頂太冷 → 雪場底站 Mt.Naeba Plaza'
      },
      {
        time: '13:30', title: '自由練習',
        tags: ['滑雪', '練習'],
        location: '苗場ファミリーゲレンデ',
        note: '重複教練動作，每 30 分休息 10 分，15:30 前下山'
      },
      {
        time: '16:00', title: '大浴場泡湯',
        tags: ['溫泉'],
        location: '飯店大浴場',
        note: '雪衣掛烘乾區。泡 15 分起來休息，循環 3 次'
      },
      {
        time: '18:30', title: '飯店自助晚餐 BUFFET',
        tags: ['餐廳', '飯店'],
        location: '飯店 1F アゼリア BUFFET',
        price: '¥5,500',
        note: '招牌：螃蟹腳吃到飽（北海道松葉蟹）⭐ + 烤牛排現點現烤 + 壽司刺身'
      },
      {
        time: '21:30', title: '早睡',
        tags: ['住宿'],
        location: '苗場王子大飯店',
        note: '明天教練 Day 2'
      }
    ],
    summary: [
      { label: '早餐（含）', price: '¥0' },
      { label: 'Snow Steps 半日', price: '¥15,000' },
      { label: '雪場午餐', price: '¥1,500' },
      { label: '飯店', price: '¥16,000' },
      { label: '自助晚餐', price: '¥5,500' },
      { label: '雜支', price: '¥800' },
      { label: '小計', price: '¥38,800 / 人' }
    ]
  },

  // ===== Day 3 =====
  {
    num: 3,
    weekday: 'WED',
    day: 21,
    month: '01',
    title: '滑雪 → 回東京',
    subtitle: '教練 Day 2 + 越後湯澤地酒 + 新宿夜景',
    items: [
      {
        time: '07:00', title: '起床、伸展',
        tags: ['起床'],
        location: '飯店房間'
      },
      {
        time: '07:30', title: '飯店自助早餐',
        tags: ['早餐'],
        location: '飯店 2F アゼリア'
      },
      {
        time: '08:30', title: '退房 + 行李寄放',
        tags: ['退房'],
        location: '飯店大廳',
        note: '自己拖去新幹線省 ¥3,600。隨身只帶滑雪裝備'
      },
      {
        time: '09:00', title: 'Snow Steps 教練 Day 2',
        tags: ['滑雪課', '教練'],
        location: '雪場集合點',
        price: '3 小時 ｜ ¥15,000 / 人',
        note: '進階：J-turn、Toe Side 換刃 ⭐ 最難、S-turn 連續轉彎'
      },
      {
        time: '12:00', title: '雪場底站快速午餐',
        tags: ['餐廳', '雪場'],
        location: 'Mt.Naeba Plaza',
        price: '¥1,200',
        note: '味噌拉麵 ¥1,200'
      },
      {
        time: '12:45', title: '雪具歸還 + 換衣服',
        tags: ['整理'],
        location: '飯店',
        note: '大廳取行李，雪衣裝大型夾鏈袋（防滲水）'
      },
      {
        time: '13:30', title: '苗場 → 越後湯澤', transit: true,
        tags: ['交通', '巴士'],
        location: '西武觀光巴士「苗場プリンスホテル前」',
        price: '50 分 ｜ ¥670',
        note: '提早 10 分到站、整點發車',
        backup: '備案：14:00 班次 / 計程車 ¥8,000~10,000'
      },
      {
        time: '14:30', title: '越後湯澤站採買 ⭐',
        tags: ['採購'],
        location: 'ぽんしゅ館 ｜ CoCoLo 湯澤',
        price: '¥500~',
        note: '¥500 喝 5 種新潟地酒試飲（必體驗）⭐ + 月台旁 ¥150 蒸饅頭'
      },
      {
        time: '15:08', title: '越後湯澤 → 東京', transit: true,
        tags: ['交通', '新幹線'],
        location: '上越新幹線 とき 322 号',
        price: '77 分 ｜ ¥6,790',
        note: '抵達東京站 16:25',
        backup: '備案：16:08 とき 326 号'
      },
      {
        time: '16:30', title: '東京 → 新宿', transit: true,
        tags: ['交通'],
        location: 'JR 中央線快速',
        price: '14 分 ｜ ¥210',
        backup: '備案：JR 山手線（25 分、¥210）'
      },
      {
        time: '17:00', title: 'Check-in 新宿飯店',
        tags: ['住宿', '新宿'],
        location: '相鐵 FRESA INN 新宿 ⭐',
        note: '推薦：APA Hotel 新宿御苑前 / 東急 STAY 新宿 / Hotel Gracery 新宿（哥吉拉頭）'
      },
      {
        time: '17:30', title: '房間休息、整理、晾雪衣',
        tags: ['休息'],
        location: '飯店'
      },
      {
        time: '19:00', title: '一蘭拉麵 新宿中央東口店',
        tags: ['餐廳', '新宿'],
        location: '新宿站中央東口走 3 分（24h 營業）',
        price: '¥1,110',
        note: '天然豚骨拉麵 ¥980 + 半熟蛋 ¥130',
        backup: '備案：金子半之助 ¥1,500 / 思出橫町'
      },
      {
        time: '20:30', title: '都廳展望台看夜景 ⭐ 免費',
        tags: ['景點', '新宿'],
        location: '東京都廳第一本廳舍 45F',
        price: '免費',
        note: '北展望室開到 22:00 ｜ 晴天看富士山'
      },
      {
        time: '21:30', title: '唐吉訶德 新宿東口店',
        tags: ['購物'],
        location: '新宿站東口走 3 分（24h）',
        note: '礦泉水、運動飲料、隔天早餐'
      },
      {
        time: '22:30', title: '回飯店休息',
        tags: ['住宿'],
        location: '新宿飯店'
      }
    ],
    summary: [
      { label: 'Snow Steps 半日', price: '¥15,000' },
      { label: '雪場午餐', price: '¥1,200' },
      { label: '巴士+新幹線+JR', price: '¥7,670' },
      { label: '新宿飯店', price: '¥7,000' },
      { label: '晚餐', price: '¥1,500' },
      { label: '唐吉訶德', price: '¥1,500' },
      { label: '小計', price: '¥33,480 / 人' }
    ]
  },

  // ===== Day 4 =====
  {
    num: 4,
    weekday: 'THU',
    day: 22,
    month: '01',
    title: '淺草・晴空塔・上野',
    subtitle: '傳統東京（賴床版）',
    items: [
      {
        time: '09:30', title: '起床',
        tags: ['起床'],
        location: '新宿飯店',
        note: '賴床版 ✨'
      },
      {
        time: '10:00', title: '洗澡換衣服、出門準備',
        tags: ['準備'],
        location: '飯店',
        note: '帶護照、Suica、現金 ¥10,000、雨傘'
      },
      {
        time: '10:45', title: '新宿 → 淺草', transit: true,
        tags: ['交通'],
        location: '丸之內線（5 分）→ 赤坂見附 → 銀座線（30 分）→ 淺草',
        price: '40 分 ｜ ¥280',
        backup: '備案：都營新宿線轉三田線轉銀座線（40 分、¥330）'
      },
      {
        time: '11:30', title: '大黑家 天丼 ⭐',
        tags: ['餐廳', '淺草', '老店'],
        location: '淺草寺旁、雷門對面（130 年老店）',
        price: '¥2,000',
        note: '4 隻大蝦祕傳醬汁 ｜ 米其林必比登 ⭐ ｜ 11:30 開門前到省 1 小時排隊',
        backup: '備案：三定（江戶風天婦羅 ¥2,500）'
      },
      {
        time: '13:00', title: '淺草寺 + 仲見世通',
        tags: ['景點', '淺草'],
        location: '淺草寺（免費）',
        note: '雷門打卡 → 仲見世通邊吃（人形燒、抹茶冰）→ 本堂參拜、抽籤 ¥100'
      },
      {
        time: '14:30', title: '淺草 → 晴空塔', transit: true,
        tags: ['散步'],
        location: '過吾妻橋走河岸',
        price: '20 分 ｜ 走路',
        note: '吾妻橋拍經典合照角度 ⭐ + 朝日啤酒大樓金色泡泡',
        backup: '備案：東武晴空塔線 1 站（5 分、¥160）'
      },
      {
        time: '15:00', title: '晴空塔 350m 展望台',
        tags: ['景點', '押上'],
        location: '東京晴空塔 天望デッキ',
        price: '¥2,100',
        note: '15-16:30 白天看富士山 → 16:30-17:30 看夕陽 ⭐ → 17:30-18:00 夜景燈光 ⭐⭐'
      },
      {
        time: '17:30', title: '晴空塔商場「ソラマチ」',
        tags: ['購物'],
        location: '晴空塔下方商場',
        note: '寶可夢中心 ⭐ + 吉卜力どんぐり共和国 + Disney Store'
      },
      {
        time: '18:30', title: '晴空塔 → 上野', transit: true,
        tags: ['交通'],
        location: '押上 → 銀座線 → 上野（4 分）',
        price: '20 分 ｜ ¥210'
      },
      {
        time: '19:00', title: '大統領 居酒屋 ⭐',
        tags: ['餐廳', '上野', '24h'],
        location: '上野阿美橫町（70 年老店）',
        price: '¥2,500',
        note: '馬肉煮込み ¥500 + 大瓶啤酒 ¥600',
        backup: '備案：磯丸水產 / すた丼'
      },
      {
        time: '20:30', title: '阿美橫町掃藥妝',
        tags: ['購物', '上野'],
        location: 'OS Drug ⭐ ｜ 多慶屋 ⭐ ｜ Matsumoto Kiyoshi',
        note: '必買：EVE 止痛藥、休足時間、退熱貼、Lululun 面膜'
      },
      {
        time: '21:30', title: '上野 → 新宿', transit: true,
        tags: ['交通'],
        location: 'JR 山手線 外回',
        price: '25 分 ｜ ¥210'
      },
      {
        time: '22:00', title: '回飯店',
        tags: ['住宿'],
        location: '新宿飯店'
      }
    ],
    summary: [
      { label: '交通', price: '¥900' },
      { label: '大黑家 天丼', price: '¥2,000' },
      { label: '仲見世通邊吃', price: '¥1,500' },
      { label: '晴空塔', price: '¥2,100' },
      { label: '大統領晚餐', price: '¥2,500' },
      { label: '飯店', price: '¥7,000' },
      { label: '藥妝', price: '¥5,000' },
      { label: '小計', price: '¥21,000 / 人' }
    ]
  },

  // ===== Day 5 =====
  {
    num: 5,
    weekday: 'FRI',
    day: 23,
    month: '01',
    title: '東京迪士尼海洋',
    subtitle: '早起拼第一波入園 + DPA 2 項',
    items: [
      {
        time: '06:30', title: '起床',
        tags: ['起床', '早鳥'],
        location: '新宿飯店'
      },
      {
        time: '06:45', title: '7-11 / Lawson 飯糰早餐',
        tags: ['早餐'],
        location: '新宿站附近便利商店',
        price: '¥500',
        note: '飯糰 × 2 + 三明治 + 熱咖啡 + 1 瓶水（園內飲料 ¥300+）'
      },
      {
        time: '07:00', title: '新宿 → 舞濱', transit: true,
        tags: ['交通'],
        location: '中央線（14分）→ 東京 → 京葉線（16分）→ 舞濱 → 單軌（4分）→ 海洋',
        price: '60 分 ｜ ¥570',
        note: '⚠️ 東京站京葉線月台在地下深處！跟著紅色「京葉線」走 8-10 分鐘 ｜ 建議買單軌 1 日券 ¥660'
      },
      {
        time: '08:30', title: '抵達迪士尼海洋',
        tags: ['樂園', '浦安'],
        location: '東京迪士尼海洋入口',
        note: '入園隊伍中下載 Tokyo Disney Resort App ｜ 入園後立刻買 DPA'
      },
      {
        time: '09:00', title: '上午衝設施',
        tags: ['設施'],
        location: '印第安納瓊斯 → 玩具總動員（DPA）→ 海底兩萬哩 → 地心探險',
        price: '門票 ¥9,400 + DPA ¥3,500',
        note: '🎟 DPA 必買：翱翔夢幻奇航 ¥2,000 ⭐⭐⭐ + 玩具總動員 ¥1,500'
      },
      {
        time: '12:00', title: 'Cape Cod Cook-Off 午餐',
        tags: ['餐廳', '美國海濱'],
        location: '美國海濱區、達菲熊雕像旁',
        price: '¥1,500',
        note: '漢堡薯條套餐 + 「My Friend Duffy」秀 ⭐ ｜ 11:00 開始發整理券（必拿）'
      },
      {
        time: '14:00', title: '下午繼續玩',
        tags: ['設施'],
        location: '翱翔（DPA）⭐⭐⭐ + 驚魂古塔 + 辛巴達 + 小美人魚劇場',
        note: '必看：海洋火山噴發（每 30~60 分）⭐'
      },
      {
        time: '17:00', title: '園內必吃零食',
        tags: ['餐廳'],
        location: '園內',
        note: '🍿 米奇爆米花桶 ¥3,800 + 🦃 火雞腿 ¥700 ⭐ + 🍦 草莓 cream soda ¥700'
      },
      {
        time: '19:00', title: '卡位看煙火秀',
        tags: ['表演'],
        location: '地中海港灣水面正前方',
        note: '演出：「Believe! ~Sea of Dreams~」約 19:30 ｜ 18:30 開始卡位'
      },
      {
        time: '21:00', title: '看煙火 → 邊走邊吃 → 離場',
        tags: ['散場'],
        location: '園內 → World Bazaar 紀念品',
        note: '必買：達菲熊系列 ⭐（海洋限定）+ 米奇耳朵髮箍 ¥2,000'
      },
      {
        time: '22:15', title: '舞濱 → 新宿', transit: true,
        tags: ['交通'],
        location: '原路返回（單軌 → 京葉線 → 中央線）',
        price: '65 分 ｜ ¥570',
        backup: '⚠️ 京葉線末班 23:30，超過要計程車 ¥6,000+'
      },
      {
        time: '23:30', title: '回飯店',
        tags: ['住宿'],
        location: '新宿飯店'
      }
    ],
    summary: [
      { label: '早餐 + 交通', price: '¥1,990' },
      { label: '迪士尼 1 日券', price: '¥9,400' },
      { label: 'DPA × 2 項', price: '¥3,500' },
      { label: '園內午餐', price: '¥1,500' },
      { label: '園內零食晚餐', price: '¥2,500' },
      { label: '飯店', price: '¥7,000' },
      { label: '紀念品（彈性）', price: '¥3,000~' },
      { label: '小計', price: '¥28,890 / 人' }
    ]
  },

  // ===== Day 6 =====
  {
    num: 6,
    weekday: 'SAT',
    day: 24,
    month: '01',
    title: '澀谷・原宿・表參道',
    subtitle: '流行潮流（賴床補眠）',
    items: [
      {
        time: '09:30', title: '起床',
        tags: ['起床'],
        location: '新宿飯店',
        note: '補昨天迪士尼的眠'
      },
      {
        time: '10:00', title: '洗澡換衣服',
        tags: ['準備'],
        location: '飯店',
        note: '穿好看一點，今天主場是潮流區、準備拍照'
      },
      {
        time: '10:45', title: '新宿 → 原宿', transit: true,
        tags: ['交通'],
        location: 'JR 山手線 外回',
        price: '4 分 ｜ ¥150',
        backup: '備案：副都心線到明治神宮前（5 分、¥180）'
      },
      {
        time: '11:00', title: '明治神宮 ⛩ 免費 ⭐',
        tags: ['景點', '原宿'],
        location: '原宿站表參道口走 2 分',
        price: '免費',
        note: '大鳥居拍照 + 酒桶大道 ⭐ + 本殿參拜 + 抽籤 ¥100'
      },
      {
        time: '12:30', title: 'AFURI 阿夫利拉麵 ⭐',
        tags: ['餐廳', '原宿'],
        location: '原宿クエスト B1（兼當早午餐）',
        price: '¥1,310',
        note: '柚子鹽味拉麵 ¥1,180 ⭐ + 半熟蛋 ¥130 ｜ 食券機有中文',
        backup: '備案：MARION CREPES 可麗餅 ¥600 墊肚子'
      },
      {
        time: '14:00', title: '竹下通 + MARION CREPES',
        tags: ['購物', '原宿'],
        location: '竹下通',
        price: '¥1,500',
        note: '🍓 MARION CREPES 70 年老店 ⭐ + 🌈 TOTTI 棉花糖 ¥900 + DAISO 原宿店'
      },
      {
        time: '15:30', title: '表參道散步 + 貓街',
        tags: ['散步', '購物'],
        location: '表參道 → 貓街（裏原宿）',
        note: '表參道之丘 + 貓街潮店：BAPE、CHROME HEARTS、Supreme'
      },
      {
        time: '16:30', title: '表參道 → 澀谷', transit: true,
        tags: ['散步'],
        location: '走路 15 分 or 銀座線 1 站',
        price: '走路免費 / 地鐵 ¥170'
      },
      {
        time: '17:00', title: '澀谷十字路口 + Q-Front',
        tags: ['景點', '澀谷'],
        location: 'ハチ公出口',
        price: 'Starbucks ¥500',
        note: '忠犬八公雕像 ⭐ + Q-Front Starbucks 2F 窗邊（卡位拍紅綠燈）'
      },
      {
        time: '17:30', title: 'MAGNET 109 屋頂「MAG\'S PARK」',
        tags: ['景點', '澀谷'],
        location: 'MAGNET by SHIBUYA109',
        price: '¥600',
        note: '比 SHIBUYA SKY 便宜 ¥1,900 ｜ 由上俯瞰澀谷十字路口 ⭐ ｜ 日落前 15 分上去',
        backup: '備案：SHIBUYA SCRAMBLE SQUARE 14F（免費）'
      },
      {
        time: '19:30', title: '澀谷橫丁 ⭐',
        tags: ['餐廳', '澀谷'],
        location: 'MIYASHITA PARK 1F（開到 05:00）',
        price: '¥3,000',
        note: '日本各地居酒屋一條街 ｜ 跨店點餐：北海道螃蟹、東北牛舌、九州拉麵、沖繩',
        backup: '備案：金子半之助 澀谷店 ¥1,500'
      },
      {
        time: '21:30', title: '澀谷 → 新宿', transit: true,
        tags: ['交通'],
        location: 'JR 山手線 內回',
        price: '7 分 ｜ ¥160'
      },
      {
        time: '22:00', title: '回飯店',
        tags: ['住宿'],
        location: '新宿飯店'
      }
    ],
    summary: [
      { label: '交通', price: '¥480' },
      { label: 'AFURI 拉麵', price: '¥1,310' },
      { label: '竹下通邊吃', price: '¥1,500' },
      { label: 'MAGNET 109 + Starbucks', price: '¥1,100' },
      { label: '澀谷橫丁晚餐', price: '¥3,000' },
      { label: '飯店', price: '¥7,000' },
      { label: '購物（彈性）', price: '¥2,000~' },
      { label: '小計', price: '¥16,390 / 人' }
    ]
  },

  // ===== Day 7 =====
  {
    num: 7,
    weekday: 'SUN',
    day: 25,
    month: '01',
    title: '銀座・東京車站',
    subtitle: '精緻購物日（最大採購）',
    items: [
      {
        time: '09:30', title: '起床',
        tags: ['起床'],
        location: '新宿飯店'
      },
      {
        time: '10:00', title: '洗澡換衣服',
        tags: ['準備'],
        location: '飯店',
        note: '穿好走路的鞋 + 帶大環保袋 + 護照（退稅必備）'
      },
      {
        time: '10:30', title: '新宿 → 銀座', transit: true,
        tags: ['交通'],
        location: '丸之內線（往池袋方向、9 站）',
        price: '17 分 ｜ ¥210',
        note: '出口：A 出口（UNIQLO）、A2 出口（立食壽司）',
        backup: '備案：JR 山手線到有樂町（17 分、¥160）'
      },
      {
        time: '11:00', title: '銀座立食壽司 魚河岸 ⭐',
        tags: ['餐廳', '銀座'],
        location: '銀座站 A2 出口走 3 分',
        price: '¥2,500',
        note: 'おまかせ 10 貫套餐 ¥2,000 ⭐ + 大トロ ¥500/貫 ｜ 站著吃（銀座必體驗）',
        backup: '備案：吉野家 銀座 1 號店 ¥800（3 分解決）'
      },
      {
        time: '12:30', title: 'UNIQLO 銀座旗艦店',
        tags: ['購物', '銀座'],
        location: 'B1F~12F（全球最大）',
        note: '7~8F UNIQLO U / +J / 聯名 ｜ 12F UNIQLO COFFEE ⭐ ｜ 必買：HEATTECH 極暖、聯名款'
      },
      {
        time: '14:00', title: '無印良品 銀座旗艦店',
        tags: ['購物', '銀座'],
        location: 'B1F~6F（全球最大）',
        note: 'B1F MUJI Diner ｜ 1F 食品零食 ⭐ ｜ 必買：薄燒餅乾、咖哩塊、文具、香氛'
      },
      {
        time: '15:30', title: '伊東屋 銀座本店',
        tags: ['購物', '銀座', '老店'],
        location: '12 層百年文具老店',
        note: '2F 手帳專區 ⭐ + 3F 筆類 + 10F Drawing Room 咖啡廳 ⭐ ｜ 必買：TRAVELER\'S notebook、HOBONICHI 手帳'
      },
      {
        time: '16:30', title: 'GINZA SIX',
        tags: ['購物', '銀座'],
        location: 'B2F~13F + 屋頂花園',
        note: 'B2F 美食街甜點伴手禮 + 3F 蔦屋書店 ⭐ + 13F 屋頂花園免費 ⭐'
      },
      {
        time: '17:30', title: '銀座 → 東京車站', transit: true,
        tags: ['散步'],
        location: '沿晴海通り北走',
        price: '10 分 ｜ 走路',
        note: '看點：和光百貨鐘樓、歌舞伎座、JP Tower'
      },
      {
        time: '18:00', title: '丸之內紅磚建築 + KITTE 屋頂',
        tags: ['景點', '東京車站'],
        location: 'KITTE 6F「KITTE GARDEN」',
        price: '免費',
        note: '行幸通り拍車站全景 ⭐ + KITTE 屋頂俯瞰東京車站夜景 ⭐'
      },
      {
        time: '19:00', title: '東京車站拉麵街',
        tags: ['餐廳', '東京車站'],
        location: '東京一番街 B1F「東京ラーメンストリート」',
        price: '¥1,200~1,300',
        note: '8 家頂級拉麵任選 ｜ 首推：六厘舍沾麵元祖 ⭐ ¥1,200 / 斑鳩鯛魚白湯 ¥1,300',
        backup: '備案：六厘舍排太久 → 斑鳩'
      },
      {
        time: '20:30', title: '東京一番街採購伴手禮',
        tags: ['購物', '東京車站'],
        location: '東京おかしランド + 東京キャラクターストリート',
        note: '必買：東京香蕉、PRESS BUTTER SAND ⭐、ROYCE 巧克力、YOKU MOKU 雪茄蛋捲、寶可夢周邊'
      },
      {
        time: '21:30', title: '東京 → 新宿', transit: true,
        tags: ['交通'],
        location: 'JR 中央線快速',
        price: '14 分 ｜ ¥210'
      },
      {
        time: '22:00', title: '回飯店',
        tags: ['住宿'],
        location: '新宿飯店'
      }
    ],
    summary: [
      { label: '交通', price: '¥630' },
      { label: '銀座立食壽司', price: '¥2,500' },
      { label: '六厘舍拉麵', price: '¥1,200' },
      { label: '飯店', price: '¥7,000' },
      { label: '購物（彈性）', price: '¥15,000~30,000' },
      { label: '小計（不含購物）', price: '¥11,330 / 人' }
    ]
  },

  // ===== Day 8 =====
  {
    num: 8,
    weekday: 'MON',
    day: 26,
    month: '01',
    title: '鎌倉一日遊',
    subtitle: '海邊小鎮 + 灌籃高手平交道',
    items: [
      {
        time: '09:30', title: '起床',
        tags: ['起床'],
        location: '新宿飯店'
      },
      {
        time: '10:00', title: '7-11 早餐',
        tags: ['早餐'],
        location: '新宿站附近便利商店',
        price: '¥500',
        note: '飯糰 × 2 + 三明治 + 熱咖啡 ｜ 多買 1 個飯糰電車上吃'
      },
      {
        time: '10:30', title: '新宿 → 鎌倉', transit: true,
        tags: ['交通'],
        location: 'JR 湘南新宿線 特別快速（直達）',
        price: '60 分 ｜ ¥950',
        note: '月台找「湘南新宿線」綠色標示 ｜ 要搭「特別快速」或「快速」',
        backup: '備案：JR 山手線到東京轉橫須賀線（80 分、¥950）'
      },
      {
        time: '11:30', title: '鎌倉小町通邊走邊吃 ⭐',
        tags: ['街道', '鎌倉'],
        location: '鎌倉站東口右轉',
        price: '¥1,500',
        note: '新杵力餅 ¥150 + 鎌倉壹番屋手燒煎餅 ¥200 + OIMO カフェ紫薯霜淇淋 ⭐ ¥500 + 豊島屋鴿子餅乾 ⭐'
      },
      {
        time: '13:30', title: '鶴岡八幡宮',
        tags: ['景點', '鎌倉'],
        location: '小町通走到底',
        price: '免費',
        note: '三之鳥居 → 源平池 → 段葛 61 階 → 舞殿 → 本宮 + 抽籤 ¥100'
      },
      {
        time: '14:30', title: '江ノ電「鎌倉」→「長谷」', transit: true,
        tags: ['交通', '江ノ電'],
        location: '江ノ電 1 日券「のりおりくん」',
        price: '5 分 ｜ ¥800 一日券 ⭐',
        note: '靠右坐看海 ⭐'
      },
      {
        time: '14:45', title: '鎌倉大佛（高德院）',
        tags: ['景點', '長谷'],
        location: '長谷站走 7 分',
        price: '¥300（內部 +¥50）',
        note: '高 11.3m 青銅大佛 ⭐ 日本國寶 ｜ 鎌倉地標'
      },
      {
        time: '15:30', title: '長谷寺',
        tags: ['景點', '長谷'],
        location: '大佛旁走 5 分',
        price: '¥400',
        note: '見晴台俯瞰相模灣 + 江之島 ⭐ ｜ 弁天窟、9.18m 木雕觀音',
        backup: '備案：時間趕 → 跳過長谷寺'
      },
      {
        time: '16:00', title: '灌籃高手平交道 ⭐⭐⭐',
        tags: ['景點', '海邊'],
        location: '江ノ電「鎌倉高校前」站',
        price: '免費',
        note: '《灌籃高手》OP 場景 ⭐⭐⭐ ｜ 平交道後方就是大海 ｜ 拍江ノ電通過時 ⚠️ 不要站馬路上'
      },
      {
        time: '16:45', title: '七里ヶ浜海灘看夕陽',
        tags: ['景點', '海邊'],
        location: '從平交道往南走 5 分',
        note: '日本 100 大日落 ｜ 晴天看富士山 + 江之島同框 ⭐⭐⭐'
      },
      {
        time: '17:15', title: '鎌倉高校前 → 鎌倉', transit: true,
        tags: ['交通', '江ノ電'],
        location: '江ノ電 往鎌倉方向',
        price: '18 分 ｜ 含 1 日券'
      },
      {
        time: '17:45', title: '鎌倉 → 新宿', transit: true,
        tags: ['交通'],
        location: 'JR 湘南新宿線 特別快速',
        price: '60 分 ｜ ¥950'
      },
      {
        time: '19:00', title: '思出橫町 ⭐',
        tags: ['餐廳', '新宿'],
        location: '新宿西口走 5 分',
        price: '¥3,000',
        note: '昭和小巷氛圍 ｜ 串燒居酒屋 ｜ 70 年歷史 ｜ 走完累一天放鬆首選',
        backup: '備案：金子半之助 ¥1,500 / 立食壽司沼津港 ¥2,500'
      },
      {
        time: '21:00', title: '回飯店',
        tags: ['住宿'],
        location: '新宿飯店'
      }
    ],
    summary: [
      { label: '早餐', price: '¥500' },
      { label: '新宿↔鎌倉 JR', price: '¥1,900' },
      { label: '小町通邊吃', price: '¥1,500' },
      { label: '江ノ電 1 日券', price: '¥800' },
      { label: '大佛 + 長谷寺', price: '¥700' },
      { label: '思出橫町晚餐', price: '¥3,000' },
      { label: '飯店', price: '¥7,000' },
      { label: '雜支', price: '¥1,500' },
      { label: '小計', price: '¥16,900 / 人' }
    ]
  },

  // ===== Day 9 =====
  {
    num: 9,
    weekday: 'TUE',
    day: 27,
    month: '01',
    title: '中目黑 + teamLab + 台場',
    subtitle: '潮牌購物 + 數位藝術 + 鋼彈',
    items: [
      {
        time: '10:30', title: '起床',
        tags: ['起床'],
        location: '新宿飯店'
      },
      {
        time: '11:00', title: '飯店周邊咖啡 Brunch',
        tags: ['早午餐'],
        location: 'Pronto / Tully\'s / Starbucks',
        price: '¥1,200',
        note: '三明治 + 拿鐵 ｜ ⚠️ 不要吃太飽（15:00 要吃千客萬来）'
      },
      {
        time: '12:00', title: '新宿 → 中目黑', transit: true,
        tags: ['交通'],
        location: 'JR 山手線（7 分）→ 澀谷 → 東急東橫線（4 分）',
        price: '30 分 ｜ ¥210',
        backup: '備案：副都心線直達中目黑（25 分、¥240）'
      },
      {
        time: '12:30', title: '中目黑潮牌街購物 ⭐',
        tags: ['購物', '潮牌'],
        location: '中目黑站週邊 + 目黑川兩岸',
        note: 'Supreme 中目黑 ⭐ + BAPE BUSY WORK SHOP + A.P.C. + STUSSY + 1LDK + traveler\'s factory ｜ ⚠️ Supreme 要排號碼牌'
      },
      {
        time: '14:30', title: '中目黑 → 豐洲', transit: true,
        tags: ['交通'],
        location: '東急（4分）→ 恵比寿 → JR 山手線（15分）→ 浜松町 → 百合海鷗線（20分）',
        price: '45 分 ｜ ¥430',
        backup: '備案：GO 計程車（25 分、¥3,500 兩人攤）'
      },
      {
        time: '15:15', title: '千客萬来 江戸前丼 ⭐',
        tags: ['餐廳', '豐洲', '快速吃'],
        location: '豐洲市場 食楽棟 3F',
        price: '¥3,500',
        note: '江戸前丼ぶり海鮮丼 ⭐ ｜ ⚠️ 45 分內吃完（趕 teamLab 16:00）',
        backup: '備案：吉野家豊洲店 ¥800（5 分搞定）'
      },
      {
        time: '16:00', title: 'teamLab Planets TOKYO ⭐⭐⭐',
        tags: ['景點', '豐洲', '藝術'],
        location: '新豐洲 teamLab Planets',
        price: '¥3,800',
        note: '⚠️ 出發前 1 個月必須線上訂！穿短褲或可捲褲腳的褲子（會碰水、要赤腳）｜ 必看：無限水晶宇宙 ⭐⭐⭐⭐⭐'
      },
      {
        time: '18:00', title: '豐洲 → 台場', transit: true,
        tags: ['交通', '百合海鷗線'],
        location: '新豐洲 → 百合海鷗線 → 台場',
        price: '8 分 ｜ ¥270',
        note: '坐第一節車廂（無人駕駛、全景視野）⭐'
      },
      {
        time: '18:15', title: 'DiverCity 鋼彈廣場',
        tags: ['景點', '台場'],
        location: 'DiverCity Tokyo Plaza',
        note: '獨角獸鋼彈雕像 ⭐⭐⭐（19.7m）｜ 19:00 整點變身秀（夜間燈光最壯觀）⭐'
      },
      {
        time: '19:05', title: 'DiverCity 潮牌購物',
        tags: ['購物', '台場', '潮牌'],
        location: 'DiverCity 2F + 7F',
        note: 'NIKE TOKYO ⭐⭐⭐（日本限定鞋款）+ adidas Originals + Champion + Beams + GUNDAM BASE TOKYO ⭐'
      },
      {
        time: '20:00', title: 'DiverCity 美食街晚餐',
        tags: ['餐廳', '台場'],
        location: 'DiverCity 2F「東京美食森林」',
        price: '¥1,800',
        note: '築地銀だこ ハイボール酒場 ⭐ ¥1,500（章魚燒 + 高球）'
      },
      {
        time: '21:00', title: '台場海邊夜景（順道）',
        tags: ['景點', '台場'],
        location: '台場海濱',
        note: '彩虹大橋 ⭐（七色 LED）+ 小自由女神像 + 東京鐵塔遠景'
      },
      {
        time: '21:30', title: '台場 → 新宿', transit: true,
        tags: ['交通'],
        location: '百合海鷗線（15分）→ 新橋 → JR 山手線（20分）→ 新宿',
        price: '35 分 ｜ ¥500'
      },
      {
        time: '22:30', title: '回飯店、整理戰利品',
        tags: ['住宿'],
        location: '新宿飯店',
        note: '⚠️ 明天回家，先整理大行李、退稅單放護照旁'
      }
    ],
    summary: [
      { label: 'Brunch', price: '¥1,200' },
      { label: '交通', price: '¥1,410' },
      { label: '千客萬来海鮮丼', price: '¥3,500' },
      { label: 'teamLab Planets', price: '¥3,800' },
      { label: 'DiverCity 晚餐', price: '¥1,800' },
      { label: '飯店', price: '¥7,000' },
      { label: '潮牌購物（彈性）', price: '¥10,000~50,000' },
      { label: '小計（不含購物）', price: '¥18,710 / 人' }
    ]
  },

  // ===== Day 10 =====
  {
    num: 10,
    weekday: 'WED',
    day: 28,
    month: '01',
    title: '飯店 → 羽田機場',
    subtitle: '回家日（以 15:00 班機為基準）',
    items: [
      {
        time: '08:00', title: '起床、整理大行李',
        tags: ['起床'],
        location: '新宿飯店'
      },
      {
        time: '08:30', title: '7-11 早餐',
        tags: ['早餐'],
        location: '飯店附近便利商店',
        price: '¥500',
        note: '飯糰 × 2 + 三明治 + 熱咖啡'
      },
      {
        time: '09:00', title: '行李整理檢查',
        tags: ['整理'],
        location: '飯店房間',
        note: '退稅單裝袋（不能拆封）｜ 護照登機證隨身 ｜ 鋰電池行動電源隨身 ｜ 液體 >100ml 託運 ｜ 託運 23kg 隨身 7kg'
      },
      {
        time: '10:00', title: '退房',
        tags: ['退房'],
        location: '飯店大廳',
        note: '退還房卡、確認沒東西忘在房內'
      },
      {
        time: '10:15', title: '新宿 → 羽田機場', transit: true,
        tags: ['交通'],
        location: 'JR 山手線（12分）→ 品川 → 京急本線（15分）→ 羽田',
        price: '35 分 ｜ ¥620',
        backup: '備案 1：利木津巴士（60分、¥1,200）｜ 備案 2：計程車（45分、¥7,000~9,000）'
      },
      {
        time: '11:00', title: '抵達羽田機場第 3 航廈',
        tags: ['機場'],
        location: '羽田機場第 3 航廈',
        note: '台灣航班通常在第 3 航廈（國際線）'
      },
      {
        time: '11:30', title: '江戶小路午餐 ⭐',
        tags: ['餐廳', '機場'],
        location: '羽田機場 5F「TOKYO POP TOWN（江戶小路）」',
        price: '¥2,000',
        note: '仿江戶時代街道氛圍 ⭐ ｜ 首推：つるとんたん巨大碗烏龍麵 ¥1,800 ⭐'
      },
      {
        time: '12:30', title: '羽田機場 5F 觀景台 ⭐',
        tags: ['景點', '機場'],
        location: '羽田機場第 3 航廈 5F',
        price: '免費',
        note: '看飛機起降 + 晴天看富士山 + 日式庭園 + 足湯 ¥110'
      },
      {
        time: '13:00', title: '補買伴手禮',
        tags: ['購物', '機場'],
        location: '5F TOKYO POP TOWN',
        price: '¥5,000~15,000',
        note: '🍌 東京香蕉機場限定款 ⭐ + PRESS BUTTER SAND + ROYCE + YOKU MOKU + 崎陽軒燒賣便當'
      },
      {
        time: '13:30', title: 'Check-in + 退稅 + 過海關',
        tags: ['出境'],
        location: '航空公司櫃台 → 退稅櫃台 → 出境海關 → 免稅區',
        note: '⚠️ 國際線提前 2 小時抵達機場 ｜ 退稅商品不能拆封 ｜ 雪衣務必託運 ｜ 出境後免稅區買威士忌（山崎、白州、響）'
      },
      {
        time: '15:00', title: '起飛 ✈️',
        tags: ['起飛'],
        location: '羽田機場',
        note: '再見日本！下次見 ❤️'
      }
    ],
    summary: [
      { label: '早餐', price: '¥500' },
      { label: '新宿→羽田', price: '¥620' },
      { label: '機場午餐', price: '¥2,000' },
      { label: '機場伴手禮（彈性）', price: '¥5,000~15,000' },
      { label: '小計', price: '¥8,120~18,120 / 人' }
    ]
  }
];
