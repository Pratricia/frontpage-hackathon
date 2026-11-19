# 炎上报道 Skill：一场公关事故怎么写上头版

> 适用：`js/narrate.js`（事件进展）、`scripts/generate-narratives.mjs`（撰稿 prompt）、`js/app.js`（报纸呈现）
> 方法：拆真实行业媒体的危机报道，提取**可复用的结构**；只学写法，不复制原句，也不把真实品牌写进生成内容。

---

## 0. 一句话

**炎上报道不是把品牌骂一顿，而是记录一次失控：**
原始发布 → 谁先发现 → 扩散成什么样 → 品牌现在是什么状态。

读者打开报纸，想知道的不是"这事对不对"，而是三件事：

1. 品牌做了什么？
2. 现在删了吗、道歉了吗、还是没回应？
3. 有没有人替它说话？

---

## 1. 真实样本拆解

以下三篇来自 Adweek 的品牌危机报道，分别代表「已道歉」「被骂到删帖」「沉默本身成为新闻」三种形态。

### 1.1 标题：品牌名 + 动作 + 后果 + 一句引语

真实标题：

- **“Converse Apologizes After Roiling Social Media With Ads That Evoke a Lynching”**
- **“Neutrogena Responds to Hayden Panettiere Backlash: ‘This Isn’t Who We Want to Be’”**

可直接复用的规律：

| 位置 | 写法 | 反例 |
|---|---|---|
| 开头 | **品牌名**（Who） | “An ad was criticized…” |
| 第二个词 | **动作**：Apologizes / Responds / Pulls / Faces / Yanks | “is facing criticism” |
| 中段 | **后果**：After … / Over … / Sparks … | 只写“引发讨论” |
| 结尾 | 有原话就上**短引语**，没有就收在事实上 | 编一句品牌没说过的话 |

标题里的动作必须是**已经发生的事**：
“Apologizes” = 已经道歉；“Responds” = 已经回应；“Faces Backlash” = 还在挨骂。
**“要求道歉”不能写成“已道歉”。**

### 1.2 导语：先给状态，再补经过

Neutrogena 那篇的导语顺序：

> ① 品牌已回应 → ② 回应的是哪段旧事 → ③ 去世后争议为何升级、出现抵制 → ④ 哪一天发了什么声明

拆成可套用的三句：

1. **状态句**：`X has responded / has not commented / has removed the material.`
2. **经过句**：什么素材、在哪发布、谁先发现、为什么戳中当地敏感点。
3. **动作句**：声明、删帖、整改，或“截至发稿仍未回应”。

如果没有回应，**沉默本身就是第二句**。Adweek 直接写：
> “the company has been criticized for its silence… that silence has only fueled the backlash.”

#### 1.2.1 三句话，别写成解释文

导语控制在 **35–60 个词、最多 3 句**：

1. **谁做了什么 + 现在什么状态**（道歉 / 下架 / 未回应）
2. **到底是哪个细节引爆的**（一句话，够具体）
3. **品牌怎么回应 / 下一步**；没有回应就写“未回应”，只写一次

不要：

- 在导语里讲完整文化背景（“在海湾地区，左手与清洁相关……”交给归因页）；
- 在导语结尾重复两次“截至发稿未回应”；
- 追加“编辑部还收到其他问题的反馈”这种通用填充句。

本产品的真实反例（已修）：

> 旧：一段宣传物料截图流传后，网民质疑成分透明度。该物料引发争论，他们要求企业说明并提供认证编号。截至发稿，企业尚未回应。编辑部还收到其他问题的反馈。截至发稿，品牌尚未回应。

> 新：中国品牌撤下了一条出现儿童、并提及非清真成分的宣传物料。此前网民批评该广告对穆斯林消费者缺乏敏感度。品牌尚未正式澄清，物料已从其渠道删除。

代码上，`narrate.js` 不再把 `edition.followup` 拼到导语末尾。多命中时由次稿和进展线承担，不再往主稿里塞通用句子。

### 1.3 进展线：仓促道歉 → 下架 → 承诺整改

Adweek 把这类事件总结成一句话：

> **“the hasty apology, the takedown, and the promise of remediation.”**

真实报道里常见的状态原话：

| 状态 | 英文报道原话 | 产品里的 `status` |
|---|---|---|
| 没回应 | “did not comment” / “has not responded” | `unanswered` |
| 已下架 | “removed it from our channels and are working to remove it everywhere” | `removed` |
| 已道歉 | “We’re sorry… we got this wrong.” | `apologized` |

注意两个细节：

- **下架不等于道歉**：Converse 既道歉又下架，但很多品牌只删不认错；
- **道歉也不等于结束**：Neutrogena 回应后，媒体仍在讨论“是不是太晚”。

所以进展线固定三格，最后一格只写**当前状态**，不替品牌宣布“事情已解决”。

### 1.4 三种声音，缺一不可

一篇能读的炎上报道，不只放骂声：

| 声音 | 真实写法 | 产品里的 `stance` |
|---|---|---|
| 愤怒/嘲讽 | 直接引一句高赞帖：“That’s a lynching, yes?” | `anger` |
| 反方/降温 | “others on social media feel the outrage is overblown” | `defend` |
| 旁观/分析 | 讨论为什么总是同一类人先看出问题 | `observe` |

只有骂声会像控诉书；只有分析会像公关稿。**三句里至少留一句给“觉得没那么严重的人”。**

评论区的具体写法和十种人格见 `读者来信-skill.md`。

### 1.5 时间感：真实报道敢写日期，我们不敢

真实报道会写“9 月 3 日发布、9 月 14 日第二支广告、8 月 20 日声明”。
我们的生成内容**不编具体日期**，统一用：

- `Day 1 / 第一天`：素材发布
- `Day 2 / 第二天`：被截图、被搬运、批评扩散
- `Now / 现在`：未回应 / 已下架 / 已道歉

这是刻意的取舍：**日期编错会毁掉整篇的可信度，相对时间不会。**

---

## 2. 编码进产品

### 2.1 数据字段

`narrate.js` 的叙事对象新增：

```js
{
  status: "unanswered" | "removed" | "apologized",
  timeline: ["发布", "扩散", "当前状态"]  // 各一句，本地语言
}
```

### 2.2 状态判定顺序

1. 模型显式给了合法 `status` → 直接用；
2. 否则从标题 + 导语里识别**已发生的动作**（`statusFromNarrative`）；
3. 都没有 → 按规则 ID 稳定哈希，保证同一规则每次一致。

第 2 步专治“正文写没回应、进展线却说道歉”的矛盾。当前 194 篇 AI 文案复扫后，
这类矛盾已从 9 处降到 0；识别的是动作，不是关键词——
“meminta maaf（要求道歉）”不算道歉，“telah meminta maaf（已经道歉）”才算。

### 2.3 呈现位置

`app.js` 的 `incidentHtml(result.incident)` 插在**正文之后、引文之前**：

```
头条 → 导语 → 正文 → 事件进展 → 引文 → 评论
```

不放在报头下，也不做成悬浮框：它属于报道的一部分，不是 UI 组件。

### 2.4 本地化

`INCIDENT` 词典覆盖 `en / id / de / fr / pt / pl / ja / ko / ar`。
越南、泰国市场用的是英文商业报（`VIETNAM BUSINESS REVIEW`、`BANGKOK BUSINESS POST`），
因此这两国保持英文，不强行翻译。

---

## 3. 标题模板（按语言）

| 语言 | 模板 | 例（虚构） |
|---|---|---|
| 英 | `[Brand] Apologizes After [Incident] Sparks Backlash: '…'` | “Brand Apologizes After Festival Ad Sparks Backlash: ‘We Got This Wrong’” |
| 印尼 | `[Merek] Minta Maaf Setelah [Insiden] Picu Kecaman` | “Merek Minta Maaf Setelah Poster Promosi Picu Kecaman” |
| 德 | `[Marke] entschuldigt sich nach [Vorfall]` | “Handelskette entschuldigt sich nach Werbemotiv” |
| 法 | `[Marque] s’excuse après [incident]` | “Une marque s’excuse après une campagne jugée maladroite” |
| 葡 | `[Marca] pede desculpas após [incidente]` | “Marca pede desculpas após campanha gerar críticas” |
| 波 | `[Marka] przeprasza po [incydencie]` | “Sieć przeprasza po kampanii z krzyżem” |
| 日 | `「[コピー]」広告に批判殺到　[ブランド]が謝罪` | 「業界No.1」広告に批判殺到　ブランドが謝罪 |
| 韩 | `[논란]에 [브랜드] 사과` | “근거 없는 1위 표현에 브랜드 사과” |
| 阿 | `[العلامة] تعتذر بعد موجة انتقادات بسبب [المادة]` | العلامة تعتذر بعد موجة انتقادات بسبب إعلان |

中文对照（`headlineZh`）不套模板，直接说清“谁、做了什么、现在什么状态”。

---

## 4. 禁忌

- **不编具体日期、转发量、点赞数、媒体名。**
- **不写“依据某法第几条”**；可以说“当地监管通常要求…”，但不引条文。
- **不虚构品牌名、人名、监管机构名。**
- **不把“要求道歉”写成“已经道歉”。**
- **不写“网友一致认为”**；真实报道用的是 “some users / many online”。
- **不替品牌写它没说过的引语**；引语只能来自素材或模型明确生成的虚构声明。
- **不宣布“事件已平息”**；最后一格只写当前状态。

---

## 5. 发布前检查

- [ ] 标题第二个词是动作，不是“被批评”？
- [ ] 导语第一句给了当前状态？
- [ ] 三格进展线是“发布 → 扩散 → 现在”，不是“昨天/今天/明天”？
- [ ] `status` 和导语里的说法一致（未回应 / 已下架 / 已道歉）？
- [ ] 评论里至少有一句反方或旁观，不是三句一起骂？
- [ ] 没有具体日期、数字、真实机构名？
- [ ] 中文对照没有增加原文没有的信息？

---

## 6. 参考

- Adweek, “Converse Apologizes After Roiling Social Media With Ads That Evoke a Lynching”
  <https://www.adweek.com/brand-marketing/converse-roils-social-media-with-ads-that-evoke-a-lynching/>
- Adweek, “Brands Keep Greenlighting Ads That Many Find Racially Insensitive”
  <https://www.adweek.com/brand-marketing/brands-keep-greenlighting-ads-that-many-find-racially-insensitive/>
- Adweek, “Neutrogena Responds to Hayden Panettiere Backlash: ‘This Isn’t Who We Want to Be’”
  <https://www.adweek.com/brand-marketing/neutrogena-responds-to-hayden-panettiere-backlash-this-isnt-who-we-want-to-be/>

> 这些链接只用于编辑部内部研究，**不会出现在生成的头版里**，也不会把真实品牌带进演示内容。
