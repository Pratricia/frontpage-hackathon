# 参与维护

这是一个数据驱动的项目：**页面只是渲染层，真正的产品资产是规则库**。
提交前请先跑：

```bash
npm run check
```

自检会检查：国家字段、编辑部档案、风格包、版面骨架、规则字段与 ID、事实链接、
叙事完整性、样例引用、真实机构名，以及每国最低 6 条规则。

---

## 数据分层

| 文件 | 作用 | 谁在改 |
|---|---|---|
| `js/data/rules.js` | 手写规则（主库） | 人 |
| `js/data/rules-auto.js` | 自动发现规则（生成文件） | `npm run discover` |
| `js/data/newsroom.js` | 报头 / 日期 / 栏目 / 价格 / 读者栏 | 人 |
| `js/data/edition-zh.js` | 中文对照版的报名 / 城市 / 栏目 / 页码 | 人 |
| `js/data/paper-style.js` | 标题字体、栏数、导航条、报头小耳、竖排 | 人 |
| `js/data/front-structure.js` | 简讯栏 / 导读条 / 底部方框 / 次稿数量 | 人 |
| `js/data/local-terms.js` | 当地语言触发词 | 人 |
| `js/data/facts.js` | 知乎检索结果（生成） | `npm run facts` |
| `js/data/narratives.js` | 知乎直答文案（生成） | `npm run narratives` |
| `js/data/samples.js` | 演示样例 | 人 |
| `js/custom-rules.js` | 浏览器里的企业自定义规则 | 用户 |

> `rules.js` 里的字符串一律使用「」或 „ “，不要用半角双引号，避免手改配置时把 JS 写坏。

---

## 添加一条规则

1. 在 `rules.js` 追加对象，字段照抄现有规则：

```js
{
  id: "DE-08",
  country: "DE",
  category: "tone",           // gesture|modesty|religion|politics|symbol|child|legal|tone|time|language
  severity: 2,                // 1 提示 / 2 警告 / 3 引爆
  keywords: ["中文触发词"],
  query: "德国 广告 …",       // 用于取知乎依据
  title: "中文短标题",
  why: "为什么在当地会惹怒人",
  fix: "怎么改",
  headline: "当地语言标题",
  headlineZh: "中文对照",
  lede: "当地语言导语",
  ledeZh: "中文对照",
  comments: [
    { stance: "anger",   name: "本地人名", text: "当地语言", zh: "中文", likes: 800 },
    { stance: "defend",  name: "本地人名", text: "当地语言", zh: "中文", likes: 200 },
    { stance: "observe", name: "本地人名", text: "当地语言", zh: "中文", likes: 400 }
  ],
  source: { label: "编辑整理", url: "" }
}
```

2. 画面类规则：`keywords: []`，加 `visual: { tag, hint }`。
3. 跑 `npm run check`，再跑 `npm run facts -- --only=DE-08` 和 `npm run narratives -- --only=DE-08`。

### 规则验收标准

- 能具体到**一个场景**：数字、颜色、动物、身体部位、节日、礼物、称呼、照片、食物、手势；
- 中文触发词与当地语言触发词都要有（`local-terms.js` 可补变格/缩写）；
- 评论必须有 anger / defend / observe 三种立场，且不是三条一样的句式；
- 不写真实媒体、品牌、人物、监管机构；不引法条编号；
- 不重复已有标题。

---

## 添加一个国家

新增国家不是只加一个下拉项，至少要同时满足：

1. **身份**：`rules.js` 的 `COUNTRIES`（code / name / en / region / flag / lang / langLabel / queries）；
2. **编辑部档案**：`newsroom.js`（报头、日期、期号、价格、栏目、读者栏、署名、零命中版文案）；
3. **中文版档案**：`edition-zh.js`（中文报名、城市、栏目、页码；不写会过不了自检）；
4. **风格包**：`paper-style.js`（标题字体、栏数、导航条、报头小耳/色块、竖排）；
5. **版面骨架**：`front-structure.js`（简讯栏位置、导读条、底部方框、次稿数量）；
6. **至少 6 条规则**，覆盖至少 4 个类目；
7. **参考来源**：`compliance-sources.js` 增加该国自律/监管机构入口；
8. **当地语言触发词**：`local-terms.js` 视需要补充；
9. 跑 `npm run facts` / `npm run narratives`，再跑 `npm run check`。

达不到 6 条规则的国家**不要加**——空的选项会让人以为“支持”，实际什么都查不出来。
想快速长规则可以先用 `npm run discover -- --country=XX --count=20`，再人工审一遍。

---

## 禁区

- 不提交 `.env`、Access Secret、任何密钥；
- 不使用真实媒体名、真实品牌、真实人物、真实监管机构名；
- 不把检索结果或模型输出说成“法律依据”；
- 不为了让样例好看而伪造命中或链接。
