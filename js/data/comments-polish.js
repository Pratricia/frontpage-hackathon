/* 头版 FrontPage · 情绪版读者留言（人工精修）
 *
 * 真实评论区不是三篇小社论：
 *   - 用用户名，不用整齐的全名
 *   - 允许缩写、错字、没标点、全小写
 *   - 至少一条跑题或只说一句废话
 *   - 第 4 条是跟风/回怼，不是金句
 */
(function (global) {
  "use strict";

  global.FP_COMMENTS_POLISH = {
    "ID-01": [
      { stance: "anger", name: "rizky_ptra", likes: 2100, text: "tangan kiri??? ya Allah", zh: "左手？？？天啊" },
      { stance: "anger", name: "bayuu", likes: 420, text: "yang ribut paling beli juga nggak", zh: "吵最凶的估计也不买" },
      { stance: "observe", name: "andi_sptr", likes: 860, text: "ibu gw pernah dikasih pakai tangan kiri, sampai sekarang diomongin", zh: "我妈被人用左手递过东西，到现在还念" },
      { stance: "defend", name: "dewi.angg", likes: 310, text: "kidal kali, bukan niat", zh: "估计左撇子，不是故意" },
    ],
    "ID-02": [
      { stance: "anger", name: "siti_r", likes: 2400, text: "babi??? di iklan anak2???", zh: "猪肉？？？儿童广告？？？" },
      { stance: "observe", name: "rinaaa", likes: 940, text: "anak gw malah nanya babi itu apa…", zh: "我家孩子还问猪肉是什么……" },
      { stance: "defend", name: "budi.s", likes: 280, text: "ss-nya kepotong tuh, liat full dulu", zh: "截图是裁的吧，先看完整版" },
      { stance: "observe", name: "fitri_h", likes: 360, text: "budi.s screenshot dari mana?", zh: "budi.s 截图哪来的？" },
    ],
    "ID-03": [
      { stance: "anger", name: "fajar.n", likes: 1560, text: "jam segini promo alkohol? emg tinggal di mana", zh: "这个点推酒？住哪啊" },
      { stance: "defend", name: "maya_sari", likes: 240, text: "produknya emg minuman sih", zh: "产品本来就是酒啊" },
      { stance: "observe", name: "yusuf.h", likes: 620, text: "ganti jadi es teh 5 menit doang", zh: "换成冰茶五分钟的事" },
      { stance: "observe", name: "agus_s", likes: 290, text: "rapat 3 hari buat itu?", zh: "为这个开三天会？" },
    ],
    "ID-04": [
      { stance: "anger", name: "nadiaputri", likes: 1880, text: "modelnya kayak mau ke pantai, jualannya buat emak2", zh: "模特像去海边，卖的是给妈妈的" },
      { stance: "defend", name: "arif.w", likes: 260, text: "foto stok lama itu, ga usah dibesar2in", zh: "旧素材图，别放大" },
      { stance: "observe", name: "lia.marlina", likes: 730, text: "kakak gw jualan hijab fotonya biasa aja laris", zh: "我姐卖头巾照片很普通照样好卖" },
      { stance: "observe", name: "sinta_dew", likes: 310, text: "ya kan?", zh: "就是啊" },
    ],
    "ID-05": [
      { stance: "anger", name: "rizkyramadhan", likes: 1740, text: "ramadan promo makan siang????", zh: "斋月推午餐？？？？" },
      { stance: "defend", name: "ayu_l", likes: 270, text: "jadwal otomatis kali, bukan sengaja", zh: "可能自动排期，不是故意" },
      { stance: "observe", name: "hendra.g", likes: 690, text: "buka puasa jam 6, semua laper. kenapa jam 12", zh: "六点开斋，所有人都饿。为什么是十二点" },
      { stance: "anger", name: "tono_w", likes: 410, text: "otomatis terus", zh: "又自动" },
    ],
    "ID-06": [
      { stance: "anger", name: "bagus.p", likes: 1420, text: "no 1?? dari mana??", zh: "第一？？哪来的？？" },
      { stance: "defend", name: "wulan_s", likes: 230, text: "brand lain juga gitu", zh: "别的品牌也这样" },
      { stance: "observe", name: "joko.susilo", likes: 580, text: "warung gw aja cantumin stok asli", zh: "我的小摊都标真实库存" },
      { stance: "observe", name: "dimas_aryo", likes: 330, text: "sumber: percaya gw", zh: "来源：信我" },
    ],
    "SA-01": [
      { stance: "anger", name: "fahad_o", likes: 1980, text: "left hand??? in this market???", zh: "左手？？？在这个市场？？？" },
      { stance: "observe", name: "omar_h", likes: 910, text: "my mom would've handed it back silently", zh: "我妈会默默退回去" },
      { stance: "observe", name: "layla_n", likes: 380, text: "and then talked about it for 10 years", zh: "然后念十年" },
      { stance: "defend", name: "sara.d", likes: 340, text: "maybe he's left handed, chill", zh: "可能左撇子，冷静" },
    ],
    "SA-02": [
      { stance: "anger", name: "noura_q", likes: 2210, text: "wine glasses. family campaign. read the room", zh: "酒杯。家庭活动。看看场合" },
      { stance: "defend", name: "khalid_a", likes: 290, text: "it's a stock photo, they pulled it", zh: "素材图而已，已经撤了" },
      { stance: "observe", name: "hassan.ali", likes: 760, text: "hotel version was fine tho", zh: "酒店版就没事啊" },
      { stance: "observe", name: "mariam_s", likes: 330, text: "anyway is the mall version still up", zh: "对了，商场版还挂着吗" },
    ],
    "SA-03": [
      { stance: "anger", name: "abdullah_z", likes: 1670, text: "pork in the photo, halal in the caption. pick one", zh: "图里猪肉，文案清真。选一个" },
      { stance: "defend", name: "reem", likes: 250, text: "supplier photo, not final", zh: "供应商图，不是最终版" },
      { stance: "observe", name: "faisal.r", likes: 640, text: "one email to the supplier. one", zh: "给供应商发一封邮件。一封" },
      { stance: "observe", name: "sultan_g", likes: 300, text: "is the product even good tho", zh: "所以产品本身好用吗" },
    ],
    "SA-04": [
      { stance: "anger", name: "maha_f", likes: 1490, text: "keep politics out of shopping. not hard", zh: "别把政治带进购物。不难" },
      { stance: "defend", name: "yousef.a", likes: 310, text: "it's a map not a statement", zh: "地图而已，不是表态" },
      { stance: "observe", name: "dana_s", likes: 720, text: "one line cost a whole quarter here", zh: "一条线丢一个季度" },
      { stance: "observe", name: "tariq_h", likes: 350, text: "anyway the delivery is still slow", zh: "对了，配送还是慢" },
    ],
    "SA-05": [
      { stance: "anger", name: "huda_m", likes: 1830, text: "lunch ads at noon?? during ramadan??", zh: "中午推午餐？？斋月？？" },
      { stance: "defend", name: "nasser_q", likes: 280, text: "scheduler doesn't know the calendar", zh: "排期系统不懂日历" },
      { stance: "observe", name: "amal_s", likes: 700, text: "food ads after maghrib. simple", zh: "餐饮广告放昏礼后。简单" },
      { stance: "anger", name: "bader_s", likes: 320, text: "is the iftar menu out yet", zh: "开斋菜单出了吗" },
    ],
    "DE-01": [
      { stance: "anger", name: "lena.h", likes: 1640, text: "„Dear friend“??? erste Mail??? echt jetzt", zh: "“亲爱的朋友”？？？第一封邮件？？？认真的？" },
      { stance: "observe", name: "miriam_s", likes: 780, text: "mein chef hätte nach 3 wörtern gelöscht", zh: "我老板看三个词就删" },
      { stance: "observe", name: "felix_b", likes: 340, text: "und die lieferung dauert immer noch 5 tage", zh: "而且配送还是要五天" },
      { stance: "defend", name: "jonas_w", likes: 300, text: "war doch nett gemeint", zh: "本意挺友好的" },
    ],
    "DE-02": [
      { stance: "anger", name: "markus.w", likes: 1760, text: "„Nr. 1“ und keine Quelle?? peinlich", zh: "“第一”还没来源？？丢人" },
      { stance: "defend", name: "julia_b", likes: 320, text: "die studie gibt's, steht nur nicht drin", zh: "研究有，只是没写" },
      { stance: "observe", name: "tobias_k", likes: 820, text: "fußnote. fertig. warum jedes mal", zh: "脚注。完事。为什么每次都这样" },
      { stance: "observe", name: "nina_h", likes: 390, text: "julia, welche studie denn?", zh: "julia，哪份研究？" },
    ],
    "DE-03": [
      { stance: "anger", name: "stefan_k", likes: 1510, text: "„garantiert in 3 tagen“??? und wenn nicht?", zh: "“保证三天”？？？到不了呢？" },
      { stance: "defend", name: "anna_b", likes: 280, text: "b2b sprache, kein vertrag", zh: "B2B 说法，不是合同" },
      { stance: "observe", name: "paul_n", likes: 690, text: "wir schreiben „meist 3–5 tage“", zh: "我们写“通常 3–5 天”" },
      { stance: "observe", name: "katrin_v", likes: 310, text: "und der versand dauert trotzdem", zh: "配送还是慢" },
    ],
    "DE-04": [
      { stance: "anger", name: "svenja_r", likes: 1390, text: "„nur noch heute“ lol. jeden tag", zh: "“仅限今天”笑死。每天" },
      { stance: "defend", name: "daniel_w", likes: 260, text: "der laden hat echt wenig bestand", zh: "店里真的库存少" },
      { stance: "observe", name: "leonie_f", likes: 610, text: "ich klick die timer gar nicht mehr an", zh: "这种倒计时我都不点了" },
      { stance: "observe", name: "max_b", likes: 350, text: "glaubt keiner", zh: "没人信" },
    ],
    "JP-01": [
      { stance: "anger", name: "ケンイチ", likes: 1820, text: "え、また「日本一」？根拠は", zh: "诶，又是“日本第一”？依据呢" },
      { stance: "observe", name: "daisuke_t", likes: 740, text: "出典一行で終わる話", zh: "加一行出处就完事" },
      { stance: "defend", name: "みさき", likes: 300, text: "調査はあるらしいよ、載せてないだけで", zh: "听说调查有，只是没写" },
      { stance: "observe", name: "みゆき", likes: 360, text: "みさき どの調査？", zh: "みさき 哪份调查？" },
    ],
    "FR-01": [
      { stance: "anger", name: "camille_d", likes: 1580, text: "en anglais??? sérieux", zh: "英文？？？认真的" },
      { stance: "defend", name: "julien_m", likes: 290, text: "c'est un slogan, respirez", zh: "口号而已，深呼吸" },
      { stance: "observe", name: "sophie.l", likes: 680, text: "une ligne en français et c'est réglé", zh: "加一行法语就解决了" },
      { stance: "observe", name: "antoine_g", likes: 330, text: "et le service client répond toujours pas", zh: "客服还是不理人" },
    ],
    "BR-01": [
      { stance: "anger", name: "rafa.almeida", likes: 1710, text: "50% de quê??? cadê o preço", zh: "五折是什么？？？原价呢" },
      { stance: "defend", name: "juliana_c", likes: 270, text: "o desconto existe gente", zh: "折扣是真的各位" },
      { stance: "observe", name: "marcos_s", likes: 650, text: "marca pequena mostra, a grande não", zh: "小品牌都标，大品牌不标" },
      { stance: "observe", name: "bruna.r", likes: 340, text: "e o frete?", zh: "那运费呢？" },
    ],
    "US-01": [
      { stance: "anger", name: "jordan_lee", likes: 1930, text: "#1 by who?? source: trust me bro", zh: "第一谁评的？？来源：信我兄弟" },
      { stance: "observe", name: "morgan.reed", likes: 720, text: "one footnote. that's it", zh: "一个脚注。就这样" },
      { stance: "defend", name: "taybrooks", likes: 300, text: "the data exists, it's just not in the ad", zh: "数据有，只是没放进广告" },
      { stance: "observe", name: "casey_m", likes: 380, text: "taybrooks where's the data tho", zh: "taybrooks 数据在哪呢" },
    ],
    "AE-01": [
      { stance: "anger", name: "ahmed_m", likes: 1860, text: "wine??? family campaign???", zh: "酒？？？家庭活动？？？" },
      { stance: "defend", name: "fatima_z", likes: 310, text: "it's a prop, relax", zh: "道具而已，放松" },
      { stance: "observe", name: "saeed_n", likes: 690, text: "hotel version didn't have it", zh: "酒店版没有这个" },
      { stance: "observe", name: "mariam_h", likes: 350, text: "is the mall version still up", zh: "商场版还挂着吗" },
    ],
    "KR-02": [
      { stance: "anger", name: "민수", likes: 1740, text: "'업계 1위'? 근거는", zh: "“行业第一”？依据呢" },
      { stance: "observe", name: "준호", likes: 660, text: "출처 한 줄이면 끝", zh: "加一行来源就完事" },
      { stance: "defend", name: "서연", likes: 280, text: "내부 데이터 있다는데", zh: "听说有内部数据" },
      { stance: "observe", name: "ㅇㅇ", likes: 320, text: "서연 그 데이터 어디 있음?", zh: "서연 那数据在哪？" },
    ],
    "VN-01": [
      { stance: "anger", name: "minhtran", likes: 1650, text: "a wrong map line??? don't play with sovereignty", zh: "地图画错一条线？？？别拿主权开玩笑" },
      { stance: "defend", name: "huongle", likes: 260, text: "it's a stock image, people are overreacting", zh: "素材图而已，大家反应过度了" },
      { stance: "observe", name: "nguyen.minh", likes: 640, text: "five years in design — maps get checked twice", zh: "做设计五年，地图都要核对两遍" },
      { stance: "observe", name: "pham.anh", likes: 330, text: "checked twice and still wrong", zh: "核对两遍还能错" },
    ],
    "TH-02": [
      { stance: "anger", name: "nok_c", likes: 1490, text: "Buddha is not a prop. read the room", zh: "佛像不是道具。看看场合" },
      { stance: "defend", name: "ploy.s", likes: 250, text: "it's a background, not a mockery", zh: "只是背景，不是嘲弄" },
      { stance: "observe", name: "krit_a", likes: 600, text: "a local check would've caught this in five minutes", zh: "本地审核五分钟就能发现" },
      { stance: "observe", name: "wichai", likes: 300, text: "still up on their page btw", zh: "顺便说一句，他们主页还挂着" },
    ],
    "IN-01": [
      { stance: "anger", name: "rohan_m", likes: 1620, text: "one wrong line??? seriously", zh: "画错一条线？？？认真的" },
      { stance: "defend", name: "priya_n", likes: 270, text: "it's a stock map", zh: "素材地图而已" },
      { stance: "observe", name: "arjun_r", likes: 630, text: "local review = 10 mins", zh: "本地审核十分钟" },
      { stance: "observe", name: "neha_k", likes: 310, text: "ok but when does the sale end", zh: "行吧促销什么时候结束" },
    ],
    "NG-02": [
      { stance: "anger", name: "chinedu_o", likes: 1510, text: "northerners are thrifty??? wow", zh: "北方人天生节俭？？？哇" },
      { stance: "defend", name: "aisha_b", likes: 260, text: "it was a compliment", zh: "那是夸人" },
      { stance: "observe", name: "emeka_n", likes: 620, text: "i'm from the north. we just compare prices", zh: "我就是北方人。我们只是会比价" },
      { stance: "anger", name: "tunde_a", likes: 340, text: "their delivery is the real problem", zh: "他们家配送才是真问题" },
    ],
    "PL-01": [
      { stance: "anger", name: "marta_k", likes: 1470, text: "krzyż w reklamie??? serio", zh: "广告里的十字架？？？认真的" },
      { stance: "defend", name: "piotr_n", likes: 250, text: "to tylko grafika", zh: "只是图案" },
      { stance: "observe", name: "anna_w", likes: 590, text: "zmień na neutralny wzór i koniec", zh: "换成中性图案就完了" },
      { stance: "observe", name: "krzysiek_z", likes: 300, text: "a kiedy promocja na kawę", zh: "咖啡什么时候打折" },
    ],
    "EG-01": [
      { stance: "anger", name: "هالة", likes: 1580, text: "نبيذ في إعلان عائلي؟؟", zh: "家庭广告里有酒？？" },
      { stance: "observe", name: "منى", likes: 610, text: "أي حد عاش هنا يعرف", zh: "在这生活过的人都知道" },
      { stance: "observe", name: "كريم", likes: 320, text: "طيب المنتج نفسه حلو؟", zh: "那产品本身好用吗" },
      { stance: "defend", name: "أحمد", likes: 270, text: "مجرد صورة", zh: "只是图片" },
    ],
  };
})(window);
