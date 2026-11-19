# 知乎黑客松 S3 · 赛道三「出海」— 查重与可复用件库

> 检索时间：2026-11-16
> 检索方式：GitHub Search API（按 star 排序）+ README 实读
> 用途：避免重复造轮子；同时确认"我们不是抄谁"

---

## 0. 结论先说

**近似项目确实有，但没有一个和我们要做的重合。** 三个最接近的：

| 项目 | 它做什么 | 和我们的差别 |
|---|---|---|
| `zhi816/firestorm-pr-180s` | 危机公关模拟**游戏**：随机抽一个翻车事件，180 秒写道歉声明，6 个 AI 网友公审，生成新闻头图 | 它的输入是**随机预置事件**、评的是**道歉写得好不好**、输出是**掉粉数**。我们输入**用户自己的文案**、评的是**哪一句埋的雷**、输出是**归因时间轴** |
| `kai-57-sh/AdVeto` | 送审前的 AI 律师：营销素材**合规**审查多 Agent 流水线，条款级证据链（GOAI 比赛项目） | 它做**法条合规**（B 端工具感），我们做**跨文化语境**+**叙事体验** |
| `yuluo554/ad-copy-compliance-skill` | 广告法极限词 Skill：确定性 DFA 扫描 + 三层规则包 + LLM 分层判定 + 148 案例基准 | 它是**中文广告法**，我们是**目标国文化禁忌**；但**架构可以完全照搬** |

**一句话：形式有人做过（危机公关游戏），领域有人做过（合规审查），但"用你自己的出海文案 → 预演它在目标国变成新闻头版 → 归因到具体某一句"这个组合，没找到。**

而 `firestorm` 的存在反而是好事：它证明这个形式**有人验证过能跑通**，而且它还是"期末作业"级别（README 里 `index.html` 都还没建），说明**完成度门槛不高**。

---

## 1. 直接近似项目（必须读完，防撞车）

| 项目 | ★ | License | 最后更新 | 能拿来干什么 | 风险 |
|---|---|---|---|---|---|
| [zhi816/firestorm-pr-180s](https://github.com/zhi816/firestorm-pr-180s) | 0 | none | 2026-11-08 | **流程可参考**：爆料 → 限时创作 → 6 人设公审 → 裁判打分 → 新闻图卡；"无 Key 自动降级到离线数据"的兜底设计值得抄 | 无 License = **不能抄代码**，只学结构 |
| [ocehuem/The-PR-Apocalypse](https://github.com/ocehuem/The-PR-Apocalypse) | 0 | none | 2026-06-29 | LangGraph 做的企业危机策略游戏，看它的状态机设计 | 同上 |
| [kai-57-sh/AdVeto](https://github.com/kai-57-sh/AdVeto) | 2 | Apache-2.0 | 2026-08-15 | 多 Agent 合规审查 + 条款级证据链的架构 | 它是"法条"，别做成同类 |
| [yuluo554/ad-copy-compliance-skill](https://github.com/yuluo554/ad-copy-compliance-skill) | 1 | **MIT** | 2026-10-25 | **最有价值的一个**：`确定性扫描 → LLM 分层判定 → 证据链` 三段式，正好解决"你是不是在套壳 GPT"的质疑 | 规则内容是中文广告法，要换掉 |
| [humanity4ai/project_human](https://github.com/humanity4ai/project_human) | 5 | MIT | 2026-11-07 | 9 个"人类能力" Agent Skill，含 **cultural sensitivity / crisis detection**，MCP 形式 | 通用能力，不是垂直方案 |

---

## 2. 可复用的架构（拿来当骨架，不重写）

| 项目 | ★ | License | 复用点 |
|---|---|---|---|
| [yuluo554/ad-copy-compliance-skill](https://github.com/yuluo554/ad-copy-compliance-skill) | 1 | MIT | **三层规则包**（法条/平台/词表）+ **DFA 确定性扫描器**（零依赖、可复现命中位置）+ **三态判定**（confirmed / exempt / uncertain）+ **真值基准 148 例**。→ 我们的"文化规则库"直接套这个结构 |
| [microsoft/TinyTroupe](https://github.com/microsoft/TinyTroupe) | 7659 | MIT | LLM 多智能体 persona 模拟（面向商业洞察）。→ 评论区"三种立场"的人格设计参考 |
| [tsinghua-fib-lab/AgentSociety](https://github.com/tsinghua-fib-lab/AgentSociety) | 1405 | Apache-2.0 | 社会模拟平台，有完整的"舆情传播"建模。→ 如果想做"舆情扩散"而不只是"评论" |
| [SpringWindsTeam/sarangbang](https://github.com/SpringWindsTeam/sarangbang) | 11 | Apache-2.0 | 韩语群聊舆情模拟引擎（LLM persona）。→ **最接近"评论区模拟"的现成实现** |
| [YSocialTwin/YSocial](https://github.com/YSocialTwin/YSocial) | 38 | **GPL-3.0** | 社媒数字孪生模拟 | ⚠️ GPL，**只读不抄** |

---

## 3. 数据集 / 知识底座（规则层的"事实来源"）

| 资源 | ★ | License | 内容 | 怎么用 |
|---|---|---|---|---|
| [SALT-NLP/CultureBank](https://github.com/SALT-NLP/CultureBank) | 51 | MIT | 从 TikTok / Reddit 挖出的**文化知识库**（含 HuggingFace 数据集） | 规则条目的"依据"来源之一；也能学它的 9 步流水线 |
| [AIM-Intelligence/XL-SafetyBench](https://github.com/AIM-Intelligence/XL-SafetyBench) | 20 | Apache-2.0 | **按国家划分**的跨文化 LLM 安全/敏感度基准 | **最有用的一个**：直接给你"哪个国家在意什么"的分类框架 |
| [google-research-datasets/D3code](https://github.com/google-research-datasets/D3code) | 8 | CC-BY-4.0 | 跨文化**冒犯性语言**平行标注（多国人标注同一句话） | 校准"这句话在 A 国冒犯、在 B 国没事"的证据 |
| [SalesforceAIResearch/CASA](https://github.com/SalesforceAIResearch/CASA) | 8 | NOASSERTION | LLM Web Agent 的文化/社会意识评测 | 评测方法论参考 |
| [KUIS-AI/cetvel](https://github.com/KUIS-AI/cetvel) | 32 | none | 土耳其语文化能力基准 | 参考题目设计方式 |
| [rustom/hofstedes-globe](https://github.com/rustom/hofstedes-globe) | 2 | MIT | Hofstede 六维文化模型可视化 | 做"国家文化画像"页面的现成思路（**别照抄地球仪，太像毕设**） |

---

## 4. UI / 呈现层（省下最多时间的地方）

| 项目 | ★ | License | 复用点 |
|---|---|---|---|
| [SamurAIGPT/social-post](https://github.com/SamurAIGPT/social-post) | 52 | none | **Next.js 14 + Tailwind 的"社交平台实时预览"组件**：LinkedIn / X / Instagram / Reddit / LINE 五种 mockup 卡片。→ 我们的"社媒截图"部分直接有参考实现 |
| [goddivor/tweet-generator](https://github.com/goddivor/tweet-generator) | 1 | none | 自定义假推文生成器（真推文样式） | 
| [kutay-atak/haber-var](https://github.com/kutay-atak/haber-var) | 0 | MIT | 九种**报纸排版模板** | 新闻头版的字体/分栏参考 |

> 新闻页建议**自己写**（Tailwind 半小时的事），但要抄它的**排版比例**：报头、日期线、栏宽、引文缩进。这个细节决定"像不像真报纸"。

---

## 5. Skill / 插件生态（可直接装进 OpenCode）

| 资源 | ★ | License | 说明 |
|---|---|---|---|
| [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) | 47427 | Apache-2.0 | 官方插件目录 |
| [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) | 58128 | NOASSERTION | 最大的 Claude Code / Skill 资源合集 |
| [wshobson/agents](https://github.com/wshobson/agents) | 42573 | MIT | 明确支持 **OpenCode** 的 agents/skills/commands 集合 |
| [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) | 97758 | MIT | MCP 服务器总目录 |
| [yzfly/Awesome-MCP-ZH](https://github.com/yzfly/Awesome-MCP-ZH) | 7838 | MIT | 中文 MCP 精选 |
| [hikari0511/awesome-amazon-ec-skills](https://github.com/hikari0511/awesome-amazon-ec-skills) | 260 | CC0-1.0 | **跨境电商场景的 Agent Skills 合集**（中文优先）→ 出海题材直接对口 |
| [yaolifeng0629/Awesome-independent-tools](https://github.com/yaolifeng0629/Awesome-independent-tools) | 2480 | AGPL-3.0 | AI 出海工具大全（找灵感用，**别抄**） |
| [BrunoMiguens/translating-products-skill](https://github.com/BrunoMiguens/translating-products-skill) | 8 | MIT | 产品本地化翻译 QA 的 Agent Skill | 
| [liguozheng-ac/J-gamelqa](https://github.com/liguozheng-ac/J-gamelqa) | 57 | MIT | 规则 + LLM 混合的本地化 QA 评测系统 | 

---

## 6. 查重维度对照表（我搜了哪些词）

| 搜索词 | 命中总数 | 是否有重合 |
|---|---|---|
| `culturebank` | 10 | 无 |
| `cultural benchmark llm` | 5633 | 无（都是论文基准） |
| `brand crisis simulation` | 628 | ⚠️ 有（firestorm 系列） |
| `localization qa llm` | 64 | 无 |
| `pr crisis llm` | 10 | ⚠️ 有（2 个游戏） |
| `ad compliance llm` | 41 | ⚠️ 有（AdVeto） |
| `news headline generator` | 0 | 无 |
| `social simulation llm agents` | 122 | 无（都是学术平台） |
| `出海 ai` | 203 | 无（都是工具导航站） |
| `cross-cultural dataset` | 28 | 无 |

**判断：在"跨文化 × 出海文案 × 舆情预演"这个交叉点上，GitHub 上没有现成产品。**

---

## 7. License 红线（写进仓库 README）

| 类型 | 能不能用 |
|---|---|
| MIT / Apache-2.0 / CC0 / CC-BY | 可以用，**保留版权声明**；CC-BY 需注明来源 |
| **GPL / AGPL** | 代码**不要直接复制**，只能读思路（YSocial、Awesome-independent-tools） |
| **无 License（none）** | 法律上默认"保留所有权利"，**一行代码都不能抄**，只能学结构（firestorm、social-post） |
| 数据集 | CultureBank(MIT) / D3code(CC-BY-4.0) 可用；使用时在 README 写明来源与版本 |

---

## 8. 下一步该验证的三件事

1. `firestorm-pr-180s` 的实际交互（看它的 proposal 文档，确认"6 人设公审"是怎么组织的）→ 决定我们评论区要不要也做 6 个；
2. `ad-copy-compliance-skill` 的 `references/` 规则包格式（三层 + MANIFEST + 锚点）→ 直接定我们的规则 schema；
3. `XL-SafetyBench` 的国家 × 敏感类别矩阵 → 决定我们第一版覆盖哪 3 个国家、哪 6 类禁忌。
