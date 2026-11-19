# 视觉识别 Skill：图片上传后自动判断画面要素

> 适用：`js/vision.js`、`js/app.js` 的图片上传与「画面里有什么」面板
> 原则：**图片不出本机，模型在浏览器里跑；能自动判断的自动勾，判不了的明确说判不了。**

---

## 0. 一句话

用户上传一张海报，产品应该自己读出文字、看出酒杯/酒瓶/人物/泳装/猪，
把对应的画面规则直接勾上；而不是让用户先替产品做审核。

---

## 1. 管线

```
图片文件
  ├─ Tesseract.js（本地 worker + 13 个语言包）
  │    → 海报文字；文字再走关键词规则
  ├─ COCO-SSD（本地 ssdlite_mobilenet_v2）
  │    → person / wine glass / bottle / cup / dining table …
  ├─ MobileNet（本地 ImageNet 分类）
  │    → beer glass / beer bottle / wine bottle / bikini / hog …
  └─ 文件名线索
       → beer-1889.jpg → 酒类；pork-ad.jpg → 猪肉
```

三条链路并行；任一条失败都不影响其他链路。

---

## 1.1 扫描件 PDF

PDF 先走文本层；没有文本层时：

1. 浏览器 POST 到本机 `POST /api/ocr-pdf?lang=...`；
2. `scripts/ocr-pdf.py` 用 PyMuPDF 把前 3 页渲染成图片（200 dpi）；
3. Tesseract CLI 按目标国语言识别，返回 UTF-8 文字；
4. 输入框显示「扫描件 PDF 已用本机 OCR 识别文字，可能有少量误差」；
5. 临时 PDF 和页面图片处理完即删。

前提：本地 dev-server + Python 的 `pymupdf` / `Pillow` + 系统 Tesseract。

### 1.2 公网 / 无服务端时的浏览器兜底

本机 `/api/ocr-pdf` 不可用时，同一份 PDF 会自动走浏览器路径：

1. pdf.js 渲染前 **2 页**，`scale: 2`（pdf.js 以 72 dpi 为基准，约 144 dpi；本机服务是 200 dpi）；
2. 渲染参数用 `intent: "print"`：关掉 pdf.js 的 `requestAnimationFrame` 调度，避免后台标签页/最小化窗口里渲染一直卡住；
3. 把 canvas 交给 Tesseract.js（与图片 OCR 同一套 13 个语言包）；
4. 输入框显示「扫描件 PDF 已用浏览器 OCR 兜底识别（质量可能略低），可检查后修改」；
5. 单页失败会跳过继续下一页；全部失败才报「扫描件 OCR 也失败」，不假装成功。

限制：只取前 2 页、速度低于本机 Tesseract、复杂版式/大文件可能超时或内存不足。本地服务仍是更快更稳的主路径。

### 语言包

`vendor/tessdata/` 已包含 13 个语言包（tessdata_fast）：

`eng`、`chi_sim`、`ind`、`ara`、`deu`、`jpn`、`fra`、`por`、`kor`、`vie`、`tha`、`pol`、`hin`

目标国 → OCR 语言：

| 市场 | OCR 语言 |
|---|---|
| 印尼 | `ind+eng+chi_sim` |
| 沙特 / 阿联酋 / 埃及 | `ara+eng+chi_sim` |
| 德国 | `deu+eng+chi_sim` |
| 法国 | `fra+eng+chi_sim` |
| 巴西 | `por+eng+chi_sim` |
| 日本 | `jpn+eng+chi_sim` |
| 韩国 | `kor+eng+chi_sim` |
| 波兰 | `pol+eng+chi_sim` |
| 印度 | `hin+eng+chi_sim` |
| 泰国 | `tha+eng+chi_sim` |
| 越南 | `vie+eng+chi_sim` |
| 美国 / 尼日利亚 | `eng+chi_sim` |

始终带 `chi_sim`，因为投放素材本身可能是中文海报；目标国语言包用于读当地文案。

## 2. 哪些画面要素能自动判断

| 画面要素 | 自动证据 | 阈值 |
|---|---|---|
| 饮酒或碰杯画面 | COCO `wine glass`；MobileNet 酒类类别；`bottle` + `person`；OCR/文件名出现 beer/wine/… | wine glass ≥0.35；MobileNet ≥0.15 |
| 猪肉或猪形象 | MobileNet `hog` / `wild boar`；OCR/文件名出现 pork/bacon/ham | ≥0.12 |
| 泳装或暴露着装 | MobileNet `bikini` / `swimming trunks` / `maillot`；OCR/文件名出现 swimsuit/beach | ≥0.12 |
| 男女亲密接触 | 两个 `person` 框重叠比例 | 重叠 ≥0.28 |
| 海报文字 | Tesseract OCR | 置信度 ≥40，且通过文字质量检查 |

**不能可靠自动判断的**：用左手递物、用手指人、触碰头部、鞋底朝向、地图/政治符号、极右符号、儿童出镜、女性露发/未戴头巾。
这些仍保留人工修正入口；产品不假装“看懂了”。

---

## 3. OCR 文字质量闸门

Tesseract 对艺术字/复古海报容易出乱码。把乱码自动填进文案，比不识别更糟。

必须同时满足：

- Tesseract 置信度 ≥ 40；
- 字母数 ≥ 12；
- 至少 4 个 3 字母以上单词；
- 至少 2 个 4 字母以上且含元音的单词；
- 字母占文本比例 ≥ 55%；
- 至少 2 个常见英文词（the / and / chocolate / beer / offer / …）。

不满足就丢弃 OCR 文本，不写进输入框。

---

## 4. UI 行为

- 上传后显示「正在识别图片…」；首次加载模型约 20–40 秒，成功后浏览器缓存会快很多。
- OCR 最长等 45 秒、画面模型最长等 45 秒；超时只丢对应链路，不阻塞出报。
- 自动勾选后，完整勾选表折叠成「手动调整全部要素（已自动勾选 N 项）」；没有自动结果时才默认展开。
- 完成后显示：
  - `自动识别到：人物、杯子、啤酒杯`
  - `自动勾选：识别到酒类/酒杯`
- 自动勾选的 tag 直接进入 `state.tags`，和手动勾选等价。
- OCR 识别到可用文字且输入框为空时，自动填入，并提示“可继续修改”。
- 识别不到任何要素时，**不强制用户勾选**：允许直接出报，走零命中。
- 模型加载失败时显示原因，保留手动修正入口。

---

## 5. 模型文件

全部本地，避免运行时依赖 CDN：

```
vendor/tfjs/tf.min.js
vendor/tfjs/coco-ssd.min.js
vendor/tfjs/mobilenet.min.js
vendor/coco-lite/model.json + 5 个 shard
vendor/mobilenet/model.json + 4 个 shard
vendor/tesseract/tesseract.min.js
vendor/tesseract/worker.min.js
vendor/tesseract/tesseract-core-simd-lstm.wasm(.js)
vendor/tessdata/*.traineddata  13 个语言包（eng / chi_sim / ind / ara / deu / jpn / fra / por / kor / vie / tha / pol / hin）
```

首次加载后浏览器会缓存；离线也能继续用。

---

## 6. 实测

| 素材 | 自动结果 |
|---|---|
| Pexels 啤酒杯照片（文件名无提示） | 自动识别「杯子、啤酒杯、coffee mug」→ 自动勾选 **饮酒或碰杯画面** |
| 合成文字海报（SUMMER SALE / 50% OFF / PORK FREE） | OCR 读成 `SUMMER SALE 50% OFF PORK FREE - LIMITED STOCK`，自动填入文案，并自动勾选 **猪肉或猪形象** |
| 中文图片海报（夏季大促 / 全场五折 / 不含猪肉） | OCR 读到“猪肉”词，自动勾选 **猪肉或猪形象**；首行艺术字有误读 |
| 中文扫描 PDF | 识别出 **31 字**，显示“扫描件已用本机 OCR 识别，可能有少量误差” |
| Bock 啤酒海报（复古艺术字） | OCR 乱码被质量闸门拦下；COCO 识别人物/动物/海报；文件名 `beer-1889` → 自动勾选酒类 |
| Whitman’s 巧克力海报 | 识别人物/海报素材；无法可靠判断“女性露发”，不强行勾选 |
| 汉堡照片 + 干净文案 | 识别图片，无敏感要素；零命中正常出报 |

---

## 7. 不要做什么

- 不要把 OCR 乱码自动填进文案；
- 不要因为识别不到就阻止用户出报；
- 不要把“文件名含 beer”说成“视觉模型识别到啤酒”；
- 不要假装能识别手势、宗教符号、政治地图；
- 不要把图片上传到云端。

---

## 8. 发布前检查

- [ ] 上传啤酒/酒杯照片，能自动勾“饮酒或碰杯画面”？
- [ ] 上传含酒类文字的 poster，OCR 能读到并命中？
- [ ] OCR 乱码不会进入输入框？
- [ ] 图片只有人物、没有敏感要素时，能零命中出报？
- [ ] 模型加载失败有明确提示，不空屏？
- [ ] 图片不会离开本机？
