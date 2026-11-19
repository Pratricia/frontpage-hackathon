/* 头版 FrontPage · 各国广告自律/监管参考来源
 *
 * 只放公开、稳定的机构入口；不放具体法条，也不把“自律组织”说成“法律”。
 * 没有 ICAS 成员的市场，指向 ICAS 名录 + ICC 准则，明确标注“无本地自律组织”。
 */
(function (g) {
  "use strict";

  const GLOBAL = [
    { name: "ICAS · 国际广告自律理事会", url: "https://icas.global/", note: "各国自律组织名录" },
    { name: "ICAS · 各国标准索引", url: "https://icas.global/advertising-self-regulation/national-standards/", note: "按国家查广告标准" },
    { name: "ICC 广告与营销传播准则", url: "https://icas.global/advertising-self-regulation/icc-marketing-code/", note: "全球行业底线" },
  ];

  const SOURCES = {
    ID: [{ name: "ICAS 成员名录（印尼暂无成员）", url: "https://icas.global/about/members/", note: "参考 ICC 准则与本地法规" }],
    TH: [{ name: "ICAS 成员名录（泰国暂无成员）", url: "https://icas.global/about/members/", note: "参考 ICC 准则与本地法规" }],
    VN: [{ name: "ICAS 成员名录（越南暂无成员）", url: "https://icas.global/about/members/", note: "参考 ICC 准则与本地法规" }],
    SA: [{ name: "ICAS 成员名录（沙特暂无成员）", url: "https://icas.global/about/members/", note: "参考 ICC 准则与本地法规" }],
    EG: [{ name: "ICAS 成员名录（埃及暂无成员）", url: "https://icas.global/about/members/", note: "参考 ICC 准则与本地法规" }],
    JP: [{ name: "JARO · 日本广告审查机构", url: "https://www.jaro.or.jp/", note: "广告审查与消费者咨询" }],
    KR: [{ name: "KARB · 韩国广告审查机构", url: "https://www.karb.or.kr/", note: "ICAS 成员" }],
    AE: [{ name: "ABG · 阿联酋广告商业集团", url: "https://www.advertisingbusinessgroup.com/", note: "ICAS 准成员" }],
    DE: [{ name: "Deutscher Werberat · 德国广告委员会", url: "https://www.werberat.de/", note: "行业自律投诉" }],
    FR: [{ name: "ARPP · 法国广告监管局", url: "https://www.arpp.org/", note: "ICAS 成员" }],
    BR: [{ name: "CONAR · 巴西广告自律委员会", url: "https://www.conar.org.br/", note: "ICAS 成员" }],
    US: [{ name: "BBB National Programs", url: "https://bbbprograms.org/", note: "ICAS 成员（自律）" }],
    IN: [{ name: "ASCI · 印度广告标准委员会", url: "https://ascionline.in/", note: "ICAS 成员" }],
    NG: [{ name: "ARCON · 尼日利亚广告监管委员会", url: "https://arcon.gov.ng/", note: "法定监管机构" }],
    PL: [{ name: "Rada Reklamy · 波兰广告委员会", url: "https://radareklamy.pl/", note: "行业自律" }],
  };

  g.FP_COMPLIANCE_SOURCES = { global: GLOBAL, countries: SOURCES };
})(window);
