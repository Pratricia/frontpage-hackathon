# 读者来信 Skill：真实评论区里的人怎么说话

> 适用：`js/data/comments-polish.js`、`js/narrate.js` 的 `composeComments`、
> `scripts/generate-narratives.mjs` 的评论 prompt。
> 目标：让三条评论像三个真实的人，而不是三篇小社论。

---

## 0. 一句话

**真实评论不是“观点 + 理由 + 建议”，而是一个动作：骂一句、问一句、护一句、讲个自己的事，或者单纯看戏。**

---

## 1. 先看真实评论长什么样

从 Adweek 的危机报道里摘出的真实社交评论（只学写法，不抄内容）：

| 真实评论 | 它在做什么 |
|---|---|
| “That’s a lynching, yes?” | 一句反问，把判断塞进问题里 |
| “You should be disgusted that this ad was ever approved.” | 直接指控，第二人称 |
| “It is unconscionable how such a tasteless ad was cleared under your oversight. Is this what pays the bills?” | 先定性，再补一句反问 |
| “You need a fade or something?” | 不解释，纯嘲讽 |
| “There is NO REASON why WE should see an advertisement & immediately think of Strange Fruit…” | 全大写、无标点，情绪先于语法 |
| “everyone is insane.” | 五个词，站到“你们都太激动”的一边 |
| “KKKonverse” | 给品牌起外号，一个词完成攻击 |

共同点：

1. **短**。多数 3–15 个词，超过 25 个词就开始像文章。
2. **只做一件事**。骂就骂，护就护，讲经历就讲经历，不会三段论。
3. **有语法瑕疵**。省略主语、问号连打、句子不完整、大小写乱来。
4. **有立场，不求正确**。有人就是觉得“你们太敏感”，也有人就是来玩梗。
5. **会互相回应**。跟风一句“This.”、“Ini.”、“Genau.”，比再写一段分析更像评论区。

---

## 2. 十种常见评论人格

写每篇报纸的评论时，从下面挑 3–4 种，不要三篇都选同一种。

| 类型 | 作用 | 句式 | 例 |
|---|---|---|---|
| 短反应 | 先表态，不解释 | 2–6 词 + ？！… | “Seriously?” / “بجد؟” / “またかよ” |
| 反问/不信 | 把质疑塞进问题 | “X?? 从哪来的??” | “#1 by whom?” |
| 直接指控 | 第二人称，指向品牌 | “You should…” / “你们…” | “Read the room.” |
| 嘲讽/假夸 | 用夸奖完成羞辱 | “Great job, team.” | “cool cool cool” |
| 疲惫/又来了 | 不是愤怒，是麻了 | “又来了” / “every year” | “jeden tag. glaubt keiner” |
| 护短/和稀泥 | 替品牌找台阶 | “可能只是…” / “别上纲上线” | “It’s a stock photo. Calm down.” |
| 亲身经历 | 用一个小故事代替论证 | “我妈…” / “我在这行…” | “My mother would have handed it back without a word.” |
| 本地常识 | 一句话说明“这不该发生” | “在这里谁都知道…” | “Any local review takes 10 minutes.” |
| 玩梗/外号 | 用笑点传播 | 绰号、流行句式 | “source: trust me bro” / “5555” |
| 一句话跟风 | 附和上一条 | 2–8 词 | “ya kan?” / “ㅋㅋ” / “nah itu masalahnya” |

---

## 3. 三条评论怎么排

推荐节奏（不是固定模板）：

```
第 1 条：短反应 / 反问 / 直接骂（6–16 词，负责把人拉进来）
第 2 条：护短 / 疲惫 / 嘲讽（5–14 词，负责制造对立）
第 3 条：亲身经历 / 本地常识 / 看戏（6–20 词，负责让版面可信）
第 4 条：一句话跟风、跑题或元评论（2–8 词，负责“评论区感”）

也可以让第 4 条**直接回复前面的人**，点名用户名：

- `budi.s screenshot dari mana?`
- `julia, welche studie denn?`
- `みさき どの調査？`
- `taybrooks where's the data tho`

这比再写一句独立的观点更像评论区。
```

要求：

- **至少一条 ≤ 8 个词**；
- **至少一条是问句或不完整句**；
- **不要三条都给建议**；
- **不要三条都正确**：护短那条可以有点站不住脚，这才像真人；
- 点赞数不要平均：热评 1000–2500，护短 200–400，旁观 500–900，跟风 200–400。

---

## 3.5 去 AI 味：真实评论往往更无聊

AI 写评论的痕迹，不是“太愤怒”，而是**太会写**：

| AI 味 | 真实评论区 |
|---|---|
| 每条都有观点、有金句 | 有人只打 “???”、“ㅋㅋ”、“5555” |
| 每条都围绕文章主题 | 有人突然问“那配送费呢” |
| 每条语法完整 | “ss-nya kepotong tuh, liat full dulu” |
| 用户名是整齐的全名 | `rizky_ptra`、`dewi.angg`、`ㅇㅇ`、`ケンイチ` |
| 第 4 条一定要抖个机灵 | 第 4 条就是“nah itu masalahnya”、“ya kan?” |
| 中文翻译很书面 | “天啊”、“就是啊”、“没人信” |

具体做法：

1. **用用户名，不用全名**；允许下划线、点、数字、匿名 ID。
2. **每条不必都正确**：护短那条可以站不住脚，跟风那条可以没信息量。
3. **至少一条跑题**：配送、包装、客服、别的产品，都可以。
4. **至少一条有口语瑕疵**：缩写、错字、全小写、没标点。
5. **不要每条都当金句**：金句一多，就像文案，不像评论。
6. **中文对照要平**：把“sampai sekarang diomongin”翻成“到现在还念”，不要翻成“这件事至今仍被反复提起”。

---

## 4. 各语言的口语抓手

不是逐字翻译，是各自的“评论区语气”。

| 市场 | 短反应 | 护短/疲惫 | 本地常识/玩梗 |
|---|---|---|---|
| 印尼 | “tangan kiri??? ya Allah” | “kidal kali, bukan niat” | “yang ribut paling beli juga nggak” |
| 英文 | “Seriously?” / “Read the room.” | “Calm down.” | “anyway when does the sale end” |
| 德国 | “Ernsthaft?” / “Peinlich.” | “Regt euch ab.” | “und die lieferung dauert immer noch 5 tage” |
| 法国 | “Sérieux ?” / “La honte.” | “Respirez.” | “et le service client répond toujours pas” |
| 巴西 | “Sério isso?” | “Calma, gente.” | “e o frete?” |
| 日本 | “またかよ…” / “根拠は？” | “叩きすぎ。” | “それより新商品いつ出るの” |
| 韩国 | “진짜?” / “근거는?” | “왜 이렇게 난리인지.” | “ㅋㅋ” |
| 阿拉伯 | “بجد؟” / “عيب.” | “بطلوا تهويل.” | “طيب المنتج نفسه حلو؟” |
| 波兰 | “Serio?” / “Brak słów.” | “Przesada.” | “a kiedy promocja na kawę” |
| 泰国 | “จริงดิ” / “ไม่ไหว” | “อย่าเพิ่งดราม่า” | “5555” |
| 越南 | “Thật á?” | “Làm quá lên.” | “giao hàng có nhanh không” |

---

## 5. 编码进产品

### 5.1 数据

`js/data/comments-polish.js` 覆盖演示最常用的 27 条规则，每条 **3–4 条**评论：

```js
{ stance: "anger", name: "…", likes: 2100, text: "…", zh: "…" }
```

第 4 条通常是短跟风/玩梗，让版面形成 2×2 的评论区，而不是三张孤零零的卡片。

**版面不贴“愤怒 / 辩护 / 旁观”标签。** stance 只用于数据、配色和自检，读者应该从语气里听出来，而不是被编辑告知。

### 5.2 覆盖顺序

`narrate.js` 里：

1. 有精修评论（`FP_COMMENTS_POLISH`）→ 用精修，保留 3–4 条；
2. 没有 → 用知乎直答生成的 3 条；
3. 再没有 → 用手写规则里的 3 条。

### 5.3 生成 prompt

要求模型：

- 三条各用一种语气；
- 至少一条 ≤ 8 个词；
- 允许口语、俚语、反问、省略句；
- 不要三条都给建议；
- 不要编真实人名、机构名、数字。

### 5.4 自检

`scripts/self-check.mjs` 会检查：

- 精修评论必须是 3–4 条；
- 必须包含 anger / defend / observe；
- 每条都有 name / text / zh；
- 三条都超过 100 字符时给出“像社论”的警告。

---

## 6. 不要写成什么样

| 不要 | 为什么 |
|---|---|
| 三条都是“观点 + 原因 + 建议” | 像三篇小社论，不像评论 |
| 三条都礼貌、都正确 | 真实评论区一定有人护短、有人发疯、有人看戏 |
| 每条都 40 字以上 | 手机上没人这么打字 |
| “网友一致认为” | 真实报道写 “some users”，评论区也从来不一致 |
| 编具体转发量、日期、机构名 | 一眼假 |
| 用真实品牌、真人、监管机构 | 产品底线 |
| 辱骂、歧视、人身威胁 | 不做，也不允许模型生成 |

---

## 7. 发布前检查

- [ ] 至少一条短到 8 个词以内？
- [ ] 至少一条是问句或不完整句？
- [ ] 三条不是同一个句式？
- [ ] 有一条护短/疲惫，而不是三条一起骂？
- [ ] 有一条像“人说的话”，而不是“分析结论”？
- [ ] 第 4 条跟风/玩梗是否自然，不是硬凑？
- [ ] 没有真实机构名、真实人名、具体日期和转发量？
- [ ] 中文对照保留了口语，不是把俚语翻成书面语？
