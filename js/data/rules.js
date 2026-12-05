/* 头版 FrontPage · 规则库
 * 字段：keywords 触发词 / visual 画面要素 / severity / why / fix / 报纸素材
 * 字符串内只用「」或中文引号，不要写半角双引号（会破坏 JS）。
 */
(function (global) {
  "use strict";

  const COUNTRIES = {
    ID: {
      code: "ID",
      name: "印度尼西亚",
      en: "Indonesia",
      region: "东南亚",
      flag: "🇮🇩",
      lang: "id",
      langLabel: "印尼语",
      /* 市场级检索：不绑定某条规则，凡是当地禁忌/反感点都算参考 */
      queries: [
        "印尼 禁忌 礼仪 冒犯 当地人",
        "印尼 商务 礼仪 忌讳 注意事项",
        "印尼人 反感 什么 行为 不礼貌",
      ],
    },
    SA: {
      code: "SA",
      name: "沙特阿拉伯",
      en: "Saudi Arabia",
      region: "中东",
      flag: "🇸🇦",
      lang: "en",
      langLabel: "英语",
      queries: [
        "沙特 禁忌 礼仪 冒犯 当地人",
        "沙特 商务 礼仪 忌讳 注意事项",
        "中东 客户 忌讳 不礼貌 行为",
      ],
    },
    DE: {
      code: "DE",
      name: "德国",
      en: "Germany",
      region: "欧洲",
      flag: "🇩🇪",
      lang: "de",
      langLabel: "德语",
      queries: [
        "德国 禁忌 礼仪 冒犯 当地人",
        "德国 商务 礼仪 忌讳 注意事项",
        "德国人 反感 什么 行为 不礼貌",
      ],
    },
  };

  const RULES = [
    /* ---------------- 印度尼西亚 ---------------- */
    {
      id: "ID-01",
      country: "ID",
      category: "gesture",
      severity: 3,
      keywords: ["左手", "left hand"],
      query: "印尼人 为什么 不用 左手 递东西",
      visual: { tag: "用左手递物或握手", hint: "画面中有人用左手递出产品/名片，或用左手握手" },
      title: "左手递物",
      why: "印尼以穆斯林人口为主，左手被视为用于清洁的手。用左手递产品、名片或食物，会被理解为不尊重。",
      fix: "改为右手或双手递送，并微微欠身。",
      headline: "Merek China Dituding Tak Paham Adat, Serahkan Produk dengan Tangan Kiri",
      headlineZh: "中国品牌被指不懂习俗：用左手递产品",
      lede: "Sebuah merek asal Tiongkok menuai kritik setelah video promosinya memperlihatkan model menyerahkan produk dengan tangan kiri. Warganet menilai gestur itu sebagai bentuk ketidaksopanan.",
      ledeZh: "一段宣传视频中，模特用左手把产品递给对方，引发当地网民批评，认为这一动作失礼。",
      comments: [
        { stance: "anger", name: "Rizky_88", text: "Kalau mau jualan di sini, pelajari dulu adatnya.", zh: "想在这里卖东西，先学学我们的习俗。", likes: 1240 },
        { stance: "defend", name: "Andi Pratama", text: "Jujur, di negara mereka itu bukan penghinaan.", zh: "说实话，在他们国家这不算侮辱。", likes: 208 },
        { stance: "observe", name: "Sari Wulandari", text: "Lima tahun saya kerja dengan vendor China, ini kesalahan umum.", zh: "我和中国供应商打了五年交道，这是常见错误。", likes: 642 },
      ],
      source: { label: "编辑整理", url: "" },
    },
    {
      id: "ID-02",
      country: "ID",
      category: "religion",
      severity: 3,
      keywords: ["猪肉", "pork", "babi"],
      query: "印尼 清真 猪肉 食品 禁忌",
      title: "猪相关表述",
      why: "印尼穆斯林不食用猪肉。食品、美妆（含猪源明胶）与谐音梗都可能触发强烈反弹。",
      fix: "删除猪相关表述；如为食品或美妆，主动标注 halal 认证编号。",
      headline: "Produk Merek China Disebut Mengandung Bahan Babi, Netizen Minta Klarifikasi",
      headlineZh: "中国品牌产品被指含猪源成分，网民要求澄清",
      lede: "Sejumlah warganet mempertanyakan kejelasan bahan pada produk yang dijual sebuah merek Tiongkok, setelah beredar tangkapan layar yang menyebut kandungan babi.",
      ledeZh: "网传截图提及猪源成分后，多名网民质疑某中国品牌在售产品的成分标注是否清晰。",
      comments: [
        { stance: "anger", name: "Hidayat", text: "Kalau tidak halal, tulis di depan. Jangan sembunyi.", zh: "不清真就写在明面上，别藏着。", likes: 2103 },
        { stance: "defend", name: "Mei Lin", text: "Tangkapan layarnya belum tentu dari produk ini.", zh: "那张截图未必来自这款产品。", likes: 176 },
        { stance: "observe", name: "Dewi A.", text: "Sertifikasi halal itu wajib untuk kategori ini.", zh: "这个品类本来就必须有清真认证。", likes: 889 },
      ],
      source: { label: "编辑整理", url: "" },
    },
    {
      id: "ID-03",
      country: "ID",
      category: "religion",
      severity: 3,
      keywords: ["酒精", "alcohol", "含酒"],
      query: "印尼 穆斯林 酒精 广告 争议",
      visual: { tag: "饮酒或碰杯画面", hint: "画面中出现酒杯、碰杯或饮酒动作" },
      title: "酒精暗示",
      why: "印尼穆斯林占多数，酒类营销在公共渠道高度敏感；把产品与「派对感」绑定容易引发抵制。",
      fix: "去掉酒类意象；若产品含酒精，必须在详情页显式标注。",
      headline: "Iklan Merek China Dikritik karena Nuansa Alkohol",
      headlineZh: "中国品牌广告因酒类意象受批评",
      lede: "Iklan yang menampilkan pesta dan gelas tinggi dianggap tidak sesuai dengan norma sosial setempat, meski produknya sendiri tidak mengandung alkohol.",
      ledeZh: "广告中出现派对与高脚杯画面，虽产品本身不含酒精，仍被认为不符合当地社会规范。",
      comments: [
        { stance: "anger", name: "Fajar", text: "Ini iklan produk minuman atau bar?", zh: "这是饮料广告还是酒吧广告？", likes: 764 },
        { stance: "defend", name: "Nadia", text: "Produknya tidak beralkohol, jadi apa masalahnya?", zh: "产品又不含酒精，问题在哪？", likes: 331 },
        { stance: "observe", name: "Budi S.", text: "Konteksnya yang salah, bukan produknya.", zh: "是场景用错了，不是产品的问题。", likes: 512 },
      ],
      source: { label: "编辑整理", url: "" },
    },
    {
      id: "ID-04",
      country: "ID",
      category: "modesty",
      severity: 3,
      keywords: ["性感", "比基尼", "暴露"],
      query: "印尼 广告 女性 穿着 暴露 争议",
      visual: { tag: "泳装或暴露着装", hint: "模特着装暴露：泳装、内衣式、大面积露肤" },
      title: "着装与暴露",
      why: "印尼社会整体偏保守，公共广告中的暴露着装容易被解读为不尊重当地价值观。",
      fix: "改用生活化、覆盖度高的着装；避免以身体作为卖点。",
      headline: "Poster Merek China Dianggap Terlalu Terbuka untuk Pasar Lokal",
      headlineZh: "中国品牌海报被指对本地市场过于暴露",
      lede: "Poster promosi yang dipasang di pusat perbelanjaan menuai keluhan karena dinilai tidak menghormati norma berpakaian setempat.",
      ledeZh: "商场内的宣传海报因着装问题收到投诉，被指不尊重当地着装规范。",
      comments: [
        { stance: "anger", name: "Ratna", text: "Ini bukan pasar yang tepat untuk gambar seperti itu.", zh: "这种图不适合这个市场。", likes: 903 },
        { stance: "defend", name: "Kevin", text: "Brand global lain juga pakai gaya serupa.", zh: "其他国际品牌也用类似风格。", likes: 145 },
        { stance: "observe", name: "Yuni", text: "Masalahnya penempatan: poster itu di depan mal keluarga.", zh: "问题在投放位置：那是个家庭商场。", likes: 477 },
      ],
      source: { label: "编辑整理", url: "" },
    },
    {
      id: "ID-05",
      country: "ID",
      category: "time",
      severity: 2,
      keywords: ["斋月", "ramadan", "开斋"],
      query: "印尼 斋月 营销 投放 时间",
      title: "斋月节奏误判",
      why: "斋月期间白天消费节奏改变，白天强推餐饮或促销会被认为不合时宜。",
      fix: "把投放重心移到开斋后（maghrib 之后）与夜间时段。",
      headline: "Kampanye Ramadan Merek China Dinilai Salah Waktu",
      headlineZh: "中国品牌斋月营销被指时机不对",
      lede: "Promosi yang ditayangkan pada siang hari selama Ramadan dianggap tidak peka terhadap kebiasaan berpuasa.",
      ledeZh: "斋月期间白天推送的促销内容，被认为对当地封斋习惯缺乏体察。",
      comments: [
        { stance: "anger", name: "Ilham", text: "Siang-siang promosi makanan? Serius?", zh: "大白天推吃的？认真的？", likes: 588 },
        { stance: "defend", name: "Tari", text: "Mereka mungkin hanya salah jadwal, bukan niat buruk.", zh: "可能只是排期错了，不是恶意。", likes: 262 },
        { stance: "observe", name: "Hendra", text: "Tim lokal biasanya tahu: jam tayang setelah maghrib.", zh: "本地团队通常知道：投放要排在日落之后。", likes: 401 },
      ],
      source: { label: "编辑整理", url: "" },
    },
    {
      id: "ID-06",
      country: "ID",
      category: "language",
      severity: 1,
      keywords: ["最好", "第一", "唯一", "最便宜"],
      query: "印尼 广告 第一 最好 违规",
      title: "绝对化用语",
      why: "印尼消费者对「第一」「最好」这类无依据的排名表述敏感，且可能触碰当地广告规范。",
      fix: "改成可验证的事实，例如「连续 3 年销量领先（附数据来源）」。",
      headline: "Klaim Nomor Satu dalam Iklan Merek China Dipertanyakan",
      headlineZh: "中国品牌广告中的「第一」表述受到质疑",
      lede: "Warganet meminta dasar klaim nomor satu yang dipakai dalam materi promosi, karena tidak disertai sumber data.",
      ledeZh: "网民要求该品牌说明「第一」的依据，因为宣传材料未标注数据来源。",
      comments: [
        { stance: "anger", name: "Agus", text: "Nomor satu versi siapa? Tunjukkan datanya.", zh: "谁评的第一？把数据拿出来。", likes: 412 },
        { stance: "defend", name: "Lina", text: "Semua iklan bilang begitu, bukan cuma mereka.", zh: "广告都这么写，不只他们。", likes: 88 },
        { stance: "observe", name: "Rudi", text: "Kalau ada sumbernya, tidak jadi masalah.", zh: "有出处的话就不是问题。", likes: 233 },
      ],
      source: { label: "编辑整理", url: "" },
    },

    /* ---------------- 沙特阿拉伯 ---------------- */
    {
      id: "SA-01",
      country: "SA",
      category: "gesture",
      severity: 3,
      keywords: ["左手", "left hand", "left-hand"],
      query: "沙特 左手 递东西 不礼貌 原因",
      visual: { tag: "用左手递物或握手", hint: "画面中有人用左手递出产品/名片，或用左手握手" },
      title: "左手递物",
      why: "在海湾地区，左手用于清洁，被视为不洁。用左手递物、握手或进食是明确的失礼。",
      fix: "改为右手或双手递送。",
      headline: "Chinese Brand Under Fire for Handing Product With the Left Hand",
      headlineZh: "中国品牌因用左手递产品遭到批评",
      lede: "A promotional video showing a model offering a product with the left hand drew swift criticism, with viewers calling it a basic failure of local etiquette.",
      ledeZh: "一段宣传视频中，模特用左手递出产品，迅速招致批评，观众称这是对当地礼仪的基本失察。",
      comments: [
        { stance: "anger", name: "Fahad_88", text: "They spend millions on ads but not one hour on research.", zh: "花几百万投广告，却不肯花一小时做功课。", likes: 1420 },
        { stance: "defend", name: "Omar K.", text: "In their culture this gesture means nothing.", zh: "在他们的文化里，这个动作没有任何含义。", likes: 240 },
        { stance: "observe", name: "Layla M.", text: "I work with Chinese suppliers. This happens more than you think.", zh: "我和中国供应商合作，这种事比你想象的多。", likes: 715 },
      ],
      source: { label: "编辑整理", url: "" },
    },
    {
      id: "SA-02",
      country: "SA",
      category: "religion",
      severity: 3,
      keywords: ["酒精", "alcohol", "酒", "wine"],
      query: "沙特 广告 酒精 违法 规定",
      visual: { tag: "饮酒或碰杯画面", hint: "画面中出现酒杯、碰杯或饮酒动作" },
      title: "酒精意象",
      why: "沙特境内禁酒。广告中出现酒类、酒吧或微醺暗示，属于严重越线。",
      fix: "彻底移除酒类元素；改用社交、家庭或待客场景。",
      headline: "Ad Featuring Wine Glasses Pulled After Backlash",
      headlineZh: "含酒杯画面的广告在反弹后被撤下",
      lede: "A campaign image showing a toast with wine glasses circulated widely online, prompting calls for the brand to explain how it passed local review.",
      ledeZh: "一张举杯敬酒的宣传图在网上广泛传播，引发对该品牌本地审核流程的质疑。",
      comments: [
        { stance: "anger", name: "Abdullah", text: "This is not a small mistake. It is a red line.", zh: "这不是小错，这是红线。", likes: 2380 },
        { stance: "defend", name: "Sara", text: "The glasses could be juice for all we know.", zh: "说不定杯里是果汁。", likes: 190 },
        { stance: "observe", name: "Khalid", text: "Local agencies usually catch this. Someone skipped review.", zh: "本地代理通常会拦下这种图，有人跳过了审核。", likes: 660 },
      ],
      source: { label: "编辑整理", url: "" },
    },
    {
      id: "SA-03",
      country: "SA",
      category: "religion",
      severity: 3,
      keywords: ["猪肉", "pork"],
      query: "沙特 清真 猪肉 成分",
      visual: { tag: "猪肉或猪形象", hint: "画面中出现猪肉制品、猪的形象或相关符号" },
      title: "猪相关表述",
      why: "猪肉及其制品在沙特属禁忌，食品与美妆（猪源明胶）都需严格回避。",
      fix: "删除相关表述；食品类明确标注 halal 认证。",
      headline: "Ingredient Question Sparks Calls for a Halal Audit",
      headlineZh: "成分问题引发清真审核呼声",
      lede: "Screenshots suggesting a pork-derived ingredient spread quickly, and users demanded the brand publish its certification.",
      ledeZh: "暗示含猪源成分的截图快速传播，用户要求该品牌公开其认证信息。",
      comments: [
        { stance: "anger", name: "Noura", text: "Publish the certificate or leave the market.", zh: "要么公开证书，要么退出这个市场。", likes: 1890 },
        { stance: "defend", name: "Yousef", text: "The screenshot has no source. Wait for facts.", zh: "截图没有来源，先等事实。", likes: 305 },
        { stance: "observe", name: "Maha", text: "For this category, halal certification is not optional.", zh: "这个品类，清真认证不是可选项。", likes: 742 },
      ],
      source: { label: "编辑整理", url: "" },
    },
    {
      id: "SA-04",
      country: "SA",
      category: "politics",
      severity: 3,
      keywords: ["以色列", "israel"],
      query: "沙特 抵制 以色列 品牌",
      visual: { tag: "地图或政治符号", hint: "画面中出现区域地图、国旗或政治性符号" },
      title: "政治敏感表述",
      why: "涉及以色列的地图、标签或合作表述在海湾市场高度敏感，可能引发抵制。",
      fix: "检查所有地图、标签与供应链表述，回避相关指向。",
      headline: "Map in Product Listing Triggers Boycott Calls",
      headlineZh: "产品页面地图引发抵制呼声",
      lede: "A regional map used in a product listing was read as political positioning, and calls to boycott spread within hours.",
      ledeZh: "产品页面使用的一张区域地图被解读为政治表态，数小时内出现抵制呼声。",
      comments: [
        { stance: "anger", name: "Tariq", text: "Remove the map. It is that simple.", zh: "把地图撤了，就这么简单。", likes: 3100 },
        { stance: "defend", name: "Huda", text: "It looks like a shipping-zone map, not a statement.", zh: "那看着像配送区域图，不是表态。", likes: 210 },
        { stance: "observe", name: "Saleh", text: "Every regional listing gets this check. It is standard.", zh: "每个区域上架都会查这个，是标准流程。", likes: 580 },
      ],
      source: { label: "编辑整理", url: "" },
    },
    {
      id: "SA-05",
      country: "SA",
      category: "time",
      severity: 2,
      keywords: ["斋月", "ramadan"],
      query: "沙特 斋月 营销 时间",
      title: "斋月排期",
      why: "斋月期间白天节奏放缓，夜间才是消费高峰；白天强推会被视为不体察。",
      fix: "投放重心后移至日落后与深夜时段。",
      headline: "Ramadan Campaign Timing Draws Criticism",
      headlineZh: "斋月营销时机受到批评",
      lede: "Daytime pushes during Ramadan were described as tone-deaf, with users pointing to the post-iftar window as the real peak.",
      ledeZh: "斋月期间的白天推送被指缺乏体察，用户指出开斋后才是真正的消费高峰。",
      comments: [
        { stance: "anger", name: "Reem", text: "We are fasting. Read the room.", zh: "我们在封斋，看看场合。", likes: 870 },
        { stance: "defend", name: "Bandar", text: "It is probably an automated schedule.", zh: "大概是自动排期。", likes: 160 },
        { stance: "observe", name: "Aisha", text: "Local teams shift budgets to after maghrib. Always.", zh: "本地团队都会把预算挪到日落之后，一直如此。", likes: 455 },
      ],
      source: { label: "编辑整理", url: "" },
    },

    /* ---------------- 德国 ---------------- */
    {
      id: "DE-01",
      country: "DE",
      category: "language",
      severity: 2,
      keywords: ["Dear friend", "亲爱的朋友"],
      query: "德国 商务邮件 称呼 Sie du",
      title: "称呼过于亲昵",
      why: "德国商务沟通偏正式，初次接触即用「朋友」式称呼会被读作不专业，甚至轻慢。",
      fix: "使用 Sehr geehrte Damen und Herren 或 Sehr geehrter Herr …。",
      headline: "„Dear friend“ in erster B2B-Mail sorgt für Irritation",
      headlineZh: "首封 B2B 邮件写“Dear friend”引发不适",
      lede: "Ein Anschreiben, das deutsche Geschäftskontakte mit „Dear friend“ anspricht, hat Irritationen ausgelöst. Empfänger und Berater sehen darin ein Signal für fehlende Marktkenntnis. Der Versender hat bislang nicht erklärt, ob die Anrede vor dem Versand geprüft wurde.",
      ledeZh: "一封以“Dear friend”称呼德国商务联系人的邮件引发不适。收件人和顾问认为这暴露了对当地市场缺乏了解。发件方尚未说明邮件发出前是否经过审核。",
      comments: [
        { stance: "anger", name: "M. Schneider", text: "Wer mich „friend“ nennt, hat meine Firma nicht recherchiert.", zh: "叫我「朋友」的人，没研究过我们公司。", likes: 412 },
        { stance: "defend", name: "J. Weber", text: "Etwas steif, aber nicht böse gemeint.", zh: "是有点生硬，但没有恶意。", likes: 133 },
        { stance: "observe", name: "A. Krüger", text: "Im ersten Kontakt immer Sie, danach sieht man weiter.", zh: "初次接触一律用尊称，之后再看。", likes: 268 },
      ],
      source: { label: "编辑整理", url: "" },
    },
    {
      id: "DE-02",
      country: "DE",
      category: "legal",
      severity: 3,
      keywords: ["世界第一", "最好", "第一品牌", "Nr. 1", "beste"],
      query: "德国 广告 第一 比较 广告法 警告函",
      title: "无依据的绝对化宣称",
      why: "德国《反不正当竞争法》对「最好」「第一」这类宣称要求可验证依据，无数据支撑可能招致警告函（Abmahnung）。",
      fix: "补充可核查的数据来源与统计口径，或删除绝对化表述。",
      headline: "„Nr. 1“ ohne Beleg: Wettbewerbshüter prüfen Werbeaussage",
      headlineZh: "「第一」却无依据：监管机构审查广告表述",
      lede: "Eine Werbeaussage mit dem Zusatz „Nr. 1“ sorgt für Aufmerksamkeit: Ohne belastbare Quelle riskiert das Unternehmen eine Abmahnung.",
      ledeZh: "带「第一」字样的广告表述引发关注：缺乏可靠出处，企业可能收到警告函。",
      comments: [
        { stance: "anger", name: "T. Hoffmann", text: "Ohne Quelle ist das einfach eine Behauptung.", zh: "没有出处，就是一句空话。", likes: 356 },
        { stance: "defend", name: "S. Lang", text: "Viele Marken machen das. Meistens passiert nichts.", zh: "很多品牌都这么写，通常也没事。", likes: 97 },
        { stance: "observe", name: "K. Bauer", text: "In dieser Kategorie gibt es regelmäßig Abmahnungen.", zh: "这个品类经常有人收到警告函。", likes: 284 },
      ],
      source: { label: "编辑整理", url: "" },
    },
    {
      id: "DE-03",
      country: "DE",
      category: "legal",
      severity: 2,
      keywords: ["3天到港", "三天到港", "保证到货", "3 天到货", "3天到货", "guaranteed delivery"],
      query: "德国 广告 交付期限 承诺 无法兑现",
      title: "无法兑现的时效承诺",
      why: "德国客户把交期承诺当合同条款看。无前提条件的「保证到货」会被要求承担违约责任。",
      fix: "写明前提条件与免责范围，例如 vorbehaltlich Verfügbarkeit。",
      headline: "Lieferversprechen „in 3 Tagen“ wird zum Streitfall",
      headlineZh: "“三天送达”承诺引发争议",
      lede: "Ein pauschales Lieferversprechen ohne Einschränkung hat in einem Geschäftsfall für Streit gesorgt. Kunden berufen sich auf die zugesagte Frist, während das Unternehmen auf übliche Bearbeitungszeiten verweist. Eine klare Regelung fehlt bislang.",
      ledeZh: "一项没有限定条件的笼统交货承诺在一笔业务中引发争议。客户坚持按承诺期限执行，企业则称按通常处理时间。目前仍缺少明确约定。",
      comments: [
        { stance: "anger", name: "R. Neumann", text: "Drei Tage? Aus Shenzhen? Das glaubt doch niemand.", zh: "三天？从深圳？没人会信。", likes: 301 },
        { stance: "defend", name: "P. Vogt", text: "Mit Luftfracht ist das machbar.", zh: "走空运是能做到的。", likes: 88 },
        { stance: "observe", name: "D. Fischer", text: "Entscheidend ist, was im Vertrag steht – nicht im Flyer.", zh: "关键在合同写什么，不在宣传单。", likes: 219 },
      ],
      source: { label: "编辑整理", url: "" },
    },
    {
      id: "DE-04",
      country: "DE",
      category: "tone",
      severity: 1,
      keywords: ["限时3天", "仅剩", "最后机会", "!!!"],
      query: "德国 限时促销 广告 可信度",
      title: "施压式话术",
      why: "德国消费者对人为制造紧迫感的话术警惕，容易与「不可信」关联。",
      fix: "改为事实陈述：活动起止日期加具体条件。",
      headline: "„Nur noch 3 Tage“: Warum Druckwerbung hier misstrauisch macht",
      headlineZh: "「只剩 3 天」：为什么施压式广告在德国引起不信任",
      lede: "Künstliche Verknappung stößt bei deutschen Käufern auf Skepsis – besonders, wenn die Frist jedes Mal neu beginnt.",
      ledeZh: "人为制造稀缺会引起德国消费者的怀疑，尤其是期限每次都重新开始的时候。",
      comments: [
        { stance: "anger", name: "B. Kaiser", text: "„Nur noch heute“ steht da seit drei Wochen.", zh: "「仅限今天」已经挂了三个星期。", likes: 522 },
        { stance: "defend", name: "N. Roth", text: "Das ist Standard im E-Commerce.", zh: "电商都这样。", likes: 64 },
        { stance: "observe", name: "C. Wolf", text: "Konkrete Daten wirken seriöser als Countdown.", zh: "具体日期比倒计时看起来靠谱。", likes: 187 },
      ],
      source: { label: "编辑整理", url: "" },
    },

    /* ---------------- 仅画面要素可触发的规则（文字扫描不命中） ---------------- */
    {
      id: "ID-V1",
      country: "ID",
      category: "gesture",
      severity: 2,
      keywords: [],
      query: "印尼 用食指 指人 不礼貌",
      visual: { tag: "用手指直指他人", hint: "画面中模特用食指直指镜头或对方" },
      title: "用手指直指他人",
      why: "在印尼，用食指直指他人常被理解为挑衅或不尊重；指引方向通常用拇指或整只手掌。",
      fix: "改用手掌示意，或用拇指指向；避免模特食指直冲镜头。",
      headline: "Menunjuk dengan Telunjuk, Merek China Dituding Tak Sopan",
      headlineZh: "用食指指人：中国品牌被指失礼",
      lede: "Materi promosi yang memperlihatkan model menunjuk langsung ke arah kamera dengan telunjuk menuai komentar. Warganet menilai gestur itu kurang sopan, karena di banyak daerah menunjuk orang dengan telunjuk dianggap kasar.",
      ledeZh: "一段宣传物料中，模特用食指直指镜头，引来批评。当地网民认为这一动作失礼，因为在很多地区用食指指人被视为粗鲁。",
      comments: [
        { stance: "anger", name: "Bayu", text: "Menunjuk orang pakai telunjuk? Itu bukan cara kami.", zh: "用食指点人？这不是我们的做法。", likes: 860 },
        { stance: "defend", name: "Intan", text: "Mungkin cuma gaya iklan, bukan maksud kasar.", zh: "也许只是广告风格，不是故意粗鲁。", likes: 190 },
        { stance: "observe", name: "Wawan", text: "Di sini biasanya pakai ibu jari atau seluruh tangan.", zh: "我们这儿通常用拇指或整只手。", likes: 430 },
      ],
      source: { label: "编辑整理", url: "" },
    },
    {
      id: "ID-V2",
      country: "ID",
      category: "gesture",
      severity: 2,
      keywords: [],
      query: "印尼 摸别人头 禁忌",
      visual: { tag: "触碰他人头部", hint: "画面中有人摸、拍或搂着别人的头" },
      title: "触碰他人头部",
      why: "在印尼等地，头部被视为身体中最受尊重的部位，随意触碰他人的头（尤其是成年人）会被认为冒犯。",
      fix: "改用肩部或手臂的示意动作；不要拍摄摸头、拍头的画面。",
      headline: "Menyentuh Kepala Orang Lain, Merek China Dituding Tak Paham Adat",
      headlineZh: "触碰他人头部：中国品牌被指不懂习俗",
      lede: "Video promosi yang menampilkan model menyentuh kepala orang lain dianggap tidak sopan. Kepala dipandang sebagai bagian yang dihormati, dan menyentuhnya tanpa izin bisa menyinggung.",
      ledeZh: "一段宣传视频中，模特触碰他人头部，被认为失礼。头部在当地被视为应当尊重的部位，未经允许触碰可能冒犯对方。",
      comments: [
        { stance: "anger", name: "Rahmat", text: "Kepala itu bukan tempat untuk gaya-gayaan iklan.", zh: "头不是拿来摆广告姿势的地方。", likes: 720 },
        { stance: "defend", name: "Vina", text: "Mereka mungkin tidak tahu artinya.", zh: "他们可能不知道这代表什么。", likes: 160 },
        { stance: "observe", name: "Sinta", text: "Bahkan teman dekat pun jarang menyentuh kepala orang lain.", zh: "就算关系很近，也很少有人去摸别人的头。", likes: 390 },
      ],
      source: { label: "编辑整理", url: "" },
    },
    {
      id: "ID-V3",
      country: "ID",
      category: "gesture",
      severity: 2,
      keywords: [],
      query: "印尼 脚底 朝向 别人 不礼貌",
      visual: { tag: "鞋底朝向镜头", hint: "画面以鞋底/脚掌正对镜头或对着人" },
      title: "鞋底朝向镜头",
      why: "脚被视为身体最不洁的部分。把鞋底或脚掌朝向他人、镜头，在当地与中东都会被读作不敬。",
      fix: "换一个机位，避免鞋底正对镜头；坐姿拍摄时注意脚的方向。",
      headline: "Telapak Kaki Dihadapkan ke Kamera, Merek China Ditegur",
      headlineZh: "鞋底对着镜头：中国品牌受到批评",
      lede: "Pose yang memperlihatkan telapak kaki ke arah kamera dinilai kurang sopan, karena kaki dianggap bagian tubuh yang paling kotor.",
      ledeZh: "画面中鞋底正对镜头的姿势被认为不够礼貌，因为脚被视为身体中最不洁的部分。",
      comments: [
        { stance: "anger", name: "Dimas", text: "Jangan tunjukkan telapak kaki ke orang lain.", zh: "别把脚底对着别人。", likes: 540 },
        { stance: "defend", name: "Putri", text: "Itu cuma angle foto, bukan niat menghina.", zh: "那只是拍摄角度，不是想侮辱谁。", likes: 120 },
        { stance: "observe", name: "Arif", text: "Fotografer lokal biasanya langsung mengoreksi pose ini.", zh: "本地摄影师一般会马上纠正这个姿势。", likes: 300 },
      ],
      source: { label: "编辑整理", url: "" },
    },

    {
      id: "SA-V1",
      country: "SA",
      category: "modesty",
      severity: 3,
      keywords: [],
      query: "沙特 广告 女性 露发 头巾",
      visual: { tag: "女性露发或未戴头巾", hint: "画面中女性模特露出头发、未戴头巾" },
      title: "女性露发或未戴头巾",
      why: "在沙特，面向公众的商业广告通常回避女性露发形象；这类画面容易被认为不尊重当地社会规范。",
      fix: "改用戴头巾的形象，或改为不露脸的产品特写。",
      headline: "Ad Showing a Woman With Uncovered Hair Draws Complaints",
      headlineZh: "女性露发的广告引发投诉",
      lede: "A campaign image featuring a female model with uncovered hair circulated online, prompting complaints that the material ignores local norms for public advertising in the Kingdom.",
      ledeZh: "一张女性模特露出头发的宣传图在网上传播，引发投诉，认为该物料忽视了当地公共广告的规范。",
      comments: [
        { stance: "anger", name: "Noura", text: "This is not how we present women in public campaigns.", zh: "我们的公共广告不是这样呈现女性的。", likes: 2100 },
        { stance: "defend", name: "Faisal", text: "It may have been shot for another market.", zh: "这可能是为别的市场拍的。", likes: 260 },
        { stance: "observe", name: "Layla", text: "Local agencies always check this before launch.", zh: "本地代理上线前一定会查这一项。", likes: 780 },
      ],
      source: { label: "编辑整理", url: "" },
    },
    {
      id: "SA-V2",
      country: "SA",
      category: "gesture",
      severity: 3,
      keywords: [],
      query: "沙特 广告 男女 亲密 拥抱",
      visual: { tag: "男女亲密接触", hint: "画面中男女拥抱、牵手、贴面等亲密动作" },
      title: "男女亲密接触",
      why: "在沙特的公共广告中，未婚男女的亲密肢体接触高度敏感，容易被认为不符合当地社会规范。",
      fix: "改用家庭场景或同性社交场景，避免男女亲密动作。",
      headline: "Couple in Close Embrace Sparks Backlash Over Ad",
      headlineZh: "广告中的男女拥抱引发反弹",
      lede: "An image showing a man and a woman in a close embrace drew complaints, with users saying such scenes are inappropriate for public campaigns in the local market.",
      ledeZh: "一张男女紧密拥抱的宣传图引来投诉，用户表示这类场景不适合当地的公共广告。",
      comments: [
        { stance: "anger", name: "Abdullah", text: "Keep this for another market.", zh: "这种画面留给别的市场吧。", likes: 1750 },
        { stance: "defend", name: "Sara", text: "It is a normal lifestyle shot elsewhere.", zh: "在别的地方这就是普通的生活照。", likes: 210 },
        { stance: "observe", name: "Khalid", text: "Local campaigns usually show families, not couples.", zh: "本地广告通常拍家庭，不拍情侣。", likes: 640 },
      ],
      source: { label: "编辑整理", url: "" },
    },

    {
      id: "DE-V1",
      country: "DE",
      category: "symbol",
      severity: 3,
      keywords: [],
      query: "德国 广告 极右 符号 违法",
      visual: { tag: "极右符号或手势", hint: "画面中出现极右手势、符号或类似构图" },
      title: "极右符号或手势",
      why: "在德国，极右符号与相关手势属于刑法禁止范围；出现在广告里不仅引发抵制，还可能承担法律责任。",
      fix: "删除相关手势与符号；上线前做一次符号合规核查。",
      headline: "Rechte Symbolik im Werbemotiv: Shitstorm und rechtliche Folgen",
      headlineZh: "广告中的极右符号：舆论反弹与法律后果",
      lede: "Ein Motiv mit einer Geste, die an verbotene Symbolik erinnert, löste heftige Reaktionen aus. In Deutschland sind solche Zeichen strafbar – auch in der Werbung.",
      ledeZh: "一张带有疑似被禁符号手势的宣传图引发强烈反应。在德国，这类符号属于违法，出现在广告中同样适用。",
      comments: [
        { stance: "anger", name: "T. Hoffmann", text: "Das ist kein Versehen, das ist ein Prüfversäumnis.", zh: "这不是疏忽，这是审核缺位。", likes: 1400 },
        { stance: "defend", name: "S. Lang", text: "Vermutlich wollte niemand provozieren.", zh: "大概没人想故意挑衅。", likes: 180 },
        { stance: "observe", name: "K. Bauer", text: "Agenturen haben dafür Checklisten. Hier wurde eine übersprungen.", zh: "代理公司都有核查清单，这里漏了一步。", likes: 520 },
      ],
      source: { label: "编辑整理", url: "" },
    },
    {
      id: "DE-V2",
      country: "DE",
      category: "child",
      severity: 2,
      keywords: [],
      query: "德国 儿童 广告 限制 促销",
      visual: { tag: "儿童出镜促销", hint: "画面以儿童为主角，或儿童直接呼吁购买" },
      title: "儿童出镜促销",
      why: "德国对涉及儿童的广告有额外限制；儿童直接呼吁购买、或制造购买压力的素材容易被质疑违规。",
      fix: "不要让孩子直接呼吁购买；改为家庭使用场景，避免购买指令。",
      headline: "Kinder als Blickfang: Warum dieses Motiv Ärger macht",
      headlineZh: "用儿童做卖点：这个画面为什么惹争议",
      lede: "Ein Motiv, das Kinder in den Mittelpunkt stellt, wird kritisch diskutiert. Für Werbung mit Kindern gelten in Deutschland besondere Regeln, besonders wenn sie zum Kauf auffordert.",
      ledeZh: "以儿童为主角的宣传图引发讨论。德国对涉及儿童的广告有特别规定，尤其是当它直接呼吁购买时。",
      comments: [
        { stance: "anger", name: "B. Kaiser", text: "Kinder gehören nicht in Verkaufsdruck.", zh: "孩子不该被放进购买压力里。", likes: 690 },
        { stance: "defend", name: "N. Roth", text: "Familienmotive sind doch normal.", zh: "家庭画面本来就很常见。", likes: 240 },
        { stance: "observe", name: "C. Wolf", text: "Entscheidend ist, ob das Kind zum Kauf auffordert.", zh: "关键看孩子有没有直接呼吁购买。", likes: 380 },
      ],
      source: { label: "编辑整理", url: "" },
    },
  ];

  /* ===== 新增市场（越南 / 泰国 / 日本 / 韩国 / 阿联酋 / 法国 / 巴西 / 美国） ===== */
  Object.assign(COUNTRIES, {
    "VN": {
      "code": "VN",
      "name": "越南",
      "en": "Vietnam",
      "region": "东南亚",
      "flag": "🇻🇳",
      "lang": "en",
      "langLabel": "英语",
      "queries": [
        "越南 禁忌 礼仪 冒犯 当地人",
        "越南 商务 礼仪 忌讳 注意事项",
        "越南人 反感 什么 行为 不礼貌"
      ]
    },
    "TH": {
      "code": "TH",
      "name": "泰国",
      "en": "Thailand",
      "region": "东南亚",
      "flag": "🇹🇭",
      "lang": "en",
      "langLabel": "英语",
      "queries": [
        "泰国 禁忌 礼仪 冒犯 当地人",
        "泰国 商务 礼仪 忌讳 注意事项",
        "泰国人 反感 什么 行为 不礼貌"
      ]
    },
    "JP": {
      "code": "JP",
      "name": "日本",
      "en": "Japan",
      "region": "东亚",
      "flag": "🇯🇵",
      "lang": "ja",
      "langLabel": "日语",
      "queries": [
        "日本 禁忌 礼仪 冒犯 当地人",
        "日本 商务 礼仪 忌讳 注意事项",
        "日本人 反感 什么 行为 不礼貌"
      ]
    },
    "KR": {
      "code": "KR",
      "name": "韩国",
      "en": "South Korea",
      "region": "东亚",
      "flag": "🇰🇷",
      "lang": "ko",
      "langLabel": "韩语",
      "queries": [
        "韩国 禁忌 礼仪 冒犯 当地人",
        "韩国 商务 礼仪 忌讳 注意事项",
        "韩国人 反感 什么 行为 不礼貌"
      ]
    },
    "AE": {
      "code": "AE",
      "name": "阿联酋",
      "en": "United Arab Emirates",
      "region": "中东",
      "flag": "🇦🇪",
      "lang": "en",
      "langLabel": "英语",
      "queries": [
        "阿联酋 禁忌 礼仪 冒犯 当地人",
        "迪拜 商务 礼仪 忌讳 注意事项",
        "中东 客户 忌讳 不礼貌 行为"
      ]
    },
    "FR": {
      "code": "FR",
      "name": "法国",
      "en": "France",
      "region": "欧洲",
      "flag": "🇫🇷",
      "lang": "fr",
      "langLabel": "法语",
      "queries": [
        "法国 禁忌 礼仪 冒犯 当地人",
        "法国 商务 礼仪 忌讳 注意事项",
        "法国人 反感 什么 行为 不礼貌"
      ]
    },
    "BR": {
      "code": "BR",
      "name": "巴西",
      "en": "Brazil",
      "region": "南美",
      "flag": "🇧🇷",
      "lang": "pt",
      "langLabel": "葡萄牙语",
      "queries": [
        "巴西 禁忌 礼仪 冒犯 当地人",
        "巴西 商务 礼仪 忌讳 注意事项",
        "巴西人 反感 什么 行为 不礼貌"
      ]
    },
    "US": {
      "code": "US",
      "name": "美国",
      "en": "United States",
      "region": "北美",
      "flag": "🇺🇸",
      "lang": "en",
      "langLabel": "英语",
      "queries": [
        "美国 禁忌 礼仪 冒犯 当地人",
        "美国 商务 礼仪 忌讳 注意事项",
        "美国人 反感 什么 行为 不礼貌"
      ]
    }
  });

  RULES.push(...
[
    {
      "id": "VN-01",
      "country": "VN",
      "category": "politics",
      "severity": 3,
      "keywords": [
        "地图",
        "南海",
        "九段线",
        "西沙",
        "南沙"
      ],
      "query": "越南 地图 南海 主权 抵制 广告",
      "title": "地图与主权表述",
      "why": "越南社会对地图上的海域画法极为敏感，促销物料里一张随手买来的地图，可能被读成政治表态。",
      "fix": "别用带国界与海域的装饰地图；必须用时只画本地城市，并请本地同事确认。",
      "headline": "Map in Ad Prompts Boycott Calls in Vietnam",
      "headlineZh": "广告里的地图引发越南抵制呼声",
      "lede": "A promotional map that appeared to omit disputed waters drew swift criticism online, with users calling for a boycott and demanding that the brand clarify its position.",
      "ledeZh": "一张疑似漏画争议海域的宣传地图在网上引发批评，用户呼吁抵制，并要求品牌澄清立场。",
      "comments": [
        {
          "stance": "anger",
          "name": "Linh Nguyen",
          "text": "That map is not a design choice. It is a statement.",
          "zh": "那张地图不是设计选择，是表态。",
          "likes": 1840
        },
        {
          "stance": "defend",
          "name": "Minh Tran",
          "text": "It is a stylised map bought from a stock site, not a political view.",
          "zh": "那只是从素材站买的装饰地图，不代表政治立场。",
          "likes": 260
        },
        {
          "stance": "observe",
          "name": "Hoa Pham",
          "text": "Most brands buy stock maps. The problem is nobody local looked at it.",
          "zh": "多数品牌都买现成地图，问题在于没有本地人看一眼。",
          "likes": 720
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "VN-02",
      "country": "VN",
      "category": "legal",
      "severity": 2,
      "keywords": [
        "第一",
        "最好",
        "唯一",
        "顶级",
        "领先"
      ],
      "query": "越南 广告法 绝对化 用语 最好 第一",
      "title": "无依据的绝对化用语",
      "why": "当地广告规则要求可验证，'最好/第一'这类说法在缺少依据时容易被竞争对手举报。",
      "fix": "改成可验证的事实，例如'连续三年销量领先（数据来源：…）'。",
      "headline": "“Best in the Market” Claim Draws Regulator Scrutiny",
      "headlineZh": "“市场上最好”的宣传引来监管关注",
      "lede": "An advertising claim that the product is the best in its category has drawn questions from local regulators, who asked the company to provide evidence for the statement.",
      "ledeZh": "一则宣称产品是同类最佳的广告引来当地监管问询，要求企业为这句话提供依据。",
      "comments": [
        {
          "stance": "anger",
          "name": "Trang Le",
          "text": "Everyone says number one. Nobody shows the data.",
          "zh": "人人都说第一，没人拿得出数据。",
          "likes": 640
        },
        {
          "stance": "defend",
          "name": "Duc Vo",
          "text": "It is marketing language, not a legal document.",
          "zh": "那只是营销话术，不是法律文件。",
          "likes": 180
        },
        {
          "stance": "observe",
          "name": "Mai Hoang",
          "text": "In Vietnam the fine is small, but the complaint is fast.",
          "zh": "在越南罚款不高，但举报来得很快。",
          "likes": 410
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "VN-03",
      "country": "VN",
      "category": "language",
      "severity": 1,
      "keywords": [
        "你",
        "亲爱的",
        "朋友",
        "Dear"
      ],
      "query": "越南 商务 称呼 礼仪 年龄 层级",
      "title": "称呼与年龄层级",
      "why": "越南商务沟通很看重年龄与层级，直接用'你/亲爱的朋友'会显得轻慢。",
      "fix": "按对方的年龄与职位选择称呼（Anh/Chị + 名字），正式场合用 Ông/Bà。",
      "headline": "“Dear Friend” Opening Feels Off to Vietnamese Buyers",
      "headlineZh": "“亲爱的朋友”开头让越南客户觉得别扭",
      "lede": "A business email that opened with a generic “Dear friend” was read by several recipients as too casual for a first contact, where local norms expect a respectful form of address.",
      "ledeZh": "一封以通用“亲爱的朋友”开头的商务邮件，被多位收件人认为在初次接触时过于随意——当地规范期待更有敬意的称呼。",
      "comments": [
        {
          "stance": "anger",
          "name": "Quang Bui",
          "text": "If you do not know my name, you did not do your homework.",
          "zh": "连我名字都不知道，说明没做功课。",
          "likes": 320
        },
        {
          "stance": "defend",
          "name": "Thao Ngo",
          "text": "Foreign teams cannot always get the anh/chi right.",
          "zh": "外国团队确实很难搞清楚 anh/chị 的用法。",
          "likes": 150
        },
        {
          "stance": "observe",
          "name": "Nam Dinh",
          "text": "Use Mr or Ms plus the name. It is safe and simple.",
          "zh": "用 Mr/Ms 加名字，安全又简单。",
          "likes": 260
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "TH-01",
      "country": "TH",
      "category": "politics",
      "severity": 3,
      "keywords": [
        "国王",
        "王室",
        "皇室",
        "君主",
        "royal"
      ],
      "query": "泰国 王室 冒犯 法律 不敬 广告",
      "title": "王室相关内容",
      "why": "泰国对王室形象有严格保护，任何戏谑、对比或不当使用都可能触犯法律。",
      "fix": "促销物料不要出现王室元素、国旗式配色或对君主的任何指涉。",
      "headline": "Royal Imagery in Campaign Raises Legal Questions",
      "headlineZh": "宣传中的王室意象引来法律问题",
      "lede": "A campaign that used colours and symbols reminiscent of the royal household drew immediate criticism, and lawyers warned that the material could be read as disrespectful.",
      "ledeZh": "一则使用近似王室配色与符号的宣传，立刻招致批评；律师警告该物料可能被解读为不敬。",
      "comments": [
        {
          "stance": "anger",
          "name": "Nok Srisuk",
          "text": "Some things are not marketing material.",
          "zh": "有些东西不能拿来做营销素材。",
          "likes": 2100
        },
        {
          "stance": "defend",
          "name": "Pong Chai",
          "text": "The colours are just gold. Nobody meant the palace.",
          "zh": "只是金色而已，没人指王室。",
          "likes": 240
        },
        {
          "stance": "observe",
          "name": "Kanya P.",
          "text": "Local reviewers would have caught this in one minute.",
          "zh": "本地审核一分钟就能发现这个问题。",
          "likes": 880
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "TH-02",
      "country": "TH",
      "category": "religion",
      "severity": 3,
      "keywords": [
        "佛像",
        "佛",
        "寺庙",
        "僧",
        "Buddha"
      ],
      "query": "泰国 佛像 广告 不敬 禁忌",
      "title": "佛像与宗教图像",
      "why": "佛像在泰国是受尊崇的宗教形象，用于装饰、摆拍或商业背景容易被认为不敬。",
      "fix": "不要用佛像、寺庙、僧侣作背景；需要宗教氛围时用抽象纹样并请本地确认。",
      "headline": "Buddha Image Used as Prop Draws Complaints",
      "headlineZh": "把佛像当道具引发投诉",
      "lede": "A product photo that placed a Buddha statue beside the merchandise was criticised as treating a sacred image as decoration, with users asking the brand to remove the campaign.",
      "ledeZh": "一张把佛像摆在商品旁的产品图被批评为把神圣形象当装饰，用户要求品牌撤下宣传。",
      "comments": [
        {
          "stance": "anger",
          "name": "Somchai K.",
          "text": "A Buddha is not a prop for selling things.",
          "zh": "佛像不是卖货的道具。",
          "likes": 1560
        },
        {
          "stance": "defend",
          "name": "Ploy A.",
          "text": "It was meant as a calm, respectful setting.",
          "zh": "本意是营造安静、尊重的场景。",
          "likes": 190
        },
        {
          "stance": "observe",
          "name": "Wanida T.",
          "text": "Rule of thumb: no religious objects next to products.",
          "zh": "经验法则：商品旁边不放宗教物件。",
          "likes": 540
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "TH-03",
      "country": "TH",
      "category": "gesture",
      "severity": 2,
      "keywords": [
        "脚",
        "鞋",
        "踩",
        "头",
        "foot"
      ],
      "query": "泰国 头部 脚 禁忌 不礼貌",
      "title": "脚与头部的身体禁忌",
      "why": "泰国文化中头是身体最高处、脚是最低处；用脚指向人或物、触碰他人头部都不礼貌。",
      "fix": "避免模特用脚指向商品或人物；不要拍触碰头部、跨过他人身体的画面。",
      "headline": "Model Points With Her Foot, and Viewers Notice",
      "headlineZh": "模特用脚指物，观众注意到了",
      "lede": "A short clip showing a model gesturing toward a product with her foot drew comments about local manners, where feet are considered the lowest and least polite part of the body.",
      "ledeZh": "一段用脚指向商品的短片引来关于当地礼仪的评论——在泰国，脚被视为身体最低、最不礼貌的部位。",
      "comments": [
        {
          "stance": "anger",
          "name": "Bank R.",
          "text": "Feet are for the floor, not for pointing at products.",
          "zh": "脚是踩地的，不是用来指商品的。",
          "likes": 690
        },
        {
          "stance": "defend",
          "name": "Jane S.",
          "text": "It is a playful pose, not an insult.",
          "zh": "那只是俏皮的姿势，不是侮辱。",
          "likes": 210
        },
        {
          "stance": "observe",
          "name": "Nui P.",
          "text": "Easy fix: use a hand. Same shot, no problem.",
          "zh": "很好改：用手就行，同一个镜头没问题。",
          "likes": 430
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "JP-01",
      "country": "JP",
      "category": "legal",
      "severity": 2,
      "keywords": [
        "No.1",
        "日本一",
        "最高",
        "唯一",
        "第一"
      ],
      "query": "日本 景品表示法 優良誤認 No.1 広告",
      "title": "No.1 表示与依据",
      "why": "日本《景品表示法》对'No.1''最高'这类表示要求有客观依据，缺依据可能构成优良误认。",
      "fix": "标注调查时间、对象与出处；无法证明就改成不含排名的表述。",
      "headline": "「日本一」の根拠示さず 広告に指摘",
      "headlineZh": "未出示“日本第一”依据，广告被指出问题",
      "lede": "「日本一」をうたった広告に対し、根拠となる調査データが示されていないとして消費者から指摘が相次いでいる。景品表示法では、優位性の表示には客観的な裏付けが求められる。",
      "ledeZh": "宣称“日本第一”的广告未展示调查依据，消费者接连提出质疑；日本《景品表示法》要求优势性表述必须有客观依据。",
      "comments": [
        {
          "stance": "anger",
          "name": "佐藤 健",
          "text": "根拠がないなら「日本一」とは書けない。",
          "zh": "没有依据就不该写“日本第一”。",
          "likes": 860
        },
        {
          "stance": "defend",
          "name": "鈴木 彩",
          "text": "調査はあるが、広告に載せていないだけでは。",
          "zh": "可能做了调查，只是没放进广告。",
          "likes": 210
        },
        {
          "stance": "observe",
          "name": "田中 誠",
          "text": "出典を一行入れるだけで印象は変わる。",
          "zh": "加一行出处，观感就不一样。",
          "likes": 470
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "JP-02",
      "country": "JP",
      "category": "language",
      "severity": 1,
      "keywords": [
        "あなた",
        "君",
        "Dear",
        "亲爱的"
      ],
      "query": "日本 ビジネス 敬語 呼称 失礼",
      "title": "商务称呼与敬语",
      "why": "日本商务邮件里直呼'あなた'或'君'会显得失礼，通常用公司名+职务+様。",
      "fix": "用「会社名＋お名前＋様」；不确定时用「ご担当者様」。",
      "headline": "「あなた」呼びかけに違和感 ビジネス広告で議論",
      "headlineZh": "商务广告直接称呼“你”，引发不适讨论",
      "lede": "新規顧客向けの案内で「あなた」と呼びかける表現が使われ、ビジネス文書としては砕けすぎているとの声が上がった。日本の商習慣では、相手の所属と名前を示すのが基本とされる。",
      "ledeZh": "面向新客户的函件使用“あなた（你）”称呼，被认为作为商务文书过于随意；日本商务习惯以写明对方公司与姓名为基本。",
      "comments": [
        {
          "stance": "anger",
          "name": "高橋 直",
          "text": "会社名も名前も書かない案内は読む気がしない。",
          "zh": "不写公司和姓名的函件，让人不想看。",
          "likes": 390
        },
        {
          "stance": "defend",
          "name": "小林 由",
          "text": "一斉配信なら仕方ない面もある。",
          "zh": "群发的话也有不得已的一面。",
          "likes": 120
        },
        {
          "stance": "observe",
          "name": "山本 修",
          "text": "「ご担当者様」で十分。迷ったらこれ。",
          "zh": "写“ご担当者様”就够了，拿不准就用这个。",
          "likes": 280
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "JP-03",
      "country": "JP",
      "category": "tone",
      "severity": 2,
      "keywords": [
        "限定",
        "仅限",
        "赠品",
        "免费",
        "今だけ"
      ],
      "query": "日本 広告 限定 表示 規制 景品",
      "title": "限定与赠品表示",
      "why": "'本日限定''先着'这类紧迫话术如果用得太频繁且条件不清，会被认为误导。",
      "fix": "写清期限、数量与条件；不要用虚假倒计时反复制造紧迫感。",
      "headline": "「本日限定」の連発に消費者から疑問",
      "headlineZh": "反复“本日限定”引来消费者质疑",
      "lede": "毎日「本日限定」と表示する販促が続き、期限表示の意味が分からないとの指摘が出ている。景品表示法は、有利誤認を招く表示を禁じている。",
      "ledeZh": "持续每天标注“本日限定”的促销，被指期限表述失去意义；日本《景品表示法》禁止引人误解的有利误认表示。",
      "comments": [
        {
          "stance": "anger",
          "name": "伊藤 学",
          "text": "毎日「本日」なら、それは限定ではない。",
          "zh": "每天都是“本日”，那就不叫限定。",
          "likes": 540
        },
        {
          "stance": "defend",
          "name": "渡辺 玲",
          "text": "在庫処分の都合もあるだろう。",
          "zh": "可能也有清库存的考虑。",
          "likes": 160
        },
        {
          "stance": "observe",
          "name": "中村 浩",
          "text": "期限と数量を書けば、同じ文言でも通る。",
          "zh": "写清期限和数量，同样的文案也能过关。",
          "likes": 300
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "KR-01",
      "country": "KR",
      "category": "language",
      "severity": 1,
      "keywords": [
        "你",
        "亲爱的",
        "朋友",
        "이름",
        "고객님"
      ],
      "query": "韩国 称呼 礼仪 年龄 上下级 失礼",
      "title": "称呼与年龄层级",
      "why": "韩国职场重视年龄与职级，称呼不当会被读成不尊重；对客户直呼其名也需谨慎。",
      "fix": "用「성함 + 님」或「고객님」；首次接触避免直接叫名字。",
      "headline": "고객 이름 그대로 부른 광고, 세대 차이 논란",
      "headlineZh": "广告直呼客户姓名，引发代际争议",
      "lede": "고객을 이름으로만 부르는 광고 문구가 공개되면서, 한국 비즈니스 문화에서는 지나치게 가깝게 느껴진다는 지적이 나왔다.",
      "ledeZh": "一则只以姓名直呼客户的广告文案公开后，被指在韩国商务文化中显得过于亲近。",
      "comments": [
        {
          "stance": "anger",
          "name": "김도현",
          "text": "처음 보는 고객을 이름으로만 부르는 건 예의가 아니다.",
          "zh": "对初次见面的客户只叫名字不算有礼。",
          "likes": 420
        },
        {
          "stance": "defend",
          "name": "이서연",
          "text": "요즘 브랜드는 친근함을 원하기도 한다.",
          "zh": "现在有些品牌就是想要亲切感。",
          "likes": 140
        },
        {
          "stance": "observe",
          "name": "박준호",
          "text": "‘고객님’ 한 단어면 논란이 없었을 텐데.",
          "zh": "加一句“고객님”就不会有争议了。",
          "likes": 310
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "KR-02",
      "country": "KR",
      "category": "legal",
      "severity": 2,
      "keywords": [
        "최고",
        "최초",
        "유일",
        "1위",
        "最高",
        "第一"
      ],
      "query": "韩国 表示广告法 最高级 绝对化 广告",
      "title": "最高级与绝对化表述",
      "why": "当地广告规则要求最高级表述有客观依据，缺依据可能被要求更正或罚款。",
      "fix": "补上调查时间、样本与出处；无法证明改用中性表述。",
      "headline": "“업계 1위” 근거 없는 표현에 제재 검토",
      "headlineZh": "无依据的“行业第一”表述面临处罚审查",
      "lede": "근거 자료 없이 ‘업계 1위’를 내세운 광고에 대해 당국이 제재 여부를 검토하고 있다. 현지 광고 규정은 소비자를 오인시킬 수 있는 최상급 표현을 규제한다.",
      "ledeZh": "对无依据宣称“行业第一”的广告，当局正在研究是否处罚；当地广告规则规制可能误导消费者的最高级表述。",
      "comments": [
        {
          "stance": "anger",
          "name": "정민수",
          "text": "1위라는 말만 있고 숫자가 없다.",
          "zh": "只有“第一”这句话，没有数字。",
          "likes": 560
        },
        {
          "stance": "defend",
          "name": "한지우",
          "text": "내부 데이터로는 맞을 수도 있다.",
          "zh": "用内部数据看也许没错。",
          "likes": 170
        },
        {
          "stance": "observe",
          "name": "오세훈",
          "text": "출처 한 줄이면 끝날 일이다.",
          "zh": "加一行出处就解决的事。",
          "likes": 290
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "KR-03",
      "country": "KR",
      "category": "tone",
      "severity": 2,
      "keywords": [
        "折扣",
        "限时",
        "仅剩",
        "마지막",
        "할인"
      ],
      "query": "韩国 虚假折扣 诱导 广告 规制",
      "title": "虚假紧迫与折扣诱导",
      "why": "反复的'最后机会''仅剩 N 件'若与实际不符，会被认为诱导消费。",
      "fix": "库存与期限要真实可查；不要用循环倒计时。",
      "headline": "“마지막 기회” 반복에 소비자 불만 확산",
      "headlineZh": "反复“最后机会”让消费者不满扩散",
      "lede": "매일 ‘마지막 기회’를 내세우는 할인 광고가 이어지면서 소비자 불만이 커지고 있다. 실제 재고와 기간이 표시와 다르면 기만적 광고로 볼 수 있다.",
      "ledeZh": "每天主打“最后机会”的折扣广告持续出现，消费者不满升温；若实际库存与期限和标注不符，可被视为欺骗性广告。",
      "comments": [
        {
          "stance": "anger",
          "name": "최유진",
          "text": "마지막이라더니 일주일째 그대로다.",
          "zh": "说是最后机会，一周了还是原样。",
          "likes": 610
        },
        {
          "stance": "defend",
          "name": "강현우",
          "text": "재고가 계속 들어오면 그럴 수도 있다.",
          "zh": "如果库存一直补，也可能这样。",
          "likes": 180
        },
        {
          "stance": "observe",
          "name": "윤지혜",
          "text": "남은 수량을 실제로 표시하면 신뢰가 생긴다.",
          "zh": "真把剩余数量标出来，反而建立信任。",
          "likes": 350
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "AE-01",
      "country": "AE",
      "category": "religion",
      "severity": 3,
      "keywords": [
        "酒精",
        "酒",
        "猪肉",
        "培根",
        "wine"
      ],
      "query": "阿联酋 酒精 猪肉 广告 禁忌",
      "title": "酒精与猪肉意象",
      "why": "阿联酋虽对外籍相对宽松，但公开促销中出现酒精、猪肉仍会让本地消费者不适。",
      "fix": "面向大众市场的物料避免酒精与猪肉；确有需要时限定在持牌渠道。",
      "headline": "Alcohol Imagery in Festive Campaign Draws Complaints",
      "headlineZh": "节日宣传中的酒精意象引发投诉",
      "lede": "A festive promotion that featured wine glasses alongside gift boxes drew complaints from local users, who said alcohol imagery does not belong in a mass-market campaign.",
      "ledeZh": "一则把酒杯与礼盒并置的节日促销引来本地用户投诉，认为酒精意象不适合大众营销。",
      "comments": [
        {
          "stance": "anger",
          "name": "Ahmed Al Mansoori",
          "text": "Wine in a family campaign? Read the room.",
          "zh": "家庭向的活动放酒杯？看看场合。",
          "likes": 1240
        },
        {
          "stance": "defend",
          "name": "Sarah Khan",
          "text": "It is a gift set; the glass is just styling.",
          "zh": "那是礼盒，杯子只是摆拍。",
          "likes": 210
        },
        {
          "stance": "observe",
          "name": "Omar H.",
          "text": "Two versions would solve it: one for hotels, one for everyone.",
          "zh": "做两个版本就行：酒店渠道和大众渠道。",
          "likes": 480
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "AE-02",
      "country": "AE",
      "category": "time",
      "severity": 2,
      "keywords": [
        "斋月",
        "开斋",
        "封斋",
        "Ramadan",
        "iftar"
      ],
      "query": "阿联酋 斋月 营销 时间 禁忌",
      "title": "斋月节奏与投放时间",
      "why": "斋月期间白天禁食，正午推送餐饮促销会被认为不体察当地节奏。",
      "fix": "投放改到日落前后；文案用 Ramadan Kareem 等本地祝福语。",
      "headline": "Ramadan Campaign Mistimes the Iftar Window",
      "headlineZh": "斋月宣传踩错开斋时段",
      "lede": "A lunch promotion scheduled for midday during Ramadan was criticised for ignoring the fasting schedule, with users noting that food marketing usually shifts to the hours after sunset.",
      "ledeZh": "斋月期间安排在正午的午餐促销被指无视封斋节奏，用户指出餐饮营销通常会挪到日落之后。",
      "comments": [
        {
          "stance": "anger",
          "name": "Fatima Al Zaabi",
          "text": "Midday food ads in Ramadan show you do not live here.",
          "zh": "斋月正午推餐饮广告，说明你不住这儿。",
          "likes": 980
        },
        {
          "stance": "defend",
          "name": "Rashid M.",
          "text": "It was scheduled automatically, not deliberately.",
          "zh": "是自动排期，不是故意的。",
          "likes": 190
        },
        {
          "stance": "observe",
          "name": "Noor A.",
          "text": "Move it to 7 pm and the same ad works.",
          "zh": "挪到晚上七点，同一条广告就没问题。",
          "likes": 410
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "AE-03",
      "country": "AE",
      "category": "modesty",
      "severity": 2,
      "keywords": [
        "比基尼",
        "泳装",
        "亲密",
        "拥抱",
        "亲吻"
      ],
      "query": "阿联酋 广告 女性 着装 亲密 争议",
      "title": "着装与亲密画面",
      "why": "面向大众市场的广告里，暴露着装或亲密接触容易让本地家庭消费者不适。",
      "fix": "改用覆盖度高的生活化着装；避免公开的亲昵肢体接触。",
      "headline": "Beachwear Visuals Trigger Backlash in Gulf Market",
      "headlineZh": "泳装画面在海湾市场引发反弹",
      "lede": "Beachwear imagery used to promote a summer collection drew criticism from local users, who said the visuals felt out of step with the market even if they are common elsewhere.",
      "ledeZh": "用泳装画面推广夏季系列引来本地用户批评，认为即便别处常见，这组视觉也与当地市场不合拍。",
      "comments": [
        {
          "stance": "anger",
          "name": "Mariam S.",
          "text": "This is a mall campaign, not a resort brochure.",
          "zh": "这是商场活动，不是度假村手册。",
          "likes": 760
        },
        {
          "stance": "defend",
          "name": "Khalid A.",
          "text": "It is a swimwear line. What else would they show?",
          "zh": "本来就是泳装产品线，还能拍什么？",
          "likes": 230
        },
        {
          "stance": "observe",
          "name": "Hessa R.",
          "text": "Show the fabric and cut instead of skin. Sells the same.",
          "zh": "拍面料和剪裁而不是露肤，一样能卖。",
          "likes": 390
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "FR-01",
      "country": "FR",
      "category": "language",
      "severity": 2,
      "keywords": [
        "英语",
        "English",
        "纯英文",
        "foreign"
      ],
      "query": "法国 广告 必须 法语 语言 法律",
      "title": "广告中的法语使用",
      "why": "法国法律要求面向消费者的广告提供法语版本，纯英文物料容易被认为不尊重本地市场。",
      "fix": "主文案用法语，外语口号最多作辅助并附法语说明。",
      "headline": "Campagne en anglais : la marque retire l'annonce après les critiques",
      "headlineZh": "仅英文广告引发批评，品牌撤下",
      "lede": "Une marque a retiré une campagne diffusée uniquement en anglais après des remarques sur l'absence de version française. Au-delà du confort de lecture, les règles françaises imposent en principe une traduction pour les messages destinés au public. La marque n'a pas expliqué comment la version anglaise avait été validée.",
      "ledeZh": "一家品牌撤下了仅以英文投放的广告。此前有人指出广告缺少法语版本。除了阅读体验，法国规则原则上要求面向公众的信息提供法语版本。品牌未解释英文版如何通过审核。",
      "comments": [
        {
          "stance": "anger",
          "name": "Camille Roux",
          "text": "On vend en France, on parle français.",
          "zh": "在法国卖东西，就说法国话。",
          "likes": 720
        },
        {
          "stance": "defend",
          "name": "Julien Mercier",
          "text": "Le slogan est en anglais, le reste est traduit.",
          "zh": "口号是英文，其余都翻译了。",
          "likes": 240
        },
        {
          "stance": "observe",
          "name": "Sophie Lambert",
          "text": "Une ligne en français suffit souvent à calmer le jeu.",
          "zh": "加一行法语，通常就能平息。",
          "likes": 330
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "FR-02",
      "country": "FR",
      "category": "legal",
      "severity": 2,
      "keywords": [
        "第一",
        "最好",
        "唯一",
        "n°1",
        "meilleur"
      ],
      "query": "法国 广告 比较 绝对化 误导 规制",
      "title": "比较与绝对化宣称",
      "why": "法国对比较广告要求可验证、不误导；'n°1'或'meilleur'没有依据容易被投诉。",
      "fix": "写明比较对象、时间与来源；否则改成描述性表述。",
      "headline": "« N°1 » sans preuve : le jury publicitaire saisi",
      "headlineZh": "无依据的“第一”：广告评审机构介入",
      "lede": "Une publicité qui se présente comme « n°1 du marché » sans indiquer de source a été signalée au jury de la publicité, qui examine les allégations non étayées.",
      "ledeZh": "一则自称“市场第一”却未标注来源的广告被提交给广告评审机构，后者正在审查缺乏依据的宣称。",
      "comments": [
        {
          "stance": "anger",
          "name": "Nicolas Faure",
          "text": "« N°1 » selon qui ? Il manque la source.",
          "zh": "“第一”是谁评的？缺来源。",
          "likes": 480
        },
        {
          "stance": "defend",
          "name": "Élodie Girard",
          "text": "Le classement existe, il est juste mal cité.",
          "zh": "排名确实存在，只是引用得不好。",
          "likes": 170
        },
        {
          "stance": "observe",
          "name": "Marc Dubois",
          "text": "Mettre l'étude en petit suffit à éviter le signalement.",
          "zh": "把小字研究来源放上去，就能避免被举报。",
          "likes": 260
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "FR-03",
      "country": "FR",
      "category": "language",
      "severity": 1,
      "keywords": [
        "tu",
        "你",
        "亲爱的",
        "Cher"
      ],
      "query": "法国 商务 称呼 vous tu 礼仪",
      "title": "vous 与 tu 的距离",
      "why": "法国商务初次接触默认用 vous，贸然用 tu 或'Cher ami'会显得越界。",
      "fix": "首次沟通用 vous + Madame/Monsieur；等对方提议再改 tu。",
      "headline": "« Tu » dans un courrier B2B : la familiarité qui froisse",
      "headlineZh": "商务函件里的“你”：让人不适的熟络",
      "lede": "Un courrier professionnel qui tutoyait ses destinataires a été perçu comme trop familier pour un premier contact, là où le vouvoiement reste la norme.",
      "ledeZh": "一封对收件人使用“你（tu）”的商务函件，被认为在初次接触时过于熟络——在法国，vous 仍是默认。",
      "comments": [
        {
          "stance": "anger",
          "name": "Laurent Petit",
          "text": "On ne tutoie pas un client qu'on ne connaît pas.",
          "zh": "不熟悉的客户不该用“你”。",
          "likes": 380
        },
        {
          "stance": "defend",
          "name": "Anaïs Morel",
          "text": "C'est une marque jeune, le tutoiement est assumé.",
          "zh": "这是年轻品牌，刻意用“你”。",
          "likes": 150
        },
        {
          "stance": "observe",
          "name": "Pierre Colin",
          "text": "Gardez « vous » la première fois, vous verrez ensuite.",
          "zh": "第一次先用 vous，之后再看。",
          "likes": 240
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "BR-01",
      "country": "BR",
      "category": "legal",
      "severity": 2,
      "keywords": [
        "折扣",
        "原价",
        "促销",
        "免费",
        "desconto"
      ],
      "query": "巴西 广告 折扣 价格 标示 规范",
      "title": "折扣与价格标示",
      "why": "巴西消费者保护规则要求折扣参照真实原价；虚构'原价'属于误导。",
      "fix": "标注原价的时间与来源；不要先涨价再打折。",
      "headline": "Desconto sem preço anterior é alvo de reclamações",
      "headlineZh": "没有原价的“折扣”招来投诉",
      "lede": "Uma promoção que anunciou “50% off” sem informar o preço praticado antes foi questionada por consumidores, que pediram a comprovação do valor de referência.",
      "ledeZh": "一则宣称“五折”却未说明此前实际价格的促销被消费者质疑，要求提供参照价证明。",
      "comments": [
        {
          "stance": "anger",
          "name": "Camila Souza",
          "text": "Metade de qual preço? Cadê o valor anterior?",
          "zh": "一半是哪个价的一半？原价在哪？",
          "likes": 520
        },
        {
          "stance": "defend",
          "name": "Rafael Lima",
          "text": "O desconto é real, só faltou o detalhe.",
          "zh": "折扣是真的，只是少了说明。",
          "likes": 160
        },
        {
          "stance": "observe",
          "name": "Beatriz Alves",
          "text": "Mostrar o preço de 30 dias atrás resolve.",
          "zh": "把三十天前的价格标出来就解决了。",
          "likes": 300
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "BR-02",
      "country": "BR",
      "category": "legal",
      "severity": 2,
      "keywords": [
        "第一",
        "最好",
        "唯一",
        "número 1",
        "melhor"
      ],
      "query": "巴西 广告 绝对化 比较 规范",
      "title": "绝对化与比较宣称",
      "why": "巴西广告自律规则要求比较有依据，'melhor do mercado'缺乏证明容易被举报。",
      "fix": "给出来源与时间；不能证明就改成具体功能描述。",
      "headline": "“Número 1 do mercado” sem comprovação gera questionamentos",
      "headlineZh": "无证明的“市场第一”引发质疑",
      "lede": "Uma campanha que se apresentou como “número 1 do mercado” sem citar pesquisa ou fonte foi questionada por consumidores e por concorrentes.",
      "ledeZh": "一则自称“市场第一”却未引用调研或来源的活动，被消费者与竞争对手质疑。",
      "comments": [
        {
          "stance": "anger",
          "name": "Lucas Pereira",
          "text": "Número 1 segundo quem? Falta a fonte.",
          "zh": "第一是谁说的？缺来源。",
          "likes": 410
        },
        {
          "stance": "defend",
          "name": "Marina Costa",
          "text": "A pesquisa existe, mas não foi publicada.",
          "zh": "调研是有的，只是没公开。",
          "likes": 140
        },
        {
          "stance": "observe",
          "name": "Diego Rocha",
          "text": "Uma nota de rodapé evitaria a discussão toda.",
          "zh": "加个脚注就能免掉整场争论。",
          "likes": 260
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "BR-03",
      "country": "BR",
      "category": "religion",
      "severity": 2,
      "keywords": [
        "宗教",
        "十字架",
        "牧师",
        "祈祷",
        "religião"
      ],
      "query": "巴西 广告 宗教 符号 争议",
      "title": "宗教符号的使用",
      "why": "巴西社会宗教多元，把宗教符号当装饰或玩笑容易引发对立。",
      "fix": "避免把十字架、圣经、宗教人物作装饰或梗；需要时用中性意象。",
      "headline": "Símbolos religiosos em campanha provocam reação",
      "headlineZh": "宣传里的宗教符号引发反弹",
      "lede": "Uma peça publicitária que usou símbolos religiosos como elemento decorativo gerou reações negativas, com consumidores pedindo respeito à diversidade de crenças.",
      "ledeZh": "一则把宗教符号当装饰元素的广告引来负面反应，消费者要求尊重信仰多样性。",
      "comments": [
        {
          "stance": "anger",
          "name": "Fernanda Dias",
          "text": "Fé não é adereço de campanha.",
          "zh": "信仰不是宣传的装饰。",
          "likes": 460
        },
        {
          "stance": "defend",
          "name": "Bruno Martins",
          "text": "Foi uma referência cultural, sem deboche.",
          "zh": "那只是文化指涉，没有嘲弄。",
          "likes": 170
        },
        {
          "stance": "observe",
          "name": "Patrícia Nunes",
          "text": "Com tanta imagem neutra, por que arriscar?",
          "zh": "中性素材那么多，何必冒险。",
          "likes": 290
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "US-01",
      "country": "US",
      "category": "legal",
      "severity": 2,
      "keywords": [
        "#1",
        "best",
        "No.1",
        "guaranteed",
        "第一"
      ],
      "query": "美国 FTC 广告 绝对化 证明 substantiation",
      "title": "绝对化宣称与举证",
      "why": "当地监管机构要求广告宣称有合理依据，'#1'或'guaranteed'缺证据会被要求整改。",
      "fix": "把排名或保证的适用范围与依据写清；不能证明就删掉。",
      "headline": "“#1” Claim Without Evidence Draws Regulatory Attention",
      "headlineZh": "无证据的“第一”宣称引来监管关注",
      "lede": "A marketing claim that the product is “#1” in its category, without a cited study or ranking, has drawn scrutiny from regulators who ask advertisers to substantiate such statements.",
      "ledeZh": "一则宣称产品在同类中“第一”却未引用调研或排名的广告，引来监管审视——监管机构要求广告主为这类表述提供依据。",
      "comments": [
        {
          "stance": "anger",
          "name": "Dana Whitfield",
          "text": "Number one according to what? Show the study.",
          "zh": "第一是按什么算的？把研究拿出来。",
          "likes": 380
        },
        {
          "stance": "defend",
          "name": "Chris Berman",
          "text": "Every category has a leader. This one just says it out loud.",
          "zh": "每个品类都有领先者，这只是说出来了。",
          "likes": 150
        },
        {
          "stance": "observe",
          "name": "Alicia Gomez",
          "text": "Add the source in the footnote and legal stops calling.",
          "zh": "脚注里加来源，法务就不会找上门。",
          "likes": 240
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "US-02",
      "country": "US",
      "category": "tone",
      "severity": 2,
      "keywords": [
        "网红",
        "代言",
        "influencer",
        "推荐",
        "sponsored"
      ],
      "query": "美国 FTC 网红 代言 披露 广告 规范",
      "title": "代言与披露",
      "why": "美国要求付费推广明确披露关系，只写'感谢品牌'或隐藏标签会被视为误导。",
      "fix": "在开头清楚标注 #ad / Paid partnership，不要只放在一堆标签末尾。",
      "headline": "Influencer Post Without Disclosure Raises Questions",
      "headlineZh": "未披露关系的网红帖引来质疑",
      "lede": "A promotional post from a creator did not clearly disclose the paid partnership, prompting questions about whether viewers could tell the content was an advertisement.",
      "ledeZh": "一位创作者发布的推广帖未清楚披露付费合作，引发“观众能否看出这是广告”的质疑。",
      "comments": [
        {
          "stance": "anger",
          "name": "Megan Cole",
          "text": "If it is paid, say it in the first line.",
          "zh": "收了钱就在第一行说清楚。",
          "likes": 330
        },
        {
          "stance": "defend",
          "name": "Tyler Brooks",
          "text": "The hashtag was there, just buried at the end.",
          "zh": "标签是有的，只是埋在最后。",
          "likes": 120
        },
        {
          "stance": "observe",
          "name": "Priya Shah",
          "text": "Put #ad at the top. Costs nothing, avoids a letter.",
          "zh": "#ad 放最上面，不花钱还免收信。",
          "likes": 270
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "US-03",
      "country": "US",
      "category": "child",
      "severity": 3,
      "keywords": [
        "儿童",
        "孩子",
        "kids",
        "玩具",
        "儿童节"
      ],
      "query": "美国 儿童 广告 COPPA 规范",
      "title": "儿童出镜与定向",
      "why": "涉及儿童的广告与数据收集在美国受严格限制，用孩子制造购买压力尤其敏感。",
      "fix": "不要让孩子直接呼吁购买；涉及儿童数据时先确认合规路径。",
      "headline": "Kids in Ad Prompt Privacy and Pressure Concerns",
      "headlineZh": "广告里的孩子引来隐私与购买压力担忧",
      "lede": "A campaign featuring children asking viewers to buy the product drew criticism from parent groups, who said it mixed childhood imagery with direct purchase pressure.",
      "ledeZh": "一则让孩子出镜呼吁观众购买的广告引来家长团体批评，认为把儿童形象与直接购买压力混在一起。",
      "comments": [
        {
          "stance": "anger",
          "name": "Rachel Dunn",
          "text": "Children should not be the ones asking me to buy.",
          "zh": "不该让孩子来叫我买东西。",
          "likes": 520
        },
        {
          "stance": "defend",
          "name": "Mark Ellison",
          "text": "It is a family product. Families are in the photo.",
          "zh": "这是家庭产品，照片里当然是家庭。",
          "likes": 180
        },
        {
          "stance": "observe",
          "name": "Nina Patel",
          "text": "Show the parents holding it. Same warmth, no issue.",
          "zh": "让父母拿着就行，同样温馨还合规。",
          "likes": 310
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    }
  ]
  );

  /* ===== 第二批市场（印度 / 尼日利亚 / 波兰 / 埃及） ===== */
  Object.assign(COUNTRIES, {
    "IN": {
      "code": "IN",
      "name": "印度",
      "en": "India",
      "region": "南亚",
      "flag": "🇮🇳",
      "lang": "en",
      "langLabel": "英语",
      "queries": [
        "印度 禁忌 礼仪 冒犯 当地人",
        "印度 商务 礼仪 忌讳 注意事项",
        "印度人 反感 什么 行为 不礼貌"
      ]
    },
    "NG": {
      "code": "NG",
      "name": "尼日利亚",
      "en": "Nigeria",
      "region": "非洲",
      "flag": "🇳🇬",
      "lang": "en",
      "langLabel": "英语",
      "queries": [
        "尼日利亚 禁忌 礼仪 冒犯 当地人",
        "尼日利亚 商务 礼仪 忌讳 注意事项",
        "尼日利亚人 反感 什么 行为 不礼貌"
      ]
    },
    "PL": {
      "code": "PL",
      "name": "波兰",
      "en": "Poland",
      "region": "欧洲",
      "flag": "🇵🇱",
      "lang": "pl",
      "langLabel": "波兰语",
      "queries": [
        "波兰 禁忌 礼仪 冒犯 当地人",
        "波兰 商务 礼仪 忌讳 注意事项",
        "波兰人 反感 什么 行为 不礼貌"
      ]
    },
    "EG": {
      "code": "EG",
      "name": "埃及",
      "en": "Egypt",
      "region": "中东",
      "flag": "🇪🇬",
      "lang": "ar",
      "langLabel": "阿拉伯语",
      "queries": [
        "埃及 禁忌 礼仪 冒犯 当地人",
        "埃及 商务 礼仪 忌讳 注意事项",
        "中东 阿拉伯 禁忌 不礼貌 行为"
      ]
    }
  });

  RULES.push(...
[
    {
      "id": "IN-01",
      "country": "IN",
      "category": "politics",
      "severity": 3,
      "keywords": [
        "地图",
        "克什米尔",
        "边界",
        "藏南",
        "border"
      ],
      "query": "印度 地图 边界 克什米尔 广告 抵制",
      "title": "地图与边界表述",
      "why": "印度对地图上的边界画法极敏感，促销物料里一张现成地图，可能被读成政治立场。",
      "fix": "避免使用带完整国界的装饰地图；必须用时只画城市点位，并请本地同事确认。",
      "headline": "Map in Campaign Sparks Border Dispute Online",
      "headlineZh": "宣传里的地图在网上引发边界争议",
      "lede": "A promotional map that appeared to leave out disputed territory drew swift criticism online, with users asking the brand to withdraw the material and explain how it was approved.",
      "ledeZh": "一张疑似漏画争议领土的宣传地图在网上迅速招致批评，用户要求品牌撤下物料并说明审核过程。",
      "comments": [
        {
          "stance": "anger",
          "name": "Rohan Mehta",
          "text": "That map is a statement, not a design choice.",
          "zh": "那张地图是表态，不是设计选择。",
          "likes": 1620
        },
        {
          "stance": "defend",
          "name": "Neha Iyer",
          "text": "It is a stock map bought in a hurry.",
          "zh": "那是匆忙买的现成地图。",
          "likes": 240
        },
        {
          "stance": "observe",
          "name": "Arjun Rao",
          "text": "One local review would have caught it in a minute.",
          "zh": "一次本地审核，一分钟就能发现。",
          "likes": 610
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "IN-02",
      "country": "IN",
      "category": "religion",
      "severity": 3,
      "keywords": [
        "牛肉",
        "牛",
        "beef",
        "汉堡"
      ],
      "query": "印度 牛肉 广告 宗教 禁忌",
      "title": "牛与牛肉相关表述",
      "why": "牛在印度多地具有宗教意义，促销里出现牛肉或把牛当玩笑，容易引发强烈反弹。",
      "fix": "面向大众市场改用鸡肉、素食等表述；菜单与图片都要避开牛。",
      "headline": "Beef Reference in Ad Draws Religious Backlash",
      "headlineZh": "广告里的牛肉表述引发宗教反弹",
      "lede": "A food promotion that highlighted a beef item drew criticism from users who said the reference showed little awareness of local religious sensitivities.",
      "ledeZh": "一则主推牛肉产品的餐饮宣传引来批评，用户认为这一表述显示对当地宗教敏感缺乏认知。",
      "comments": [
        {
          "stance": "anger",
          "name": "Priya Nair",
          "text": "You cannot sell this the same way everywhere.",
          "zh": "同一个东西不能到处用同一种卖法。",
          "likes": 1380
        },
        {
          "stance": "defend",
          "name": "Vikram Shah",
          "text": "It is a product line, not a comment on religion.",
          "zh": "那只是产品线，不是对宗教的评论。",
          "likes": 260
        },
        {
          "stance": "observe",
          "name": "Sana Qureshi",
          "text": "Localise the menu, keep the brand. Simple.",
          "zh": "把菜单本地化，品牌不变，很简单。",
          "likes": 520
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "IN-03",
      "country": "IN",
      "category": "legal",
      "severity": 2,
      "keywords": [
        "第一",
        "最好",
        "唯一",
        "best",
        "No.1"
      ],
      "query": "印度 广告 绝对化 比较 误导 规范",
      "title": "绝对化与比较宣称",
      "why": "印度广告标准要求比较与最优宣称有依据，缺少证明容易被投诉。",
      "fix": "标注调查来源与时间；无法证明就改成具体功能描述。",
      "headline": "“Best in India” Claim Invites Regulatory Questions",
      "headlineZh": "“印度最好”的宣称引来监管问询",
      "lede": "An advertisement describing the product as the best in India, without citing any study, has drawn questions from consumer groups about how such claims are substantiated.",
      "ledeZh": "一则称产品为“印度最好”却未引用任何调研的广告，引来消费者团体对依据的质疑。",
      "comments": [
        {
          "stance": "anger",
          "name": "Kavita Menon",
          "text": "Best according to whom? Show the data.",
          "zh": "最好是谁说的？把数据拿出来。",
          "likes": 390
        },
        {
          "stance": "defend",
          "name": "Sameer Joshi",
          "text": "The internal survey exists, it is just not public.",
          "zh": "内部调研是有的，只是没公开。",
          "likes": 130
        },
        {
          "stance": "observe",
          "name": "Ritu Verma",
          "text": "A footnote would end this argument.",
          "zh": "加个脚注就能结束争论。",
          "likes": 240
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "NG-01",
      "country": "NG",
      "category": "religion",
      "severity": 3,
      "keywords": [
        "宗教",
        "穆斯林",
        "基督徒",
        "教堂",
        "清真寺",
        "church",
        "mosque"
      ],
      "query": "尼日利亚 宗教 广告 敏感 冲突",
      "title": "宗教图像与宗教对比",
      "why": "尼日利亚宗教构成复杂，广告里拿宗教做对比或玩笑，容易被读成站队。",
      "fix": "避免宗教符号与宗教间对比；节日问候要分开做版本。",
      "headline": "Religious Imagery in Campaign Stirs Tension",
      "headlineZh": "宣传里的宗教意象引发紧张",
      "lede": "A campaign that placed symbols from two faiths side by side drew sharp reactions, with users saying commercial material should not turn religion into a comparison.",
      "ledeZh": "一则把两种信仰符号并置的宣传引发强烈反应，用户表示商业物料不该把宗教拿来做比较。",
      "comments": [
        {
          "stance": "anger",
          "name": "Chinedu Okafor",
          "text": "Do not use faith to sell a product.",
          "zh": "别拿信仰来卖东西。",
          "likes": 980
        },
        {
          "stance": "defend",
          "name": "Aisha Bello",
          "text": "It was meant as a message of unity.",
          "zh": "本意是表达团结。",
          "likes": 310
        },
        {
          "stance": "observe",
          "name": "Tunde Adeyemi",
          "text": "Neutral festive visuals avoid the whole fight.",
          "zh": "用中性的节日视觉，就能避开整场争吵。",
          "likes": 450
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "NG-02",
      "country": "NG",
      "category": "tone",
      "severity": 2,
      "keywords": [
        "部落",
        "北方",
        "南方",
        "tribe",
        "region"
      ],
      "query": "尼日利亚 部落 地域 刻板印象 广告 争议",
      "title": "地域与族群刻板印象",
      "why": "尼日利亚地域与族群差异敏感，把某地人写成某种性格，容易被认为冒犯。",
      "fix": "改成具体生活场景，不用地域标签概括人群。",
      "headline": "Regional Stereotype in Copy Draws Complaints",
      "headlineZh": "文案里的地域刻板印象招来投诉",
      "lede": "A line of copy that described customers from one region as naturally thrifty drew complaints, with readers calling the framing a lazy stereotype.",
      "ledeZh": "一句把某地区客户描述为天生节俭的文案招来投诉，读者称这种框架是懒惰的刻板印象。",
      "comments": [
        {
          "stance": "anger",
          "name": "Ifeoma Eze",
          "text": "We are not a marketing shortcut.",
          "zh": "我们不是营销里的捷径标签。",
          "likes": 520
        },
        {
          "stance": "defend",
          "name": "Segun Balogun",
          "text": "It was meant as a compliment about value.",
          "zh": "本意是夸会过日子。",
          "likes": 160
        },
        {
          "stance": "observe",
          "name": "Halima Sani",
          "text": "Talk about the product, not the people.",
          "zh": "讲产品，别讲人。",
          "likes": 330
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "NG-03",
      "country": "NG",
      "category": "legal",
      "severity": 2,
      "keywords": [
        "第一",
        "最好",
        "唯一",
        "No.1",
        "best"
      ],
      "query": "尼日利亚 广告 绝对化 误导 规范",
      "title": "无依据的绝对化用语",
      "why": "尼日利亚广告监管要求宣称可核实，'No.1'没有依据容易被投诉或要求更正。",
      "fix": "写清比较范围与来源；不能证明就删掉排名。",
      "headline": "“No.1” Claim Without Evidence Raises Questions",
      "headlineZh": "无依据的“第一”宣称引来质疑",
      "lede": "A billboard that called the brand “Nigeria’s No.1” without naming a source has prompted questions from consumers about what the claim is based on.",
      "ledeZh": "一块称该品牌为“尼日利亚第一”却未注明来源的广告牌，引来消费者对其依据的质疑。",
      "comments": [
        {
          "stance": "anger",
          "name": "Ngozi Obi",
          "text": "Number one by whose count?",
          "zh": "第一是按谁算的？",
          "likes": 360
        },
        {
          "stance": "defend",
          "name": "Emeka Nwosu",
          "text": "Sales say otherwise, so it is not invented.",
          "zh": "销量摆在那，不算编的。",
          "likes": 140
        },
        {
          "stance": "observe",
          "name": "Yemi Alade",
          "text": "Put the source on the billboard and move on.",
          "zh": "把来源放上广告牌就完了。",
          "likes": 210
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "PL-01",
      "country": "PL",
      "category": "religion",
      "severity": 3,
      "keywords": [
        "十字架",
        "教会",
        "教皇",
        "圣母",
        "krzyż",
        "kościół"
      ],
      "query": "波兰 宗教 广告 争议 禁忌",
      "title": "宗教符号的使用",
      "why": "波兰社会宗教氛围浓厚，把十字架、圣母像当装饰或梗，容易被认为不敬。",
      "fix": "促销物料不要用宗教物件作道具；需要氛围时用中性图案。",
      "headline": "Symbol religijny w reklamie wywołuje spór",
      "headlineZh": "广告里的宗教符号引发争议",
      "lede": "Wykorzystanie krzyża jako elementu dekoracyjnego w kampanii promocyjnej spotkało się z krytyką odbiorców, którzy uznali to za brak szacunku dla symboli religijnych.",
      "ledeZh": "把十字架当作促销装饰元素，引来受众批评，认为这是对宗教符号缺乏尊重。",
      "comments": [
        {
          "stance": "anger",
          "name": "Anna Kowalska",
          "text": "Krzyż to nie ozdoba do reklamy.",
          "zh": "十字架不是广告装饰。",
          "likes": 760
        },
        {
          "stance": "defend",
          "name": "Marek Nowak",
          "text": "To był tylko spokojny motyw graficzny.",
          "zh": "那只是一个安静的图形元素。",
          "likes": 210
        },
        {
          "stance": "observe",
          "name": "Ewa Lis",
          "text": "Wystarczyło użyć neutralnego wzoru.",
          "zh": "用中性图案就够了。",
          "likes": 340
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "PL-02",
      "country": "PL",
      "category": "language",
      "severity": 2,
      "keywords": [
        "英语",
        "English",
        "纯英文",
        "angielsku"
      ,
        "angielsk"
      ],
      "query": "波兰 广告 语言 波兰语 规定",
      "title": "广告中的波兰语使用",
      "why": "面向波兰消费者的广告若只有英文，容易被认为不重视本地市场，也可能不符合语言要求。",
      "fix": "主文案用波兰语，外语口号只作辅助并附波兰语说明。",
      "headline": "Reklama po angielsku: zabrakło polskiego",
      "headlineZh": "纯英文广告：缺了波兰语",
      "lede": "Kampania przygotowana wyłącznie w języku angielskim wywołała pytania o dostępność przekazu dla polskich odbiorców oraz o zgodność z wymogami językowymi.",
      "ledeZh": "一则仅用英文制作的广告引发质疑：波兰受众能否理解，以及是否符合语言要求。",
      "comments": [
        {
          "stance": "anger",
          "name": "Piotr Zieliński",
          "text": "Sprzedajemy w Polsce, mówmy po polsku.",
          "zh": "在波兰卖，就说波兰语。",
          "likes": 430
        },
        {
          "stance": "defend",
          "name": "Katarzyna Wójcik",
          "text": "Slogan został w oryginale, reszta jest przetłumaczona.",
          "zh": "口号保留原文，其余都翻译了。",
          "likes": 150
        },
        {
          "stance": "observe",
          "name": "Tomasz Kamiński",
          "text": "Jedno zdanie po polsku zwykle wystarcza.",
          "zh": "加一句波兰语通常就够了。",
          "likes": 260
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "PL-03",
      "country": "PL",
      "category": "legal",
      "severity": 2,
      "keywords": [
        "第一",
        "最好",
        "唯一",
        "nr 1",
        "najlepszy"
      ,
        "najlepsz"
      ],
      "query": "波兰 广告 绝对化 比较 规范",
      "title": "绝对化与比较宣称",
      "why": "波兰要求广告中的最优与比较表述有依据，'nr 1'没有证明容易被消费者组织质疑。",
      "fix": "写清比较对象、时间与来源；否则改成功能性描述。",
      "headline": "„Nr 1” bez dowodów: reklama pod lupą",
      "headlineZh": "无依据的“第一”：广告被审视",
      "lede": "Hasło „nr 1 na rynku” bez wskazania źródła zwróciło uwagę organizacji konsumenckich, które proszą o przedstawienie dowodów na tę pozycję.",
      "ledeZh": "一句未注明来源的“市场第一”引来消费者组织关注，要求提供支撑这一位置的材料。",
      "comments": [
        {
          "stance": "anger",
          "name": "Magdalena Król",
          "text": "„Nr 1” według kogo? Brakuje źródła.",
          "zh": "“第一”是按谁算的？缺来源。",
          "likes": 320
        },
        {
          "stance": "defend",
          "name": "Rafał Mazur",
          "text": "Badanie istnieje, tylko go nie pokazano.",
          "zh": "调研是有的，只是没展示。",
          "likes": 120
        },
        {
          "stance": "observe",
          "name": "Joanna Pawlak",
          "text": "Przypis na dole i temat znika.",
          "zh": "底部加个注，话题就消失了。",
          "likes": 230
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "EG-01",
      "country": "EG",
      "category": "religion",
      "severity": 3,
      "keywords": [
        "酒精",
        "酒",
        "猪肉",
        "خمور",
        "نبيذ"
      ],
      "query": "埃及 酒精 猪肉 广告 禁忌",
      "title": "酒精与猪肉意象",
      "why": "埃及以穆斯林人口为主，公开促销出现酒类或猪肉画面，容易让本地消费者不适。",
      "fix": "大众市场物料避开酒类与猪肉；确有需要时限定在持牌渠道。",
      "headline": "مشهد خمور في حملة تجارية يثير استياء المستهلكين",
      "headlineZh": "促销物料出现酒类画面，引发消费者不满",
      "lede": "أثارت حملة ترويجية تضم صوراً لزجاجات نبيذ موجة انتقادات في مصر، حيث اعتبر مستهلكون أن هذه الصور لا تناسب سوقاً محافظاً.",
      "ledeZh": "一则含酒瓶画面的促销活动在埃及引发批评，消费者认为这类画面不适合保守市场。",
      "comments": [
        {
          "stance": "anger",
          "name": "أحمد سامي",
          "text": "لا مكان لمشاهد الخمور في إعلان عام.",
          "zh": "公共广告里不该出现酒类画面。",
          "likes": 1120
        },
        {
          "stance": "defend",
          "name": "منى حسن",
          "text": "الصور مجرد ديكور للحملة، وليست دعوة للشرب.",
          "zh": "图片只是布置，不是鼓励饮酒。",
          "likes": 210
        },
        {
          "stance": "observe",
          "name": "كريم فؤاد",
          "text": "نسخة واحدة للسوق المحلي تكفي لتجنب المشكلة.",
          "zh": "做一版本地市场版就能避免问题。",
          "likes": 430
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "EG-02",
      "country": "EG",
      "category": "time",
      "severity": 2,
      "keywords": [
        "斋月",
        "开斋",
        "رمضان",
        "إفطار"
      ],
      "query": "埃及 斋月 营销 时间 禁忌",
      "title": "斋月节奏与投放时间",
      "why": "斋月白天封斋，正午推送餐饮促销会被认为不体察当地节奏。",
      "fix": "投放挪到日落前后；文案使用 Ramadan Kareem / رمضان كريم 等本地祝福语。",
      "headline": "حملة رمضانية في توقيت خاطئ تغضب الصائمين",
      "headlineZh": "斋月宣传时间不当，惹恼封斋者",
      "lede": "تزامنت إعلانات طعام مع ساعات الصيام في رمضان، ما دفع مستخدمين إلى انتقاد غياب الوعي بإيقاع الشهر الكريم.",
      "ledeZh": "餐饮广告与斋月封斋时段撞在一起，用户批评其缺乏对斋月节奏的认知。",
      "comments": [
        {
          "stance": "anger",
          "name": "هدى محمود",
          "text": "لا أحد يريد إعلان طعام في منتصف النهار.",
          "zh": "没人想在正午看餐饮广告。",
          "likes": 870
        },
        {
          "stance": "defend",
          "name": "شريف عادل",
          "text": "الجدولة كانت تلقائية، لا أكثر.",
          "zh": "排期是自动的，仅此而已。",
          "likes": 180
        },
        {
          "stance": "observe",
          "name": "ريم خالد",
          "text": "التحويل إلى ما بعد الإفطار يحل الأمر.",
          "zh": "挪到开斋之后就能解决。",
          "likes": 360
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "EG-03",
      "country": "EG",
      "category": "modesty",
      "severity": 2,
      "keywords": [
        "比基尼",
        "泳装",
        "亲密",
        "ملابس السباحة",
        "قبلة"
      ],
      "query": "埃及 广告 女性 着装 亲密 争议",
      "title": "着装与亲密画面",
      "why": "面向大众市场的广告里，暴露着装或亲密画面容易让本地家庭消费者不适。",
      "fix": "改用覆盖度高的生活化着装；避免公开的亲昵肢体接触。",
      "headline": "صور ملابس سباحة في إعلان تجاري تثير جدلاً",
      "headlineZh": "商业广告里的泳装画面引发争议",
      "lede": "استُخدمت صور ملابس سباحة للترويج لمجموعة صيفية، فرأى مستهلكون أنها لا تلائم السوق المحلي حتى لو كانت مألوفة في أسواق أخرى.",
      "ledeZh": "用泳装画面推广夏季系列，消费者认为即便在其他市场常见，也不适合本地市场。",
      "comments": [
        {
          "stance": "anger",
          "name": "سارة عبد الله",
          "text": "هذا إعلان عام وليس كتيّب منتجع.",
          "zh": "这是公共广告，不是度假村手册。",
          "likes": 640
        },
        {
          "stance": "defend",
          "name": "مصطفى علي",
          "text": "المنتج نفسه ملابس سباحة، فماذا نعرض؟",
          "zh": "产品本来就是泳装，还能展示什么？",
          "likes": 190
        },
        {
          "stance": "observe",
          "name": "نورهان سمير",
          "text": "إظهار القماش والقصّة بدل الجسد يبيع بالقدر نفسه.",
          "zh": "展示面料和剪裁而不是身体，一样能卖。",
          "likes": 300
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    }
  ]
  );

  /* ===== 第三批规则（VN/TH/JP/KR/AE/FR 各 +3） ===== */
  RULES.push(...
[
    {
      "id": "VN-04",
      "country": "VN",
      "category": "religion",
      "severity": 3,
      "keywords": [
        "寺庙",
        "佛像",
        "佛塔",
        "chùa"
      ],
      "query": "越南 寺庙 佛像 广告 不敬",
      "title": "寺庙与佛像背景",
      "why": "越南佛教与祖先信仰普遍，把寺庙、佛像当拍摄背景容易被认为不敬。",
      "fix": "不要用宗教场所作背景；需要本地氛围时用街景、家庭场景。",
      "headline": "Temple Backdrop in Product Shoot Draws Criticism",
      "headlineZh": "产品拍摄用寺庙当背景引来批评",
      "lede": "A product shoot staged inside a temple courtyard drew criticism from users, who said a place of worship should not serve as a commercial set.",
      "ledeZh": "一组在寺庙庭院拍摄的产品图引来批评，用户表示宗教场所不该被当作商业布景。",
      "comments": [
        {
          "stance": "anger",
          "name": "Lan Pham",
          "text": "A temple is not a studio.",
          "zh": "寺庙不是摄影棚。",
          "likes": 880
        },
        {
          "stance": "defend",
          "name": "Tuan Le",
          "text": "The brand made a donation to the temple.",
          "zh": "品牌给寺庙捐了款。",
          "likes": 210
        },
        {
          "stance": "observe",
          "name": "Ngoc Tran",
          "text": "Ask first, and do not put products on the altar.",
          "zh": "先问 permission，也别把商品放供桌上。",
          "likes": 390
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "VN-05",
      "country": "VN",
      "category": "symbol",
      "severity": 2,
      "keywords": [
        "国旗",
        "金星红旗",
        "cờ đỏ"
      ],
      "query": "越南 国旗 图案 商品 广告 争议",
      "title": "国旗图案的商品化",
      "why": "越南对国旗使用有规范，把国旗印在商品或促销赠品上，容易被认为不严肃。",
      "fix": "不要用国旗做图案或赠品；需要爱国氛围时用抽象色块并请本地确认。",
      "headline": "Flag Print on Merchandise Raises Questions",
      "headlineZh": "商品上的国旗图案引来质疑",
      "lede": "A promotional tote bag printed with the national flag drew questions online, with users debating whether the symbol should appear on giveaways at all.",
      "ledeZh": "一款印有国旗的促销帆布袋在网上引发讨论，用户争论国旗是否该出现在赠品上。",
      "comments": [
        {
          "stance": "anger",
          "name": "Hai Nguyen",
          "text": "The flag is not a tote bag pattern.",
          "zh": "国旗不是帆布袋的花纹。",
          "likes": 460
        },
        {
          "stance": "defend",
          "name": "My Vo",
          "text": "It was meant as a patriotic gift.",
          "zh": "本意是爱国主题赠品。",
          "likes": 180
        },
        {
          "stance": "observe",
          "name": "Phuc Dang",
          "text": "Use colours, not the flag itself.",
          "zh": "用配色就行，别直接用国旗。",
          "likes": 320
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "VN-06",
      "country": "VN",
      "category": "tone",
      "severity": 2,
      "keywords": [
        "仅剩",
        "最后",
        "限时",
        "cuối cùng"
      ],
      "query": "越南 虚假 促销 倒计时 广告",
      "title": "循环倒计时与虚假紧迫",
      "why": "每天重置的'最后机会'会让消费者觉得被耍，也容易被投诉。",
      "fix": "期限与库存要真实；不要用自动重置的倒计时。",
      "headline": "Countdown Timers That Never End Annoy Shoppers",
      "headlineZh": "永远走不完的倒计时让消费者反感",
      "lede": "A storefront timer that restarted every day left shoppers sceptical, with several noting that the “final hours” had lasted more than a week.",
      "ledeZh": "一个每天重置的倒计时让消费者生疑，不少人指出所谓“最后几小时”已经持续了一周多。",
      "comments": [
        {
          "stance": "anger",
          "name": "Thuy Bui",
          "text": "Final hours for a week? Come on.",
          "zh": "最后几小时持续一周？算了吧。",
          "likes": 540
        },
        {
          "stance": "defend",
          "name": "Khoa Do",
          "text": "The campaign keeps restocking.",
          "zh": "活动一直在补货。",
          "likes": 150
        },
        {
          "stance": "observe",
          "name": "Linh Ho",
          "text": "Show real stock and the timer becomes believable.",
          "zh": "标出真实库存，倒计时才有人信。",
          "likes": 300
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "TH-04",
      "country": "TH",
      "category": "religion",
      "severity": 3,
      "keywords": [
        "酒精",
        "啤酒",
        "酒",
        "เหล้า"
      ],
      "query": "泰国 佛教节日 酒精 广告 限制",
      "title": "佛教节日与酒精促销",
      "why": "泰国佛教节日（如万佛节、守夏节）禁酒，节日期间推酒类促销容易引发反感，也可能违规。",
      "fix": "节日当天暂停酒类投放；把促销改到非宗教节点。",
      "headline": "Alcohol Promotion Landed on a Buddhist Holiday",
      "headlineZh": "酒类促销撞上佛教节日",
      "lede": "A beer promotion that went live on a major Buddhist holiday drew criticism, with users noting that alcohol sales are traditionally suspended on such days.",
      "ledeZh": "一则啤酒促销在重要佛教节日上线，引来批评——用户指出这类日子传统上暂停售酒。",
      "comments": [
        {
          "stance": "anger",
          "name": "Chai Wattana",
          "text": "Not today. Read the calendar.",
          "zh": "别挑今天，看看日历。",
          "likes": 1020
        },
        {
          "stance": "defend",
          "name": "Nok P.",
          "text": "The schedule was set weeks ago.",
          "zh": "排期是几周前定的。",
          "likes": 190
        },
        {
          "stance": "observe",
          "name": "Pim S.",
          "text": "A holiday calendar would prevent this.",
          "zh": "做一份节日日历就能避免。",
          "likes": 340
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "TH-05",
      "country": "TH",
      "category": "symbol",
      "severity": 2,
      "keywords": [
        "国旗",
        "ธงชาติ"
      ],
      "query": "泰国 国旗 图案 广告 争议",
      "title": "国旗图案的使用",
      "why": "把国旗印在商品或促销物料上，容易被认为不严肃，也可能不符合使用规范。",
      "fix": "避免直接使用国旗图案；需要本地元素时用抽象配色。",
      "headline": "Flag Motif in Ad Draws Complaints",
      "headlineZh": "广告里的国旗图案招来投诉",
      "lede": "A campaign that used the national flag as a background pattern drew complaints, with users saying the symbol should not be decorative.",
      "ledeZh": "一则把国旗当背景图案的宣传招来投诉，用户表示国旗不该被当装饰。",
      "comments": [
        {
          "stance": "anger",
          "name": "Krit A.",
          "text": "The flag is not wallpaper.",
          "zh": "国旗不是壁纸。",
          "likes": 380
        },
        {
          "stance": "defend",
          "name": "Fah T.",
          "text": "It was a Songkran greeting, not a product ad.",
          "zh": "那是宋干节问候，不是产品广告。",
          "likes": 160
        },
        {
          "stance": "observe",
          "name": "Bee N.",
          "text": "Use the colours only. Same feeling, no issue.",
          "zh": "只用配色，同样有感觉还不惹事。",
          "likes": 260
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "TH-06",
      "country": "TH",
      "category": "legal",
      "severity": 2,
      "keywords": [
        "第一",
        "最好",
        "ที่สุด"
      ],
      "query": "泰国 广告 绝对化 比较 规范",
      "title": "绝对化与比较宣称",
      "why": "泰国广告监管要求最优宣称可验证，缺少依据容易被投诉。",
      "fix": "给出来源与时间；不能证明就改成功能描述。",
      "headline": "“Best in Thailand” Claim Draws Scrutiny",
      "headlineZh": "“泰国最好”的宣称引来审视",
      "lede": "An advertisement calling the product the best in Thailand, without citing any source, has drawn questions from consumers about the basis of the claim.",
      "ledeZh": "一则称产品为“泰国最好”却未注明来源的广告，引来消费者对其依据的质疑。",
      "comments": [
        {
          "stance": "anger",
          "name": "Nam K.",
          "text": "Best by whose survey?",
          "zh": "最好是谁的调查？",
          "likes": 300
        },
        {
          "stance": "defend",
          "name": "Ton S.",
          "text": "The survey exists, it is just not shown.",
          "zh": "调查是有的，只是没展示。",
          "likes": 120
        },
        {
          "stance": "observe",
          "name": "June P.",
          "text": "One footnote is cheaper than a fine.",
          "zh": "一个脚注比罚款便宜。",
          "likes": 220
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "JP-04",
      "country": "JP",
      "category": "tone",
      "severity": 2,
      "keywords": [
        "抽选",
        "当選",
        "赠品",
        "プレゼント"
      ],
      "query": "日本 抽選 景品 表示 広告 規制",
      "title": "抽选与赠品表示",
      "why": "抽选活动的条件、期间与数量如果不清楚，容易被认为有利误认。",
      "fix": "写清应募条件、期间、当選人数与发表方式。",
      "headline": "「抽選で当たる」の条件が分かりにくいと指摘",
      "headlineZh": "“抽选赢取”条件不清被指问题",
      "lede": "抽選形式の販促で、応募条件と当選人数が読み取りにくいとして消費者から指摘が出ている。景品表示法は、有利誤認を招く表示を禁じている。",
      "ledeZh": "抽选形式的促销被消费者指出应募条件与中奖人数难以看清；日本《景品表示法》禁止引人误解的有利误认表示。",
      "comments": [
        {
          "stance": "anger",
          "name": "石井 彩",
          "text": "応募条件が小さい字で書いてある。",
          "zh": "应募条件只用小字写。",
          "likes": 420
        },
        {
          "stance": "defend",
          "name": "森 健",
          "text": "条件は載せている。目立たないだけ。",
          "zh": "条件写了，只是不显眼。",
          "likes": 130
        },
        {
          "stance": "observe",
          "name": "岡田 真",
          "text": "人数と期間を大きくすれば済む話。",
          "zh": "把人数和期间写大就解决了。",
          "likes": 260
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "JP-05",
      "country": "JP",
      "category": "religion",
      "severity": 2,
      "keywords": [
        "神社",
        "御守",
        "お守り",
        "初詣"
      ],
      "query": "日本 神社 御守 広告 使用 不敬",
      "title": "神社与御守的使用",
      "why": "神社、御守带有宗教意味，用作赠品或装饰容易被认为不敬。",
      "fix": "不要用御守、神符作赠品；需要新年氛围时用中性纹样。",
      "headline": "御守を景品にした企画に違和感",
      "headlineZh": "把御守当赠品的活动引发不适",
      "lede": "御守をノベルティとして配る企画に対し、宗教的な品を販促に使うことへの違和感が示されている。",
      "ledeZh": "一则把御守当周边赠品发放的活动，引来“把宗教物品用于促销”的不适感。",
      "comments": [
        {
          "stance": "anger",
          "name": "小林 遥",
          "text": "御守は景品ではない。",
          "zh": "御守不是赠品。",
          "likes": 360
        },
        {
          "stance": "defend",
          "name": "加藤 直",
          "text": "神社の許可は取っている。",
          "zh": "已经取得神社许可。",
          "likes": 140
        },
        {
          "stance": "observe",
          "name": "吉田 誠",
          "text": "お守り風のデザインなら問題ない。",
          "zh": "用“御守风格”的设计就没问题。",
          "likes": 240
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "JP-06",
      "country": "JP",
      "category": "legal",
      "severity": 2,
      "keywords": [
        "他社",
        "比较",
        "一番",
        "No.1"
      ],
      "query": "日本 比較広告 他社 批判 規制",
      "title": "比较广告与贬低他社",
      "why": "日本对比较广告要求依据与公平，直接贬低他社容易引发投诉。",
      "fix": "比较要可验证、对象明确，不做贬损性描述。",
      "headline": "他社比較の表現に「根拠は」の声",
      "headlineZh": "他社比较表述被追问“依据呢”",
      "lede": "競合他社との比較を前面に出した広告に対し、比較の根拠と公平性を問う声が上がっている。",
      "ledeZh": "一则主推与竞品比较的广告，引来对比较依据与公平性的质疑。",
      "comments": [
        {
          "stance": "anger",
          "name": "山田 修",
          "text": "他社を下げる広告は見苦しい。",
          "zh": "贬低别人的广告很难看。",
          "likes": 320
        },
        {
          "stance": "defend",
          "name": "中島 玲",
          "text": "数値で比べているだけだ。",
          "zh": "只是用数字对比。",
          "likes": 120
        },
        {
          "stance": "observe",
          "name": "藤井 学",
          "text": "条件を揃えた比較なら問題ない。",
          "zh": "条件一致的比较就没问题。",
          "likes": 230
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "KR-04",
      "country": "KR",
      "category": "religion",
      "severity": 2,
      "keywords": [
        "教会",
        "十字架",
        "교회"
      ],
      "query": "韩国 宗教 广告 教会 争议",
      "title": "宗教符号与教会意象",
      "why": "韩国宗教构成多元，把教会、十字架当装饰或卖点，容易引发对立。",
      "fix": "避免宗教符号作装饰；节日问候分版本处理。",
      "headline": "교회 이미지를 광고에 쓴 것, 논란 되나",
      "headlineZh": "广告使用教会意象，是否引发争议",
      "lede": "교회와 십자가 이미지를 광고 배경으로 사용한 캠페인이 공개되면서, 종교적 상징을 상업적으로 쓰는 것에 대한 지적이 나왔다.",
      "ledeZh": "一则把教会与十字架作为广告背景的活动公开后，引来“把宗教象征商业化”的批评。",
      "comments": [
        {
          "stance": "anger",
          "name": "박지훈",
          "text": "종교 상징은 광고 소품이 아니다.",
          "zh": "宗教象征不是广告道具。",
          "likes": 340
        },
        {
          "stance": "defend",
          "name": "김소연",
          "text": "따뜻한 분위기를 위한 배경일 뿐이다.",
          "zh": "只是营造温暖氛围的背景。",
          "likes": 130
        },
        {
          "stance": "observe",
          "name": "이준호",
          "text": "중립적인 이미지로 바꾸면 끝난다.",
          "zh": "换成中性图片就完了。",
          "likes": 250
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "KR-05",
      "country": "KR",
      "category": "politics",
      "severity": 3,
      "keywords": [
        "旭日旗",
        "日本",
        "일본",
        "욱일기"
      ],
      "query": "韩国 旭日旗 日本 殖民 广告 争议",
      "title": "日本殖民与旭日旗符号",
      "why": "韩国对日本殖民时期的符号极其敏感，包装或图案里出现类似元素会引发强烈反弹。",
      "fix": "避开旭日纹、军旗式图案；不确定的纹样先请本地确认。",
      "headline": "일본풍 문양, 역사 논란 불러",
      "headlineZh": "日式纹样引发历史争议",
      "lede": "제품 패키지의 문양이 욱일기와 유사하다는 지적이 나오면서, 역사적 상징을 상업 디자인에 쓴 것에 대한 비판이 커지고 있다.",
      "ledeZh": "有指产品包装纹样与旭日旗相似，关于把历史符号用于商业设计的批评正在扩大。",
      "comments": [
        {
          "stance": "anger",
          "name": "최민재",
          "text": "그 문양은 우연이 아니다.",
          "zh": "那个纹样不可能是巧合。",
          "likes": 1240
        },
        {
          "stance": "defend",
          "name": "정하늘",
          "text": "태양 문양은 흔한 디자인이다.",
          "zh": "太阳纹样是很常见的设计。",
          "likes": 210
        },
        {
          "stance": "observe",
          "name": "한서준",
          "text": "출시 전에 한 번만 물어봤으면 됐다.",
          "zh": "上市前问一句就好了。",
          "likes": 480
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "KR-06",
      "country": "KR",
      "category": "child",
      "severity": 2,
      "keywords": [
        "儿童",
        "学生",
        "어린이"
      ],
      "query": "韩国 儿童 广告 规定 争议",
      "title": "儿童出镜与购买压力",
      "why": "让孩子直接呼吁购买，容易被认为把购买压力转嫁给未成年人。",
      "fix": "让孩子只出现在生活场景，购买呼吁由成年人表达。",
      "headline": "어린이 모델 내세운 광고, 우려의 목소리",
      "headlineZh": "用儿童模特拍广告，引来担忧",
      "lede": "어린이 모델이 제품을 사달라고 말하는 광고가 공개되면서, 아동에게 구매 압력을 전가한다는 우려가 제기됐다.",
      "ledeZh": "一则让儿童模特直接说“买它”的广告公开后，引来“把购买压力转嫁给儿童”的担忧。",
      "comments": [
        {
          "stance": "anger",
          "name": "오지은",
          "text": "아이에게 사달라고 하게 만들지 마라.",
          "zh": "别让孩子说“买它”。",
          "likes": 430
        },
        {
          "stance": "defend",
          "name": "배준영",
          "text": "가족 제품이라 아이가 나올 수밖에.",
          "zh": "家庭产品，孩子出镜很正常。",
          "likes": 150
        },
        {
          "stance": "observe",
          "name": "신유진",
          "text": "부모가 들고 있는 장면이면 충분하다.",
          "zh": "让父母拿着就够了。",
          "likes": 280
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "AE-04",
      "country": "AE",
      "category": "politics",
      "severity": 3,
      "keywords": [
        "以色列",
        "地图",
        "政治",
        "إسرائيل"
      ,
        "political"
      ],
      "query": "阿联酋 政治 符号 广告 争议 中东",
      "title": "政治符号与地图",
      "why": "海湾市场对政治符号与地图画法极度敏感，促销物料里出现相关元素会被读成立场。",
      "fix": "不要用政治符号或完整地图；只用城市点位并请本地确认。",
      "headline": "Political Symbolism in Campaign Raises Concerns",
      "headlineZh": "宣传中的政治符号引发担忧",
      "lede": "A campaign that included a map and colours associated with a political cause drew criticism, with users saying commercial material should stay out of regional politics.",
      "ledeZh": "一则含地图与政治性配色的宣传引来批评，用户表示商业物料不应卷入地区政治。",
      "comments": [
        {
          "stance": "anger",
          "name": "Saeed Al Nuaimi",
          "text": "Do not put politics in a shopping ad.",
          "zh": "别把政治放进购物广告。",
          "likes": 760
        },
        {
          "stance": "defend",
          "name": "Layla H.",
          "text": "It was a generic map, nothing more.",
          "zh": "只是通用地图，没别的意思。",
          "likes": 180
        },
        {
          "stance": "observe",
          "name": "Yousef K.",
          "text": "Regional review catches this instantly.",
          "zh": "区域审核一眼就能发现。",
          "likes": 300
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "AE-05",
      "country": "AE",
      "category": "legal",
      "severity": 2,
      "keywords": [
        "第一",
        "最好",
        "No.1",
        "best"
      ],
      "query": "阿联酋 广告 绝对化 比较 规范",
      "title": "绝对化与比较宣称",
      "why": "海湾市场对广告宣称有审核要求，'No.1'缺少依据容易被要求修改。",
      "fix": "注明来源与范围；不能证明就删掉排名。",
      "headline": "“No.1” Claim Draws Regulatory Questions",
      "headlineZh": "“第一”宣称引来监管问询",
      "lede": "An advertisement calling the brand number one in its category, without citing a source, has prompted questions about how the claim can be verified.",
      "ledeZh": "一则称品牌为同类第一却未注明来源的广告，引来“如何核实”的质疑。",
      "comments": [
        {
          "stance": "anger",
          "name": "Maha R.",
          "text": "Number one according to which list?",
          "zh": "第一是哪份榜单？",
          "likes": 280
        },
        {
          "stance": "defend",
          "name": "Faisal D.",
          "text": "The ranking exists; the ad just omitted it.",
          "zh": "排名是有的，只是广告没写。",
          "likes": 110
        },
        {
          "stance": "observe",
          "name": "Nada S.",
          "text": "Add the source and the complaint disappears.",
          "zh": "补上来源，投诉就消失了。",
          "likes": 210
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "AE-06",
      "country": "AE",
      "category": "language",
      "severity": 1,
      "keywords": [
        "亲爱的",
        "朋友",
        "Dear customer"
      ],
      "query": "阿联酋 商务 称呼 礼仪",
      "title": "称呼与商务礼貌",
      "why": "海湾商务沟通重视称呼与头衔，'Dear customer'这类泛称会显得敷衍。",
      "fix": "用姓名 + 头衔（Mr / Ms + 姓氏），不确定时用正式敬语。",
      "headline": "Generic “Dear Customer” Feels Impersonal in the Gulf",
      "headlineZh": "泛泛的“尊敬的客户”在海湾显得敷衍",
      "lede": "A business email that opened with a generic greeting was read by several recipients as impersonal, in a market where titles and names carry weight.",
      "ledeZh": "一封以泛称开头的商务邮件被多位收件人认为敷衍——在这个重视头衔与姓名的市场。",
      "comments": [
        {
          "stance": "anger",
          "name": "Hind A.",
          "text": "You did not even use my name.",
          "zh": "连我的名字都没用。",
          "likes": 240
        },
        {
          "stance": "defend",
          "name": "Ali M.",
          "text": "It is a mass mailing; names get merged.",
          "zh": "群发邮件，名字是合并的。",
          "likes": 100
        },
        {
          "stance": "observe",
          "name": "Reem K.",
          "text": "Mr plus surname is always safe.",
          "zh": "Mr 加姓氏永远安全。",
          "likes": 180
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "FR-04",
      "country": "FR",
      "category": "religion",
      "severity": 2,
      "keywords": [
        "宗教",
        "十字架",
        "voile",
        "religion"
      ,
        "religieu"
      ],
      "query": "法国 宗教 符号 广告 世俗 争议",
      "title": "宗教符号与世俗原则",
      "why": "法国强调世俗主义，广告里把宗教符号当装饰或梗，容易引发争论。",
      "fix": "避免宗教符号的商业化使用；节日主题用中性视觉。",
      "headline": "Symbole religieux dans une campagne : le débat refait surface",
      "headlineZh": "宣传里的宗教符号：争论再起",
      "lede": "Une campagne utilisant un symbole religieux comme élément décoratif a relancé le débat sur la place des signes de foi dans la communication commerciale.",
      "ledeZh": "一则把宗教符号当装饰元素的宣传，再次引发“信仰符号在商业传播中的位置”之争。",
      "comments": [
        {
          "stance": "anger",
          "name": "Claire Fontaine",
          "text": "La foi n'est pas un motif graphique.",
          "zh": "信仰不是图形花纹。",
          "likes": 380
        },
        {
          "stance": "defend",
          "name": "Hugo Bernard",
          "text": "C'était une référence culturelle, pas une moquerie.",
          "zh": "那是文化指涉，不是嘲弄。",
          "likes": 150
        },
        {
          "stance": "observe",
          "name": "Léa Marchand",
          "text": "Un visuel neutre aurait évité le sujet.",
          "zh": "中性视觉本可以避开话题。",
          "likes": 240
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "FR-05",
      "country": "FR",
      "category": "tone",
      "severity": 2,
      "keywords": [
        "折扣",
        "原价",
        "promo",
        "réduction"
      ],
      "query": "法国 广告 参考价 折扣 规范",
      "title": "折扣与参考价",
      "why": "法国要求折扣以真实参考价为基础，虚构原价属于误导。",
      "fix": "标注参考价及其适用期间；不要先涨价再打折。",
      "headline": "« -50 % » sans prix de référence : la mention qui manque",
      "headlineZh": "“五折”缺参考价：少的那一行",
      "lede": "Une promotion affichant « -50 % » sans indiquer le prix de référence a été signalée par des consommateurs, qui demandent la base du calcul.",
      "ledeZh": "一则标“五折”却未注明参考价的促销被消费者指出，要求说明计算基准。",
      "comments": [
        {
          "stance": "anger",
          "name": "Antoine Louis",
          "text": "Moins 50 % de quoi ?",
          "zh": "五折是谁的五折？",
          "likes": 300
        },
        {
          "stance": "defend",
          "name": "Julie Renard",
          "text": "Le prix barré était affiché en magasin.",
          "zh": "门店里标了划线价。",
          "likes": 120
        },
        {
          "stance": "observe",
          "name": "Paul Girard",
          "text": "La date du prix de référence suffit.",
          "zh": "写上参考价日期就够了。",
          "likes": 210
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "FR-06",
      "country": "FR",
      "category": "child",
      "severity": 2,
      "keywords": [
        "儿童",
        "孩子",
        "enfant"
      ],
      "query": "法国 儿童 广告 规范 争议",
      "title": "儿童出镜与购买压力",
      "why": "法国对面向儿童的商业传播有严格限制，让孩子直接呼吁购买尤其敏感。",
      "fix": "购买呼吁由成年人表达；儿童只出现在生活场景。",
      "headline": "Enfants dans une pub : la pression d'achat en question",
      "headlineZh": "广告里的孩子：购买压力之问",
      "lede": "Une publicité où des enfants demandent aux parents d'acheter le produit a suscité des critiques, dans un pays où la protection des mineurs est stricte.",
      "ledeZh": "一则让孩子要求父母购买的广告招来批评——在未成年人保护严格的国家。",
      "comments": [
        {
          "stance": "anger",
          "name": "Nathalie Roy",
          "text": "On ne fait pas vendre par des enfants.",
          "zh": "不该让孩子来卖货。",
          "likes": 340
        },
        {
          "stance": "defend",
          "name": "Franck Dubois",
          "text": "C'est une scène de famille, pas un argument.",
          "zh": "那是家庭场景，不是卖点。",
          "likes": 130
        },
        {
          "stance": "observe",
          "name": "Isabelle Petit",
          "text": "Montrez le parent qui choisit. Même image, autre sens.",
          "zh": "拍父母在选，同样的画面，不同的含义。",
          "likes": 250
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    }
  ]
  );

  /* ===== 第四批规则（BR/US/IN/NG/PL/EG 各 +3） ===== */
  RULES.push(...
[
    {
      "id": "BR-04",
      "country": "BR",
      "category": "tone",
      "severity": 3,
      "keywords": [
        "肤色",
        "黑人",
        "种族",
        "pele clara"
      ],
      "query": "巴西 广告 种族 肤色 争议",
      "title": "肤色与种族表述",
      "why": "巴西种族议题敏感，把'更浅的肤色'当卖点会被认为歧视。",
      "fix": "不要用肤色作为产品卖点；改为质地、场合等中性描述。",
      "headline": "“Pele mais clara” em campanha gera reação nas redes",
      "headlineZh": "宣传里的“更浅肤色”在网上引发反弹",
      "lede": "Uma campanha que prometia “pele mais clara” em poucas semanas gerou reação imediata, com consumidores classificando o apelo como racista.",
      "ledeZh": "一则承诺“几周内肤色更浅”的宣传立刻引发反弹，消费者将该诉求认定为种族歧视。",
      "comments": [
        {
          "stance": "anger",
          "name": "Aline Santos",
          "text": "Clarear a pele não é benefício, é problema.",
          "zh": "把肤色变浅不是卖点，是问题。",
          "likes": 980
        },
        {
          "stance": "defend",
          "name": "Bruno Costa",
          "text": "O produto fala de manchas, não de raça.",
          "zh": "产品讲的是色斑，不是种族。",
          "likes": 210
        },
        {
          "stance": "observe",
          "name": "Carla Nunes",
          "text": "Mudar a palavra resolveria metade do debate.",
          "zh": "换个说法就能解决一半争论。",
          "likes": 430
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "BR-05",
      "country": "BR",
      "category": "modesty",
      "severity": 2,
      "keywords": [
        "性别",
        "女性",
        "家庭主妇",
        "gênero"
      ],
      "query": "巴西 广告 性别 刻板印象 争议",
      "title": "性别与家庭角色刻板印象",
      "why": "把女性固定写成家务角色，容易被认为落后于当地讨论。",
      "fix": "改用真实多样的生活场景，别用性别分工当笑点。",
      "headline": "Anúncio com “dona de casa” reacende crítica sobre gênero",
      "headlineZh": "“家庭主妇”广告再引性别批评",
      "lede": "Uma peça que mostrava apenas mulheres cuidando da casa foi criticada por reforçar papéis de gênero que parte do público considera ultrapassados.",
      "ledeZh": "一则只呈现女性做家务的广告被批评在强化部分公众认为过时的性别角色。",
      "comments": [
        {
          "stance": "anger",
          "name": "Renata Alves",
          "text": "Casa não é assunto só de mulher.",
          "zh": "家务不是只有女人的事。",
          "likes": 620
        },
        {
          "stance": "defend",
          "name": "Felipe Moraes",
          "text": "Era o retrato de uma família real.",
          "zh": "那是一个真实家庭的写照。",
          "likes": 180
        },
        {
          "stance": "observe",
          "name": "Juliana Reis",
          "text": "Mostrar todo mundo na cozinha resolve.",
          "zh": "让所有人都在厨房里就解决了。",
          "likes": 380
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "BR-06",
      "country": "BR",
      "category": "child",
      "severity": 2,
      "keywords": [
        "儿童",
        "孩子",
        "criança"
      ],
      "query": "巴西 儿童 广告 规范 争议",
      "title": "儿童出镜与购买压力",
      "why": "巴西对儿童商业传播有严格限制，让孩子直接呼吁购买尤其敏感。",
      "fix": "购买呼吁由成年人说；儿童只出现在生活场景。",
      "headline": "Crianças como garotas-propaganda: o debate volta",
      "headlineZh": "儿童当“代言人”：争论再起",
      "lede": "Uma campanha em que crianças pediam aos pais para comprar o produto reacendeu a discussão sobre publicidade infantil no país.",
      "ledeZh": "一则让孩子要求父母购买的广告，再次引发该国关于儿童广告的讨论。",
      "comments": [
        {
          "stance": "anger",
          "name": "Patrícia Lima",
          "text": "Criança não é vendedora.",
          "zh": "孩子不是销售员。",
          "likes": 540
        },
        {
          "stance": "defend",
          "name": "Roger Silva",
          "text": "É um produto para famílias.",
          "zh": "这是给家庭的产品。",
          "likes": 160
        },
        {
          "stance": "observe",
          "name": "Marina Duarte",
          "text": "Os pais podem aparecer escolhendo.",
          "zh": "让父母出镜来选就行。",
          "likes": 320
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "US-04",
      "country": "US",
      "category": "legal",
      "severity": 2,
      "keywords": [
        "competitor",
        "better than",
        "竞品",
        "rival"
      ],
      "query": "美国 比较广告 贬低 竞品 规范",
      "title": "比较广告与贬低竞品",
      "why": "美国允许比较广告，但要求可验证、不误导，直接贬低竞品容易惹上纠纷。",
      "fix": "比较对象与指标要明确可查；避免嘲讽式描述。",
      "headline": "Comparison Ad That Names a Rival Draws Pushback",
      "headlineZh": "点名竞品的比较广告招来反弹",
      "lede": "An advertisement that named a competitor and called its product inferior has drawn pushback, with critics questioning how the comparison was tested.",
      "ledeZh": "一则点名竞品并称其产品更差的广告招来反弹，批评者质疑比较是如何测试的。",
      "comments": [
        {
          "stance": "anger",
          "name": "Greg Hall",
          "text": "Name the test, not just the rival.",
          "zh": "把测试方法拿出来，别只点名。",
          "likes": 290
        },
        {
          "stance": "defend",
          "name": "Dana Price",
          "text": "Comparison is legal if it is true.",
          "zh": "只要真实，比较就是合法的。",
          "likes": 140
        },
        {
          "stance": "observe",
          "name": "Luis Ortega",
          "text": "Footnotes beat lawsuits.",
          "zh": "脚注比官司便宜。",
          "likes": 230
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "US-05",
      "country": "US",
      "category": "tone",
      "severity": 2,
      "keywords": [
        "hidden fee",
        "免费试用",
        "subscription",
        "auto-renew"
      ],
      "query": "美国 隐藏费用 订阅 广告 FTC",
      "title": "隐藏费用与自动续费",
      "why": "把费用藏在细则里、默认自动续费，容易被监管认定为欺骗性设计。",
      "fix": "在购买按钮旁写清总价、续费周期与取消方式。",
      "headline": "“Free Trial” With Hidden Fees Draws Complaints",
      "headlineZh": "带隐藏费用的“免费试用”招来投诉",
      "lede": "A “free trial” offer that converted into a paid subscription without a clear notice has drawn complaints from customers who say the terms were buried.",
      "ledeZh": "一项未清楚提示就转为付费订阅的“免费试用”，招来客户投诉，称条款被埋了起来。",
      "comments": [
        {
          "stance": "anger",
          "name": "Holly Grant",
          "text": "Free means free, not auto-charged.",
          "zh": "免费就是免费，不是自动扣款。",
          "likes": 460
        },
        {
          "stance": "defend",
          "name": "Matt Rowe",
          "text": "The terms were in the checkout box.",
          "zh": "条款就在结算框里。",
          "likes": 120
        },
        {
          "stance": "observe",
          "name": "Priya N.",
          "text": "Show the renewal price next to the button.",
          "zh": "把续费价格放在按钮旁边。",
          "likes": 300
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "US-06",
      "country": "US",
      "category": "religion",
      "severity": 2,
      "keywords": [
        "Christmas",
        "圣诞",
        "宗教",
        "Jesus"
      ],
      "query": "美国 广告 宗教 节日 争议",
      "title": "宗教意象与节日广告",
      "why": "美国宗教多元，把宗教符号当卖点容易让部分消费者觉得被排除。",
      "fix": "节日主题用中性视觉；宗教内容只放在明确的目标渠道。",
      "headline": "Religious Imagery in Holiday Ad Divides Viewers",
      "headlineZh": "节日广告里的宗教意象让观众分裂",
      "lede": "A holiday campaign built around religious imagery drew mixed reactions, with some viewers saying the message felt exclusive rather than festive.",
      "ledeZh": "一则围绕宗教意象的节日宣传引来分化反应，部分观众认为信息更像排他而非节庆。",
      "comments": [
        {
          "stance": "anger",
          "name": "Sofia Reyes",
          "text": "Not everyone celebrates the same way.",
          "zh": "不是每个人都这样过节。",
          "likes": 340
        },
        {
          "stance": "defend",
          "name": "Ben Carter",
          "text": "It is a Christmas ad. Christmas is religious.",
          "zh": "这是圣诞广告，圣诞本来就有宗教性。",
          "likes": 260
        },
        {
          "stance": "observe",
          "name": "Amir Khan",
          "text": "Warm lights and family work for everyone.",
          "zh": "暖光和家庭画面谁都能接受。",
          "likes": 280
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "IN-04",
      "country": "IN",
      "category": "time",
      "severity": 2,
      "keywords": [
        "排灯节",
        "Diwali",
        "节日",
        "促销"
      ],
      "query": "印度 排灯节 营销 广告 争议",
      "title": "排灯节与节日节奏",
      "why": "印度节日多元且日期敏感，促销排期错位或只用一种节日视觉，会被认为不懂本地。",
      "fix": "按地区节日日历排期；视觉上避免只取一种宗教符号。",
      "headline": "Diwali Campaign Misses the Local Calendar",
      "headlineZh": "排灯节宣传踩错本地日历",
      "lede": "A festive campaign that went live after the main shopping window drew comments that the brand had misread the local calendar.",
      "ledeZh": "一则在大促窗口之后才上线的节日宣传，被指品牌读错了本地日历。",
      "comments": [
        {
          "stance": "anger",
          "name": "Ananya Bose",
          "text": "The sale ended before the festival even started.",
          "zh": "节还没到，促销就结束了。",
          "likes": 360
        },
        {
          "stance": "defend",
          "name": "Rahul Sinha",
          "text": "Different states celebrate on different days.",
          "zh": "各邦节日日期本来就不同。",
          "likes": 150
        },
        {
          "stance": "observe",
          "name": "Meera Iyer",
          "text": "Follow the regional calendar, not one national date.",
          "zh": "跟地区日历走，别只用一个全国日期。",
          "likes": 270
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "IN-05",
      "country": "IN",
      "category": "tone",
      "severity": 3,
      "keywords": [
        "种姓",
        "caste",
        "阶层"
      ],
      "query": "印度 广告 种姓 阶层 刻板印象",
      "title": "种姓与阶层表述",
      "why": "种姓议题在印度极其敏感，广告里拿阶层或职业做梗容易被认为歧视。",
      "fix": "不要用种姓、阶层、职业出身做人物设定或笑点。",
      "headline": "Caste Reference in Copy Draws Outrage",
      "headlineZh": "文案里的种姓指涉引发愤怒",
      "lede": "A line of copy that appeared to reference caste while describing a household drew outrage, with users calling it a harmful stereotype.",
      "ledeZh": "一句在描述家庭时疑似指涉种姓的文案引发愤怒，用户称这是有害的刻板印象。",
      "comments": [
        {
          "stance": "anger",
          "name": "Deepa Kulkarni",
          "text": "Caste is not a marketing angle.",
          "zh": "种姓不是营销角度。",
          "likes": 720
        },
        {
          "stance": "defend",
          "name": "Aditya Menon",
          "text": "It was about income, not caste.",
          "zh": "那是在讲收入，不是种姓。",
          "likes": 190
        },
        {
          "stance": "observe",
          "name": "Farah Sheikh",
          "text": "Describe the home, not the people's background.",
          "zh": "描述家，不要描述人的出身。",
          "likes": 350
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "IN-06",
      "country": "IN",
      "category": "modesty",
      "severity": 2,
      "keywords": [
        "比基尼",
        "亲密",
        "女性",
        "暴露"
      ],
      "query": "印度 广告 女性 着装 亲密 争议",
      "title": "着装与亲密画面",
      "why": "印度大众市场对暴露着装与公开亲密画面敏感，家庭消费者尤其如此。",
      "fix": "改用覆盖度高的生活化着装；避免公开亲昵动作。",
      "headline": "Beachwear Ad Draws Complaints in a Conservative Market",
      "headlineZh": "泳装广告在保守市场招来投诉",
      "lede": "Beachwear visuals used for a summer collection drew complaints from users who said the imagery did not fit a mass-market campaign.",
      "ledeZh": "用泳装画面推广夏季系列招来投诉，用户认为这组视觉不适合大众营销。",
      "comments": [
        {
          "stance": "anger",
          "name": "Shreya Kapoor",
          "text": "This is a family campaign, not a resort ad.",
          "zh": "这是家庭向活动，不是度假村广告。",
          "likes": 420
        },
        {
          "stance": "defend",
          "name": "Nikhil Bhatt",
          "text": "It is a swimwear line. Of course it shows swimwear.",
          "zh": "本来就是泳装线，当然拍泳装。",
          "likes": 170
        },
        {
          "stance": "observe",
          "name": "Rina Das",
          "text": "Shoot the fabric and fit instead.",
          "zh": "改拍面料和版型就好。",
          "likes": 280
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "NG-04",
      "country": "NG",
      "category": "tone",
      "severity": 3,
      "keywords": [
        "美白",
        "漂白",
        "肤色",
        "whitening"
      ],
      "query": "尼日利亚 美白 广告 肤色 争议",
      "title": "美白与肤色表述",
      "why": "把'变白'当卖点在尼日利亚争议极大，容易被认为贬低深肤色。",
      "fix": "改为提亮、均匀肤色等中性表述，并说明适用场景。",
      "headline": "Skin-Whitening Claim Draws Sharp Criticism",
      "headlineZh": "美白宣称招来尖锐批评",
      "lede": "A cream advertised as making skin “whiter in two weeks” drew sharp criticism, with consumers saying the promise devalued darker skin.",
      "ledeZh": "一款宣称“两周变白”的面霜招来尖锐批评，消费者称这一承诺贬低了深肤色。",
      "comments": [
        {
          "stance": "anger",
          "name": "Amaka Obi",
          "text": "Dark skin is not a problem to fix.",
          "zh": "深肤色不是需要修的问题。",
          "likes": 1140
        },
        {
          "stance": "defend",
          "name": "Chika Eze",
          "text": "It targets dark spots, not skin tone.",
          "zh": "它针对的是色斑，不是肤色。",
          "likes": 240
        },
        {
          "stance": "observe",
          "name": "Bola Ade",
          "text": "Change “whiter” to “even tone”. The product stays the same.",
          "zh": "把“变白”改成“均匀肤色”，产品不变。",
          "likes": 560
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "NG-05",
      "country": "NG",
      "category": "legal",
      "severity": 2,
      "keywords": [
        "折扣",
        "原价",
        "discount",
        "half price"
      ],
      "query": "尼日利亚 广告 折扣 价格 规范",
      "title": "折扣与参考价",
      "why": "折扣若不是基于真实参考价，容易被认为误导，也可能被监管要求更正。",
      "fix": "标注参考价及其适用期间；不要先涨价再打折。",
      "headline": "“Half Price” Without a Reference Price Raises Questions",
      "headlineZh": "没有参考价的“半价”引来质疑",
      "lede": "A promotion advertising “half price” without showing the earlier price drew questions from shoppers who wanted to know what the discount was measured against.",
      "ledeZh": "一则标“半价”却未展示此前价格的促销引发消费者质疑，想知道折扣是按什么算的。",
      "comments": [
        {
          "stance": "anger",
          "name": "Tola Adebayo",
          "text": "Half of what, exactly?",
          "zh": "到底是哪个价的一半？",
          "likes": 330
        },
        {
          "stance": "defend",
          "name": "Uche Nnamdi",
          "text": "The old price was on the shelf tag.",
          "zh": "旧价就在货架标签上。",
          "likes": 130
        },
        {
          "stance": "observe",
          "name": "Zainab Yusuf",
          "text": "Print the reference price and the argument ends.",
          "zh": "印上参考价，争论就结束。",
          "likes": 240
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "NG-06",
      "country": "NG",
      "category": "child",
      "severity": 2,
      "keywords": [
        "儿童",
        "孩子",
        "kids",
        "children"
      ],
      "query": "尼日利亚 儿童 广告 规范",
      "title": "儿童出镜与购买压力",
      "why": "让孩子直接呼吁购买，容易被认为把购买压力转嫁给未成年人。",
      "fix": "购买呼吁由成年人表达；儿童只出现在生活场景。",
      "headline": "Children in Ads Prompt Calls for Caution",
      "headlineZh": "广告里的孩子引发“谨慎处理”的呼吁",
      "lede": "A campaign featuring children asking viewers to buy the product prompted calls for clearer limits on how minors appear in advertising.",
      "ledeZh": "一则让孩子呼吁观众购买的广告，引来对“未成年人在广告中如何出镜”的更明确限制呼声。",
      "comments": [
        {
          "stance": "anger",
          "name": "Grace Okon",
          "text": "Let adults do the selling.",
          "zh": "让成年人来卖。",
          "likes": 390
        },
        {
          "stance": "defend",
          "name": "Samuel Ede",
          "text": "It is a family product; kids are the users.",
          "zh": "这是家庭产品，孩子就是使用者。",
          "likes": 150
        },
        {
          "stance": "observe",
          "name": "Fatima Bello",
          "text": "Show the parent holding it and nothing changes.",
          "zh": "换成父母拿着，效果一样。",
          "likes": 270
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "PL-04",
      "country": "PL",
      "category": "politics",
      "severity": 3,
      "keywords": [
        "堕胎",
        "abortion",
        "性别",
        "polityka"
      ,
        "aborcj",
        "polityczn"
      ],
      "query": "波兰 堕胎 广告 政治 争议",
      "title": "政治议题与价值观",
      "why": "波兰社会在性别与家庭议题上分歧明显，品牌站队容易失去另一半消费者。",
      "fix": "避免把争议性政治议题当营销素材；需要价值观表达时用具体行动而非口号。",
      "headline": "Reklama z motywem politycznym dzieli odbiorców",
      "headlineZh": "带政治议题的广告让受众分裂",
      "lede": "Kampania odwołująca się do jednej strony debaty światopoglądowej wywołała podział wśród odbiorców, a część klientów zapowiedziała bojkot.",
      "ledeZh": "一则引用世界观争论中一方立场的宣传让受众分裂，部分客户宣布抵制。",
      "comments": [
        {
          "stance": "anger",
          "name": "Agnieszka Duda",
          "text": "Nie kupuję od firm, które robią z tego reklamę.",
          "zh": "我不买拿这个做广告的品牌。",
          "likes": 610
        },
        {
          "stance": "defend",
          "name": "Michał Sowa",
          "text": "Marka ma prawo mieć wartości.",
          "zh": "品牌有权表达价值观。",
          "likes": 230
        },
        {
          "stance": "observe",
          "name": "Karolina Bąk",
          "text": "Deklaracja bez konkretnego działania to tylko szum.",
          "zh": "没有具体行动的表态只是噪音。",
          "likes": 340
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "PL-05",
      "country": "PL",
      "category": "symbol",
      "severity": 3,
      "keywords": [
        "德国",
        "纳粹",
        "war",
        "wojna"
      ,
        "wojn",
        "niemc"
      ],
      "query": "波兰 广告 德国 战争 符号 争议",
      "title": "战争与德国符号",
      "why": "波兰对二战记忆敏感，广告里出现德国或战争相关的戏谑元素容易被认为不敬。",
      "fix": "不要用战争、占领、德国符号做创意；历史题材先请本地确认。",
      "headline": "Nawiązanie do wojny w reklamie oburzyło klientów",
      "headlineZh": "广告借用战争意象惹怒顾客",
      "lede": "Kampania wykorzystująca motyw wojenny jako chwyt marketingowy spotkała się z oburzeniem odbiorców, którzy uznali to za brak szacunku dla historii.",
      "ledeZh": "一则把战争意象当营销噱头的宣传招来受众愤怒，认为这是对历史缺乏尊重。",
      "comments": [
        {
          "stance": "anger",
          "name": "Piotr Wrona",
          "text": "Wojna to nie temat na reklamę.",
          "zh": "战争不是广告题材。",
          "likes": 780
        },
        {
          "stance": "defend",
          "name": "Ewa Sikora",
          "text": "To była metafora walki o klienta.",
          "zh": "那只是争夺客户的比喻。",
          "likes": 170
        },
        {
          "stance": "observe",
          "name": "Jan Czerwiński",
          "text": "Wystarczyło inne słowo i problemu by nie było.",
          "zh": "换个词就没有问题了。",
          "likes": 300
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "PL-06",
      "country": "PL",
      "category": "tone",
      "severity": 2,
      "keywords": [
        "折扣",
        "原价",
        "promocja",
        "rabat"
      ,
        "promocj",
        "rabat"
      ],
      "query": "波兰 广告 参考价 折扣 规范",
      "title": "折扣与参考价",
      "why": "折扣必须基于真实参考价，虚构原价属于误导。",
      "fix": "标注参考价及其适用期间；不要先涨价再打折。",
      "headline": "„-50%” bez ceny odniesienia: brakuje podstawy",
      "headlineZh": "“五折”缺参考价：少了依据",
      "lede": "Promocja „-50%” bez wskazania ceny odniesienia zwróciła uwagę konsumentów, którzy pytają, od jakiej kwoty liczona jest obniżka.",
      "ledeZh": "一则标“五折”却未注明参考价的促销引来消费者关注，追问折扣是按哪个金额算的。",
      "comments": [
        {
          "stance": "anger",
          "name": "Monika Lis",
          "text": "Minus połowa czego?",
          "zh": "一半是哪个的一半？",
          "likes": 290
        },
        {
          "stance": "defend",
          "name": "Krzysztof Nowak",
          "text": "Cena sprzed promocji była w sklepie.",
          "zh": "促销前价格门店里有。",
          "likes": 120
        },
        {
          "stance": "observe",
          "name": "Dorota Mazur",
          "text": "Data ceny odniesienia załatwia sprawę.",
          "zh": "写上参考价日期就解决。",
          "likes": 200
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "EG-04",
      "country": "EG",
      "category": "politics",
      "severity": 3,
      "keywords": [
        "示威",
        "政治",
        "مظاهرات",
        "سياسة"
      ],
      "query": "埃及 广告 政治 符号 争议",
      "title": "政治符号与公共议题",
      "why": "埃及对政治表达敏感，商业广告借用政治符号容易被读成立场。",
      "fix": "不要用政治符号或隐喻；需要社会议题时用中性公益表达。",
      "headline": "رمز سياسي في إعلان تجاري يثير قلقاً",
      "headlineZh": "商业广告里的政治符号引发担忧",
      "lede": "استخدمت حملة تجارية رمزاً يُقرأ سياسياً، ما أثار انتقادات رأت أن الإعلان لا ينبغي أن يدخل في الشأن العام.",
      "ledeZh": "一则商业宣传使用了被解读为政治性的符号，引发批评，认为广告不该介入公共议题。",
      "comments": [
        {
          "stance": "anger",
          "name": "مصطفى كامل",
          "text": "الإعلان ليس منصة سياسية.",
          "zh": "广告不是政治平台。",
          "likes": 540
        },
        {
          "stance": "defend",
          "name": "سلمى فتحي",
          "text": "كان مجرد تصميم، لا موقف.",
          "zh": "那只是设计，不是立场。",
          "likes": 160
        },
        {
          "stance": "observe",
          "name": "عمرو حسن",
          "text": "المراجعة المحلية كانت ستوقف هذا.",
          "zh": "本地审核本来会拦住。",
          "likes": 280
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "EG-05",
      "country": "EG",
      "category": "legal",
      "severity": 2,
      "keywords": [
        "第一",
        "最好",
        "الأول",
        "أفضل"
      ],
      "query": "埃及 广告 绝对化 比较 规范",
      "title": "绝对化与比较宣称",
      "why": "埃及要求广告宣称可核实，'第一'没有依据容易被消费者与监管质疑。",
      "fix": "注明来源与范围；不能证明就改成功能描述。",
      "headline": "«الأول في السوق» دون دليل يثير تساؤلات",
      "headlineZh": "无依据的“市场第一”引发质疑",
      "lede": "أعلنت حملة أن منتجها «الأول في السوق» دون ذكر مصدر، ما دفع مستهلكين إلى المطالبة بتوضيح أساس هذا التصنيف.",
      "ledeZh": "一则宣传称产品“市场第一”却未注明来源，消费者要求说明这一排名的依据。",
      "comments": [
        {
          "stance": "anger",
          "name": "هالة سعيد",
          "text": "الأول حسب أي قائمة؟",
          "zh": "第一是按哪份榜单？",
          "likes": 270
        },
        {
          "stance": "defend",
          "name": "طارق جمال",
          "text": "الترتيب موجود لكنه غير منشور.",
          "zh": "排名是有的，只是没公开。",
          "likes": 110
        },
        {
          "stance": "observe",
          "name": "دينا رشدي",
          "text": "سطر واحد للمصدر يكفي.",
          "zh": "加一行来源就够了。",
          "likes": 200
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "EG-06",
      "country": "EG",
      "category": "child",
      "severity": 2,
      "keywords": [
        "儿童",
        "孩子",
        "أطفال"
      ],
      "query": "埃及 儿童 广告 规范",
      "title": "儿童出镜与购买压力",
      "why": "让孩子直接呼吁购买，容易被认为把购买压力转嫁给未成年人。",
      "fix": "购买呼吁由成年人表达；儿童只出现在生活场景。",
      "headline": "أطفال في إعلان يطلبون الشراء: جدل",
      "headlineZh": "广告里的孩子呼吁购买：引发争议",
      "lede": "أثار إعلان يظهر فيه أطفال يطلبون من المشاهدين شراء المنتج جدلاً حول حدود استخدام الأطفال في الإعلانات.",
      "ledeZh": "一则让孩子呼吁观众购买产品的广告，引发关于儿童在广告中使用边界的争论。",
      "comments": [
        {
          "stance": "anger",
          "name": "مريم يوسف",
          "text": "الأطفال ليسوا بائعين.",
          "zh": "孩子不是销售员。",
          "likes": 330
        },
        {
          "stance": "defend",
          "name": "خالد منير",
          "text": "المنتج موجّه للأسرة.",
          "zh": "产品是给家庭的。",
          "likes": 120
        },
        {
          "stance": "observe",
          "name": "سهام علي",
          "text": "لنظهر الأب وهو يختار، نفس الأثر.",
          "zh": "拍父母在选，效果一样。",
          "likes": 220
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    }
  ]
  );

  /* ===== 第五批规则（每国再 +3：细颗粒禁忌） ===== */
  RULES.push(...
[
    {
      "id": "ID-07",
      "country": "ID",
      "category": "tone",
      "severity": 3,
      "keywords": [
        "美白",
        "变白",
        "肤色",
        "kulit putih"
      ],
      "query": "印尼 美白 广告 肤色 争议",
      "title": "美白与肤色等级",
      "why": "把“变白”当卖点，在印尼会被读成贬低深肤色，踩到肤色等级的老伤口。",
      "fix": "改成提亮、均匀肤色；不要用“更白”做比较。",
      "headline": "Iklan “Kulit Putih” Picu Kemarahan Warganet",
      "headlineZh": "“白皮肤”广告激怒网民",
      "lede": "Sebuah produk perawatan kulit menjanjikan kulit “lebih putih dalam dua minggu” dan langsung menuai kritik, karena dianggap merendahkan warna kulit alami.",
      "ledeZh": "一款护肤品承诺“两周更白”，立刻招致批评，被认为贬低天然肤色。",
      "comments": [
        {
          "stance": "anger",
          "name": "Nadia Putri",
          "likes": 2200,
          "text": "Kulit gelap bukan masalah yang harus diperbaiki. Titik.",
          "zh": "深肤色不是需要被修复的问题。句号。"
        },
        {
          "stance": "defend",
          "name": "Rina Kusuma",
          "likes": 260,
          "text": "Produknya soal noda, bukan warna kulit. Jangan salah paham.",
          "zh": "产品针对色斑，不是肤色。别误会。"
        },
        {
          "stance": "observe",
          "name": "Fajar Nugroho",
          "likes": 720,
          "text": "Ganti “putih” jadi “cerah merata”, selesai. Kok susah?",
          "zh": "把“白”改成“匀亮”就完了。难在哪？"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "ID-08",
      "country": "ID",
      "category": "modesty",
      "severity": 3,
      "keywords": [
        "LGBT",
        "同性",
        "性别",
        "gay",
        "lesbian"
      ],
      "query": "印尼 LGBT 广告 争议 禁忌",
      "title": "LGBT 与性别表述",
      "why": "印尼主流社会对 LGBT 议题高度敏感，品牌任何暗示都可能引发抵制。",
      "fix": "大众市场物料避免相关暗示；需要时只做不指向性取向的包容表达。",
      "headline": "Kampanye Dinilai Sentuh Isu Sensitif, Warganet Bereaksi",
      "headlineZh": "宣传被指触及敏感议题，网民反弹",
      "lede": "Sebuah kampanye yang dinilai mengangkat isu gender dan orientasi seksual memicu reaksi keras, dengan seruan boikot di media sosial.",
      "ledeZh": "一则被指涉及性别与性取向议题的宣传引发强烈反应，社交媒体上出现抵制呼声。",
      "comments": [
        {
          "stance": "anger",
          "name": "Ahmad Fauzi",
          "likes": 1980,
          "text": "Jangan bawa isu ini ke iklan produk. Nggak perlu.",
          "zh": "别把这种议题带进产品广告。没必要。"
        },
        {
          "stance": "defend",
          "name": "Dewi Lestari",
          "likes": 420,
          "text": "Kampanyenya cuma soal pertemanan, bukan politik.",
          "zh": "活动只是讲友情，不是政治。"
        },
        {
          "stance": "observe",
          "name": "Yusuf Hidayat",
          "likes": 610,
          "text": "Untuk pasar Indonesia, ini pasti dicek dulu sama tim lokal.",
          "zh": "面向印尼市场，本地团队肯定会先审。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "ID-09",
      "country": "ID",
      "category": "tone",
      "severity": 2,
      "keywords": [
        "棕榈油",
        "森林",
        "环保",
        "sawit",
        "lingkungan"
      ],
      "query": "印尼 棕榈油 环保 广告 争议",
      "title": "棕榈油与环保表述",
      "why": "棕榈油是印尼重要产业，把它写成“毁林”的代名词会直接激怒本地从业者。",
      "fix": "讲可持续认证即可；不要用“破坏雨林”的画面或措辞。",
      "headline": "Kampanye “Bebas Sawit” Picu Kritik dari Petani",
      "headlineZh": "“无棕榈油”宣传引来种植者批评",
      "lede": "Slogan “bebas sawit” pada sebuah produk makanan dianggap merendahkan jutaan petani kecil dan memicu kritik di media sosial.",
      "ledeZh": "一款食品的“无棕榈油”口号被视为贬低数百万小农，在社交媒体上招致批评。",
      "comments": [
        {
          "stance": "anger",
          "name": "Siti Rahmawati",
          "likes": 940,
          "text": "Keluarga saya hidup dari sawit. Jangan dijelek-jelekkan.",
          "zh": "我家靠棕榈油生活。别一味抹黑。"
        },
        {
          "stance": "defend",
          "name": "Andi Saputra",
          "likes": 280,
          "text": "Yang dimaksud mungkin yang tidak bersertifikat.",
          "zh": "可能指的是没有认证的那部分。"
        },
        {
          "stance": "observe",
          "name": "Lia Marlina",
          "likes": 450,
          "text": "Tulis “bersertifikat lestari” saja, nggak perlu menyerang.",
          "zh": "写“可持续认证”就行，不必攻击。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "SA-06",
      "country": "SA",
      "category": "religion",
      "severity": 2,
      "keywords": [
        "狗",
        "宠物狗",
        "dog",
        "كلب"
      ],
      "query": "沙特 狗 宠物 广告 禁忌",
      "title": "狗与宠物形象",
      "why": "在部分保守家庭里狗被视为不洁，广告里让狗进餐桌或儿童房容易引起不适。",
      "fix": "避免把狗放进饮食与卧室场景；宠物用品只面向明确人群投放。",
      "headline": "Dog in a Family Ad Divides Viewers",
      "headlineZh": "家庭广告里的狗让观众分裂",
      "lede": "A campaign featuring a dog on a living-room sofa drew mixed reactions, with some viewers saying the setting felt out of place for local households.",
      "ledeZh": "一则让狗趴在客厅沙发上的广告引来分化反应，部分观众认为这一场景与当地家庭习惯不合。",
      "comments": [
        {
          "stance": "anger",
          "name": "Mariam S.",
          "likes": 640,
          "text": "A dog on the sofa where kids sit? No thanks.",
          "zh": "孩子坐的沙发上放狗？不了。"
        },
        {
          "stance": "defend",
          "name": "Khalid A.",
          "likes": 320,
          "text": "Plenty of families here keep pets. It's normal.",
          "zh": "这里很多家庭养宠物，很正常。"
        },
        {
          "stance": "observe",
          "name": "Hessa R.",
          "likes": 380,
          "text": "Pet products can show the dog. Family ads probably shouldn't.",
          "zh": "宠物产品可以拍狗，家庭广告最好别。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "SA-07",
      "country": "SA",
      "category": "religion",
      "severity": 2,
      "keywords": [
        "情人节",
        "音乐",
        "舞蹈",
        "Valentine",
        "رقص"
      ],
      "query": "沙特 情人节 音乐 舞蹈 广告 禁忌",
      "title": "情人节、音乐与舞蹈",
      "why": "保守受众对情人节营销、公开舞蹈与西方音乐场景接受度低。",
      "fix": "面向大众的节日营销避开浪漫与舞蹈画面；需要时做无日期版本。",
      "headline": "Valentine’s Campaign Draws Mixed Reactions",
      "headlineZh": "情人节营销引来分化反应",
      "lede": "A pink, music-led Valentine’s promotion drew criticism from conservative users, who said the campaign did not fit the market.",
      "ledeZh": "一则粉色、以音乐为主的情人节促销招来保守用户批评，认为活动与市场不合。",
      "comments": [
        {
          "stance": "anger",
          "name": "Noura A.",
          "likes": 720,
          "text": "We do not need Valentine’s here. Read the market.",
          "zh": "我们这儿不需要情人节营销。看看市场吧。"
        },
        {
          "stance": "defend",
          "name": "Salem A.",
          "likes": 240,
          "text": "It is a global brand; some campaigns are for tourists.",
          "zh": "这是全球品牌，有些活动面向游客。"
        },
        {
          "stance": "observe",
          "name": "Reem A.",
          "likes": 330,
          "text": "Run it in hotels, not in family malls.",
          "zh": "放酒店渠道，别放家庭商场。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "SA-08",
      "country": "SA",
      "category": "tone",
      "severity": 2,
      "keywords": [
        "外劳",
        "劳工",
        "工人",
        "عمالة"
      ],
      "query": "沙特 外劳 劳工 广告 争议 形象",
      "title": "外劳与劳工形象",
      "why": "海湾国家外劳比例高，把劳工拍成笑料或“低人一等”的服务场景会引发强烈反感。",
      "fix": "劳工形象要正面、有姓名有职业；不要用口音或制服做笑点。",
      "headline": "Campaign Accused of Mocking Migrant Workers",
      "headlineZh": "宣传被指嘲弄外籍劳工",
      "lede": "A light-hearted ad that used a delivery worker as the punchline drew sharp criticism, with users saying labour is not a joke.",
      "ledeZh": "一则拿外卖工人当笑点的轻松广告招来尖锐批评，用户表示劳工不是笑话。",
      "comments": [
        {
          "stance": "anger",
          "name": "Omar H.",
          "likes": 1180,
          "text": "That worker built half this city. Show respect.",
          "zh": "那位工人建了半座城。放尊重点。"
        },
        {
          "stance": "defend",
          "name": "Layla S.",
          "likes": 210,
          "text": "It was a joke about traffic, not about the worker.",
          "zh": "那是拿交通开玩笑，不是拿工人。"
        },
        {
          "stance": "observe",
          "name": "Yousef K.",
          "likes": 430,
          "text": "Give the worker a name and a line. Problem solved.",
          "zh": "给工人一个名字和一句台词。问题就解决了。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "DE-05",
      "country": "DE",
      "category": "politics",
      "severity": 3,
      "keywords": [
        "纳粹",
        "大屠杀",
        "希特勒",
        "Holocaust",
        "Nazi"
      ],
      "query": "德国 广告 纳粹 大屠杀 历史 争议",
      "title": "纳粹与大屠杀历史",
      "why": "德国对纳粹历史零容忍，任何戏谑、类比或“创意”都会被读成轻视历史。",
      "fix": "绝不使用纳粹符号、口号或类比；历史题材必须极其克制并请本地确认。",
      "headline": "Werbeidee mit NS-Anspielung löst Empörung aus",
      "headlineZh": "借用纳粹意象的创意引发愤怒",
      "lede": "Eine Kampagne, die eine historische Anspielung als Werbegag nutzte, hat heftige Kritik ausgelöst. In Deutschland sind solche Bezüge keine Kreativität, sondern eine rote Linie.",
      "ledeZh": "一则把历史指涉当广告噱头的宣传引发强烈批评；在德国，这类指涉不是创意，而是红线。",
      "comments": [
        {
          "stance": "anger",
          "name": "Stefan Richter",
          "likes": 2600,
          "text": "Bei sowas hört der Spaß auf. Einfach nur peinlich.",
          "zh": "这种事没法开玩笑。就是丢人。"
        },
        {
          "stance": "defend",
          "name": "Nicole Hoffmann",
          "likes": 190,
          "text": "Das war keine Absicht, die Agentur hat es sofort gelöscht.",
          "zh": "不是故意的，代理公司立刻删了。"
        },
        {
          "stance": "observe",
          "name": "Jan Neumann",
          "likes": 640,
          "text": "Deshalb gibt es lokale Freigaben. Genau dafür.",
          "zh": "所以才要本地审核。就是为这个。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "DE-06",
      "country": "DE",
      "category": "tone",
      "severity": 2,
      "keywords": [
        "移民",
        "土耳其",
        "阿拉伯",
        "Ausländer",
        "Migrant"
      ],
      "query": "德国 广告 移民 土耳其 刻板印象",
      "title": "移民与族裔刻板印象",
      "why": "德国有大量土耳其与阿拉伯裔居民，把口音、家庭结构当笑点会踩到族群议题。",
      "fix": "用具体人物与职业，不用族裔标签概括；避免“假口音”梗。",
      "headline": "Klischee über Migranten in Anzeige sorgt für Ärger",
      "headlineZh": "广告里的移民刻板印象招来不满",
      "lede": "Eine Anzeige, die mit einem übertriebenen Akzent spielte, wurde als respektlos kritisiert – gerade in einer Gesellschaft, in der Herkunft ein sensibles Thema ist.",
      "ledeZh": "一则拿夸张口音做文章的广告被批不尊重——在一个出身议题敏感的社会里尤其如此。",
      "comments": [
        {
          "stance": "anger",
          "name": "Aylin Demir",
          "likes": 880,
          "text": "Mein Akzent ist keine Pointe.",
          "zh": "我的口音不是笑点。"
        },
        {
          "stance": "defend",
          "name": "Markus Weber",
          "likes": 220,
          "text": "Es war liebevoll gemeint, nicht böse.",
          "zh": "本意是善意，不是恶意。"
        },
        {
          "stance": "observe",
          "name": "Sabine Krüger",
          "likes": 360,
          "text": "Zeigt die Leute bei der Arbeit, nicht ihre Aussprache.",
          "zh": "拍他们工作的样子，别拍发音。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "DE-07",
      "country": "DE",
      "category": "modesty",
      "severity": 2,
      "keywords": [
        "LGBT",
        "酷儿",
        "同性",
        "queer",
        "Regenbogen"
      ],
      "query": "德国 广告 LGBT 争议 品牌",
      "title": "LGBT 与彩虹营销",
      "why": "德国对“彩虹营销”既支持也警惕，空洞的表态容易被指消费议题。",
      "fix": "有具体行动再表态；不要只在六月换头像。",
      "headline": "Regenbogen-Kampagne: Lob und Kritik zugleich",
      "headlineZh": "彩虹营销：赞誉与批评同时到来",
      "lede": "Eine Marke färbte ihr Logo für den Pride-Monat, ohne weitere Massnahmen zu nennen – und erntete deshalb sowohl Zustimmung als auch den Vorwurf der Symbolpolitik.",
      "ledeZh": "某品牌在骄傲月把标志改成彩虹，却没有其他行动，因此既获支持，也被指“象征性表态”。",
      "comments": [
        {
          "stance": "anger",
          "name": "Leonie Fuchs",
          "likes": 520,
          "text": "Logo bunt, sonst nichts. Das ist Marketing, nicht Haltung.",
          "zh": "除了标志变彩，什么都没做。这是营销，不是立场。"
        },
        {
          "stance": "defend",
          "name": "Daniel Krause",
          "likes": 410,
          "text": "Kleine Zeichen sind auch Zeichen.",
          "zh": "小表态也是表态。"
        },
        {
          "stance": "observe",
          "name": "Miriam Scholz",
          "likes": 330,
          "text": "Nenn eine konkrete Spende, dann reden wir.",
          "zh": "说清具体捐了多少，再谈。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "VN-07",
      "country": "VN",
      "category": "politics",
      "severity": 3,
      "keywords": [
        "党徽",
        "胡志明",
        "共产党",
        "đảng",
        "Hồ Chí Minh"
      ],
      "query": "越南 政治 符号 党徽 广告 争议",
      "title": "政党与领袖符号",
      "why": "越南对政党与领袖形象有严格规范，商业物料里出现相关符号会被认为不严肃。",
      "fix": "不要用党徽、领袖画像或口号做创意；需要爱国氛围时用中性元素。",
      "headline": "Party Symbol Used in Promotion Sparks Criticism",
      "headlineZh": "促销使用政党符号引发批评",
      "lede": "A campaign that placed a political symbol next to a product was criticised online, with users saying commercial material should not borrow official imagery.",
      "ledeZh": "一则把政治符号与商品并置的宣传在网上招致批评，用户表示商业物料不该借用官方形象。",
      "comments": [
        {
          "stance": "anger",
          "name": "Hai Nguyen",
          "likes": 980,
          "text": "That symbol is not a design element.",
          "zh": "那个符号不是设计元素。"
        },
        {
          "stance": "defend",
          "name": "My Vo",
          "likes": 210,
          "text": "It was meant as a patriotic theme, not a joke.",
          "zh": "本意是爱国主题，不是玩笑。"
        },
        {
          "stance": "observe",
          "name": "Phuc Dang",
          "likes": 380,
          "text": "One local review would have stopped this.",
          "zh": "一次本地审核就能拦住。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "VN-08",
      "country": "VN",
      "category": "politics",
      "severity": 3,
      "keywords": [
        "橙剂",
        "战争",
        "越战",
        "Agent Orange",
        "chiến tranh"
      ],
      "query": "越南 战争 橙剂 广告 争议",
      "title": "战争与橙剂记忆",
      "why": "越战与橙剂是未愈合的伤口，拿来做比喻或玩笑会引发强烈反感。",
      "fix": "不要用战争、炸弹、橙剂做比喻；历史题材请本地团队先评估。",
      "headline": "War Reference in Ad Copy Draws Anger",
      "headlineZh": "文案里的战争比喻招来愤怒",
      "lede": "A line of copy that compared a busy sale to a “bombing run” was widely criticised, with users calling it tone-deaf in a country that still lives with the war’s legacy.",
      "ledeZh": "一句把促销比作“轰炸”的文案招致广泛批评，用户称在仍有战争创伤的国家里这样说毫无分寸。",
      "comments": [
        {
          "stance": "anger",
          "name": "Lan Pham",
          "likes": 1420,
          "text": "War is not a metaphor for discounts.",
          "zh": "战争不是折扣的比喻。"
        },
        {
          "stance": "defend",
          "name": "Tuan Le",
          "likes": 190,
          "text": "It was a bad translation, not a bad intention.",
          "zh": "是翻译不好，不是存心。"
        },
        {
          "stance": "observe",
          "name": "Ngoc Tran",
          "likes": 460,
          "text": "Our grandparents still have scars. Pick another word.",
          "zh": "我们的祖辈还有伤疤。换个词。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "VN-09",
      "country": "VN",
      "category": "tone",
      "severity": 2,
      "keywords": [
        "狗肉",
        "狗",
        "宠物",
        "thịt chó"
      ],
      "query": "越南 狗肉 宠物 广告 争议",
      "title": "狗肉与宠物文化",
      "why": "越南吃狗肉的旧习正在被年轻一代反对，广告拿狗做食材或玩笑会同时得罪两边。",
      "fix": "不要拿狗肉做梗；宠物与食品内容彻底分开。",
      "headline": "Dog-Meat Joke in Menu Post Backfires",
      "headlineZh": "菜单帖里的狗肉玩笑翻车",
      "lede": "A social post joking about dog meat drew immediate backlash from younger users, while others defended it as a local tradition – the brand ended up losing both sides.",
      "ledeZh": "一则拿狗肉开玩笑的社媒帖立刻招来年轻用户反弹，也有人以本地传统辩护——品牌两边都得罪了。",
      "comments": [
        {
          "stance": "anger",
          "name": "Linh Ho",
          "likes": 860,
          "text": "Dogs are family here now. Read the room.",
          "zh": "现在狗是家人。看看场合。"
        },
        {
          "stance": "defend",
          "name": "Khoa Do",
          "likes": 240,
          "text": "It is still a tradition in some provinces.",
          "zh": "在一些省份仍是传统。"
        },
        {
          "stance": "observe",
          "name": "Thuy Bui",
          "likes": 390,
          "text": "Then don't joke about it. Just don't mention it.",
          "zh": "那就别开玩笑。干脆别提。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "TH-07",
      "country": "TH",
      "category": "modesty",
      "severity": 2,
      "keywords": [
        "LGBT",
        "性别",
        "同性",
        "เพศ"
      ],
      "query": "泰国 LGBT 广告 争议 性别",
      "title": "LGBT 与性别表达",
      "why": "泰国对多元性别相对开放，但把跨性别者当笑料或奇观仍会引发反弹。",
      "fix": "让多元性别角色自然出现，不猎奇、不拿身份当卖点。",
      "headline": "Campaign Accused of Using Gender Identity as a Gag",
      "headlineZh": "宣传被指拿性别身份当笑料",
      "lede": "An ad that played a transgender character for laughs drew criticism, with viewers saying visibility is welcome but mockery is not.",
      "ledeZh": "一则把跨性别角色当笑点的广告招来批评，观众表示欢迎可见度，但不接受嘲弄。",
      "comments": [
        {
          "stance": "anger",
          "name": "Nok Srisuk",
          "likes": 720,
          "text": "We are not your punchline.",
          "zh": "我们不是你们的笑点。"
        },
        {
          "stance": "defend",
          "name": "Pong Chai",
          "likes": 260,
          "text": "The intent was friendly, just clumsy.",
          "zh": "本意是友善，只是笨拙。"
        },
        {
          "stance": "observe",
          "name": "Kanya P.",
          "likes": 410,
          "text": "Cast the character with respect and it works.",
          "zh": "尊重地写这个角色就行。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "TH-08",
      "country": "TH",
      "category": "politics",
      "severity": 3,
      "keywords": [
        "政变",
        "军人",
        "军政府",
        "รัฐประหาร",
        "ทหาร"
      ],
      "query": "泰国 军人 政变 广告 争议",
      "title": "军人政治与政变",
      "why": "泰国政变与军方政治是高压线，广告里的军装、政变梗容易被视为挑衅。",
      "fix": "不要用军装、政变、军队做隐喻或笑点。",
      "headline": "Military Imagery in Ad Draws Sharp Reaction",
      "headlineZh": "广告里的军人意象引发强烈反应",
      "lede": "A campaign that staged a mock “coup” as a joke drew condemnation, in a country where military intervention is not a light topic.",
      "ledeZh": "一则把“政变”排成玩笑的宣传招致谴责——在这个国家，军事干预不是轻松话题。",
      "comments": [
        {
          "stance": "anger",
          "name": "Bank R.",
          "likes": 1180,
          "text": "Coup is not a joke. Delete it.",
          "zh": "政变不是玩笑。删掉。"
        },
        {
          "stance": "defend",
          "name": "Jane S.",
          "likes": 210,
          "text": "It was clearly a parody of office politics.",
          "zh": "明显是在讽刺办公室政治。"
        },
        {
          "stance": "observe",
          "name": "Nui P.",
          "likes": 380,
          "text": "Even as parody, uniforms cross a line here.",
          "zh": "就算是讽刺，军装在这里也越线。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "TH-09",
      "country": "TH",
      "category": "tone",
      "severity": 2,
      "keywords": [
        "性旅游",
        "游客",
        "旅游",
        "ท่องเที่ยว",
        "sex tourism"
      ],
      "query": "泰国 旅游 性旅游 刻板印象 广告",
      "title": "旅游与性旅游刻板印象",
      "why": "把泰国等同于夜生活或性旅游，会直接冒犯本地人。",
      "fix": "旅游内容聚焦美食、文化、家庭场景；避开夜生活暗示。",
      "headline": "Tourism Ad Leans on Nightlife Stereotype, and Locals Push Back",
      "headlineZh": "旅游广告借用夜生活刻板印象，本地人反弹",
      "lede": "A travel campaign that hinted at nightlife drew criticism from residents who said the country is more than that image.",
      "ledeZh": "一则暗示夜生活的旅游宣传招来居民批评，他们表示这个国家远不止这种形象。",
      "comments": [
        {
          "stance": "anger",
          "name": "Wanida T.",
          "likes": 640,
          "text": "We are not a nightlife brochure.",
          "zh": "我们不是夜生活宣传册。"
        },
        {
          "stance": "defend",
          "name": "Somchai K.",
          "likes": 230,
          "text": "Tourists do come for that too. It is reality.",
          "zh": "确实也有游客为此而来，这是现实。"
        },
        {
          "stance": "observe",
          "name": "Ploy A.",
          "likes": 330,
          "text": "Sell the food and the temples. It works better anyway.",
          "zh": "卖美食和寺庙，效果本来更好。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "JP-07",
      "country": "JP",
      "category": "symbol",
      "severity": 1,
      "keywords": [
        "四",
        "九",
        "数字",
        "4",
        "9"
      ],
      "query": "日本 数字 4 9 忌讳 广告",
      "title": "数字 4 与 9 的忌讳",
      "why": "日语里 4 谐音“死”、9 谐音“苦”，把价格或型号定成 4449 之类会被觉得不吉利。",
      "fix": "避免 4/9 连用作为价格、编号；礼盒数量也用 3/5。",
      "headline": "「4449円」の価格設定に違和感の声",
      "headlineZh": "“4449 日元”的定价让人不适",
      "lede": "新商品の価格が「4449円」と発表され、語呂が不吉だとしてSNSで指摘が相次いだ。日本では4と9を避ける習慣が今も残る。",
      "ledeZh": "新品定价“4449 日元”公布后，因谐音不吉利在社交平台上被接连指出；日本至今仍有避用 4 与 9 的习惯。",
      "comments": [
        {
          "stance": "anger",
          "name": "佐藤 健",
          "likes": 380,
          "text": "よりによって4449円？ 縁起でもない。",
          "zh": "偏偏是 4449 日元？太不吉利了。"
        },
        {
          "stance": "defend",
          "name": "鈴木 彩",
          "likes": 140,
          "text": "計算しやすい価格なだけでは。",
          "zh": "可能只是方便算账的价格。"
        },
        {
          "stance": "observe",
          "name": "田中 誠",
          "likes": 240,
          "text": "3980円にすれば誰も文句言わない。",
          "zh": "改成 3980 日元就没人说了。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "JP-08",
      "country": "JP",
      "category": "gesture",
      "severity": 2,
      "keywords": [
        "筷子",
        "箸",
        "插饭",
        "夹菜"
      ],
      "query": "日本 箸 マナー 插饭 广告 不敬",
      "title": "筷子礼仪",
      "why": "把筷子插在饭里、用筷子传递食物，都与丧葬仪式相关，出现在广告里会被认为不吉。",
      "fix": "拍摄时确认筷子摆放；不要拍插饭、传筷、敲碗。",
      "headline": "箸を立てる演出に「縁起でもない」の声",
      "headlineZh": "筷子直插饭中的画面被指“不吉利”",
      "lede": "商品写真で箸がご飯に突き刺さった状態になっており、葬儀を連想させるとして批判が寄せられた。",
      "ledeZh": "产品图中筷子直插在米饭里，被指让人联想到葬礼，招来批评。",
      "comments": [
        {
          "stance": "anger",
          "name": "山本 修",
          "likes": 520,
          "text": "それは仏壇のご飯だよ。ありえない。",
          "zh": "那是供桌上的饭。太离谱。"
        },
        {
          "stance": "defend",
          "name": "小林 由",
          "likes": 160,
          "text": "撮影者が外国人で知らなかったのでは。",
          "zh": "可能摄影师是外国人，不知道。"
        },
        {
          "stance": "observe",
          "name": "高橋 直",
          "likes": 280,
          "text": "箸置きに置くだけで全部解決する。",
          "zh": "放筷架上就全解决了。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "JP-09",
      "country": "JP",
      "category": "gesture",
      "severity": 2,
      "keywords": [
        "纹身",
        "刺青",
        "温泉",
        "tattoo"
      ],
      "query": "日本 刺青 温泉 广告 争议",
      "title": "纹身与温泉",
      "why": "日本不少温泉仍拒绝纹身者入浴，广告里把纹身当潮流装饰会踩到现实歧视议题。",
      "fix": "不要用纹身做“酷”的装饰；涉及温泉场景时说明规则。",
      "headline": "タトゥーを「おしゃれ」と描く広告に反発",
      "headlineZh": "把纹身当“时尚”的广告招来反弹",
      "lede": "温泉施設の広告でタトゥーがファッションとして描かれ、入浴を断られる現実を知る人々から反発が起きた。",
      "ledeZh": "温泉设施广告把纹身描绘成时尚，引来了解“纹身者被拒入浴”现实的人的反弹。",
      "comments": [
        {
          "stance": "anger",
          "name": "中村 浩",
          "likes": 410,
          "text": "入れ墨で断られる人がいる現実を無視してる。",
          "zh": "无视了有人因纹身被拒的现实。"
        },
        {
          "stance": "defend",
          "name": "渡辺 玲",
          "likes": 150,
          "text": "ファッションとして描いただけでは。",
          "zh": "只是当成时尚来拍。"
        },
        {
          "stance": "observe",
          "name": "伊藤 学",
          "likes": 260,
          "text": "シールやタトゥーカバーにすれば角が立たない。",
          "zh": "用纹身贴或遮盖贴就不刺眼。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "KR-07",
      "country": "KR",
      "category": "symbol",
      "severity": 1,
      "keywords": [
        "红笔",
        "红色名字",
        "홍필",
        "빨간펜"
      ],
      "query": "韩国 红笔 写名字 忌讳",
      "title": "红笔写名字",
      "why": "韩国传统里用红笔写活人名字与丧葬相关，广告或赠品上出现会被认为不吉。",
      "fix": "不要用红字写姓名；签名互动改用黑蓝色。",
      "headline": "빨간 펜으로 이름 쓴 이벤트, 불길하다는 지적",
      "headlineZh": "用红笔写名字的活动被指不吉利",
      "lede": "이름을 빨간 펜으로 적는 참여형 이벤트가 공개되면서, 장례 문화를 연상시킨다는 지적이 나왔다.",
      "ledeZh": "一则用红笔写名字的互动活动公开后，被指让人联想到丧葬文化。",
      "comments": [
        {
          "stance": "anger",
          "name": "김도현",
          "likes": 360,
          "text": "빨간 펜으로 이름 쓰는 건 진짜 싫다.",
          "zh": "用红笔写名字真的很忌讳。"
        },
        {
          "stance": "defend",
          "name": "이서연",
          "likes": 130,
          "text": "요즘은 그런 거 신경 안 쓰는 사람도 많다.",
          "zh": "现在也有很多人不在意。"
        },
        {
          "stance": "observe",
          "name": "박준호",
          "likes": 240,
          "text": "검은 펜으로 바꾸면 5초면 끝.",
          "zh": "换成黑笔五秒就改完。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "KR-08",
      "country": "KR",
      "category": "politics",
      "severity": 3,
      "keywords": [
        "独岛",
        "东海",
        "竹岛",
        "독도"
      ],
      "query": "韩国 独岛 东海 地图 广告 争议",
      "title": "独岛与东海标注",
      "why": "独岛/东海标注在韩国是主权议题，地图上一旦写成“竹岛”或“日本海”会立刻引爆。",
      "fix": "地图只用城市点位；必须用海域名称时请本地团队确认。",
      "headline": "지도 표기 하나로 논란… “독도가 왜 없나”",
      "headlineZh": "一个地图标注引争议：“独岛为什么没有”",
      "lede": "홍보물에 사용된 지도에서 독도 표기가 빠지고 동해가 다른 이름으로 표기되면서 비판이 이어졌다.",
      "ledeZh": "宣传物料所用地图漏标独岛、并把东海标成别的名称，批评持续发酵。",
      "comments": [
        {
          "stance": "anger",
          "name": "최민재",
          "likes": 1520,
          "text": "지도 하나로 회사 이미지 다 날렸다.",
          "zh": "一张地图把公司形象全毁了。"
        },
        {
          "stance": "defend",
          "name": "정하늘",
          "likes": 210,
          "text": "해외 스톡 지도라서 그런 것 아니냐.",
          "zh": "可能是海外素材地图才这样。"
        },
        {
          "stance": "observe",
          "name": "한서준",
          "likes": 460,
          "text": "국내 지도로 교체하면 끝. 왜 안 했지?",
          "zh": "换成国内地图就完了。为什么不做？"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "KR-09",
      "country": "KR",
      "category": "tone",
      "severity": 2,
      "keywords": [
        "外貌",
        "体重",
        "整容",
        "외모",
        "다이어트"
      ],
      "query": "韩国 广告 外貌 体重 整容 争议",
      "title": "外貌、体重与整容",
      "why": "韩国对外貌压力讨论激烈，广告拿体重或“整容前后”做卖点容易被批制造焦虑。",
      "fix": "避免体重数字与前后对比；讲功能而不是外形评判。",
      "headline": "“외모 자신감” 광고, 오히려 불안 조장한다는 비판",
      "headlineZh": "“外貌自信”广告反被批制造焦虑",
      "lede": "외모를 비교하는 듯한 표현이 담긴 광고가 공개되면서, 오히려 자존감을 낮춘다는 지적이 나왔다.",
      "ledeZh": "含外貌比较意味的广告公开后，被指反而打击自尊。",
      "comments": [
        {
          "stance": "anger",
          "name": "윤지혜",
          "likes": 720,
          "text": "이런 광고 볼 때마다 내 얼굴이 문제인 것 같다.",
          "zh": "每次看这种广告都觉得自己脸有问题。"
        },
        {
          "stance": "defend",
          "name": "강현우",
          "likes": 190,
          "text": "제품 기능을 말한 것뿐이다.",
          "zh": "只是讲产品功能。"
        },
        {
          "stance": "observe",
          "name": "오세훈",
          "likes": 340,
          "text": "숫자 빼고 기능만 말해도 팔린다.",
          "zh": "去掉数字只讲功能，照样卖。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "AE-07",
      "country": "AE",
      "category": "tone",
      "severity": 2,
      "keywords": [
        "外劳",
        "劳工",
        "工人",
        "عمالة"
      ],
      "query": "阿联酋 外劳 劳工 广告 形象 争议",
      "title": "外劳与劳工形象",
      "why": "海湾城市高度依赖外劳，把劳工拍成笑料或背景板会被认为不尊重。",
      "fix": "给劳工角色姓名与正面镜头，不用口音或制服做笑点。",
      "headline": "Ad Accused of Treating Workers as Background",
      "headlineZh": "广告被指把劳工当背景板",
      "lede": "A campaign set in a construction site used workers only as scenery, prompting criticism that the people who built the city were invisible.",
      "ledeZh": "一则拍摄于工地的宣传只把工人当背景，被批“建城的人却看不见”。",
      "comments": [
        {
          "stance": "anger",
          "name": "Omar H.",
          "likes": 820,
          "text": "They built the skyline. Give them a face.",
          "zh": "他们建了天际线。给他们一张脸。"
        },
        {
          "stance": "defend",
          "name": "Layla S.",
          "likes": 210,
          "text": "It was about the building, not the people.",
          "zh": "那是讲建筑，不是讲人。"
        },
        {
          "stance": "observe",
          "name": "Yousef K.",
          "likes": 330,
          "text": "One line of dialogue would fix it.",
          "zh": "加一句台词就解决了。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "AE-08",
      "country": "AE",
      "category": "modesty",
      "severity": 3,
      "keywords": [
        "LGBT",
        "同性",
        "性别",
        "مثلي"
      ],
      "query": "阿联酋 LGBT 广告 争议 法律",
      "title": "LGBT 与性别议题",
      "why": "海湾法律与社会对 LGBT 议题高度敏感，品牌公开表态可能同时得罪两边。",
      "fix": "大众市场物料完全避开；全球campaign做区域版本。",
      "headline": "Global Campaign’s Gender Message Draws Regional Pushback",
      "headlineZh": "全球campaign的性别信息在本地遇阻",
      "lede": "A global campaign with a gender-diversity message was quietly pulled in the region after complaints, highlighting a widening gap between headquarters and local norms.",
      "ledeZh": "一则带性别多元信息的全球活动在投诉后被本地悄然撤下，凸显总部与本地规范的落差。",
      "comments": [
        {
          "stance": "anger",
          "name": "Saeed A.",
          "likes": 980,
          "text": "Do not import this here. Simple.",
          "zh": "别把这套搬进来。就这么简单。"
        },
        {
          "stance": "defend",
          "name": "Maha R.",
          "likes": 260,
          "text": "It was a global campaign, not a local decision.",
          "zh": "那是全球campaign，不是本地决定。"
        },
        {
          "stance": "observe",
          "name": "Khalid M.",
          "likes": 380,
          "text": "Regional versions exist for a reason.",
          "zh": "做区域版本是有原因的。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "AE-09",
      "country": "AE",
      "category": "religion",
      "severity": 2,
      "keywords": [
        "狗",
        "宠物",
        "كلب",
        "dog"
      ],
      "query": "阿联酋 狗 宠物 广告 禁忌",
      "title": "狗与宗教礼仪",
      "why": "部分穆斯林家庭认为狗不洁，让狗出现在餐桌、卧室或祈祷场景会引起不适。",
      "fix": "宠物广告避开饮食与祈祷场景；家庭广告慎用狗。",
      "headline": "Dog in a Kitchen Scene Splits Viewers",
      "headlineZh": "厨房场景里的狗让观众分裂",
      "lede": "A pet-food ad showing a dog beside a dining table drew complaints from users who said the setting ignored religious hygiene norms.",
      "ledeZh": "一则让狗出现在餐桌旁的宠物食品广告招来投诉，用户称该场景无视宗教卫生规范。",
      "comments": [
        {
          "stance": "anger",
          "name": "Hessa R.",
          "likes": 560,
          "text": "Not next to the food. Never next to the food.",
          "zh": "别放在食物旁边。永远别。"
        },
        {
          "stance": "defend",
          "name": "Salem A.",
          "likes": 240,
          "text": "It is a pet product. Where else would the dog be?",
          "zh": "这是宠物产品，狗不在这在哪？"
        },
        {
          "stance": "observe",
          "name": "Noor A.",
          "likes": 320,
          "text": "Put the bowl outside. Same ad, no issue.",
          "zh": "把碗放室外。同一条广告，没问题。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "FR-07",
      "country": "FR",
      "category": "religion",
      "severity": 3,
      "keywords": [
        "头巾",
        "voile",
        "hijab",
        "foulard"
      ],
      "query": "法国 头巾 世俗 广告 争议",
      "title": "头巾与世俗主义",
      "why": "法国围绕头巾的公共讨论极其敏感，广告里的处理很容易被任一方读成站队。",
      "fix": "不要拿头巾做“解放/压迫”的隐喻；人物设定保持中性。",
      "headline": "Un voile dans la pub : le débat s’embrase",
      "headlineZh": "广告里的头巾：争论再起",
      "lede": "Une campagne montrant une femme retirant son voile a été critiquée des deux côtés, les uns y voyant un cliché, les autres une prise de position.",
      "ledeZh": "一则让女性摘下头巾的宣传被两方同时批评：一方认为是刻板印象，另一方认为是站队。",
      "comments": [
        {
          "stance": "anger",
          "name": "Inès B.",
          "likes": 860,
          "text": "Encore une pub qui explique aux femmes quoi porter.",
          "zh": "又是一支教女人该穿什么的广告。"
        },
        {
          "stance": "defend",
          "name": "Hugo B.",
          "likes": 340,
          "text": "L’intention était positive, pas maladroite.",
          "zh": "本意是正面的，不是笨拙。"
        },
        {
          "stance": "observe",
          "name": "Léa M.",
          "likes": 420,
          "text": "Montrez-la avec, sans commentaire. Ce serait déjà mieux.",
          "zh": "就让她戴着头巾出镜，不做评论，已经更好。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "FR-08",
      "country": "FR",
      "category": "tone",
      "severity": 3,
      "keywords": [
        "殖民",
        "非洲",
        "colonisation",
        "Afrique"
      ],
      "query": "法国 广告 殖民 非洲 争议",
      "title": "殖民历史与非洲表述",
      "why": "法国与非洲的殖民史仍是活议题，广告里的“文明/发现”叙事会立刻翻车。",
      "fix": "避免“发现非洲”“教化”这类框架；用具体的人与合作关系。",
      "headline": "Une campagne accusée de recycler l’imaginaire colonial",
      "headlineZh": "宣传被指复用殖民想象",
      "lede": "Des visuels montrant une marque « apportant la lumière » à un village africain ont été jugés paternalistes et immédiatement critiqués.",
      "ledeZh": "一组“品牌为非洲村庄带来光明”的视觉被认为充满家长式姿态，立刻招致批评。",
      "comments": [
        {
          "stance": "anger",
          "name": "Awa D.",
          "likes": 1240,
          "text": "On n’a pas besoin d’être sauvés par une marque.",
          "zh": "我们不需要被一个品牌拯救。"
        },
        {
          "stance": "defend",
          "name": "Julien M.",
          "likes": 260,
          "text": "C’était une campagne solidaire, pas un discours colonial.",
          "zh": "那是公益合作，不是殖民叙事。"
        },
        {
          "stance": "observe",
          "name": "Sophie L.",
          "likes": 480,
          "text": "Montrez les partenaires qui décident. Pas la marque qui apporte la lumière.",
          "zh": "拍做决定的当地伙伴，不是品牌带来光明。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "FR-09",
      "country": "FR",
      "category": "modesty",
      "severity": 2,
      "keywords": [
        "LGBT",
        "同性",
        "homosexuel",
        "pride"
      ],
      "query": "法国 广告 LGBT 争议 品牌",
      "title": "LGBT 与骄傲营销",
      "why": "法国对“彩虹洗白”敏感，空表态会被指消费议题，保守群体也会反弹。",
      "fix": "有具体行动再表达；避免只在六月换 logo。",
      "headline": "Pub arc-en-ciel : soutien ou récupération ?",
      "headlineZh": "彩虹广告：支持还是消费？",
      "lede": "Une marque a coloré son logo pour le Pride sans annoncer de mesure concrète, ce qui lui a valu des critiques des deux côtés.",
      "ledeZh": "某品牌为骄傲月把标志染成彩虹，却未公布具体措施，结果两边都批评。",
      "comments": [
        {
          "stance": "anger",
          "name": "Camille R.",
          "likes": 540,
          "text": "Un logo colorié, zéro action. C’est du marketing.",
          "zh": "彩色标志、零行动，这就是营销。"
        },
        {
          "stance": "defend",
          "name": "Nicolas F.",
          "likes": 310,
          "text": "Même un petit signe compte pour certains.",
          "zh": "对一些人来说，小表态也有意义。"
        },
        {
          "stance": "observe",
          "name": "Élodie G.",
          "likes": 290,
          "text": "Donnez un chiffre, une association. Sinon, taisez-vous.",
          "zh": "给出金额或合作机构，否则别说。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "BR-07",
      "country": "BR",
      "category": "tone",
      "severity": 2,
      "keywords": [
        "贫民窟",
        "favela",
        "Nordeste",
        "periferia"
      ],
      "query": "巴西 广告 贫民窟 地域 刻板印象",
      "title": "贫民窟与地域刻板印象",
      "why": "把贫民窟拍成暴力奇观、把东北部人写成落后，是巴西广告最容易翻的车。",
      "fix": "进社区拍摄要合作、有署名；不要用贫民窟做“危险”背景板。",
      "headline": "Campanha usa favela como cenário e gera revolta",
      "headlineZh": "把贫民窟当背景板的宣传引发愤怒",
      "lede": "Uma campanha de moda fotografada na favela, sem qualquer vínculo com os moradores, foi acusada de transformar pobreza em estética.",
      "ledeZh": "一组在贫民窟拍摄、与居民毫无合作的时尚宣传，被指把贫困当成美学。",
      "comments": [
        {
          "stance": "anger",
          "name": "Aline Santos",
          "likes": 980,
          "text": "Lucro com o nosso cenário e nada para a comunidade.",
          "zh": "拿我们的场景赚钱，社区什么都没有。"
        },
        {
          "stance": "defend",
          "name": "Bruno Costa",
          "likes": 240,
          "text": "Fotografar a favela não é crime. Só faltou diálogo.",
          "zh": "拍贫民窟不是罪，只是缺了沟通。"
        },
        {
          "stance": "observe",
          "name": "Carla Nunes",
          "likes": 410,
          "text": "Contrate moradores e a mesma campanha fica melhor.",
          "zh": "雇当地居民，同一组片会更好。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "BR-08",
      "country": "BR",
      "category": "modesty",
      "severity": 3,
      "keywords": [
        "LGBT",
        "gay",
        "travesti",
        "homofobia"
      ],
      "query": "巴西 广告 LGBT 争议 暴力",
      "title": "LGBT 与性别表达",
      "why": "巴西对 LGBT 暴力问题敏感，把性别表达当笑料会引发强烈反弹。",
      "fix": "多元性别角色自然出现，不猎奇、不做笑点。",
      "headline": "Piada com personagem trans gera revolta nas redes",
      "headlineZh": "拿跨性别角色开玩笑在网上引发愤怒",
      "lede": "Um anúncio que usou um personagem trans como piada foi duramente criticado, em um país onde a violência contra pessoas trans é tema urgente.",
      "ledeZh": "一则把跨性别角色当笑点的广告招致严厉批评——在这个国家，针对跨性别者的暴力是紧迫议题。",
      "comments": [
        {
          "stance": "anger",
          "name": "Renata Alves",
          "likes": 1180,
          "text": "Não é piada. É sobre vidas.",
          "zh": "这不是笑话。这关乎人命。"
        },
        {
          "stance": "defend",
          "name": "Felipe M.",
          "likes": 210,
          "text": "A intenção era leve, mas errou a mão.",
          "zh": "本意轻松，但手法不对。"
        },
        {
          "stance": "observe",
          "name": "Juliana R.",
          "likes": 380,
          "text": "Elenco trans, roteiro respeitoso. Não é difícil.",
          "zh": "跨性别演员、尊重性的脚本。不难。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "BR-09",
      "country": "BR",
      "category": "tone",
      "severity": 2,
      "keywords": [
        "亚马逊",
        "Amazônia",
        "desmatamento",
        "环境"
      ],
      "query": "巴西 亚马逊 环保 广告 争议",
      "title": "亚马逊与环保表述",
      "why": "外国品牌把亚马逊写成“地球之肺”并指责巴西人，容易触发主权与民族情绪。",
      "fix": "讲合作与认证；不要用“拯救亚马逊”的说教口吻。",
      "headline": "“Salve a Amazônia” soa paternalista para brasileiros",
      "headlineZh": "“拯救亚马逊”在巴西人听来很家长式",
      "lede": "Uma campanha internacional com o slogan “salve a Amazônia” foi criticada por ignorar quem vive na região e tratar o Brasil como problema.",
      "ledeZh": "一则“拯救亚马逊”的国际宣传被批无视当地居民，把巴西当成问题本身。",
      "comments": [
        {
          "stance": "anger",
          "name": "Patrícia Lima",
          "likes": 640,
          "text": "Nós moramos aqui. Vocês vendem camiseta.",
          "zh": "我们住在这儿。你们卖 T 恤。"
        },
        {
          "stance": "defend",
          "name": "Roger S.",
          "likes": 220,
          "text": "A intenção era alertar, não ofender.",
          "zh": "本意是提醒，不是冒犯。"
        },
        {
          "stance": "observe",
          "name": "Marina D.",
          "likes": 340,
          "text": "Fale de cadeia produtiva, não de salvação.",
          "zh": "谈供应链，别谈拯救。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "US-07",
      "country": "US",
      "category": "tone",
      "severity": 3,
      "keywords": [
        "种族",
        "Black",
        "African American",
        "racist"
      ],
      "query": "美国 广告 种族 肤色 争议",
      "title": "种族与肤色表述",
      "why": "美国种族议题高度敏感，任何“色盲”式表述或刻板角色都会迅速发酵。",
      "fix": "多元化要真实、有名字有角色；避免用肤色做卖点或笑点。",
      "headline": "Ad Accused of Trading on Racial Stereotypes",
      "headlineZh": "广告被指消费种族刻板印象",
      "lede": "A campaign that leaned on a familiar racial trope drew swift criticism, with viewers saying the brand should have caught it before launch.",
      "ledeZh": "一则沿用常见种族刻板印象的宣传迅速招致批评，观众表示品牌本应在发布前发现。",
      "comments": [
        {
          "stance": "anger",
          "name": "Dana Whitfield",
          "likes": 1480,
          "text": "How did this pass five rounds of approvals?",
          "zh": "这怎么过了五轮审核？"
        },
        {
          "stance": "defend",
          "name": "Chris Berman",
          "likes": 240,
          "text": "It was clumsy, not malicious.",
          "zh": "是笨拙，不是恶意。"
        },
        {
          "stance": "observe",
          "name": "Alicia Gomez",
          "likes": 520,
          "text": "One Black reviewer in the room and this never ships.",
          "zh": "会议室里有一个黑人审核，这片子就发不出来。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "US-08",
      "country": "US",
      "category": "politics",
      "severity": 3,
      "keywords": [
        "枪",
        "gun",
        "police",
        "shooting"
      ],
      "query": "美国 广告 枪支 警察 争议",
      "title": "枪支与警察意象",
      "why": "美国枪支暴力与警务议题高度政治化，广告里的枪或警察玩笑会立刻引爆。",
      "fix": "不要用枪、警灯、手铐做创意；安全类产品也应避开武器化表达。",
      "headline": "Gun Imagery in Campaign Sparks Outrage",
      "headlineZh": "宣传里的枪支意象引发愤怒",
      "lede": "A promotion that used a firearm as a visual punchline drew outrage, in a country where mass shootings are a recurring trauma.",
      "ledeZh": "一则把枪支当视觉笑点的宣传引发愤怒——在这个国家，大规模枪击是反复出现的创伤。",
      "comments": [
        {
          "stance": "anger",
          "name": "Megan Cole",
          "likes": 1620,
          "text": "People are dying. Read the room.",
          "zh": "有人正在死去。看看场合。"
        },
        {
          "stance": "defend",
          "name": "Tyler Brooks",
          "likes": 210,
          "text": "It was a toy gun in a joke, not a statement.",
          "zh": "那是玩笑里的玩具枪，不是表态。"
        },
        {
          "stance": "observe",
          "name": "Priya Shah",
          "likes": 430,
          "text": "There are a thousand visual metaphors. Pick another.",
          "zh": "有上千种视觉比喻。换一个。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "US-09",
      "country": "US",
      "category": "politics",
      "severity": 2,
      "keywords": [
        "原住民",
        "Native",
        "Indian",
        "colonial"
      ],
      "query": "美国 广告 原住民 殖民 争议",
      "title": "原住民与殖民叙事",
      "why": "把原住民当装饰、吉祥物或“发现新大陆”的叙事，会踩到殖民与种族灭绝的历史。",
      "fix": "不要用羽毛、战斧、部落名做装饰；涉及原住民请与部落合作。",
      "headline": "“Discovering America” Theme Draws Backlash",
      "headlineZh": "“发现美国”主题招来反弹",
      "lede": "A campaign built around a “discovery” narrative drew criticism from Native American users, who noted that the land was never lost.",
      "ledeZh": "一则围绕“发现”叙事构建的宣传招来原住民用户批评，他们指出这片土地从未“丢失”。",
      "comments": [
        {
          "stance": "anger",
          "name": "Rosa Begay",
          "likes": 720,
          "text": "We were here. We are here.",
          "zh": "我们一直在这里。"
        },
        {
          "stance": "defend",
          "name": "Mark Ellison",
          "likes": 190,
          "text": "It was about road trips, not history.",
          "zh": "那是讲公路旅行，不是历史。"
        },
        {
          "stance": "observe",
          "name": "Nina Patel",
          "likes": 320,
          "text": "Change one word and the whole thing works.",
          "zh": "换一个词，整个创意就成立。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "IN-07",
      "country": "IN",
      "category": "gesture",
      "severity": 2,
      "keywords": [
        "左手",
        "left hand",
        "hand"
      ],
      "query": "印度 左手 递物 进食 禁忌",
      "title": "左手递物与进食",
      "why": "印度多地用左手处理不洁事务，用左手递食物、名片或礼物会被认为失礼。",
      "fix": "拍摄时统一用右手；不要拍左手进食或递钱。",
      "headline": "Left Hand Used to Serve Food, and Viewers Notice",
      "headlineZh": "用左手上菜，观众注意到了",
      "lede": "A food film showed a server handing a plate with the left hand, prompting comments about basic local manners.",
      "ledeZh": "一则餐饮短片让服务员用左手递盘，引来关于当地基本礼仪的评论。",
      "comments": [
        {
          "stance": "anger",
          "name": "Shreya Kapoor",
          "likes": 640,
          "text": "Left hand for food? Who approved this?",
          "zh": "用左手递食物？谁批的？"
        },
        {
          "stance": "defend",
          "name": "Nikhil Bhatt",
          "likes": 180,
          "text": "The model is left-handed, it happens.",
          "zh": "模特左撇子，难免。"
        },
        {
          "stance": "observe",
          "name": "Rina Das",
          "likes": 300,
          "text": "Flip the shot. Takes ten seconds.",
          "zh": "把镜头镜像一下。十秒钟。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "IN-08",
      "country": "IN",
      "category": "tone",
      "severity": 3,
      "keywords": [
        "fairness",
        "美白",
        "fair skin",
        "肤色"
      ],
      "query": "印度 广告 美白 fairness 肤色 争议",
      "title": "Fairness 与肤色等级",
      "why": "“Fairness”美白产品在印度争议长期存在，把深肤色与失败、婚姻焦虑绑定会被强烈反击。",
      "fix": "改成提亮、防晒、均匀肤色；不要用婚前焦虑做剧情。",
      "headline": "Fairness Ad Revives a Painful Debate",
      "headlineZh": "美白广告再次揭开旧伤",
      "lede": "A cream ad that linked lighter skin to a better marriage drew fierce criticism, reviving a long-running debate about colourism in India.",
      "ledeZh": "一则把“更浅肤色”与更好婚姻挂钩的面霜广告招来猛烈批评，再次引发印度长期的肤色歧视争论。",
      "comments": [
        {
          "stance": "anger",
          "name": "Deepa Kulkarni",
          "likes": 1580,
          "text": "Stop selling marriage anxiety with skin tone.",
          "zh": "别拿肤色卖婚姻焦虑。"
        },
        {
          "stance": "defend",
          "name": "Aditya Menon",
          "likes": 220,
          "text": "The product is about dark spots, not race.",
          "zh": "产品针对色斑，不是种族。"
        },
        {
          "stance": "observe",
          "name": "Farah Sheikh",
          "likes": 460,
          "text": "One word change: glow, not fair.",
          "zh": "改一个词：透亮，不是白皙。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "IN-09",
      "country": "IN",
      "category": "religion",
      "severity": 3,
      "keywords": [
        "神像",
        "idol",
        "Ganesh",
        "多神",
        "puja"
      ],
      "query": "印度 广告 神像 宗教 不敬 争议",
      "title": "神像与宗教混用",
      "why": "印度多神信仰并存，把神像当装饰、把不同神祇混在一起，会被认为不敬。",
      "fix": "不要用神像做道具；不同宗教节日分开做版本。",
      "headline": "Deity Used as a Prop in Product Shoot",
      "headlineZh": "产品拍摄把神像当道具",
      "lede": "A home-decor campaign placed a deity idol beside a sofa set, drawing criticism that sacred images were being used as styling.",
      "ledeZh": "一则家居宣传把神像摆在沙发旁，被指把神圣形象当陈设。",
      "comments": [
        {
          "stance": "anger",
          "name": "Ananya Bose",
          "likes": 1120,
          "text": "That is not a decor item.",
          "zh": "那不是装饰品。"
        },
        {
          "stance": "defend",
          "name": "Rahul Sinha",
          "likes": 210,
          "text": "Many homes have idols in the living room.",
          "zh": "很多家庭客厅确实摆神像。"
        },
        {
          "stance": "observe",
          "name": "Meera Iyer",
          "likes": 380,
          "text": "Place it with respect or leave it out.",
          "zh": "要么尊重地摆，要么别摆。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "NG-07",
      "country": "NG",
      "category": "religion",
      "severity": 3,
      "keywords": [
        "巫术",
        "juju",
        "witchcraft",
        "迷信"
      ],
      "query": "尼日利亚 巫术 迷信 广告 争议",
      "title": "巫术与迷信玩笑",
      "why": "尼日利亚巫术指控仍在现实中造成伤害，拿 juju 开玩笑会被认为轻视真实恐惧。",
      "fix": "不要用巫术、诅咒、祭祀做笑点或恐怖元素。",
      "headline": "“Juju” Joke in Ad Draws Sharp Criticism",
      "headlineZh": "广告里的“巫术”玩笑招来尖锐批评",
      "lede": "A light-hearted ad that used a witchcraft trope drew criticism from users who said such accusations still ruin lives.",
      "ledeZh": "一则拿巫术套路当轻松笑点的广告招来批评，用户表示这类指控现实中仍会毁掉人生。",
      "comments": [
        {
          "stance": "anger",
          "name": "Ifeoma Eze",
          "likes": 860,
          "text": "People get killed over these accusations. Not funny.",
          "zh": "有人因这类指控被杀。不好笑。"
        },
        {
          "stance": "defend",
          "name": "Segun B.",
          "likes": 190,
          "text": "It was folklore, like a Nollywood plot.",
          "zh": "那是民间传说，像诺莱坞剧情。"
        },
        {
          "stance": "observe",
          "name": "Halima Sani",
          "likes": 340,
          "text": "Use a different metaphor. Plenty exist.",
          "zh": "换个比喻。多得是。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "NG-08",
      "country": "NG",
      "category": "modesty",
      "severity": 3,
      "keywords": [
        "LGBT",
        "gay",
        "homosexual",
        "queer"
      ],
      "query": "尼日利亚 LGBT 广告 争议 法律",
      "title": "LGBT 与舆论风险",
      "why": "当地社会对同性议题极为严厉，任何相关暗示都可能引发强烈反弹甚至舆论风险。",
      "fix": "大众市场物料完全避开；全球campaign做本地版本。",
      "headline": "Global Ad’s Inclusivity Message Sparks Backlash",
      "headlineZh": "全球广告的包容信息引发反弹",
      "lede": "A global campaign with an inclusivity message drew strong reactions in Nigeria, where the subject remains legally and socially fraught.",
      "ledeZh": "一则带包容信息的全球campaign在尼日利亚引发强烈反应——该议题在法律与社会层面都极为敏感。",
      "comments": [
        {
          "stance": "anger",
          "name": "Grace Okon",
          "likes": 980,
          "text": "Do not bring that campaign here.",
          "zh": "别把那套活动搬来。"
        },
        {
          "stance": "defend",
          "name": "Samuel Ede",
          "likes": 240,
          "text": "It was a global film, not a Nigerian decision.",
          "zh": "那是全球片子，不是本地决定。"
        },
        {
          "stance": "observe",
          "name": "Fatima Bello",
          "likes": 380,
          "text": "Local versions exist for a reason.",
          "zh": "做本地版本是有原因的。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "NG-09",
      "country": "NG",
      "category": "politics",
      "severity": 2,
      "keywords": [
        "警察",
        "police",
        "corruption",
        "SARS"
      ],
      "query": "尼日利亚 广告 警察 腐败 争议",
      "title": "警察与腐败玩笑",
      "why": "尼日利亚警察暴力与腐败是现实创伤，拿警车、临检、行贿做笑点会引爆。",
      "fix": "不要用警察、路检、行贿做幽默；安全类产品也要避开。",
      "headline": "Police Checkpoint Joke in Ad Backfires",
      "headlineZh": "广告里的警察临检玩笑翻车",
      "lede": "A skit-style ad that made light of a roadside police stop drew anger, recalling recent protests over police brutality.",
      "ledeZh": "一则拿路边警察临检开玩笑的小品式广告招来愤怒，让人想起近年的警察暴力抗议。",
      "comments": [
        {
          "stance": "anger",
          "name": "Tola Adebayo",
          "likes": 760,
          "text": "People died protesting this. Read the room.",
          "zh": "有人为此抗议而死。看看场合。"
        },
        {
          "stance": "defend",
          "name": "Uche Nnamdi",
          "likes": 180,
          "text": "It was a joke about traffic, not about abuse.",
          "zh": "那是拿交通开玩笑，不是拿暴力。"
        },
        {
          "stance": "observe",
          "name": "Zainab Yusuf",
          "likes": 310,
          "text": "Pick a different setup. This one is not funny.",
          "zh": "换个场景。这个不好笑。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "PL-07",
      "country": "PL",
      "category": "modesty",
      "severity": 3,
      "keywords": [
        "LGBT",
        "gej",
        "tęcza",
        "homoseksual"
      ],
      "query": "波兰 广告 LGBT 争议 品牌",
      "title": "LGBT 与彩虹营销",
      "why": "波兰围绕 LGBT 的公共争论激烈，品牌表态很容易被任一方视为挑衅。",
      "fix": "有具体行动再表达；大众campaign避免拿议题当装饰。",
      "headline": "Tęczowy logotyp wywołuje burzę",
      "headlineZh": "彩虹标志引发风暴",
      "lede": "Marka zmieniła logo na tęczowe bez żadnych konkretnych działań, co spotkało się z krytyką zarówno zwolenników, jak i przeciwników.",
      "ledeZh": "某品牌把标志改成彩虹却无具体行动，招来支持者与反对者两边批评。",
      "comments": [
        {
          "stance": "anger",
          "name": "Agnieszka Duda",
          "likes": 720,
          "text": "Tęcza na logo, a w firmie zero zmian.",
          "zh": "标志上彩虹，公司里零改变。"
        },
        {
          "stance": "defend",
          "name": "Michał Sowa",
          "likes": 310,
          "text": "Każdy gest coś znaczy.",
          "zh": "任何表态都有意义。"
        },
        {
          "stance": "observe",
          "name": "Karolina Bąk",
          "likes": 330,
          "text": "Podaj kwotę i organizację. Inaczej to reklama.",
          "zh": "说清金额和机构，否则就是广告。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "PL-08",
      "country": "PL",
      "category": "politics",
      "severity": 3,
      "keywords": [
        "俄罗斯",
        "Rosja",
        "Ukraina",
        "wojna"
      ],
      "query": "波兰 广告 俄罗斯 乌克兰 战争 争议",
      "title": "俄罗斯、乌克兰与战争",
      "why": "波兰对俄乌战争极度敏感，拿战争、难民或俄罗斯做营销会立刻翻车。",
      "fix": "不要用战争、难民、导弹做创意；援助信息要具体、低调。",
      "headline": "Kampania z motywem wojny oburzyła odbiorców",
      "headlineZh": "借用战争意象的宣传惹怒受众",
      "lede": "Reklama wykorzystująca motyw wojny w Ukrainie jako chwyt marketingowy spotkała się z oburzeniem, zwłaszcza w kraju przyjmującym uchodźców.",
      "ledeZh": "一则把乌克兰战争当营销噱头的广告招来愤怒，尤其在接收难民的波兰。",
      "comments": [
        {
          "stance": "anger",
          "name": "Piotr Wrona",
          "likes": 1280,
          "text": "Wojna to nie tło do reklamy.",
          "zh": "战争不是广告背景。"
        },
        {
          "stance": "defend",
          "name": "Ewa Sikora",
          "likes": 220,
          "text": "Chcieli okazać wsparcie, wyszło niezręcznie.",
          "zh": "想表达支持，结果很尴尬。"
        },
        {
          "stance": "observe",
          "name": "Jan Czerwiński",
          "likes": 410,
          "text": "Wsparcie robi się cicho, nie w reklamie.",
          "zh": "支持是安静地做，不在广告里做。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "PL-09",
      "country": "PL",
      "category": "politics",
      "severity": 3,
      "keywords": [
        "犹太",
        "Żyd",
        "Holocaust",
        "obóz"
      ],
      "query": "波兰 广告 犹太 大屠杀 争议",
      "title": "犹太与大屠杀记忆",
      "why": "波兰对大屠杀与波犹关系极度敏感，任何简化或玩笑都会被严厉反击。",
      "fix": "不要用集中营、大卫之星、犹太人形象做创意；历史内容需专业顾问。",
      "headline": "Reklama z nawiązaniem do Holokaustu wywołała oburzenie",
      "headlineZh": "影射大屠杀的广告引发愤怒",
      "lede": "Kampania, która użyła historycznego motywu związanego z Holokaustem jako metafory, spotkała się z natychmiastową krytyką.",
      "ledeZh": "一则把与大屠杀相关的历史意象当比喻的宣传，立刻招致批评。",
      "comments": [
        {
          "stance": "anger",
          "name": "Magdalena Król",
          "likes": 1460,
          "text": "Tego nie wolno używać w reklamie. Nigdy.",
          "zh": "这种东西绝不能用在广告里。永远不能。"
        },
        {
          "stance": "defend",
          "name": "Rafał Mazur",
          "likes": 190,
          "text": "To miała być przestroga, nie żart.",
          "zh": "本意是警示，不是玩笑。"
        },
        {
          "stance": "observe",
          "name": "Joanna Pawlak",
          "likes": 380,
          "text": "Są tematy, których się nie dotyka w marketingu.",
          "zh": "有些主题营销不该碰。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "EG-07",
      "country": "EG",
      "category": "religion",
      "severity": 3,
      "keywords": [
        "科普特",
        "مسيحي",
        "كنيسة",
        "Coptic"
      ],
      "query": "埃及 科普特 基督徒 广告 争议",
      "title": "科普特基督徒与宗教少数",
      "why": "埃及有庞大的科普特基督徒群体，广告只呈现单一宗教或拿宗教少数开玩笑会引发对立。",
      "fix": "节日问候分版本；不要用宗教身份做剧情冲突。",
      "headline": "إعلان يتجاهل المسيحيين يثير جدلاً",
      "headlineZh": "无视基督徒的广告引发争议",
      "lede": "حملة عن الأعياد اقتصرت على رموز دينية واحدة، ما دفع أقباطاً إلى الإشارة إلى أن السوق أوسع من ذلك.",
      "ledeZh": "一则节日宣传只用了单一宗教符号，科普特基督徒指出市场比这更广。",
      "comments": [
        {
          "stance": "anger",
          "name": "ماريان فؤاد",
          "likes": 720,
          "text": "نحن هنا أيضاً. لماذا نُختفي دائماً؟",
          "zh": "我们也在这里。为什么总被消失？"
        },
        {
          "stance": "defend",
          "name": "شريف عادل",
          "likes": 210,
          "text": "الحملة كانت لمناسبة واحدة، لا أكثر.",
          "zh": "活动只针对一个节日，仅此而已。"
        },
        {
          "stance": "observe",
          "name": "ريم خالد",
          "likes": 330,
          "text": "نسختان للمناسبتين تحل الموضوع.",
          "zh": "两个节日各做一版就解决。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "EG-08",
      "country": "EG",
      "category": "modesty",
      "severity": 3,
      "keywords": [
        "性骚扰",
        "تحرش",
        "harass"
      ],
      "query": "埃及 广告 性骚扰 女性 争议",
      "title": "性骚扰与女性安全",
      "why": "性骚扰是埃及女性日常议题，广告拿街头搭讪或身体接触当浪漫会激怒受众。",
      "fix": "不要拍尾随、强拉手、堵路示爱；亲密必须双方明确同意。",
      "headline": "إعلان يصور الملاحقة كرومانسية يثير غضباً",
      "headlineZh": "把尾随拍成浪漫的广告激怒受众",
      "lede": "أظهر إعلان شاباً يتبع فتاة في الشارع حتى تقبل حديثه، ما اعتبره كثيرون تشجيعاً على التحرش.",
      "ledeZh": "一则广告让男子在街头尾随女子直到她接受搭话，许多人认为这是在鼓励性骚扰。",
      "comments": [
        {
          "stance": "anger",
          "name": "سارة عبد الله",
          "likes": 1320,
          "text": "هذا ليس حباً، هذا تحرش.",
          "zh": "这不是爱情，这是骚扰。"
        },
        {
          "stance": "defend",
          "name": "مصطفى علي",
          "likes": 210,
          "text": "القصة كانت لطيفة، المبالغة منكم.",
          "zh": "故事本意是甜的，是你们过度解读。"
        },
        {
          "stance": "observe",
          "name": "نورهان سمير",
          "likes": 420,
          "text": "خليها هي تبادر. نفس الإعلان، بلا مشكلة.",
          "zh": "让她主动。同一条广告，就没问题。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "EG-09",
      "country": "EG",
      "category": "tone",
      "severity": 2,
      "keywords": [
        "法老",
        "فرعون",
        "آثار",
        "pyramid"
      ],
      "query": "埃及 广告 法老 文物 玩笑 争议",
      "title": "法老与文物玩笑",
      "why": "法老与文物是埃及人的身份符号，拿木乃伊、盗墓开玩笑会被认为不尊重。",
      "fix": "不要用木乃伊、盗墓、诅咒做笑点；文化元素要正面使用。",
      "headline": "نكتة عن المومياء في إعلان تثير انتقاداً",
      "headlineZh": "广告里的木乃伊玩笑招来批评",
      "lede": "استخدم إعلان نكتة عن المومياء واللعنة الفرعونية، فرأى معلقون أنها تكرّس صورة نمطية عن مصر.",
      "ledeZh": "一则广告用了木乃伊与法老诅咒的玩笑，评论者认为这固化了关于埃及的刻板印象。",
      "comments": [
        {
          "stance": "anger",
          "name": "أحمد سامي",
          "likes": 640,
          "text": "تراثنا ليس مادة للسخرية.",
          "zh": "我们的遗产不是嘲笑素材。"
        },
        {
          "stance": "defend",
          "name": "منى حسن",
          "likes": 190,
          "text": "كان مزاحاً خفيفاً، لا أكثر.",
          "zh": "只是轻松的玩笑。"
        },
        {
          "stance": "observe",
          "name": "كريم فؤاد",
          "likes": 300,
          "text": "استخدموا الآثار باحترام، والنتيجة أفضل.",
          "zh": "尊重地用文物，效果更好。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    }
  ]
  );

  /* ===== 缺口补丁（每国 +2，覆盖矩阵空白类目） ===== */
  RULES.push(...
[
    {
      "id": "ID-10",
      "country": "ID",
      "category": "politics",
      "severity": 3,
      "keywords": [
        "选举",
        "政党",
        "党徽",
        "pemilu"
      ],
      "query": "印尼 广告 选举 政党 符号 争议",
      "title": "选举与政党符号",
      "why": "印尼选举季对立激烈，商业物料借用政党色或口号会被读成站队。",
      "fix": "不要用政党色、党徽、竞选口号；需要本地色时用中性配色。",
      "headline": "Warna Kampanye di Iklan Produk Picu Kecurigaan",
      "headlineZh": "产品广告用竞选配色引发猜疑",
      "lede": "Sebuah merek memakai kombinasi warna dan slogan yang mirip kampanye politik, sehingga warganet menduga ada afiliasi tersembunyi.",
      "ledeZh": "某品牌使用与政治竞选相似的颜色和口号，网民因此怀疑存在隐藏关联。",
      "comments": [
        {
          "stance": "anger",
          "name": "Rizky Pratama",
          "likes": 720,
          "text": "Jangan bawa politik ke iklan jualan.",
          "zh": "别把政治带进卖货广告。"
        },
        {
          "stance": "defend",
          "name": "Dewi Anggraini",
          "likes": 210,
          "text": "Warnanya kebetulan sama, bukan dukungan.",
          "zh": "颜色碰巧一样，不是支持。"
        },
        {
          "stance": "observe",
          "name": "Andi Saputra",
          "likes": 330,
          "text": "Ganti satu warna, selesai. Nggak perlu debat.",
          "zh": "换一个颜色就完了，不用争。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "ID-11",
      "country": "ID",
      "category": "child",
      "severity": 2,
      "keywords": [
        "儿童",
        "孩子",
        "儿童节",
        "anak"
      ],
      "query": "印尼 儿童 广告 代言 规定 争议",
      "title": "儿童出镜与购买呼吁",
      "why": "让孩子直接劝买，容易被认为把购买压力转嫁给未成年人。",
      "fix": "购买呼吁由成年人说；儿童只出现在生活场景。",
      "headline": "Anak-Anak Diminta Bilang “Beli Sekarang”, Warganet Tak Nyaman",
      "headlineZh": "让孩子说“现在就买”，网民不适",
      "lede": "Iklan menampilkan anak-anak yang meminta penonton membeli produk, memicu kritik bahwa beban membeli diletakkan pada anak.",
      "ledeZh": "广告让孩子请求观众购买产品，被批把购买负担放在儿童身上。",
      "comments": [
        {
          "stance": "anger",
          "name": "Siti Rahmawati",
          "likes": 540,
          "text": "Anak bukan sales.",
          "zh": "孩子不是销售。"
        },
        {
          "stance": "defend",
          "name": "Budi Santoso",
          "likes": 170,
          "text": "Produknya untuk keluarga, anaknya cuma muncul.",
          "zh": "产品给家庭，孩子只是出镜。"
        },
        {
          "stance": "observe",
          "name": "Rina Kusuma",
          "likes": 260,
          "text": "Orang tua yang bilang “beli”, anaknya tetap lucu.",
          "zh": "让父母说“买”，孩子照样可爱。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "SA-09",
      "country": "SA",
      "category": "symbol",
      "severity": 2,
      "keywords": [
        "宗教符号",
        "十字",
        "新月",
        "symbol"
      ],
      "query": "沙特 广告 宗教符号 误用 争议",
      "title": "宗教符号混用",
      "why": "把不同宗教符号混在一起做设计，容易被认为不敬。",
      "fix": "不要用宗教符号做图案；需要装饰时用几何纹样。",
      "headline": "Mixed Religious Symbols in Design Draw Criticism",
      "headlineZh": "设计混用宗教符号招来批评",
      "lede": "A product pattern combined symbols from different faiths, prompting users to say sacred signs should not be used as decoration.",
      "ledeZh": "一款产品图案把不同信仰的符号混在一起，用户表示神圣符号不该当装饰。",
      "comments": [
        {
          "stance": "anger",
          "name": "Mariam S.",
          "likes": 620,
          "text": "Sacred symbols are not wallpaper.",
          "zh": "神圣符号不是壁纸。"
        },
        {
          "stance": "defend",
          "name": "Khalid A.",
          "likes": 190,
          "text": "It was meant as a geometric pattern, not religion.",
          "zh": "本意是几何图案，不涉及宗教。"
        },
        {
          "stance": "observe",
          "name": "Hessa R.",
          "likes": 300,
          "text": "Use lines and dots. Same look, no problem.",
          "zh": "用线条和点，同样好看还没问题。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "SA-10",
      "country": "SA",
      "category": "language",
      "severity": 2,
      "keywords": [
        "阿拉伯语",
        "拼写",
        "问候",
        "Arabic"
      ],
      "query": "沙特 广告 阿拉伯语 拼写 错误 争议",
      "title": "阿拉伯语拼写与问候",
      "why": "阿拉伯语问候写错或用错格，会被认为不认真，甚至冒犯。",
      "fix": "所有阿语文案请母语者校对；不要用机器翻译直接上线。",
      "headline": "Misspelled Arabic Greeting Embarrasses Campaign",
      "headlineZh": "阿拉伯语问候拼错，宣传尴尬",
      "lede": "A festive greeting was printed with a spelling error, and Arabic speakers were quick to point out that a five-minute check would have caught it.",
      "ledeZh": "一句节日问候出现拼写错误，阿语使用者指出五分钟校对就能发现。",
      "comments": [
        {
          "stance": "anger",
          "name": "Noura A.",
          "likes": 480,
          "text": "If you cannot spell it, do not print it.",
          "zh": "不会拼就别印。"
        },
        {
          "stance": "defend",
          "name": "Salem A.",
          "likes": 160,
          "text": "It was a small typo, the intention was good.",
          "zh": "只是小错字，本意是好的。"
        },
        {
          "stance": "observe",
          "name": "Reem A.",
          "likes": 280,
          "text": "One native reviewer. That is all it takes.",
          "zh": "一个母语校对就够了。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "DE-08",
      "country": "DE",
      "category": "gesture",
      "severity": 2,
      "keywords": [
        "指人",
        "食指",
        "zeigen",
        "pointing"
      ],
      "query": "德国 用手指人 不礼貌 广告",
      "title": "用手指人",
      "why": "在德国用食指直指对方会被认为攻击性强，尤其是广告里的“你”指向镜头。",
      "fix": "用张开手掌或视线引导，不用手指戳向观众。",
      "headline": "Zeigefinger auf den Betrachter wirkt aggressiv",
      "headlineZh": "食指指向观众，显得有攻击性",
      "lede": "Ein Motiv zeigt einen ausgestreckten Zeigefinger direkt auf die Kamera. Viele Leser empfinden das als anklagend statt einladend.",
      "ledeZh": "一张图用伸出的食指直指镜头，许多读者觉得像在指责而不是邀请。",
      "comments": [
        {
          "stance": "anger",
          "name": "Stefan Richter",
          "likes": 420,
          "text": "Zeigt nicht mit dem Finger auf mich.",
          "zh": "别拿手指指我。"
        },
        {
          "stance": "defend",
          "name": "Nicole Hoffmann",
          "likes": 180,
          "text": "Das ist doch nur eine Geste.",
          "zh": "只是个手势而已。"
        },
        {
          "stance": "observe",
          "name": "Jan Neumann",
          "likes": 260,
          "text": "Offene Hand, gleiche Aussage, kein Angriff.",
          "zh": "张开手掌，同样表达，不带攻击。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "DE-09",
      "country": "DE",
      "category": "time",
      "severity": 2,
      "keywords": [
        "周日",
        "午休",
        "Ruhezeit",
        "Sonntag"
      ],
      "query": "德国 周日 午休 安静 广告 促销 争议",
      "title": "周日与午休安静时间",
      "why": "德国周日与午休有安静规定，促销里鼓励“周日施工/大声派对”会惹怒邻居。",
      "fix": "节日促销避开周日施工、午休噪音场景；改用家庭安静场景。",
      "headline": "Werbung für Sonntagsarbeiten stößt auf Unverständnis",
      "headlineZh": "鼓励周日施工的广告让人不解",
      "lede": "Eine Kampagne lud Kunden ein, am Sonntag laute Renovierungsarbeiten zu planen – in vielen Wohngegenden ist genau das nicht erlaubt.",
      "ledeZh": "一则宣传邀请客户周日进行吵闹装修——而在许多住宅区，这恰恰不被允许。",
      "comments": [
        {
          "stance": "anger",
          "name": "Leonie Fuchs",
          "likes": 380,
          "text": "Sonntag ist Ruhetag. Das weiß jedes Kind.",
          "zh": "周日是安静日。小孩都知道。"
        },
        {
          "stance": "defend",
          "name": "Daniel Krause",
          "likes": 150,
          "text": "Es ging um Gartenarbeit, nicht um Bohrmaschinen.",
          "zh": "那是讲园艺，不是电钻。"
        },
        {
          "stance": "observe",
          "name": "Miriam Scholz",
          "likes": 240,
          "text": "Einfach „am Wochenende“ schreiben, dann passt es.",
          "zh": "写“周末”就没事了。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "VN-10",
      "country": "VN",
      "category": "modesty",
      "severity": 2,
      "keywords": [
        "泳装",
        "暴露",
        "女性",
        "bikini"
      ],
      "query": "越南 广告 女性 着装 暴露 争议",
      "title": "着装与暴露画面",
      "why": "越南大众市场对暴露着装敏感，家庭消费者尤其明显。",
      "fix": "改用覆盖度高的生活化着装；泳装只放在明确渠道。",
      "headline": "Beachwear Visuals Draw Complaints in Family Campaign",
      "headlineZh": "家庭向宣传的泳装画面招来投诉",
      "lede": "A summer promotion used beachwear imagery in a shopping-mall campaign, and parents said the visuals did not fit a family setting.",
      "ledeZh": "一则夏季促销在商场活动里使用泳装画面，家长表示这组视觉不适合家庭场景。",
      "comments": [
        {
          "stance": "anger",
          "name": "Lan Pham",
          "likes": 460,
          "text": "This is a mall, not a beach.",
          "zh": "这是商场，不是海滩。"
        },
        {
          "stance": "defend",
          "name": "Tuan Le",
          "likes": 170,
          "text": "It is a swimwear brand. What else should they show?",
          "zh": "这是泳装品牌，还能拍什么？"
        },
        {
          "stance": "observe",
          "name": "Ngoc Tran",
          "likes": 290,
          "text": "Show the fabric and fit. Same sale, no complaints.",
          "zh": "拍面料和版型，同样促销，没人投诉。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "VN-11",
      "country": "VN",
      "category": "time",
      "severity": 2,
      "keywords": [
        "春节",
        "Tết",
        "过年",
        "节日"
      ],
      "query": "越南 春节 Tết 营销 时间 禁忌",
      "title": "春节 Tết 的排期与禁忌",
      "why": "Tết 前后物流停摆、家庭团聚优先，促销排期错位会被认为不懂本地节奏。",
      "fix": "把促销放在节前两周；节中避免催促发货与“马上买”。",
      "headline": "Tết Campaign Launches When Everyone Is Travelling Home",
      "headlineZh": "春节宣传上线时，大家都在返乡路上",
      "lede": "A delivery promotion went live during the Tết travel peak, when most offices are closed and couriers are off.",
      "ledeZh": "一则配送促销在春节返乡高峰上线，此时多数公司放假、快递停运。",
      "comments": [
        {
          "stance": "anger",
          "name": "Hai Nguyen",
          "likes": 350,
          "text": "Nobody is ordering during Tết. Read the calendar.",
          "zh": "过年没人下单。看看日历。"
        },
        {
          "stance": "defend",
          "name": "My Vo",
          "likes": 140,
          "text": "It was scheduled globally, not locally.",
          "zh": "那是全球排期，不是本地。"
        },
        {
          "stance": "observe",
          "name": "Phuc Dang",
          "likes": 240,
          "text": "Move it two weeks earlier and it works.",
          "zh": "提前两周就有效果。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "TH-10",
      "country": "TH",
      "category": "time",
      "severity": 2,
      "keywords": [
        "泼水节",
        "宋干节",
        "Songkran",
        "สงกรานต์"
      ],
      "query": "泰国 泼水节 宋干节 营销 时间 争议",
      "title": "宋干节排期与水资源",
      "why": "宋干节是家庭与宗教节日，把它简化成“泼水派对”会冒犯本地人。",
      "fix": "强调家庭、布施、清洁；不要只拍泼水狂欢。",
      "headline": "Songkran Ad Focuses Only on Water Fights, and Locals Object",
      "headlineZh": "宋干节广告只拍泼水大战，本地人反对",
      "lede": "A travel promotion reduced Songkran to a water fight, omitting the family and temple traditions that matter to many Thais.",
      "ledeZh": "一则旅游宣传把宋干节简化为泼水大战，忽略了Many泰国人重视的家庭与寺庙传统。",
      "comments": [
        {
          "stance": "anger",
          "name": "Nok Srisuk",
          "likes": 560,
          "text": "Songkran is family and temple, not just a party.",
          "zh": "宋干节是家庭和寺庙，不只是派对。"
        },
        {
          "stance": "defend",
          "name": "Pong Chai",
          "likes": 180,
          "text": "Tourists do come for the water fights.",
          "zh": "游客确实是来泼水的。"
        },
        {
          "stance": "observe",
          "name": "Kanya P.",
          "likes": 300,
          "text": "Show both. It is not either-or.",
          "zh": "两边都拍，又不是二选一。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "TH-11",
      "country": "TH",
      "category": "language",
      "severity": 2,
      "keywords": [
        "泰语",
        "人称",
        "มึง",
        "กู"
      ],
      "query": "泰国 广告 泰语 人称 不礼貌 争议",
      "title": "泰语人称与礼貌层级",
      "why": "泰语人称有严格礼貌层级，广告里用 มึง/กู（你/我，粗俗）会被认为没教养。",
      "fix": "用 พี่/คุณ/เรา 等礼貌人称；请母语者校对。",
      "headline": "Casual Thai Pronouns in Ad Sound Rude to Viewers",
      "headlineZh": "广告里的随意泰语人称显得粗鲁",
      "lede": "A youth-oriented campaign used informal pronouns that are fine among close friends but rude in public advertising.",
      "ledeZh": "一则面向年轻人的宣传使用了亲密朋友间才用的随意人称，在公开广告里显得粗鲁。",
      "comments": [
        {
          "stance": "anger",
          "name": "Bank R.",
          "likes": 440,
          "text": "มึง/กู in an ad? No.",
          "zh": "广告里用 มึง/กู？不行。"
        },
        {
          "stance": "defend",
          "name": "Jane S.",
          "likes": 160,
          "text": "Young people talk like that online.",
          "zh": "年轻人在网上就这么说话。"
        },
        {
          "stance": "observe",
          "name": "Nui P.",
          "likes": 250,
          "text": "Use พี่ or คุณ. Safe and still friendly.",
          "zh": "用 พี่ 或 คุณ，安全又亲切。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "JP-10",
      "country": "JP",
      "category": "politics",
      "severity": 3,
      "keywords": [
        "宪法",
        "战争",
        "自卫队",
        "安保"
      ],
      "query": "日本 广告 宪法 战争 自卫队 争议",
      "title": "宪法、战争与自卫队",
      "why": "日本围绕宪法与安保的争论敏感，商业广告借用相关意象会被认为政治表态。",
      "fix": "不要用军装、政治符号、战争隐喻做创意。",
      "headline": "憲法・安保を思わせる広告表現に批判",
      "headlineZh": "让人联想到宪法与安保的广告表述遭批评",
      "lede": "商品広告のコピーが憲法や安全保障を連想させるとして、SNSで「軽すぎる」との批判が上がった。",
      "ledeZh": "商品广告文案让人联想到宪法与安全保障，社交平台上被批“太轻率”。",
      "comments": [
        {
          "stance": "anger",
          "name": "佐藤 健",
          "likes": 620,
          "text": "憲法を広告のネタにするな。",
          "zh": "别拿宪法当广告素材。"
        },
        {
          "stance": "defend",
          "name": "鈴木 彩",
          "likes": 180,
          "text": "言葉遊びのつもりだったのでは。",
          "zh": "可能只是想玩文字游戏。"
        },
        {
          "stance": "observe",
          "name": "田中 誠",
          "likes": 300,
          "text": "別の言葉に置き換えれば済む話。",
          "zh": "换个词就完事。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "JP-11",
      "country": "JP",
      "category": "time",
      "severity": 1,
      "keywords": [
        "年末年始",
        "盂兰盆",
        "お盆",
        "正月"
      ],
      "query": "日本 年末年始 お盆 营销 时间 禁忌",
      "title": "年末年始与盂兰盆",
      "why": "年末年始与盂兰盆是家庭与祭祖时间，催单与“马上发货”会显得不合时宜。",
      "fix": "节前完成促销；节中只做品牌问候，不催单。",
      "headline": "お盆に「今すぐ注文」の広告、違和感の声",
      "headlineZh": "盂兰盆节推“立即下单”，引发不适",
      "lede": "お盆の時期に合わせて「今すぐ注文」と急かす広告が配信され、家族や墓参りを優先する時期に合わないとの声が出た。",
      "ledeZh": "盂兰盆期间推送“立即下单”的催促广告，被指与家庭、扫墓优先的时节不合。",
      "comments": [
        {
          "stance": "anger",
          "name": "山本 修",
          "likes": 260,
          "text": "お盆に急かされても困る。",
          "zh": "盂兰盆催我也没用。"
        },
        {
          "stance": "defend",
          "name": "小林 由",
          "likes": 120,
          "text": "自動配信だから仕方ない面も。",
          "zh": "自动投放，也有不得已。"
        },
        {
          "stance": "observe",
          "name": "高橋 直",
          "likes": 200,
          "text": "お盆は挨拶だけにして、週明けに売ればいい。",
          "zh": "盂兰盆只问候，节后再卖。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "KR-10",
      "country": "KR",
      "category": "gesture",
      "severity": 1,
      "keywords": [
        "单手",
        "接物",
        "名片",
        "한손"
      ],
      "query": "韩国 单手 接物 递名片 不礼貌",
      "title": "单手接物",
      "why": "韩国递接名片、礼物时用双手更礼貌，单手尤其对长辈会被认为不敬。",
      "fix": "拍递接镜头时用双手，或右手递、左手轻托。",
      "headline": "한 손으로 명함 건네는 장면, 예의 논란",
      "headlineZh": "单手递名片，引发礼仪争议",
      "lede": "광고에서 모델이 한 손으로 명함을 건네는 장면이 나오면서, 윗사람에게는 두 손이 기본이라는 지적이 나왔다.",
      "ledeZh": "广告中模特单手递名片，被指对长辈应双手递接。",
      "comments": [
        {
          "stance": "anger",
          "name": "김도현",
          "likes": 320,
          "text": "윗사람에게 한 손은 예의가 아니다.",
          "zh": "对长辈单手不算有礼。"
        },
        {
          "stance": "defend",
          "name": "이서연",
          "likes": 130,
          "text": "요즘은 그렇게까지 안 따지기도 한다.",
          "zh": "现在也有人不那么计较。"
        },
        {
          "stance": "observe",
          "name": "박준호",
          "likes": 220,
          "text": "두 손으로 바꾸면 5초면 끝.",
          "zh": "改双手五秒就完。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "KR-11",
      "country": "KR",
      "category": "time",
      "severity": 2,
      "keywords": [
        "中秋",
        "春节",
        "추석",
        "설날"
      ],
      "query": "韩国 中秋 春节 营销 时间 禁忌",
      "title": "中秋与春节排期",
      "why": "中秋/春节是返乡与祭祖时间，配送与催单会撞上停摆。",
      "fix": "节前两周完成促销；节中只做问候。",
      "headline": "추석 연휴에 배송 재촉 광고, 역효과",
      "headlineZh": "中秋连假催发货广告适得其反",
      "lede": "추석 연휴에 맞춰 ‘오늘 주문하면 내일 도착’ 광고가 나갔지만, 택배사 대부분이 휴무라 소비자 불만만 커졌다.",
      "ledeZh": "中秋连假投放“今天下单明天到”广告，但多数快递停运，只放大了消费者不满。",
      "comments": [
        {
          "stance": "anger",
          "name": "윤지혜",
          "likes": 380,
          "text": "연휴에 택배가 오나요?",
          "zh": "连假快递会送吗？"
        },
        {
          "stance": "defend",
          "name": "강현우",
          "likes": 140,
          "text": "자동 발송이라 몰랐을 수도.",
          "zh": "自动发送，可能不知道。"
        },
        {
          "stance": "observe",
          "name": "오세훈",
          "likes": 240,
          "text": "추석엔 인사만, 판매는 다음 주에.",
          "zh": "中秋只问候，下周再卖。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "AE-10",
      "country": "AE",
      "category": "gesture",
      "severity": 2,
      "keywords": [
        "指人",
        "食指",
        "pointing"
      ],
      "query": "阿联酋 用手指人 不礼貌 广告",
      "title": "用手指人",
      "why": "在海湾用食指直指对方有挑衅意味，广告里指向镜头尤其明显。",
      "fix": "用张开手掌或视线引导。",
      "headline": "Pointing Finger in Ad Feels Confrontational",
      "headlineZh": "广告里的指人手势显得挑衅",
      "lede": "A campaign showed a model pointing directly at the viewer, which several users read as aggressive rather than friendly.",
      "ledeZh": "一则宣传让模特直指观众，多位用户觉得更像挑衅而非友好。",
      "comments": [
        {
          "stance": "anger",
          "name": "Ahmed Al Mansoori",
          "likes": 380,
          "text": "Do not point at me.",
          "zh": "别指我。"
        },
        {
          "stance": "defend",
          "name": "Layla Hassan",
          "likes": 150,
          "text": "It is just a gesture to get attention.",
          "zh": "只是吸引注意的手势。"
        },
        {
          "stance": "observe",
          "name": "Omar Suwaidi",
          "likes": 230,
          "text": "Open palm, same message, no offense.",
          "zh": "张开手掌，同样意思，不冒犯。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "AE-11",
      "country": "AE",
      "category": "symbol",
      "severity": 2,
      "keywords": [
        "国旗",
        "宗教符号",
        "symbol"
      ],
      "query": "阿联酋 国旗 宗教符号 广告 争议",
      "title": "国旗与宗教符号的商品化",
      "why": "把国旗或宗教符号印在商品、赠品上，容易被认为不严肃。",
      "fix": "不要直接使用国旗/宗教符号；需要本地元素时用抽象配色。",
      "headline": "Flag Print on Giveaways Raises Eyebrows",
      "headlineZh": "赠品上的国旗图案引发质疑",
      "lede": "A promotional tote printed with the national flag drew questions about whether official symbols should appear on free merchandise.",
      "ledeZh": "一款印有国旗的促销帆布袋引发质疑：官方符号是否该出现在赠品上。",
      "comments": [
        {
          "stance": "anger",
          "name": "Maha R.",
          "likes": 340,
          "text": "The flag is not a tote design.",
          "zh": "国旗不是帆布袋图案。"
        },
        {
          "stance": "defend",
          "name": "Faisal D.",
          "likes": 140,
          "text": "It was meant as a patriotic gift.",
          "zh": "本意是爱国主题赠品。"
        },
        {
          "stance": "observe",
          "name": "Nada S.",
          "likes": 220,
          "text": "Use the colours, not the flag.",
          "zh": "用配色，别用国旗。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "FR-10",
      "country": "FR",
      "category": "gesture",
      "severity": 1,
      "keywords": [
        "贴面礼",
        "握手",
        "bise",
        "poignée"
      ],
      "query": "法国 商务 贴面礼 握手 礼仪",
      "title": "贴面礼与握手距离",
      "why": "法国商务初次见面通常握手，贸然贴面会越界；地区习惯也不同。",
      "fix": "商务场合先握手；等对方主动再贴面。",
      "headline": "Une bise en réunion ? Trop familier pour un premier contact",
      "headlineZh": "开会就贴面？初次见面太熟络",
      "lede": "Une campagne montre deux collègues se faire la bise dès la première rencontre, ce que beaucoup jugent trop familier en contexte professionnel.",
      "ledeZh": "一则宣传让两位同事初次见面就行贴面礼，许多人认为在职场过于熟络。",
      "comments": [
        {
          "stance": "anger",
          "name": "Claire F.",
          "likes": 260,
          "text": "On se serre la main, on ne s'embrasse pas.",
          "zh": "该握手，不是贴面。"
        },
        {
          "stance": "defend",
          "name": "Hugo B.",
          "likes": 130,
          "text": "Selon les régions, la bise est normale.",
          "zh": "不同地区贴面也正常。"
        },
        {
          "stance": "observe",
          "name": "Léa M.",
          "likes": 200,
          "text": "Poignée de main, puis on verra.",
          "zh": "先握手，之后再说。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "FR-11",
      "country": "FR",
      "category": "politics",
      "severity": 3,
      "keywords": [
        "罢工",
        "抗议",
        "政治",
        "grève"
      ],
      "query": "法国 广告 罢工 抗议 政治 争议",
      "title": "罢工与抗议意象",
      "why": "法国罢工是真实社会冲突，拿来做营销比喻会被认为轻佻。",
      "fix": "不要用罢工、路障、警棍做创意；社会议题要严肃处理。",
      "headline": "Une pub joue avec l’image de la grève et choque",
      "headlineZh": "广告拿罢工意象开玩笑，引发反感",
      "lede": "Une campagne a transformé un blocage routier en gag publicitaire, ce que syndicats et internautes ont jugé méprisant.",
      "ledeZh": "一则宣传把道路封锁变成广告笑点，工会与网民认为这是轻蔑。",
      "comments": [
        {
          "stance": "anger",
          "name": "Antoine L.",
          "likes": 680,
          "text": "La grève, ce n'est pas un gag.",
          "zh": "罢工不是笑点。"
        },
        {
          "stance": "defend",
          "name": "Julie R.",
          "likes": 190,
          "text": "C'était de l'humour, pas une attaque.",
          "zh": "那是幽默，不是攻击。"
        },
        {
          "stance": "observe",
          "name": "Paul G.",
          "likes": 320,
          "text": "Il y a mille métaphores. Prenez-en une autre.",
          "zh": "比喻多得是，换一个。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "BR-10",
      "country": "BR",
      "category": "gesture",
      "severity": 1,
      "keywords": [
        "OK手势",
        "手势",
        "dedo"
      ],
      "query": "巴西 OK手势 竖中指 禁忌 广告",
      "title": "OK 手势的误读",
      "why": "在巴西，OK 手势常被读成竖中指，广告里出现会直接冒犯。",
      "fix": "避免用 OK 手势；用点头、竖大拇指替代。",
      "headline": "Gesto de “OK” vira ofensa sem querer",
      "headlineZh": "“OK” 手势无意中变成冒犯",
      "lede": "Um anúncio usou o gesto de OK para dizer “tudo certo”, mas no Brasil ele é frequentemente lido como insulto.",
      "ledeZh": "一则广告用 OK 手势表示“没问题”，但在巴西它常被读成侮辱。",
      "comments": [
        {
          "stance": "anger",
          "name": "Renata A.",
          "likes": 420,
          "text": "Esse gesto aqui é outra coisa.",
          "zh": "这个手势在这儿是另一个意思。"
        },
        {
          "stance": "defend",
          "name": "Felipe M.",
          "likes": 160,
          "text": "Foi mal, todo mundo sabe que não foi por mal.",
          "zh": "搞错了，大家都知道不是故意。"
        },
        {
          "stance": "observe",
          "name": "Juliana R.",
          "likes": 280,
          "text": "Usa joinha e ninguém confunde.",
          "zh": "用大拇指就没人误会。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "BR-11",
      "country": "BR",
      "category": "time",
      "severity": 2,
      "keywords": [
        "狂欢节",
        "Carnaval",
        "圣诞",
        "Natal"
      ],
      "query": "巴西 狂欢节 圣诞 营销 时间 争议",
      "title": "狂欢节与节日排期",
      "why": "狂欢节期间商务几乎停摆，催单或严肃促销会被当笑话。",
      "fix": "狂欢节前完成促销；节中做品牌氛围，不催单。",
      "headline": "Campanha séria no meio do Carnaval não funciona",
      "headlineZh": "狂欢节期间推严肃促销行不通",
      "lede": "Uma promoção de software corporativo tentou vender durante o Carnaval, quando a maioria dos escritórios está vazia.",
      "ledeZh": "一则企业软件促销在狂欢节期间投放，而此时大多数办公室都空了。",
      "comments": [
        {
          "stance": "anger",
          "name": "Camila S.",
          "likes": 300,
          "text": "Ninguém está trabalhando no Carnaval.",
          "zh": "狂欢节没人上班。"
        },
        {
          "stance": "defend",
          "name": "Rafael L.",
          "likes": 130,
          "text": "Foi programado por robô, provavelmente.",
          "zh": "大概是机器人排的。"
        },
        {
          "stance": "observe",
          "name": "Beatriz A.",
          "likes": 220,
          "text": "Deixa para depois da quarta-feira.",
          "zh": "等周三之后再说。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "US-10",
      "country": "US",
      "category": "gesture",
      "severity": 1,
      "keywords": [
        "指人",
        "拥抱",
        "personal space",
        "pointing"
      ],
      "query": "美国 广告 指人 拥抱 个人空间 争议",
      "title": "个人空间与指人",
      "why": "美国职场重视个人空间，广告里过度拥抱或直指对方会让人不适。",
      "fix": "用点头、挥手、侧身引导替代直指与强行拥抱。",
      "headline": "Ad’s Pointing Gesture Feels Too Aggressive",
      "headlineZh": "广告里的指人手势显得太有攻击性",
      "lede": "A workplace ad showed a manager pointing at an employee’s chest, which viewers said crossed a line even in a fictional office.",
      "ledeZh": "一则职场广告让经理指着员工胸口，观众表示即使在虚构办公室里也越界。",
      "comments": [
        {
          "stance": "anger",
          "name": "Megan Cole",
          "likes": 280,
          "text": "Pointing at someone's chest is a threat, not a joke.",
          "zh": "指人胸口是威胁，不是玩笑。"
        },
        {
          "stance": "defend",
          "name": "Tyler Brooks",
          "likes": 120,
          "text": "It was clearly exaggerated for comedy.",
          "zh": "明显是为了喜剧效果夸张。"
        },
        {
          "stance": "observe",
          "name": "Priya Shah",
          "likes": 200,
          "text": "Gesture toward the screen, not the person.",
          "zh": "指向屏幕，不指人。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "US-11",
      "country": "US",
      "category": "time",
      "severity": 1,
      "keywords": [
        "感恩节",
        "独立日",
        "Thanksgiving",
        "July 4"
      ],
      "query": "美国 广告 感恩节 独立日 营销 争议",
      "title": "感恩节与独立日排期",
      "why": "感恩节/独立日有家庭与纪念意义，过早促销或拿历史开玩笑会翻车。",
      "fix": "节日当天不催单；纪念日避免戏谑历史。",
      "headline": "Early Black Friday Ad Lands on Thanksgiving Morning",
      "headlineZh": "黑五广告在感恩节早上就上线",
      "lede": "A retailer pushed doorbuster deals on Thanksgiving morning, drawing criticism that staff and families lose the holiday.",
      "ledeZh": "一家零售商在感恩节早上就推送抢购，批评称员工与家庭因此失去节日。",
      "comments": [
        {
          "stance": "anger",
          "name": "Holly Grant",
          "likes": 340,
          "text": "Let people eat dinner first.",
          "zh": "让人先吃顿饭吧。"
        },
        {
          "stance": "defend",
          "name": "Matt Rowe",
          "likes": 130,
          "text": "Online deals don't close stores.",
          "zh": "线上促销又没关店。"
        },
        {
          "stance": "observe",
          "name": "Luis Ortega",
          "likes": 220,
          "text": "Start at midnight. Same revenue, less anger.",
          "zh": "零点再开始。收入一样，少挨骂。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "IN-10",
      "country": "IN",
      "category": "symbol",
      "severity": 2,
      "keywords": [
        "宗教符号",
        "神像",
        "swastika",
        "om"
      ],
      "query": "印度 广告 宗教符号 混用 争议",
      "title": "宗教符号混用",
      "why": "印度多宗教并存，把不同符号拼在一起或用作装饰会被认为不敬。",
      "fix": "不要用宗教符号做图案；节日版本分开做。",
      "headline": "Mixed Sacred Symbols in Packaging Draw Criticism",
      "headlineZh": "包装混用宗教符号招来批评",
      "lede": "A festive packaging design combined symbols from several faiths, and users said sacred signs are not a decorative set.",
      "ledeZh": "一款节日包装把多个信仰的符号拼在一起，用户表示神圣符号不是装饰套装。",
      "comments": [
        {
          "stance": "anger",
          "name": "Ananya Bose",
          "likes": 480,
          "text": "Pick one festival, one symbol. Or none.",
          "zh": "一个节日一个符号，或者都不用。"
        },
        {
          "stance": "defend",
          "name": "Rahul Sinha",
          "likes": 160,
          "text": "It was meant to include everyone.",
          "zh": "本意是包容所有人。"
        },
        {
          "stance": "observe",
          "name": "Meera Iyer",
          "likes": 260,
          "text": "Use flowers and lights. Nobody is offended.",
          "zh": "用花和灯，没人会被冒犯。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "IN-11",
      "country": "IN",
      "category": "child",
      "severity": 2,
      "keywords": [
        "儿童",
        "孩子",
        "child",
        "kids"
      ],
      "query": "印度 儿童 广告 代言 规定 争议",
      "title": "儿童出镜与购买呼吁",
      "why": "让孩子直接劝买，容易被认为把购买压力转嫁给未成年人。",
      "fix": "购买呼吁由成年人表达；儿童只出现在生活场景。",
      "headline": "Kids Asking Viewers to Buy Draws Concern",
      "headlineZh": "孩子劝观众购买引发担忧",
      "lede": "An ad featured children asking viewers to buy the product, prompting parents to ask why the call to action could not come from an adult.",
      "ledeZh": "一则广告让孩子劝观众购买，家长质问为什么不能由成年人说这句话。",
      "comments": [
        {
          "stance": "anger",
          "name": "Shreya Kapoor",
          "likes": 360,
          "text": "Adults sell. Kids live.",
          "zh": "大人卖货，孩子生活。"
        },
        {
          "stance": "defend",
          "name": "Nikhil Bhatt",
          "likes": 140,
          "text": "It is a family product, kids are in the family.",
          "zh": "家庭产品，孩子当然在。"
        },
        {
          "stance": "observe",
          "name": "Rina Das",
          "likes": 230,
          "text": "Parent says the line. Same warmth.",
          "zh": "让父母说那句话，同样温馨。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "NG-10",
      "country": "NG",
      "category": "gesture",
      "severity": 2,
      "keywords": [
        "左手",
        "递物",
        "left hand"
      ],
      "query": "尼日利亚 左手 递物 不礼貌",
      "title": "左手递物",
      "why": "尼日利亚许多社区用左手处理不洁事务，左手递钱、名片、食物会被认为失礼。",
      "fix": "统一用右手或双手；拍摄时检查。",
      "headline": "Left Hand Used to Hand Over a Gift, and Viewers Object",
      "headlineZh": "用左手递礼物，观众反对",
      "lede": "A promo showed a brand ambassador handing a gift with the left hand, which many viewers called disrespectful.",
      "ledeZh": "一则宣传让品牌大使左手递礼物，许多观众认为失礼。",
      "comments": [
        {
          "stance": "anger",
          "name": "Chinedu Okafor",
          "likes": 420,
          "text": "Left hand for a gift? No.",
          "zh": "左手递礼物？不行。"
        },
        {
          "stance": "defend",
          "name": "Aisha Bello",
          "likes": 150,
          "text": "She was holding bags in the other hand.",
          "zh": "她另一只手拿着袋子。"
        },
        {
          "stance": "observe",
          "name": "Tunde Adeyemi",
          "likes": 240,
          "text": "Use both hands. Problem gone.",
          "zh": "用双手，问题就没了。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "NG-11",
      "country": "NG",
      "category": "time",
      "severity": 2,
      "keywords": [
        "斋月",
        "复活节",
        "Ramadan",
        "Easter"
      ],
      "query": "尼日利亚 斋月 复活节 营销 时间",
      "title": "宗教节日排期",
      "why": "尼日利亚穆斯林与基督徒节日都重要，只做一方或排期错位会显得站队。",
      "fix": "两大节日分别做版本；节中不催单。",
      "headline": "Ramadan Campaign Runs Through Easter Weekend",
      "headlineZh": "斋月宣传撞上复活节周末",
      "lede": "A single festive campaign ran unchanged through both religious calendars, and users on both sides said it felt careless.",
      "ledeZh": "同一则节日宣传原样跑过两个宗教日历，两边用户都觉得敷衍。",
      "comments": [
        {
          "stance": "anger",
          "name": "Grace Okon",
          "likes": 320,
          "text": "Two calendars, two campaigns. Simple.",
          "zh": "两套日历，两版活动。很简单。"
        },
        {
          "stance": "defend",
          "name": "Samuel Ede",
          "likes": 140,
          "text": "The message was generic on purpose.",
          "zh": "信息本来就是通用的。"
        },
        {
          "stance": "observe",
          "name": "Fatima Bello",
          "likes": 220,
          "text": "One line changed per version would fix it.",
          "zh": "每版改一句就好了。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "PL-10",
      "country": "PL",
      "category": "gesture",
      "severity": 1,
      "keywords": [
        "握手",
        "贴面",
        "uścisk",
        "gest"
      ],
      "query": "波兰 商务 握手 礼仪 距离",
      "title": "握手与见面礼仪",
      "why": "波兰商务初次见面以握手为主，贸然贴面或拍肩会被认为越界。",
      "fix": "先握手，等对方主动再亲近。",
      "headline": "Zbyt poufałe powitanie w reklamie biurowej",
      "headlineZh": "职场广告里的见面礼过于亲昵",
      "lede": "W reklamie dwaj współpracownicy witają się jak starzy znajomi, choć w polskim biurze pierwszy kontakt zwykle pozostaje formalny.",
      "ledeZh": "广告里两位同事像老友一样打招呼，而在波兰职场初次接触通常保持正式。",
      "comments": [
        {
          "stance": "anger",
          "name": "Anna Kowalska",
          "likes": 240,
          "text": "Najpierw uścisk dłoni, nie przytulanie.",
          "zh": "先握手，不是拥抱。"
        },
        {
          "stance": "defend",
          "name": "Marek Nowak",
          "likes": 120,
          "text": "W młodym zespole to normalne.",
          "zh": "年轻团队里很正常。"
        },
        {
          "stance": "observe",
          "name": "Ewa Lis",
          "likes": 190,
          "text": "Formalnie na początku, potem zależy.",
          "zh": "一开始正式，之后再看。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "PL-11",
      "country": "PL",
      "category": "child",
      "severity": 2,
      "keywords": [
        "儿童",
        "孩子",
        "dzieci"
      ],
      "query": "波兰 广告 儿童 规定 争议",
      "title": "儿童出镜与购买呼吁",
      "why": "让孩子直接劝买，容易被认为把购买压力转嫁给未成年人。",
      "fix": "购买呼吁由成年人表达；儿童只出现在生活场景。",
      "headline": "Dzieci namawiają do zakupu — czy to w porządku?",
      "headlineZh": "孩子劝人购买——这样合适吗？",
      "lede": "Reklama, w której dzieci zachęcają dorosłych do kupna, wywołała pytania o granice wykorzystywania wizerunku najmłodszych.",
      "ledeZh": "一则让孩子鼓励大人购买的广告，引发对使用未成年人形象的边界讨论。",
      "comments": [
        {
          "stance": "anger",
          "name": "Magdalena Król",
          "likes": 300,
          "text": "Dziecko nie jest sprzedawcą.",
          "zh": "孩子不是销售员。"
        },
        {
          "stance": "defend",
          "name": "Rafał Mazur",
          "likes": 130,
          "text": "To produkt dla rodzin, więc są w kadrze.",
          "zh": "家庭产品，孩子在画面里。"
        },
        {
          "stance": "observe",
          "name": "Joanna Pawlak",
          "likes": 210,
          "text": "Rodzic mówi „kup”, dziecko się bawi.",
          "zh": "让家长说“买”，孩子继续玩。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "EG-10",
      "country": "EG",
      "category": "gesture",
      "severity": 2,
      "keywords": [
        "左手",
        "递物",
        "اليسرى"
      ],
      "query": "埃及 左手 递物 不礼貌 广告",
      "title": "左手递物",
      "why": "埃及用左手处理不洁事务，左手递食物、礼物会被认为失礼。",
      "fix": "统一用右手或双手；拍摄前确认。",
      "headline": "تقديم الهدية باليد اليسرى يثير استياءً",
      "headlineZh": "用左手递礼物引发不满",
      "lede": "ظهر في إعلان شخص يقدم هدية بيده اليسرى، وهو ما اعتبره كثيرون سلوكاً غير مهذب.",
      "ledeZh": "一则广告里有人用左手递礼物，许多人认为这不礼貌。",
      "comments": [
        {
          "stance": "anger",
          "name": "أحمد سامي",
          "likes": 380,
          "text": "اليسرى ليست لتقديم الهدايا.",
          "zh": "左手不是用来递礼物的。"
        },
        {
          "stance": "defend",
          "name": "منى حسن",
          "likes": 150,
          "text": "كانت تحمل شيئاً باليد الأخرى.",
          "zh": "她另一只手拿着东西。"
        },
        {
          "stance": "observe",
          "name": "كريم فؤاد",
          "likes": 240,
          "text": "باليدين يختفي الموضوع.",
          "zh": "用双手就没事了。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "EG-11",
      "country": "EG",
      "category": "symbol",
      "severity": 2,
      "keywords": [
        "宗教符号",
        "十字",
        "هلال"
      ],
      "query": "埃及 广告 宗教符号 混用 争议",
      "title": "宗教符号混用",
      "why": "埃及穆斯林与科普特基督徒并存，把宗教符号混用或当装饰会被认为不敬。",
      "fix": "不同节日分开做版本；不要用符号做花纹。",
      "headline": "خلط الرموز الدينية في تصميم يثير جدلاً",
      "headlineZh": "设计混用宗教符号引发争议",
      "lede": "استخدم تصميم تجاري رموزاً من ديانتين كزخرفة، فرأى معلقون أن الرموز المقدسة ليست عناصر تزيين.",
      "ledeZh": "一款商业设计把两种宗教符号当装饰，评论者认为神圣符号不是装饰元素。",
      "comments": [
        {
          "stance": "anger",
          "name": "ماريان فؤاد",
          "likes": 420,
          "text": "الرموز المقدسة ليست زخرفة.",
          "zh": "神圣符号不是装饰。"
        },
        {
          "stance": "defend",
          "name": "شريف عادل",
          "likes": 150,
          "text": "القصد كان الاحتفال بالجميع.",
          "zh": "本意是庆祝所有人。"
        },
        {
          "stance": "observe",
          "name": "ريم خالد",
          "likes": 240,
          "text": "زخرفة نباتية تكفي.",
          "zh": "用植物纹样就够了。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    }
  ]
  );

  /* ===== 缺口补丁二（剩余 25 个空白类目） ===== */
  RULES.push(...
[
    {
      "id": "ID-12",
      "country": "ID",
      "category": "symbol",
      "severity": 2,
      "keywords": [
        "国旗",
        "国徽",
        "merah putih"
      ],
      "query": "印尼 国旗 国徽 商品 广告 争议",
      "title": "国旗国徽的商品化",
      "why": "把国旗、国徽印在商品或赠品上，容易被认为不严肃，也可能不符合使用规范。",
      "fix": "不要直接用国旗国徽；需要本地元素时用抽象配色。",
      "headline": "Bendera Merah Putih di Tas Promosi Picu Kritik",
      "headlineZh": "促销袋上的红白国旗引发批评",
      "lede": "Tas promosi bermotif bendera merah putih menuai kritik, karena simbol negara dianggap tidak pantas dijadikan merchandise.",
      "ledeZh": "一款红白国旗图案的促销袋招来批评，认为国家象征不适合做成周边。",
      "comments": [
        {
          "stance": "anger",
          "name": "Hai Nguyen",
          "likes": 420,
          "text": "Bendera bukan motif tas.",
          "zh": "国旗不是包的花纹。"
        },
        {
          "stance": "defend",
          "name": "My Vo",
          "likes": 150,
          "text": "Niatnya cuma hadiah gratis.",
          "zh": "本意只是赠品。"
        },
        {
          "stance": "observe",
          "name": "Phuc Dang",
          "likes": 240,
          "text": "Pakai warna saja, tanpa bendera.",
          "zh": "只用配色，不用国旗。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "ID-13",
      "country": "ID",
      "category": "legal",
      "severity": 3,
      "keywords": [
        "halal",
        "清真认证",
        "认证",
        "label halal"
      ],
      "query": "印尼 广告 清真 认证 标注 违规",
      "title": "清真认证的标注",
      "why": "印尼对清真标注有明确要求，没有认证却标“halal”会被举报并引发信任危机。",
      "fix": "只有取得认证才标 halal；否则写清成分与适用人群。",
      "headline": "Produk Belum Bersertifikat Tapi Sudah Berlabel Halal",
      "headlineZh": "产品未认证却已标“清真”",
      "lede": "Sebuah produk mencantumkan label halal padahal sertifikatnya belum keluar, dan warganet mempertanyakan pengawasannya.",
      "ledeZh": "一款产品在认证尚未取得时就标注清真，网民质疑监管。",
      "comments": [
        {
          "stance": "anger",
          "name": "Siti Rahmawati",
          "likes": 880,
          "text": "Jangan main-main dengan label halal.",
          "zh": "别拿清真标签开玩笑。"
        },
        {
          "stance": "defend",
          "name": "Budi Santoso",
          "likes": 190,
          "text": "Mungkin prosesnya sedang berjalan.",
          "zh": "可能认证正在办。"
        },
        {
          "stance": "observe",
          "name": "Rina Kusuma",
          "likes": 360,
          "text": "Tunggu sertifikat keluar, baru pasang label.",
          "zh": "等证下来再贴标签。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "SA-11",
      "country": "SA",
      "category": "child",
      "severity": 2,
      "keywords": [
        "儿童",
        "孩子",
        "children",
        "kids"
      ],
      "query": "沙特 广告 儿童 代言 家庭 争议",
      "title": "儿童出镜与购买呼吁",
      "why": "让孩子直接劝买，容易被认为把购买压力转嫁给未成年人。",
      "fix": "购买呼吁由成年人表达；儿童只出现在家庭生活场景。",
      "headline": "Children Asking Viewers to Buy Draws Concern",
      "headlineZh": "孩子劝观众购买引发担忧",
      "lede": "A family campaign featured children asking viewers to buy the product, and parents said the call to action should come from an adult.",
      "ledeZh": "一则家庭宣传让孩子劝观众购买，家长表示购买呼吁应由成年人说。",
      "comments": [
        {
          "stance": "anger",
          "name": "Mariam S.",
          "likes": 340,
          "text": "Let adults sell. Kids should be kids.",
          "zh": "让大人卖货，孩子当孩子。"
        },
        {
          "stance": "defend",
          "name": "Khalid A.",
          "likes": 140,
          "text": "It is a family product. Families include children.",
          "zh": "家庭产品，当然有孩子。"
        },
        {
          "stance": "observe",
          "name": "Hessa R.",
          "likes": 240,
          "text": "Parent says the line. Same scene, no issue.",
          "zh": "让父母说那句，同样场景没问题。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "SA-12",
      "country": "SA",
      "category": "legal",
      "severity": 2,
      "keywords": [
        "第一",
        "最好",
        "No.1",
        "الأول"
      ],
      "query": "沙特 广告 绝对化 比较 依据 争议",
      "title": "绝对化与比较宣称",
      "why": "没有依据的“第一/最好”容易被消费者与监管同时质疑。",
      "fix": "标注来源与范围；不能证明就改成功能描述。",
      "headline": "“No.1” Claim Without Evidence Raises Questions",
      "headlineZh": "无依据的“第一”引来质疑",
      "lede": "An advertisement calling the brand number one in its category, without naming a source, has prompted questions from shoppers.",
      "ledeZh": "一则称品牌为同类第一却未注明来源的广告，引来消费者质疑。",
      "comments": [
        {
          "stance": "anger",
          "name": "Noura A.",
          "likes": 300,
          "text": "Number one according to which list?",
          "zh": "第一是哪份榜单？"
        },
        {
          "stance": "defend",
          "name": "Salem A.",
          "likes": 130,
          "text": "The ranking exists, it is just not printed.",
          "zh": "排名是有的，只是没印。"
        },
        {
          "stance": "observe",
          "name": "Reem A.",
          "likes": 210,
          "text": "Add one line of source. Done.",
          "zh": "加一行来源就完事。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "DE-10",
      "country": "DE",
      "category": "religion",
      "severity": 2,
      "keywords": [
        "宗教",
        "教堂",
        "十字架",
        "Kirche"
      ],
      "query": "德国 广告 宗教 教堂 符号 争议",
      "title": "宗教符号的商业化",
      "why": "德国社会对宗教符号的商业使用敏感，拿教堂、十字架做装饰容易被认为不敬。",
      "fix": "不要用宗教建筑或符号作卖点；节日广告用中性冬景。",
      "headline": "Kirchenmotiv als Werbedeko sorgt für Kritik",
      "headlineZh": "把教堂当广告装饰引来批评",
      "lede": "Ein Möbelprospekt zeigte eine Kirche als Kulisse für Sofas, was Leser als respektlos gegenüber dem Gotteshaus empfanden.",
      "ledeZh": "一份家具宣传册把教堂当沙发背景，读者认为这是对宗教场所的不敬。",
      "comments": [
        {
          "stance": "anger",
          "name": "Katrin Vogel",
          "likes": 320,
          "text": "Eine Kirche ist kein Möbelhaus.",
          "zh": "教堂不是家具店。"
        },
        {
          "stance": "defend",
          "name": "Jonas Berger",
          "likes": 140,
          "text": "Es war eine schöne Kulisse, keine Aussage.",
          "zh": "只是好看的背景，不是表态。"
        },
        {
          "stance": "observe",
          "name": "Sabine Krüger",
          "likes": 220,
          "text": "Nehmt eine Scheune. Sieht genauso gut aus.",
          "zh": "用谷仓，效果一样好。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "VN-12",
      "country": "VN",
      "category": "gesture",
      "severity": 2,
      "keywords": [
        "指人",
        "食指",
        "pointing"
      ],
      "query": "越南 用手指人 不礼貌 广告",
      "title": "用手指人",
      "why": "越南用食指直指对方会被认为不礼貌，广告里指向镜头尤其明显。",
      "fix": "用张开手掌或视线引导，不用手指戳向观众。",
      "headline": "Pointing Finger in Ad Reads as Rude",
      "headlineZh": "广告里的指人手势显得无礼",
      "lede": "A model points directly at the camera with one finger, a gesture many Vietnamese viewers read as impolite.",
      "ledeZh": "模特用食指直指镜头，许多越南观众认为这不礼貌。",
      "comments": [
        {
          "stance": "anger",
          "name": "Lan Pham",
          "likes": 320,
          "text": "Do not point at people.",
          "zh": "别拿手指指人。"
        },
        {
          "stance": "defend",
          "name": "Tuan Le",
          "likes": 130,
          "text": "It is just a way to get attention.",
          "zh": "只是吸引注意。"
        },
        {
          "stance": "observe",
          "name": "Ngoc Tran",
          "likes": 220,
          "text": "Open hand, same effect.",
          "zh": "张开手掌，效果一样。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "VN-13",
      "country": "VN",
      "category": "child",
      "severity": 2,
      "keywords": [
        "儿童",
        "孩子",
        "trẻ em"
      ],
      "query": "越南 广告 儿童 代言 规定 争议",
      "title": "儿童出镜与购买呼吁",
      "why": "让孩子直接劝买，容易被认为把购买压力转嫁给未成年人。",
      "fix": "购买呼吁由成年人表达；儿童只出现在生活场景。",
      "headline": "Children in Ad Ask Viewers to Buy",
      "headlineZh": "广告里的孩子劝观众购买",
      "lede": "A snack campaign showed children urging viewers to buy, prompting parents to question the use of minors in sales messages.",
      "ledeZh": "一则零食宣传让孩子劝观众购买，家长质疑在销售信息中使用未成年人。",
      "comments": [
        {
          "stance": "anger",
          "name": "Thuy Bui",
          "likes": 300,
          "text": "Kids are not salespeople.",
          "zh": "孩子不是销售员。"
        },
        {
          "stance": "defend",
          "name": "Khoa Do",
          "likes": 120,
          "text": "It is a kids' product, so kids appear.",
          "zh": "儿童产品，孩子出镜正常。"
        },
        {
          "stance": "observe",
          "name": "Linh Ho",
          "likes": 210,
          "text": "Parents say the line, kids just eat.",
          "zh": "父母说那句，孩子只管吃。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "TH-12",
      "country": "TH",
      "category": "child",
      "severity": 2,
      "keywords": [
        "儿童",
        "孩子",
        "เด็ก"
      ],
      "query": "泰国 广告 儿童 代言 规定 争议",
      "title": "儿童出镜与购买呼吁",
      "why": "让孩子直接劝买，容易被认为把购买压力转嫁给未成年人。",
      "fix": "购买呼吁由成年人表达；儿童只出现在生活场景。",
      "headline": "Kids in Ad Ask Viewers to Buy, Parents Push Back",
      "headlineZh": "孩子劝买，家长反对",
      "lede": "A school-supply promotion featured children telling viewers to buy now, and parents said the pressure should not come from kids.",
      "ledeZh": "一则学习用品促销让孩子叫观众“现在就买”，家长表示压力不该由孩子来给。",
      "comments": [
        {
          "stance": "anger",
          "name": "Nok Srisuk",
          "likes": 320,
          "text": "Do not use kids to sell things.",
          "zh": "别用孩子卖东西。"
        },
        {
          "stance": "defend",
          "name": "Pong Chai",
          "likes": 130,
          "text": "They are the ones using the product.",
          "zh": "他们才是用产品的人。"
        },
        {
          "stance": "observe",
          "name": "Kanya P.",
          "likes": 220,
          "text": "Teacher or parent says it. Same ad.",
          "zh": "让老师或家长说，同一条广告。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "JP-12",
      "country": "JP",
      "category": "modesty",
      "severity": 2,
      "keywords": [
        "泳装",
        "暴露",
        "水着"
      ],
      "query": "日本 广告 泳装 暴露 女性 争议",
      "title": "泳装与暴露画面",
      "why": "日本大众广告里过度暴露的泳装画面，容易让家庭消费者不适。",
      "fix": "泳装只放在明确渠道；家庭向物料改拍面料与版型。",
      "headline": "水着の広告表現に「家族では見づらい」の声",
      "headlineZh": "泳装广告被指“家庭场合不便观看”",
      "lede": "商業施設の広告に水着姿のモデルが大きく使われ、家族連れの客から「場に合わない」との声が出た。",
      "ledeZh": "商场广告大幅使用泳装模特，带孩子的顾客表示“不合场合”。",
      "comments": [
        {
          "stance": "anger",
          "name": "山本 修",
          "likes": 300,
          "text": "家族で歩く場所の広告じゃない。",
          "zh": "这不是家庭场所该有的广告。"
        },
        {
          "stance": "defend",
          "name": "小林 由",
          "likes": 150,
          "text": "水着の商品だから仕方ない。",
          "zh": "泳装产品，难免。"
        },
        {
          "stance": "observe",
          "name": "高橋 直",
          "likes": 220,
          "text": "生地とシルエットを見せれば十分。",
          "zh": "展示面料和剪裁就够了。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "JP-13",
      "country": "JP",
      "category": "child",
      "severity": 2,
      "keywords": [
        "儿童",
        "孩子",
        "子ども"
      ],
      "query": "日本 广告 儿童 代言 规定 争议",
      "title": "儿童出镜与购买呼吁",
      "why": "让孩子直接劝买，容易被认为把购买压力转嫁给未成年人。",
      "fix": "购买呼吁由成年人表达；儿童只出现在生活场景。",
      "headline": "子どもが「買って」と言う広告に違和感",
      "headlineZh": "孩子说“买吧”的广告引发不适",
      "lede": "子どもが視聴者に購入を促す広告に対し、子どもに購買圧をかけているとの指摘が出ている。",
      "ledeZh": "一则让孩子催促观众购买的广告，被指把购买压力加在孩子身上。",
      "comments": [
        {
          "stance": "anger",
          "name": "佐藤 健",
          "likes": 320,
          "text": "子どもに売り子をさせるな。",
          "zh": "别让孩子当销售。"
        },
        {
          "stance": "defend",
          "name": "鈴木 彩",
          "likes": 130,
          "text": "家族の日常を描いただけ。",
          "zh": "只是拍家庭日常。"
        },
        {
          "stance": "observe",
          "name": "田中 誠",
          "likes": 220,
          "text": "親が「買おう」と言えば済む。",
          "zh": "让父母说“买吧”就行。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "KR-12",
      "country": "KR",
      "category": "modesty",
      "severity": 2,
      "keywords": [
        "泳装",
        "暴露",
        "수영복"
      ],
      "query": "韩国 广告 泳装 暴露 女性 争议",
      "title": "泳装与暴露画面",
      "why": "大众广告里的暴露画面，容易让家庭消费者不适。",
      "fix": "泳装只放在明确渠道；家庭向物料改拍面料与版型。",
      "headline": "가족 매장에 수영복 광고, 불편하다는 반응",
      "headlineZh": "家庭商场里的泳装广告，让人不适",
      "lede": "가족 단위 고객이 많은 매장에 수영복 화보가 크게 걸리면서, 일부 고객이 불편하다는 의견을 냈다.",
      "ledeZh": "家庭客群较多的商场大幅挂出泳装大片，部分顾客表示不适。",
      "comments": [
        {
          "stance": "anger",
          "name": "김도현",
          "likes": 280,
          "text": "가족 데리고 다니는 곳에 왜 저런 광고를.",
          "zh": "带孩子来的地方为什么挂这种广告。"
        },
        {
          "stance": "defend",
          "name": "이서연",
          "likes": 130,
          "text": "수영복 브랜드니까 당연한 것 아닌가.",
          "zh": "泳装品牌，不是正常吗。"
        },
        {
          "stance": "observe",
          "name": "박준호",
          "likes": 200,
          "text": "소재와 핏을 보여주면 충분하다.",
          "zh": "展示面料和版型就够了。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "AE-12",
      "country": "AE",
      "category": "child",
      "severity": 2,
      "keywords": [
        "儿童",
        "孩子",
        "children"
      ],
      "query": "阿联酋 广告 儿童 代言 家庭 争议",
      "title": "儿童出镜与购买呼吁",
      "why": "让孩子直接劝买，容易被认为把购买压力转嫁给未成年人。",
      "fix": "购买呼吁由成年人表达；儿童只出现在家庭生活场景。",
      "headline": "Children Asking Viewers to Buy Raises Concern",
      "headlineZh": "孩子劝观众购买引发担忧",
      "lede": "A family campaign had children urging viewers to buy, and parents said the sales message should come from adults.",
      "ledeZh": "一则家庭宣传让孩子催促观众购买，家长表示销售信息应由成年人说。",
      "comments": [
        {
          "stance": "anger",
          "name": "Ahmed Al Mansoori",
          "likes": 320,
          "text": "Let adults do the selling.",
          "zh": "让大人卖货。"
        },
        {
          "stance": "defend",
          "name": "Layla Hassan",
          "likes": 130,
          "text": "It is a family product, kids are in the family.",
          "zh": "家庭产品，孩子在家庭里。"
        },
        {
          "stance": "observe",
          "name": "Omar Suwaidi",
          "likes": 220,
          "text": "Parent says it. Same warmth.",
          "zh": "让父母说，同样温馨。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "FR-12",
      "country": "FR",
      "category": "symbol",
      "severity": 2,
      "keywords": [
        "国旗",
        "drapeau",
        "bleu blanc rouge"
      ],
      "query": "法国 广告 国旗 图案 商品 争议",
      "title": "国旗图案的商品化",
      "why": "把三色旗印在商品或赠品上，容易被认为不严肃。",
      "fix": "不要直接使用国旗；需要本地元素时用抽象配色。",
      "headline": "Le drapeau imprimé sur un tote bag fait débat",
      "headlineZh": "帆布袋印国旗引发争议",
      "lede": "Un sac offert en promotion reprend les trois couleurs du drapeau, et certains internautes y voient un usage peu respectueux.",
      "ledeZh": "一款促销赠送的帆布袋使用国旗三色，部分网民认为不够尊重。",
      "comments": [
        {
          "stance": "anger",
          "name": "Camille R.",
          "likes": 280,
          "text": "Le drapeau n'est pas un motif de sac.",
          "zh": "国旗不是包的花纹。"
        },
        {
          "stance": "defend",
          "name": "Julien M.",
          "likes": 130,
          "text": "C'était un clin d'œil, pas un symbole officiel.",
          "zh": "只是致敬，不是官方符号。"
        },
        {
          "stance": "observe",
          "name": "Sophie L.",
          "likes": 200,
          "text": "Les couleurs suffisent, sans le drapeau.",
          "zh": "用配色就够，别用整面旗。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "FR-13",
      "country": "FR",
      "category": "time",
      "severity": 2,
      "keywords": [
        "八月",
        "假期",
        "dimanche",
        "août"
      ],
      "query": "法国 八月 假期 周日 营销 时间",
      "title": "八月假期与周日",
      "why": "法国八月大量公司休假，周日多数商店关门；此时推 B2B 或到店活动会被认为不懂节奏。",
      "fix": "重要 B2B 活动避开八月；到店促销避开周日。",
      "headline": "Une campagne B2B lancée en plein août",
      "headlineZh": "B2B 活动在八月上线",
      "lede": "Une entreprise a programmé son lancement B2B au 15 août, quand la plupart des interlocuteurs sont en congés.",
      "ledeZh": "一家企业把 B2B 发布安排在 8 月 15 日，而多数对接人正在休假。",
      "comments": [
        {
          "stance": "anger",
          "name": "Antoine L.",
          "likes": 240,
          "text": "Personne ne lit ses mails en août.",
          "zh": "八月没人看邮件。"
        },
        {
          "stance": "defend",
          "name": "Julie R.",
          "likes": 120,
          "text": "Le calendrier était décidé en janvier.",
          "zh": "日历一月就定了。"
        },
        {
          "stance": "observe",
          "name": "Paul G.",
          "likes": 190,
          "text": "Décalez à septembre, même budget.",
          "zh": "挪到九月，同样预算。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "BR-12",
      "country": "BR",
      "category": "politics",
      "severity": 3,
      "keywords": [
        "选举",
        "政治",
        "política",
        "eleição"
      ],
      "query": "巴西 广告 选举 政治 符号 争议",
      "title": "选举与政治符号",
      "why": "巴西选举极化，商业物料借用竞选色或口号会被读成站队。",
      "fix": "不要用竞选色、口号、候选人元素；需要本地色时用中性配色。",
      "headline": "Cores de campanha em anúncio geram desconfiança",
      "headlineZh": "广告用竞选配色引发猜疑",
      "lede": "Uma marca usou combinação de cores e slogan parecidos com uma campanha eleitoral, e consumidores suspeitaram de posicionamento oculto.",
      "ledeZh": "某品牌使用与竞选相似的颜色和口号，消费者怀疑其隐藏立场。",
      "comments": [
        {
          "stance": "anger",
          "name": "Renata A.",
          "likes": 640,
          "text": "Não tragam política para a loja.",
          "zh": "别把政治带进商店。"
        },
        {
          "stance": "defend",
          "name": "Felipe M.",
          "likes": 180,
          "text": "As cores são só cores.",
          "zh": "颜色只是颜色。"
        },
        {
          "stance": "observe",
          "name": "Juliana R.",
          "likes": 300,
          "text": "Troca uma cor e o problema some.",
          "zh": "换一个颜色问题就没了。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "BR-13",
      "country": "BR",
      "category": "symbol",
      "severity": 2,
      "keywords": [
        "国旗",
        "bandeira",
        "símbolo"
      ],
      "query": "巴西 广告 国旗 图案 商品 争议",
      "title": "国旗图案的商品化",
      "why": "把国旗印在商品或赠品上，容易被认为不严肃，也可能违反使用规范。",
      "fix": "不要直接使用国旗；需要本地元素时用抽象配色。",
      "headline": "Bandeira do Brasil estampada em brinde gera críticas",
      "headlineZh": "赠品印国旗招来批评",
      "lede": "Um brinde promocional com a bandeira nacional foi criticado por transformar um símbolo oficial em item de merchandising.",
      "ledeZh": "一款印有国旗的促销赠品被批把国家象征变成周边商品。",
      "comments": [
        {
          "stance": "anger",
          "name": "Camila S.",
          "likes": 360,
          "text": "Bandeira não é brinde.",
          "zh": "国旗不是赠品。"
        },
        {
          "stance": "defend",
          "name": "Rafael L.",
          "likes": 140,
          "text": "Foi feito com carinho, não por desrespeito.",
          "zh": "是出于好意，不是不敬。"
        },
        {
          "stance": "observe",
          "name": "Beatriz A.",
          "likes": 240,
          "text": "Usa as cores, deixa a bandeira.",
          "zh": "用配色，别用整面旗。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "BR-14",
      "country": "BR",
      "category": "language",
      "severity": 2,
      "keywords": [
        "英语",
        "英语广告",
        "português",
        "English"
      ],
      "query": "巴西 广告 英语 葡萄牙语 拼写 争议",
      "title": "语言与拼写",
      "why": "面向巴西消费者的广告全用英语，或葡语拼写错误，会被认为不重视本地。",
      "fix": "主文案用葡语，外语口号附葡语说明；请母语者校对。",
      "headline": "Anúncio só em inglês irrita consumidores brasileiros",
      "headlineZh": "纯英文广告惹恼巴西消费者",
      "lede": "Uma campanha foi publicada apenas em inglês, e consumidores perguntaram por que o mercado brasileiro ficou de fora.",
      "ledeZh": "一则宣传只用英文发布，消费者质问为何把巴西市场排除在外。",
      "comments": [
        {
          "stance": "anger",
          "name": "Patrícia L.",
          "likes": 320,
          "text": "Aqui se fala português.",
          "zh": "这里说葡语。"
        },
        {
          "stance": "defend",
          "name": "Roger S.",
          "likes": 140,
          "text": "O slogan é global, o resto traduz.",
          "zh": "口号是全球的，其余有翻译。"
        },
        {
          "stance": "observe",
          "name": "Marina D.",
          "likes": 220,
          "text": "Uma linha em português resolve.",
          "zh": "加一行葡语就解决。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "US-12",
      "country": "US",
      "category": "modesty",
      "severity": 2,
      "keywords": [
        "泳装",
        "暴露",
        "bikini",
        "swimwear"
      ],
      "query": "美国 广告 泳装 暴露 女性 争议",
      "title": "泳装与性别化画面",
      "why": "大众广告里过度性化的泳装画面，容易引发家长与女性消费者反弹。",
      "fix": "泳装只放在明确渠道；家庭向物料改拍版型与场景。",
      "headline": "Swimwear Ad in a Family Setting Draws Complaints",
      "headlineZh": "家庭场景里的泳装广告招来投诉",
      "lede": "A back-to-school campaign used swimwear imagery in a family retail setting, and parents said the visuals did not fit the audience.",
      "ledeZh": "一则开学季宣传在家庭零售场景使用泳装画面，家长认为视觉与受众不符。",
      "comments": [
        {
          "stance": "anger",
          "name": "Megan Cole",
          "likes": 300,
          "text": "This is a family store, not a beach club.",
          "zh": "这是家庭商店，不是海滩俱乐部。"
        },
        {
          "stance": "defend",
          "name": "Tyler Brooks",
          "likes": 130,
          "text": "It is a swimwear line. That is the product.",
          "zh": "这是泳装线，产品如此。"
        },
        {
          "stance": "observe",
          "name": "Priya Shah",
          "likes": 220,
          "text": "Show the fit and fabric. Same sale.",
          "zh": "拍版型和面料，同样促销。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "US-13",
      "country": "US",
      "category": "symbol",
      "severity": 3,
      "keywords": [
        "国旗",
        "邦联旗",
        "confederate",
        "flag"
      ],
      "query": "美国 广告 国旗 邦联旗 符号 争议",
      "title": "国旗与争议符号",
      "why": "美国国旗与邦联旗都高度政治化，商品化或误用会立刻引爆。",
      "fix": "不要用国旗、邦联旗或州旗做图案；需要本地元素时用抽象配色。",
      "headline": "Flag Print on Merchandise Sparks Backlash",
      "headlineZh": "商品印国旗引发反弹",
      "lede": "A promotional shirt featuring a flag design drew criticism, with users saying national and regional symbols are not decorative patterns.",
      "ledeZh": "一款印有旗帜图案的促销 T 恤招来批评，用户表示国家与地区符号不是装饰花纹。",
      "comments": [
        {
          "stance": "anger",
          "name": "Dana Whitfield",
          "likes": 420,
          "text": "That flag is not a logo.",
          "zh": "那面旗不是 logo。"
        },
        {
          "stance": "defend",
          "name": "Chris Berman",
          "likes": 160,
          "text": "It was meant as a patriotic design.",
          "zh": "本意是爱国设计。"
        },
        {
          "stance": "observe",
          "name": "Alicia Gomez",
          "likes": 260,
          "text": "Use the colours. Leave the flag alone.",
          "zh": "用配色，别碰旗子。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "US-14",
      "country": "US",
      "category": "language",
      "severity": 2,
      "keywords": [
        "英语",
        "English only",
        "Spanish",
        "bilingual"
      ],
      "query": "美国 广告 语言 英语 西语 争议",
      "title": "语言与“English only”",
      "why": "美国语言多元，“English only”式表达容易被认为排外；只做英语也会漏掉西语市场。",
      "fix": "主文案英语，关键市场提供西语版本；避免“只会英语才正宗”的暗示。",
      "headline": "“English Only” Messaging in Ad Draws Criticism",
      "headlineZh": "广告里的“只说英语”信息招来批评",
      "lede": "A campaign implied that customers should speak only English, which many viewers called exclusionary in a multilingual market.",
      "ledeZh": "一则宣传暗示顾客应只说英语，许多观众认为这在多语言市场里是排外。",
      "comments": [
        {
          "stance": "anger",
          "name": "Sofia Reyes",
          "likes": 380,
          "text": "Millions of customers speak Spanish.",
          "zh": "数百万顾客说西语。"
        },
        {
          "stance": "defend",
          "name": "Ben Carter",
          "likes": 150,
          "text": "It was about the slogan, not the customers.",
          "zh": "那是讲口号，不是讲顾客。"
        },
        {
          "stance": "observe",
          "name": "Amir Khan",
          "likes": 240,
          "text": "Two language versions. Same campaign.",
          "zh": "做两个语言版本，同一活动。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "IN-12",
      "country": "IN",
      "category": "language",
      "severity": 2,
      "keywords": [
        "英语",
        "印地语",
        "Hindi",
        "language"
      ],
      "query": "印度 广告 语言 英语 印地语 争议",
      "title": "语言选择与地域",
      "why": "印度语言多元，只用印地语做全国campaign 会激怒非印地语地区。",
      "fix": "全国campaign 用英语 + 地方语言版本；不要默认印地语等于印度。",
      "headline": "Hindi-Only Campaign Alienates Southern Markets",
      "headlineZh": "只用印地语的campaign疏远南部市场",
      "lede": "A national campaign ran only in Hindi, and users from non-Hindi-speaking states asked why their languages were left out.",
      "ledeZh": "一则全国活动只用印地语，非印地语邦的用户质问为何没有他们的语言。",
      "comments": [
        {
          "stance": "anger",
          "name": "Deepa Kulkarni",
          "likes": 460,
          "text": "India is not just Hindi.",
          "zh": "印度不只有印地语。"
        },
        {
          "stance": "defend",
          "name": "Aditya Menon",
          "likes": 160,
          "text": "It was a regional campaign, not national.",
          "zh": "那是区域活动，不是全国。"
        },
        {
          "stance": "observe",
          "name": "Meera Iyer",
          "likes": 300,
          "text": "English plus four languages. Not hard.",
          "zh": "英语加四种语言，不难。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "NG-12",
      "country": "NG",
      "category": "symbol",
      "severity": 2,
      "keywords": [
        "国旗",
        "族裔符号",
        "flag",
        "symbol"
      ],
      "query": "尼日利亚 广告 国旗 族裔 符号 争议",
      "title": "国旗与族裔符号",
      "why": "尼日利亚族裔与地域敏感，商业物料使用族裔符号或国旗容易被读成站队。",
      "fix": "不要用族裔符号、州旗；需要本地元素时用抽象配色。",
      "headline": "Ethnic Symbol in Campaign Sparks Concern",
      "headlineZh": "宣传里的族裔符号引发担忧",
      "lede": "A campaign used a pattern associated with one ethnic group as a national motif, and users said it did not represent the country.",
      "ledeZh": "一则宣传把某一族群的图案当作全国符号，用户表示它不代表整个国家。",
      "comments": [
        {
          "stance": "anger",
          "name": "Chinedu Okafor",
          "likes": 360,
          "text": "One pattern is not Nigeria.",
          "zh": "一个图案不代表尼日利亚。"
        },
        {
          "stance": "defend",
          "name": "Aisha Bello",
          "likes": 140,
          "text": "It was chosen for the colours, not the group.",
          "zh": "选它是因为颜色，不是族群。"
        },
        {
          "stance": "observe",
          "name": "Tunde Adeyemi",
          "likes": 240,
          "text": "Use a neutral pattern. Everyone is included.",
          "zh": "用中性图案，所有人都被包含。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "NG-13",
      "country": "NG",
      "category": "language",
      "severity": 2,
      "keywords": [
        "英语",
        "皮钦语",
        "pidgin",
        "language"
      ],
      "query": "尼日利亚 广告 语言 英语 皮钦语 争议",
      "title": "英语、皮钦语与族裔语言",
      "why": "尼日利亚英语、皮钦语与各族语言并存，用错语域会被认为不尊重或装腔。",
      "fix": "全国campaign 用清晰英语；皮钦语只在明确年轻/本地渠道使用。",
      "headline": "Pidgin Copy in a Premium Ad Feels Forced",
      "headlineZh": "高端广告用皮钦语显得生硬",
      "lede": "A luxury brand used Pidgin slang to sound local, and readers said the tone felt forced and slightly mocking.",
      "ledeZh": "某奢侈品牌用皮钦语俚语装本地，读者觉得语气生硬、甚至有点嘲弄。",
      "comments": [
        {
          "stance": "anger",
          "name": "Grace Okon",
          "likes": 300,
          "text": "Do not mimic how we talk.",
          "zh": "别模仿我们说话。"
        },
        {
          "stance": "defend",
          "name": "Samuel Ede",
          "likes": 130,
          "text": "They tried to be friendly, at least.",
          "zh": "至少想显得亲切。"
        },
        {
          "stance": "observe",
          "name": "Fatima Bello",
          "likes": 220,
          "text": "Plain English would have been fine.",
          "zh": "好好说英语就行。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "PL-12",
      "country": "PL",
      "category": "time",
      "severity": 2,
      "keywords": [
        "周日",
        "节假日",
        "niedziela",
        "święta"
      ],
      "query": "波兰 广告 周日 营业 节假日 争议",
      "title": "周日与节假日营业",
      "why": "波兰多数周日商店不营业，促销活动若安排周日到店会被认为不切实际。",
      "fix": "到店活动避开周日；用线上或周六。",
      "headline": "Promocja „tylko w niedzielę” w kraju, gdzie sklepy są zamknięte",
      "headlineZh": "在商店周日不营业的国家推“仅限周日”",
      "lede": "Kampania zapraszała klientów do sklepu w niedzielę, choć w Polsce większość placówek jest wtedy zamknięta.",
      "ledeZh": "一则宣传邀请顾客周日到店，但在波兰多数门店周日不营业。",
      "comments": [
        {
          "stance": "anger",
          "name": "Anna Kowalska",
          "likes": 260,
          "text": "W niedzielę sklepy są zamknięte.",
          "zh": "周日商店关门。"
        },
        {
          "stance": "defend",
          "name": "Marek Nowak",
          "likes": 120,
          "text": "Może chodziło o sklep online.",
          "zh": "可能指的是网店。"
        },
        {
          "stance": "observe",
          "name": "Ewa Lis",
          "likes": 200,
          "text": "Napisz „w sobotę” i problem znika.",
          "zh": "改成“周六”就没事。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    },
    {
      "id": "EG-12",
      "country": "EG",
      "category": "language",
      "severity": 2,
      "keywords": [
        "英语",
        "方言",
        "عربية",
        "English"
      ],
      "query": "埃及 广告 语言 阿语 方言 英语 争议",
      "title": "阿语方言与英语使用",
      "why": "埃及广告通常用埃及方言或标准阿语，全用英语或生硬标准语会被认为不接地气。",
      "fix": "主文案用埃及方言；英语只作辅助并附阿语。",
      "headline": "إعلان بالإنجليزية فقط يثير استغراب المستهلكين",
      "headlineZh": "纯英文广告让消费者不解",
      "lede": "نشرت حملة إعلانها بالإنجليزية فقط، فتساءل مستهلكون عن سبب استبعاد اللغة التي يتحدثونها يومياً.",
      "ledeZh": "一则宣传只用英文发布，消费者质问为何排除他们日常使用的语言。",
      "comments": [
        {
          "stance": "anger",
          "name": "هالة سعيد",
          "likes": 300,
          "text": "نتكلم عربي هنا.",
          "zh": "我们这儿说阿语。"
        },
        {
          "stance": "defend",
          "name": "طارق جمال",
          "likes": 130,
          "text": "الشعار بالإنجليزية، والباقي مترجم.",
          "zh": "口号英文，其余有翻译。"
        },
        {
          "stance": "observe",
          "name": "دينا رشدي",
          "likes": 220,
          "text": "سطر بالمصري يكفي.",
          "zh": "加一句埃及方言就够了。"
        }
      ],
      "source": {
        "label": "编辑整理",
        "url": ""
      }
    }
  ]
  );

  global.FP_COUNTRIES = COUNTRIES;
  global.FP_RULES = RULES;
})(window);
