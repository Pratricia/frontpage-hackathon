/* 头版 FrontPage · 前版骨架（真实报纸的多稿结构）
 *
 * front：主稿与简讯栏的关系（rail-left / rail-right / none）
 * secondary / secondaryCols：主稿下方或右侧的次要报道数量与栏数
 * teaserStrip：报头下的导读条
 * bottomStrip：底部小方框
 * railTitle：简讯栏栏目名（当地语言）
 *
 * 次要报道用同国其他规则的标题 + 导语首句，而不是只拿标题当导读，
 * 这样前版是“多条报道同框”，不是一条主稿撑满。
 */
(function (global) {
  global.FP_FRONT_STRUCTURE = {
    FR: { front: "rail-left", railTitle: "EN BREF", secondary: 3, secondaryCols: 3, bottomStrip: true },
    DE: { front: "rail-left", railTitle: "IN KÜRZE", secondary: 3, secondaryCols: 3, bottomStrip: true },
    US: { front: "rail-right", railTitle: "IN BRIEF", secondary: 3, secondaryCols: 3, bottomStrip: true },
    IN: { front: "rail-right", railTitle: "IN BRIEF", teaserStrip: true, bottomStrip: true, secondary: 3, secondaryCols: 3 },
    KR: { front: "rail-right", railTitle: "단신", bottomStrip: true, secondary: 3, secondaryCols: 3 },
    JP: { front: "none", teaserStrip: true, bottomStrip: true, secondary: 4, secondaryCols: 4 },
    BR: { front: "rail-left", railTitle: "EM RESUMO", secondary: 3, secondaryCols: 3, bottomStrip: true },
    PL: { front: "rail-right", railTitle: "W SKRÓCIE", teaserStrip: true, bottomStrip: true, secondary: 3, secondaryCols: 3 },
    AE: { front: "rail-right", railTitle: "IN BRIEF", bottomStrip: true, secondary: 3, secondaryCols: 3 },
    TH: { front: "rail-right", railTitle: "IN BRIEF", teaserStrip: true, bottomStrip: true, secondary: 3, secondaryCols: 3 },
    VN: { front: "rail-right", railTitle: "IN BRIEF", bottomStrip: true, secondary: 3, secondaryCols: 3 },
    NG: { front: "rail-left", railTitle: "IN BRIEF", bottomStrip: true, secondary: 3, secondaryCols: 3 },
    ID: { front: "rail-right", railTitle: "RINGKASAN", teaserStrip: true, bottomStrip: true, secondary: 3, secondaryCols: 3 },
    SA: { front: "rail-left", railTitle: "IN BRIEF", bottomStrip: true, secondary: 3, secondaryCols: 3 },
    EG: { front: "rail-right", railTitle: "أخبار قصيرة", bottomStrip: true, secondary: 3, secondaryCols: 3 },
  };
})(window);
