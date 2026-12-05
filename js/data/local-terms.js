/* 头版 FrontPage · 当地语言关键词
 *
 * 规则里的 keywords 以中文为主（出海团队通常写中文文案）。
 * 这份文件补上"当地语言写法"，让同一句话用英文/日文/德文/葡语/阿语输入也能命中。
 *
 * 结构：国家代码 → [{ ruleId, terms: [...] }]
 */
(function (global) {
  "use strict";

  global.FP_LOCAL_TERMS = {
    US: [
      { ruleId: "US-01", terms: ["#1", "best seller", "guaranteed", "number one"] },
      { ruleId: "US-02", terms: ["influencer", "sponsored", "paid partnership", "#ad"] },
      { ruleId: "US-03", terms: ["kids", "children", "toy", "minors"] },
      { ruleId: "US-04", terms: ["competitor", "better than", "compared to", "rival"] },
      { ruleId: "US-05", terms: ["free trial", "hidden fee", "auto-renew", "subscription"] },
      { ruleId: "US-06", terms: ["Christmas", "religious", "Jesus", "holiday ad"] },
    ],
    IN: [
      { ruleId: "IN-01", terms: ["map", "border", "Kashmir", "territory"] },
      { ruleId: "IN-02", terms: ["beef", "cow", "hamburger"] },
      { ruleId: "IN-03", terms: ["best", "number one", "No.1", "cheapest"] },
      { ruleId: "IN-04", terms: ["Diwali", "festival", "sale"] },
      { ruleId: "IN-05", terms: ["caste", "class", "community"] },
      { ruleId: "IN-06", terms: ["bikini", "swimwear", "cleavage", "intimate"] },
    ],
    NG: [
      { ruleId: "NG-01", terms: ["church", "mosque", "Muslim", "Christian", "religious"] },
      { ruleId: "NG-02", terms: ["tribe", "northern", "southern", "region"] },
      { ruleId: "NG-03", terms: ["No.1", "best", "number one"] },
      { ruleId: "NG-04", terms: ["whitening", "fair skin", "bleaching", "lighter skin"] },
      { ruleId: "NG-05", terms: ["discount", "half price", "old price", "promo"] },
      { ruleId: "NG-06", terms: ["kids", "children", "minors"] },
    ],
    VN: [
      { ruleId: "VN-01", terms: ["map", "South China Sea", "sovereignty", "islands", "bản đồ", "chủ quyền"] },
      { ruleId: "VN-02", terms: ["best", "number one", "top", "tốt nhất"] },
      { ruleId: "VN-03", terms: ["dear friend", "anh", "chị"] },
      { ruleId: "VN-04", terms: ["temple", "pagoda", "Buddha", "chùa"] },
      { ruleId: "VN-05", terms: ["flag", "national flag", "cờ đỏ", "cờ"] },
      { ruleId: "VN-06", terms: ["last chance", "only today", "countdown", "cuối cùng"] },
    ],
    TH: [
      { ruleId: "TH-01", terms: ["royal", "king", "monarchy", "พระมหากษัตริย์", "สถาบัน"] },
      { ruleId: "TH-02", terms: ["Buddha", "temple", "monk", "พระ", "วัด"] },
      { ruleId: "TH-03", terms: ["foot", "feet", "head", "เท้า", "หัว"] },
      { ruleId: "TH-04", terms: ["alcohol", "beer", "liquor", "เหล้า", "เบียร์"] },
      { ruleId: "TH-05", terms: ["flag", "national flag", "ธงชาติ"] },
      { ruleId: "TH-06", terms: ["best", "number one", "ที่สุด"] },
    ],
    AE: [
      { ruleId: "AE-01", terms: ["alcohol", "wine", "pork", "bacon", "خمور", "نبيذ", "لحم خنزير"] },
      { ruleId: "AE-02", terms: ["Ramadan", "iftar", "fasting", "رمضان", "إفطار"] },
      { ruleId: "AE-03", terms: ["bikini", "swimwear", "intimate", "kiss", "ملابس السباحة", "قبلة"] },
      { ruleId: "AE-04", terms: ["Israel", "map", "political", "إسرائيل", "خريطة"] },
      { ruleId: "AE-05", terms: ["No.1", "best", "number one", "الأول", "أفضل"] },
      { ruleId: "AE-06", terms: ["dear customer", "dear friend"] },
    ],
    FR: [
      { ruleId: "FR-01", terms: ["English", "anglais", "english only", "foreign language"] },
      { ruleId: "FR-02", terms: ["n°1", "number one", "meilleur", "the best"] },
      { ruleId: "FR-03", terms: ["tu", "dear friend"] },
      { ruleId: "FR-04", terms: ["religion", "religious", "croix", "voile", "signe religieux"] },
      { ruleId: "FR-05", terms: ["promo", "réduction", "prix barré", "-50%"] },
      { ruleId: "FR-06", terms: ["enfant", "enfants", "kids", "children"] },
    ],
    BR: [
      { ruleId: "BR-01", terms: ["desconto", "preço original", "promoção", "50% off"] },
      { ruleId: "BR-02", terms: ["número 1", "melhor", "o melhor", "number one"] },
      { ruleId: "BR-03", terms: ["religião", "cruz", "igreja", "fé"] },
      { ruleId: "BR-04", terms: ["pele clara", "clarear", "branquear", "whitening"] },
      { ruleId: "BR-05", terms: ["dona de casa", "gênero", "mulher", "esposa"] },
      { ruleId: "BR-06", terms: ["criança", "crianças", "kids", "criança modelo"] },
      { ruleId: "BR-08", terms: ["trans", "transgênero", "travesti"] },
      { ruleId: "BR-09", terms: ["Amazônia", "desmatamento"] },
    ],
    PL: [
      { ruleId: "PL-01", terms: ["krzyż", "kościół", "religijny", "symbol religijny"] },
      { ruleId: "PL-02", terms: ["angielsku", "english only", "po angielsku"] },
      { ruleId: "PL-03", terms: ["nr 1", "najlepszy", "numer jeden", "najlepsza"] },
      { ruleId: "PL-04", terms: ["aborcja", "polityka", "prawa kobiet"] },
      { ruleId: "PL-05", terms: ["wojna", "wojenny", "niemiecki", "nazistowski"] },
      { ruleId: "PL-06", terms: ["promocja", "rabat", "-50%", "cena odniesienia"] },
      { ruleId: "PL-07", terms: ["LGBT", "tęcza", "gej"] },
      { ruleId: "PL-08", terms: ["wojn", "ukrain", "rosj"] },
      { ruleId: "PL-09", terms: ["żyd", "holokaust", "obóz"] },
    ],
    EG: [
      { ruleId: "EG-01", terms: ["خمور", "نبيذ", "لحم خنزير", "كحول"] },
      { ruleId: "EG-02", terms: ["رمضان", "إفطار", "صيام"] },
      { ruleId: "EG-03", terms: ["ملابس السباحة", "قبلة", "عناق", "عاري"] },
      { ruleId: "EG-04", terms: ["سياسة", "مظاهرات", "رمز سياسي"] },
      { ruleId: "EG-05", terms: ["الأول", "أفضل", "رقم واحد"] },
      { ruleId: "EG-06", terms: ["أطفال", "طفل", "الأطفال"] },
    ],
    ID: [
      { ruleId: "ID-04", terms: ["bikini", "seksi", "terbuka", "pakaian"] },
      { ruleId: "ID-06", terms: ["nomor satu", "terbaik", "paling"] },
      { ruleId: "ID-V1", terms: ["menunjuk", "telunjuk"] },
      { ruleId: "ID-V2", terms: ["kepala", "menyentuh kepala"] },
      { ruleId: "ID-V3", terms: ["kaki", "telapak kaki", "sepatu"] },
    ],
    SA: [
      { ruleId: "SA-V1", terms: ["rambut", "jilbab", "hijab", "tanpa hijab"] },
      { ruleId: "SA-V2", terms: ["berpelukan", "ciuman", "intim"] },
    ],
    DE: [
      { ruleId: "DE-01", terms: ["liebe Freunde", "du", "Anrede", "dear friend"] },
      { ruleId: "DE-02", terms: ["Nr. 1", "Nummer eins", "beste", "führend"] },
      { ruleId: "DE-03", terms: ["garantiert", "3 Tage", "Zustellung"] },
      { ruleId: "DE-04", terms: ["nur heute", "letzte Chance", "Countdown"] },
      { ruleId: "DE-V1", terms: ["Hakenkreuz", "Nazi", "rechtsextrem", "Symbol"] },
      { ruleId: "DE-V2", terms: ["Kinder", "Kind", "Minderjährige", "Werbung"] },
    ],
    JP: [
      { ruleId: "JP-01", terms: ["No.1", "日本一", "最高", "業界一"] },
      { ruleId: "JP-04", terms: ["抽選", "当選", "景品", "応募"] },
      { ruleId: "JP-03", terms: ["限定", "今だけ", "先着", "プレゼント"] },
      { ruleId: "JP-05", terms: ["神社", "お守り", "御守", "初詣"] },
      { ruleId: "JP-06", terms: ["他社", "比較", "競合", "うちの方が"] },
    ],
  };
})(window);
