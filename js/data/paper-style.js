/* 头版 FrontPage · 报纸风格包（依据真实头版观察归纳）
 *
 * 每个国家一份，只影响“纸面长相”：报头样式、标题字体、正文密度、栏数、
 * 彩色导航条、报头小耳、竖排标题等。
 *
 * 观察来源（2026-11-17 抓取的当日头版）：
 * - Le Monde：居中黑字报头、细线、四栏密排、蓝色栏目条、大图表
 * - FAZ：黑体花体报头、极窄多栏、左侧简讯栏、几乎无彩色
 * - 读卖新闻：竖排标题、极密、彩色小方框
 * - 中央日报：粗黑哥特式刊头、蓝色栏目、三栏、大量广告
 * - NYT：花体报头、四栏、灰度、无彩色强调
 * - Times of India：红色报头与彩色横幅、无衬线粗标题
 * - Folha：衬线报头 + 期号上标、四栏、标语小字
 * - Gazeta Wyborcza：左侧红色块 + 手写体、无衬线粗标题
 * - Gulf News：蓝色报头、彩色导航条、广告密集
 * - Bangkok Post：蓝色方框 + 花体报头、蓝红小耳
 */
(function (global) {
  "use strict";

  const STYLE = {
    FR: {
      accent: "#2b5aa6",
      headlineFont: "serif",
      nameplateTagline: "UNE ÉDITION NATIONALE",
      columns: 4,
      bodySize: "15px",
    },
    ID: {
      accent: "#b3261e",
      headlineFont: "serif",
      nameplateTagline: "HARIAN NASIONAL",
      columns: 4,
      bodySize: "15px",
    },
    SA: {
      accent: "#0b6b3a",
      headlineFont: "serif",
      nameplateTagline: "ARABIAN BUSINESS DAILY",
      navBar: "NEWS · MARKETS · OPINION",
      columns: 3,
    },
    DE: {
      accent: "#1a1a1a",
      headlineFont: "serif",
      nameplateTagline: "ZEITUNG FÜR DEN MARKT",
      columns: 4,
      bodySize: "14px",
    },
    US: {
      accent: "#111111",
      headlineFont: "serif",
      nameplateTagline: "A NATIONAL DAILY",
      columns: 4,
      bodySize: "14.5px",
    },
    IN: {
      accent: "#c8102e",
      headlineFont: "sans",
      navBar: "INDIA · COMPANIES · MARKETS · OPINION",
      columns: 4,
    },
    KR: {
      accent: "#1c4fa0",
      headlineFont: "sans",
      nameplateTagline: "SEOUL MORNING EDITION",
      ears: { left: "조간", right: "서울" },
      columns: 4,
    },
    JP: {
      accent: "#b3261e",
      headlineFont: "sans",
      verticalHeadline: true,
      columns: 5,
      bodySize: "11.5px",
    },
    BR: {
      accent: "#111111",
      headlineFont: "serif",
      nameplateTagline: "UM JORNAL A SERVIÇO DO LEITOR",
      columns: 4,
      bodySize: "15px",
    },
    PL: {
      accent: "#c8102e",
      headlineFont: "sans",
      logoBlock: true,
      nameplateTagline: "NIEZALEŻNA GAZETA",
      columns: 4,
    },
    AE: {
      accent: "#0b4f9c",
      headlineFont: "serif",
      navBar: "BUSINESS · MARKETS · TRAVEL · SPORT",
      columns: 3,
    },
    TH: {
      accent: "#0b4f9c",
      headlineFont: "serif",
      ears: { left: "BANGKOK", right: "DELIVERY" },
      columns: 4,
    },
    VN: {
      accent: "#b3261e",
      headlineFont: "sans",
      navBar: "BUSINESS · MARKETS · SOCIETY",
      columns: 4,
    },
    NG: {
      accent: "#0b6b3a",
      headlineFont: "sans",
      columns: 4,
    },
    EG: {
      accent: "#a8342a",
      headlineFont: "serif",
      columns: 4,
      bodySize: "15px",
    },
  };

  global.FP_PAPER_STYLE = STYLE;
})(window);
