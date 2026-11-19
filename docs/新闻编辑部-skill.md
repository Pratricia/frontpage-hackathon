# 编辑部 Skill：不同国家的头版怎么长

> 适用：`frontpage/js/data/newsroom.js`
> 目的：让「同一个产品」在不同市场生成**版式与写法都不一样**的报纸，而不是只换语言。
> 报道本身的结构（标题、导语、进展线）见 `炎上报道-skill.md`。

---

## 0. 一句话

**国家不是主题色，是一整套编辑部习惯。**
报头怎么排、日期怎么写、头条上面有没有眉题、正文用不用首字下沉、读者来信叫什么、零售价放在哪——
这些在 `newsroom.js` 里是一条条字段，渲染层照着字段排版，代码里没有任何 `if (country === ...)`。

---

## 1. 研究结论（15 国；以下先看三个原始市场，最新参数见 1.6）

> 说明：以下是按新闻编辑室的通行版式规范与公开可见的报纸版式惯例归纳，
> 本次检索接口不可用，未逐条附外部链接；括号内为落地到本产品的选择，均为**虚构报纸**，不复刻任何真实媒体。

### 印尼（`ID`）

| 维度 | 惯例 | 本产品落地 |
|---|---|---|
| 报头 | 报名居中、字距大，报名下常为「粗线 + 细线」双线 | `mastheadStyle: "center"`、`ruleTop: 3`、`ruleBottom: 1` |
| 日期 | 星期在前：`Selasa, 17 November 2026` | `dateStyle: "id-long"` |
| 头条 | 句式标题、主动语态、句末不加句号 | 素材按此写；渲染不做大小写变换 |
| 正文 | 衬线、两端对齐，首字下沉常见 | `dropCap: true`、`justify: true` |
| 栏目 | `BISNIS` / `EKONOMI` | `section: "BISNIS"` |
| 读者栏 | `PEMBACA MENULIS` / `SURAT PEMBACA` | `readers: "PEMBACA MENULIS"` |
| 价格 / 期号 | 报头右上角「零售价 + 期号」 | `price: "Rp 5.000"`、`issueLabel: "NO."` |
| 页码 | `HALAMAN 1` | `pageTag: "HALAMAN 1"` |
| 版面 | 头条与主图并排，正文两栏，首字下沉 | `layout: { photo: "beside", columns: 2, lead: "drop" }` |

### 海湾英文报（`SA`）

| 维度 | 惯例 | 本产品落地 |
|---|---|---|
| 报头 | 居中、字距大，线更细（英文报整体更克制） | `mastheadStyle: "center"`、`ruleTop: 2` |
| 日期 | `Tuesday, 17 November 2026` | `dateStyle: "en-long"` |
| 头条 | Title Case；不加句号；引号用 “ ” | 素材按此写 |
| 正文 | 衬线、两端对齐（英文习惯断字） | `justify: true` |
| 栏目 | `MARKETS` / `BUSINESS` | `section: "MARKETS"` |
| 读者栏 | `READERS WRITE` / `LETTERS` | `readers: "READERS WRITE"` |
| 价格 / 期号 | `SAR 15` + 期号 | `price: "SAR 15"` |
| 页码 | `FRONT PAGE` | `pageTag: "FRONT PAGE"` |
| 版面 | **主图通栏**（16:7），头条在图下，正文两栏 | `layout: { photo: "hero", columns: 2 }` |

### 德国（`DE`）

| 维度 | 惯例 | 本产品落地 |
|---|---|---|
| 报头 | 大报常把报名放左（FAZ/SZ 传统），上线更粗 | `mastheadStyle: "left"`、`ruleTop: 4` |
| 日期 | 日 + 点：`Dienstag, 17. November 2026` | `dateStyle: "de-long"` |
| 头条 | 头条上方常有一条 **Dachzeile（眉题）**，下方可有 Unterzeile | `kicker` 映射 + `.kicker-line` |
| 正文 | 衬线、两端对齐；习惯用**加粗导语（Fettvorspann）**，而不是首字下沉 | `dropCap: false`（粗导语列为后续） |
| 栏目 | `UNTERNEHMEN` / `WIRTSCHAFT` | `section: "UNTERNEHMEN"` |
| 读者栏 | `LESERBRIEFE` | `readers: "LESERBRIEFE"` |
| 价格 / 期号 | `3,20 €`、期号用 `NR.` | `price: "3,20 €"`、`issueLabel: "NR."` |
| 页码 | `SEITE 1` | `pageTag: "SEITE 1"` |
| 版面 | 头条与更小的主图并排，**正文三栏 + 栏线**，**粗体首段**，框式引文 | `layout: { photo: "beside", photoWidth: 34, columns: 3, columnRule: true, lead: "bold", quote: "box" }` |

### 三国的肉眼差异（同一段文案）

| | 印尼 | 海湾英文 | 德国 |
|---|---|---|---|
| 报头 | 居中 + 双线 | 居中 + 细线 | **左对齐 + 粗线** |
| 头条上方 | 无 | 无 | **有眉题（RECHT / GESELLSCHAFT…）** |
| 主图 | 与头条并排（右侧 38%） | **通栏大图（16:7）** | 与头条并排（右侧 34%） |
| 正文 | 两栏、首字下沉 | 两栏、首字下沉 | **三栏 + 栏线、粗体首段** |
| 引文 | 居中细线 | 居中细线 | **方框 + 左对齐** |
| 点赞单位 | `suka` | `likes` | `Zustimmung` |
| 演示标记 / 角标 | `data demo` / `DEMO · FIKSI` | `demo data` / `DEMO · FICTION` | `Demodaten` / `DEMO · FIKTIV` |
| 日期 | Selasa, 17 November 2026 | Tuesday, 17 November 2026 | Dienstag, 17. November 2026 |
| 右上角 | Rp 5.000 · NO. 321 | SAR 15 · NO. 321 | 3,20 € · NR. 321 |
| 正文起首 | **首字下沉** | 首字下沉 | 无下沉 |
| 读者栏 | PEMBACA MENULIS | READERS WRITE | LESERBRIEFE |
| 页码 | HALAMAN 1 | FRONT PAGE | SEITE 1 |

### 扩到 11 国后新增的 8 份档案（摘要）

| 市场 | 报头 | 日期写法 | 正文 |
|---|---|---|---|
| 越南 | `VIETNAM BUSINESS REVIEW` | `Tuesday, 17 November 2026` | 两栏、首字下沉 |
| 泰国 | `BANGKOK BUSINESS POST` | 同上 | 两栏、首字下沉 |
| 日本 | `東京ビジネス日報` | `2026年11月17日` | 三栏 + 栏线、无下沉、眉题（経済） |
| 韩国 | `한국비즈니스신문` | `2026년 11월 17일` | 两栏、无下沉、眉题（경제） |
| 阿联酋 | `GULF DAILY BUSINESS` | `Tuesday, 17 November 2026` | 两栏、细报头线 |
| 法国 | `LE COURRIER ÉCONOMIQUE` | `mardi 17 novembre 2026` | 两栏、首字下沉、`MENTIONS` |
| 巴西 | `JORNAL ECONOMIA BRASIL` | `terça-feira, 17 de novembro de 2026` | 两栏、首字下沉、`CURTIDAS` |
| 美国 | `THE DAILY LEDGER` | `Tuesday, November 17, 2026` | 两栏、首字下沉、`PAGE ONE` |

新增的日期样式：`ja-num` / `ko-num` / `fr-long` / `pt-long`，都在 `narrate.js` 的 `dateLine()` 里。

### 第二批：印度 / 尼日利亚 / 波兰 / 埃及（含 RTL）

| 市场 | 报头 | 日期写法 | 正文 |
|---|---|---|---|
| 印度 | `THE INDIA BUSINESS CHRONICLE` | `Tuesday, 17 November 2026` | 两栏、首字下沉 |
| 尼日利亚 | `LAGOS BUSINESS DAILY` | `Tuesday, 17 November 2026` | 两栏、首字下沉 |
| 波兰 | `GAZETA GOSPODARCZA` | `wtorek, 17 listopada 2026` | 两栏、首字下沉、眉题（SPOŁECZEŃSTWO） |
| 埃及 | `الاقتصاد اليوم` | `الثلاثاء، 17 نوفمبر 2026` | **RTL、两栏、无下沉、眉题（مجتمع）** |
RTL 的落法：

- 档案里 `direction: "rtl"`；纸面根节点 `.sheet--eg` 设 `direction: rtl`，flex/grid 顺序自动镜像；
- 字体栈 `Noto Naskh Arabic / Geeza Pro / Segoe UI`；
- 中文对照、图注来源加 `unicode-bidi: isolate`，避免标点跳到句首；
- 日期样式 `ar-long` / `pl-long` 在 `narrate.js` 的 `dateLine()` 内。

### 真实头版观察 → 落地（2026-11-17 抓取当日头版）

| 参考报纸 | 看到的版式特征 | 落地到本产品 |
|---|---|---|
| Le Monde | 居中花体报头、细线、**四栏密排**、蓝色栏目条、大图表 | 法国：四栏、蓝色强调色、报头标语 |
| FAZ | 花体报头、**极窄多栏**、左侧简讯、几乎无彩色 | 德国：四栏、正文 14.5px |
| 读卖新闻 | **竖排主标题**、极密窄栏、彩色小方框 | 日本：竖排标题（按句切列）、四栏 12px、无衬线粗标题 |
| 中央日报 | 粗黑刊头、蓝色栏目、**报头小耳**、三栏 | 韩国：报头小耳、蓝色眉题、无衬线粗标题、三栏 |
| NYT | 花体报头、四栏、灰度、**报头标语** | 美国：报头标语、四栏、衬线标题、无彩色强调 |
| Times of India | **红色报头 + 彩色导航条**、无衬线粗标题 | 印度：红色导航条、无衬线粗标题、三栏 |
| Folha de S.Paulo | 衬线报头 + 期号、四栏、**标语小字** | 巴西：报头标语、四栏 |
| Gazeta Wyborcza | **左侧红色块** + 手写体、无衬线粗标题 | 波兰：报头色块、无衬线粗标题、三栏 |
| Gulf News | 蓝色报头、**彩色导航条**、广告密集 | 阿联酋：蓝色导航条、衬线标题、三栏 |
| Bangkok Post | 蓝色方框 + 花体报头、蓝红小耳 | 泰国：报头小耳、蓝色强调色 |

> 只复刻"版式惯例"，报头名仍全部虚构，不使用任何真实媒体名称。

### 风格包字段（`js/data/paper-style.js`）

| 字段 | 作用 |
|---|---|
| `accent` | 眉题/导航条/色块的颜色 |
| `headlineFont` | `serif` / `sans`（印度、韩国、波兰、日本用无衬线粗标题） |
| `nameplateTagline` | 报头下方的小标语（NYT / Folha / Gazeta 都有） |
| `columns` / `bodySize` | 正文栏数与字号（决定"厚报"密度） |
| `navBar` | 报头下的彩色导航条（TOI / Gulf News） |
| `ears` | 报头左右的小方框（中央日报 / Bangkok Post） |
| `logoBlock` | 报头前的色块（Gazeta Wyborcza） |
| `verticalHeadline` | 竖排主标题（读卖式） |

### 版面骨架（`js/data/front-structure.js`）

真实头版的差别不只在字体：有的左边一列简讯，有的右边一列导读，有的报头下一排导读条、
底部一排小方框。骨架单独一层：

| 字段 | 作用 |
|---|---|
| `front` | `rail-left` / `rail-right` / `none`：主稿与简讯栏的位置关系 |
| `secondary` / `secondaryCols` | 主稿下方的次要报道数量与栏数（2–3 条同框） |
| `railTitle` | 简讯栏栏目名（当地语言：IN KÜRZE / EN BREF / 단신 / أخبار قصيرة…） |
| `teaserStrip` | 报头下的三栏导读条（TOI、读卖、Bangkok Post） |
| `bottomStrip` | 正文后的底部小方框（读卖、中央日报、Gulf News） |

| 市场 | 骨架 |
|---|---|
| 德国 / 法国 / 巴西 / 沙特 / 尼日利亚 | 左侧简讯栏 |
| 美国 / 韩国 / 波兰 / 阿联酋 / 越南 / 印尼 / 埃及 | 右侧导读栏 |
| 印度 / 日本 / 泰国 | 报头导读条 + 底部小方框 |
| 韩国 / 阿联酋 / 埃及 / 越南 | 导读栏 + 底部小方框 |

简讯内容来自本国**未被本次命中的规则标题**（当地语言），所以每张纸的侧栏不会空着；
没有足够条目时该区块不渲染，不重复凑数。

---

## 1.5 中文对照版：两张完整报纸，而不是文内小字翻译

第一版把中文标题、中文评论塞在原文下面，结果是：

- 原文版面被小字打断，看起来像学习资料，不像报纸；
- 中文越长，原文的栏宽和节奏越乱；
- 想认真读原文的人，视线一直被中文拽走。

现在改成**并排两版**：

```
┌──────────────┬──────────────┐
│ 原文 · ORIGINAL │ 中文对照 · CHINESE │
│ 完整报头/栏目/正文 │ 同样的报头/栏目/正文 │
│ 当地语言评论     │ 中文评论          │
└──────────────┴──────────────┘
```

规则：

1. **两边各自是一张完整报纸**，共用同一套版面骨架（`front-structure.js`）、
   同一组稿件、同一张配图、同一条事件进展线；
2. **原文版不再出现中文小字**（删掉 `gloss` 与 `comment-zh`）；
3. 中文版不是逐字机翻：报名、城市、栏目、页码走 `edition-zh.js`，
   标题/导语/评论用 `headlineZh / ledeZh / zh`；
4. 中文版默认简体横排，**不复刻阿拉伯语的 RTL**；
   日文竖排标题保留，因为那是版面骨架的一部分；
5. 屏幕小于 1200px 时自动上下堆叠，顶部有「对照 / 原文 / 中文」切换；
6. 中文版的正文栏数会按半版宽度减一栏（4→3、3→2），
   否则每行只剩七八个字，反而不像报纸。

---

## 1.6 15 国逐版复核（2026-11-19）

把 15 个国家逐张打开看了一遍，重点不是“有没有国旗色”，而是：
**栏数、报头、主图位置、前版密度、简讯栏语言，像不像那个国家的报纸。**

### 复核后的参数

| 市场 | 报头 | 正文栏 | 主图 | 前版结构 | 备注 |
|---|---|---|---|---|---|
| 印尼 `ID` | 居中 | 4 | 并排 | 右简讯 + 导读条 + 底部方框 | Kompas 式多稿前版 |
| 沙特 `SA` | 居中 | 3 | 通栏 | 左简讯 + 底部方框 | 海湾英文商务报 |
| 德国 `DE` | 左对齐 | 4 | 并排 | 左简讯 + 底部方框 | 粗导语、框式引文 |
| 日本 `JP` | 居中 | 5 | 并排 | 无简讯栏 + 导读条 + 底部方框 | 竖排标题，4 条次稿 |
| 法国 `FR` | 居中 | 4 | 并排 | 左简讯 + 底部方框 | Le Monde 式密排 |
| 巴西 `BR` | 居中 | 4 | 并排 | 左简讯 + 底部方框 | Folha 式多栏 |
| 美国 `US` | 居中 | 4 | 通栏 | 右简讯 + 底部方框 | 大图压题，NYT/WSJ 式 |
| 阿联酋 `AE` | 居中 | 3 | 并排 | 右简讯 + 底部方框 | 海湾报，蓝色导航 |
| 韩国 `KR` | 居中 | 4 | 并排 | 右简讯 + 底部方框 | 报头小耳改韩文 |
| 越南 `VN` | 居中 | 4 | 并排 | 右简讯 + 底部方框 | 英文报，简讯名用 IN BRIEF |
| 泰国 `TH` | 居中 | 4 | 并排 | 右简讯 + 导读条 + 底部方框 | 英文报，简讯名用 IN BRIEF |
| 印度 `IN` | 居中 | 4 | 并排 | 右简讯 + 导读条 + 底部方框 | TOI 式红色导航 |
| 尼日利亚 `NG` | 居中 | 4 | 并排 | 左简讯 + 底部方框 | 拉各斯商业报 |
| 波兰 `PL` | 居中 | 4 | 并排 | 右简讯 + 导读条 + 底部方框 | 红色报名块 |
| 埃及 `EG` | 居中、RTL | 4 | 并排 | 右简讯 + 底部方框 | 阿语从右往左 |

### 这轮改了什么

1. **栏数按真实报纸提高**：韩国/印度/波兰/埃及/泰国/越南/尼日利亚从 3 栏改 4 栏，
   日本改 5 栏；美国改成“通栏主图 + 4 栏”。
2. **删掉“有简讯栏就减一栏”的旧规则**。它让韩国、尼日利亚、波兰变成两栏宽块，
   像杂志不像报纸。现在单看原文保留真实栏数；只有**左右双版并排**时才减一栏。
3. **前版加密**：多数国家从 2 条次稿加到 3 条，并补上底部方框；
   印尼/泰国/印度/波兰变成“简讯 + 导读条 + 次稿 + 底部方框”的组合。
4. **通栏主图下方不再强制两栏**：改为按该国栏数排。美国/沙特/阿联酋因此不再出现
   “大图 + 两栏宽文”的杂志感。
5. **英文报的栏目名统一成英文**：越南 `TIN VẮN → IN BRIEF`，泰国也用 `IN BRIEF`。
6. **韩国报头小耳改韩文**：`MORNING / DELIVERY → 조간 / 서울`。
7. **德国两条次稿改成新闻句**：从“为什么这种称呼行不通”改成
   “首封 B2B 邮件写 Dear friend 引发不适”。
8. **中文对照版的次稿网格**：左右并排时从 3 栏降为 2 栏，避免中文小卡片挤成一条；
   中文正文统一 14px，日文/韩文原版的小字号不再拖累中文可读性。
9. **事件进展长句不再截到 90 字**：法语等长句会在单词边界收尾，不再出现 “le f” 这种断词。

### 判断标准

- 报名、日期、期号、价格、栏目名是否像当地报纸；
- 正文栏数是否接近真实头版，而不是“一条主稿撑满”；
- 主图是并排还是通栏，是否与当地版式一致；
- 前版是否有足够的次稿/简讯，不是空白；
- 英文报是否保持英文，不混入当地语栏目名；
- RTL / 竖排是否只用在应该用的市场；
- 双版并排和手机单列是否仍然可读。

### 1.6.1 两个视觉处理

**没有上传图片时，不摆一张空白占位卡。**
把原始素材做成一张“被编辑标注过的剪报”：

- 浅纸底 + 细框 + 左侧红色栏；
- 命中关键词放大成整张卡的主视觉（`猪肉` / `#1` / `left hand`），用红色；
- 原文用深色小字保留，命中处加红色下划线；
- 角上只留红色标记，不写英文 `EXHIBIT`，避免英文报/非英文报混语言。

上传图片时仍然用真实图片，不套这张卡。

**读者来信用“方形首字母章”，不用社交头像圆点。**
30px 圆形头像太像网页评论区；改成 26px 方形描边首字母，像报纸的署名章，评论区仍然保留点赞和时间。

## 1.7 头版视觉规范（字体 / 网格 / 层级）

真实报纸不是“换个国旗色”，而是**字体、栏宽、字号层级、留白和线条**共同形成的秩序。这一节是渲染层的硬规范。

### 1.7.1 字体：只用系统字体，但每国要有性格

不引入外部字体，靠 Windows/macOS 自带字体做差别：

| 市场 | 报名字体 | 标题字体 | 正文字体 |
|---|---|---|---|
| 美国 | Bodoni MT / Didot / Georgia | Georgia | Georgia |
| 法国 | Bodoni MT / Didot | Bodoni MT / Georgia | Garamond / Palatino |
| 德国 | Cambria | Cambria | Cambria |
| 波兰 | Cambria | Arial Narrow | Cambria |
| 印尼 / 巴西 / 沙特 / 阿联酋 / 泰国 / 越南 / 尼日利亚 | Georgia | Georgia | Georgia |
| 印度 | Georgia | Arial Narrow / Franklin Gothic | Georgia |
| 日本 | Yu Mincho / MS Mincho | Yu Gothic / Meiryo | Yu Mincho |
| 韩国 | Batang / BatangChe | Malgun Gothic / Dotum | Batang |
| 埃及 | Traditional Arabic / Simplified Arabic | Traditional Arabic | Traditional Arabic |
| 中文对照版 | Noto Serif SC / Songti / SimSun | 同左 | 同左，统一 14px |

CSS 变量：

```css
--nameplate  /* 报名字体 */
--display    /* 标题、次稿标题 */
--serif      /* 正文 */
--sans       /* 栏目、署名、图表说明 */
```

### 1.7.2 网格：栏宽和页边距

- 单页最大宽度 920px；左右双版时每页约 700px。
- 页边距：单页 38px 48px；双版 30px 36px；手机 24px 20px。
- 正文 3–5 栏，栏间距 24–26px。
- 美国/法国/印度/韩国/波兰/巴西加 1px 栏线；德国/日本本来就该有栏线。
- **单看原文**保留真实栏数；**左右双版**才减一栏；手机 1 栏。
- 标题宽度跟主图走：通栏主图时标题横跨整版；并排主图时标题只占文字栏。

### 1.7.3 字号层级

| 层级 | 字号 | 规则 |
|---|---|---|
| 报名 | 28–38px | 花体/黑体字距收紧，亚洲报头 0.08em |
| 眉题 | 10px | 大写、0.2em 字距、accent 色 |
| 主标题 | 23–39px | 按语言长度收档；最多 3–4 行 |
| 署名 | 10.5px | 大写、上方或下方 1px 细线 |
| 正文 | 14.5–16px | 行高 1.58–1.72；窄栏左对齐，不强行两端对齐 |
| 图说 | 10px | 前缀 `Illustration:` / `Ilustrasi:` 等 |
| 次稿 | 15–17px | 标题最多 2–3 行 |
| 读者来信 | 13.8px | 行高 1.55，方形首字母章 |

**标题最多 4 行。** 如果 6 行，先减字号，再检查主图是不是占得太宽。

### 1.7.4 视觉道具

- 报头：上粗下细的双线；德国更粗，海湾报更细。
- 栏目线：`sectionline` 大写、细线，左右放版面名和页码。
- 引文：居中细线或方框，字号比正文大 4–6px。
- 事件进展：浅底框、顶部 1px 线，日期用 mono。
- 主图：有上传图片就用真图；没有就用“被标注的素材剪报卡”，不要空白占位。
- 剪报卡：浅纸、细框、红色关键词、红色下划线；关键词是整张卡的视觉中心。
- 读者来信：加 1px 外框，像报纸的 Letters 栏，不做悬浮卡片。
- 头像：26px 方形描边首字母章，不用圆形社交头像。
- 颜色：纸色、墨色、accent 三色为主；红色只给“违规/命中”，不要整版红。

### 1.7.5 常见丑法

| 丑法 | 为什么 |
|---|---|
| 6 行大标题 | 主图抢了标题宽度，或字号没按语言收 |
| 2 栏宽文 | 把“有简讯栏”误当成“必须减栏” |
| 米色空白素材卡 | 像没做完的占位符 |
| 深色海报卡占半版 | 像广告，不像新闻 |
| 圆形社交头像 | 像网页评论区，不像报纸 |
| 英文报里写 `TIN VẮN` | 语言不一致 |
| 90 字硬切事件进展 | 出现 `le f` 这种断词 |
| 三条评论都是小社论 | 像编辑安排的辩论 |

### 1.7.6 发布前视觉检查

- [ ] 标题 ≤ 4 行？
- [ ] 正文栏数符合该国参数，单页没有被简讯栏压成 2 栏？
- [ ] 主图是通栏还是并排，和该国版式一致？
- [ ] 报名字体/字距像报纸，不像网页标题？
- [ ] 有栏线/细线/栏目线，不是一块白板？
- [ ] 素材卡像剪报，不像空白表单或海报？
- [ ] 读者来信像 Letters 栏，不像 App 评论区？
- [ ] 手机 1 栏，无横向溢出？

---

## 1.8 还没做的部分

- 真实报纸的广告位、天气、电视节目表、股价表、信息图还没有；
- 主图在无上传图片时是“素材卡”，不是编辑照片；
- 读者来信仍是社交评论区样式，不是传统纸质读者来信；
- 没有复刻任何一家真实报纸的版面，只复刻版式惯例。

---

## 2. 数据模型

`js/data/newsroom.js` 是一个国家一份档案，字段全部可选，缺省落回 `default`：

```js
{
  mastheadName: "RHEINISCHE WIRTSCHAFT",  // 报名（虚构）
  tagline: "WOCHENAUSGABE · DÜSSELDORF",  // 副题 / 版次说明
  city: "Düsseldorf",                     // 署名地点
  mastheadStyle: "center" | "left",       // 报头对齐
  ruleTop: 4, ruleBottom: 1,              // 报头线宽（px）
  dateStyle: "id-long" | "en-long" | "de-long" | "en-us",
  issueLabel: "NO." | "NR.",              // 期号前缀
  price: "3,20 €",                        // 报头右上角零售价
  section: "UNTERNEHMEN",                 // 版面名
  pageTag: "SEITE 1",                     // 页码写法
  readers: "LESERBRIEFE",                 // 读者来信栏名
  byline: "Von der Redaktion",            // 署名
  captionPrefix: "Illustration:",         // 配图说明前缀
  caption / captionPass: "…",             // 配图说明（命中 / 零命中）
  likeLabel: "Zustimmung",                // 引文里的点赞单位（suka / likes / Zustimmung）
  demoLabel: "Demodaten",                 // 评论下方的“演示数据”标记
  stamp: "DEMO · FIKTIV",                 // 配图角标
  followup: "…",                          // 多命中时追加的编辑说明
  kicker: { gesture: "GESELLSCHAFT", … } | null,  // 眉题映射（按规则类目）
  dropCap: true | false,
  justify: true | false,
  layout: {
    photo: "beside" | "hero",   // 主图与头条并排 / 通栏
    photoWidth: 38,             // beside 时主图占版心宽度（%）
    columns: 2,                 // 正文栏数
    columnRule: false,          // 栏间竖线
    lead: "drop" | "bold" | "plain",  // 首段：首字下沉 / 加粗第一句 / 普通
    quote: "center" | "box"     // 引文样式
  },
  pass: { headline, headlineZh, lede, ledeZh }    // 零命中版文案
}
```

### 渲染怎么消费

| 字段 | 落点 |
|---|---|
| `mastheadName` / `tagline` | 报头、dateline 中栏 |
| `mastheadStyle` | `<header class="masthead align-left">` |
| `ruleTop` / `ruleBottom` | `.sheet--de .masthead { border-top-width }` 等 |
| `dateStyle` | `narrate.js` 的 `dateLine()` |
| `price` + `issueLabel` | dateline 右栏：`3,20 € · NR. 321` |
| `section` / `pageTag` | 版面条左 / 右 |
| `readers` | 评论区标题 |
| `byline` + `city` | 署名行 |
| `captionPrefix` | 配图说明前缀（说明正文里不重复写前缀） |
| `likeLabel` / `demoLabel` | 引文点赞单位、评论下方的演示数据标记（避免英文报里冒出印尼语 `suka`） |
| `stamp` | 配图角标（DEMO · FICTION / FIKSI / FIKTIV） |
| `kicker` | 头条上方的眉题；`null` 则不渲染 |
| `dropCap` / `justify` | 纸面的 `no-dropcap` / `no-justify` 类 |
| `layout.photo` | 稿件的两种版式：`beside`（头条与图并排）或 `hero`（通栏主图） |
| `layout.photoWidth` | `beside` 时主图宽度（CSS 变量 `--photo-w`） |
| `layout.columns` / `columnRule` | 正文栏数与栏线 |
| `layout.lead` | 首段处理：`drop` 首字下沉、`bold` 加粗第一句、`plain` 普通 |
| `layout.quote` | 引文：`center` 细线居中、`box` 方框左对齐 |
| `pass` | 零命中时的「本期无新闻」版 |

---

## 3. 新增一个国家

1. **身份**（`rules.js` 的 `COUNTRIES`）：`code / name / en / region / flag / lang / langLabel`；
2. **编辑部档案**（`newsroom.js`）：照抄一份现有档案，改报头、日期、栏目、价格、页码、眉题、正文习惯，
   **以及版面结构**（主图并排还是通栏、正文几栏、首段怎么处理、引文什么样式）；
3. **规则**：给这个国家写规则条目（文案关键词 + 画面要素 + 报纸素材）。

选择器、规则统计、画面要素表都会自动出现这个国家；
渲染层不需要改一行代码——这是这套 skill 的全部意义。

---

## 4. 已知边界

- 报纸、媒体名、评论者全部虚构，**不复刻任何真实媒体的版面**；这里复刻的是"版式惯例"，不是"某一家报纸"；
- 阿拉伯语等 RTL 市场尚未支持：`direction` 字段预留，但排版镜像、阿拉伯字体栈还没做；
- 德文的加粗导语（Fettvorspann）已按 `lead: "bold"` 实现为「加粗第一句」；更讲究的做法是加粗前两段，暂未做；
- 英文的 deck（副题）尚未实现，因为当前规则库没有对应文案；
- 通栏主图在没有导入图片时是一张「素材截图卡」，不是真照片——这是刻意的诚实处理；
- 日期、期号、价格是演示值；期号按当年第几天生成，价格是固定示例。

## 5. 后续

1. 加 `direction: "rtl"` 与阿拉伯字体栈，做真正的海湾阿语版；
2. `deck` 字段：由叙事层（知乎直答）一并生成副题；
3. `leadStyle: "drop" | "bold" | "plain"`：把德式粗导语做成选项；
4. 城市级差异（雅加达 vs 泗水、利雅得 vs 吉达）；
5. 编辑部档案加"可信度/语气"参数，让同一国家的不同报纸人格可切换。
