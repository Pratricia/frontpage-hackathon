# 头版 FrontPage

**发出去之前，先看它会变成什么新闻。**

把一段准备投放到海外的文案（广告语 / 商品标题 / 社媒帖 / 商务邮件）粘进来，选一个国家，
它会生成左右两张完整的报纸头版：左边是目标国语言的原文版，右边是同一版式的中文对照版；
再点一下，就能看到这场舆论是怎么被哪句话、哪个词点着的。

> 知乎黑客松 S3 · 湾区共创季 · 赛道三「AI × 出海」

---

## 30 秒启动（换新设备也照这个来）

项目是**纯静态、零构建、零 npm 依赖**的，不需要 `npm install`。

### Windows

1. 安装 **Node.js 22 LTS 或更新版本**（20+ 也能跑；没装过就点这里：<https://nodejs.org/zh-cn/download>，或在终端执行 `winget install OpenJS.NodeJS.LTS`）；
2. 双击项目根目录的 **`start.cmd`**；
3. 浏览器会自动打开 `http://127.0.0.1:8399`。

### macOS / Linux

```bash
# 安装 Node.js 22 LTS 或更新版本后，在项目根目录执行：
bash start.sh
```

浏览器会自动打开 `http://127.0.0.1:8399`。如果端口被占用：

```bash
FP_PORT=8400 bash start.sh
```

Windows 同理：`set FP_PORT=8400` 后再双击 `start.cmd`。

### 完全不想装东西？

也可以直接双击 `frontpage/index.html`。界面和样例能看，但浏览器对 `file://` 有限制，
**文件导入、图片 OCR、扫描 PDF 可能不可用**——正式演示请用上面的启动脚本。

---

## 一键部署到公网（0 元）

不需要买服务器，也不需要买域名。免费平台会给一个 `*.netlify.app` / `*.pages.dev` 地址。

### 最省事：Netlify Drop

1. Windows 双击 **`deploy.cmd`**；macOS / Linux 执行 `bash deploy.sh`；
2. 脚本会生成 `frontpage/dist/`（只含网站文件，不含 `.env`、脚本和文档），并打开 Netlify Drop；
3. 把 **`frontpage/dist` 整个文件夹**拖进网页；
4. 得到免费公网地址，注册免费账号后可以改一个好记的名字。

也可以手动执行：

```bash
cd frontpage
npm run static     # 生成 frontpage/dist
```

然后把 `dist` 拖到 <https://app.netlify.com/drop>。

### 其他免费选择

| 平台 | 免费地址 | 说明 |
|---|---|---|
| Cloudflare Pages | `xxx.pages.dev` | 推荐，全球 CDN、带宽免费 |
| Netlify | `xxx.netlify.app` | 拖文件夹即可，最省事 |
| GitHub Pages | `username.github.io/仓库名/` | 可把 `dist` 内容推到仓库，也可直接发布整个仓库后访问 `/frontpage/`（按钮会按域名自动置灰） |
| Vercel | `xxx.vercel.app` | 也可用，国内访问偶尔不稳 |

> 自定义域名才需要花钱（`.com` 约 ¥60–120/年），黑客松演示不需要。

### 公网版的边界

公网静态站没有本地 Python/Tesseract 服务，但扫描 PDF 有一条**浏览器 OCR 兜底**：

- **普通 PDF 文本层、DOCX、TXT、CSV、图片 OCR、样例出报**：正常；
- **扫描件 PDF**：自动把前 2 页渲染成图片，再交给浏览器里的 Tesseract.js 识别；小文件可用，速度比本地慢，复杂版式或大文件可能失败，失败会明确提示；
- **规则库里的“知乎实时发现”**：公网不可用（密钥只在本地服务端），按钮会置灰并标注“公网只读”；内置 194 条规则仍可正常使用。

视频里可以完整展示本地扫描 OCR 和实时发现；公网演示页会自动走浏览器兜底或明确报错。

---

## 启动后先看什么

点任意样例标签，最快的是「印尼 · 零食广告」。也可以直接打开深链接：

```
/?demo=id-snack                 印尼 · 零食广告（4 处命中，最典型）
/?demo=de-quote                 德国 · 报价邮件（4 条规则）
/?demo=de-clean                 德国 · 干净版本（零命中，展示诚实降级）
/?demo=de-quote&screen=timeline 直接进入归因页
/?demo=id-snack&view=orig       只看原文版
/?demo=id-snack&view=zh         只看中文版
```

支持的输入：

- 直接粘贴中文或当地语言文案；
- `.txt` / `.md` / `.csv`；
- `.docx`（浏览器内解压，不上传）；
- `.pdf`（先读文本层；扫描件走本地 OCR）；
- 图片（作为配图，并自动做 OCR + 画面识别）。

图片识别全部在本机浏览器里跑，**不上传**；模型已随仓库放在 `frontpage/vendor/`，首次加载后缓存。

---

## 环境要求

| 功能 | 需要什么 |
|---|---|
| 看样例、粘文案出报、规则库、自定义规则 | 一个静态服务器（`start.cmd` / `start.sh` 已带） |
| DOCX / TXT / 文本层 PDF | 同上，浏览器内完成 |
| 图片 OCR + 视觉识别 | 同上；模型在 `vendor/`，无需联网 |
| 扫描件 PDF OCR | 公网可用浏览器兜底（前 2 页）；**本地服务更快更稳**：可选 Python 3.10+、PyMuPDF、Pillow、系统 Tesseract |
| 规则库“检查并新增” | **可选**：本地 dev-server + `ZHIHU_ACCESS_SECRET` |
| 重新生成事实 / 文案 | **可选**：知乎开放平台凭证 |

Node.js 建议 **20+**。项目没有第三方 npm 依赖，`npm install` 不是必需步骤。

### 检查当前设备是否齐全

```bash
cd frontpage
npm run doctor
```

会检查：Node 版本、端口占用、Python、PyMuPDF/Pillow、Tesseract、13 个语言包、`.env` 是否存在。
缺少可选项不会阻止基础出报，只会让对应功能降级。

---

## 可选：让扫描 PDF OCR 也能用

### Windows

```bat
setup-ocr.cmd
```

脚本会安装 Python 依赖，并尝试用 `winget` 安装 Tesseract。
如果安装后提示找不到 `tesseract`，把完整路径写进环境变量再启动：

```bat
set FP_TESSERACT=C:\Program Files\Tesseract-OCR\tesseract.exe
start.cmd
```

### macOS

```bash
brew install tesseract
python3 -m pip install --user pymupdf pillow
bash start.sh
```

### Linux（Debian / Ubuntu）

```bash
sudo apt install tesseract-ocr
python3 -m pip install --user pymupdf pillow
bash start.sh
```

语言包不用另外装：`frontpage/vendor/tessdata/` 已带 13 个（`eng / chi_sim / ind / ara / deu / jpn / fra / por / kor / vie / tha / pol / hin`）。

---

## 目录结构

```
zhihu-s3/
├─ README.md                  ← 你正在看的启动 / 部署说明
├─ start.cmd / start.sh       一键启动（Windows / macOS·Linux）
├─ deploy.cmd / deploy.sh     生成静态发布包并打开 Netlify Drop
├─ setup-ocr.cmd              可选：安装扫描 PDF OCR 依赖
├─ .env                       本地密钥，绝不提交、绝不部署
├─ frontpage/                 真正的前端应用（静态站根目录）
│  ├─ index.html
│  ├─ css/  js/  vendor/
│  ├─ scripts/                本地服务、自检、OCR、静态打包
│  ├─ package.json
│  └─ README.md               产品与架构详情
├─ docs/                      产品、视觉、编辑部、开发日志
└─ research/                  调研材料
```

**部署时只需要 `frontpage/` 里的 `index.html`、`css/`、`js/`、`vendor/`。**
`deploy.cmd` 会只把这些复制到 `frontpage/dist/`，不会带上 `.env` 和开发脚本。

---

## 安全说明

- **不要把 `.env` 发给别人，也不要上传到静态站。** 它含知乎 Access Secret；`.gitignore` 已忽略。
- 前端没有任何凭证；事实层和叙事层是构建期落盘的静态数据。
- 静态发布包 `dist/` 不包含 `.env`、`scripts/`、`docs/`。
- 分享压缩包前，确认根目录 `.env` 没有被一起打包。

---

## 自检与常用命令

在 `frontpage/` 下：

```bash
npm run doctor   # 检查这台设备能不能跑、哪些可选能力缺失
npm run check    # 数据自检：规则 / 国家 / 事实 / 文案 / 样例 / 覆盖空白
npm start        # 等价于 start 脚本，但不自动开浏览器
npm run static   # 生成 frontpage/dist
```

正常输出：

```
规则 194 / 国家 15 / 事实 864 / AI 文案 194 / 样例 17 / 覆盖空白 0
自检通过。
```

---

## 常见问题

**双击 `start.cmd` 后窗口一闪就没了**
说明 Node 没装或不在 PATH。安装 Node 22 LTS 后重试；脚本会给出提示。

**端口 8399 被占用**
先关掉正在运行的旧服务，或设置 `FP_PORT=8400` 再启动。

**图片 OCR 一直转圈**
首次要加载本地视觉模型和语言包（约几十 MB），加载完会缓存。检查浏览器控制台是否有 404；
确认是通过 `start` 启动，而不是 `file://` 直接打开。

**扫描 PDF 提示 OCR 不可用**
小文件在公网会自动走浏览器 OCR 兜底（前 2 页）；如果仍失败，通常是页数多、版式复杂或内存不足。
本地启动并安装 Python 依赖 + Tesseract 会更稳；也可以运行 `npm run doctor` 看缺哪一项。

**规则库点“检查并新增”失败**
这个功能只在本地 dev-server 下工作，需要 `.env` 里的 `ZHIHU_ACCESS_SECRET`；
公网静态站没有密钥接口，内置规则仍可正常使用。

**换电脑后要重新下载模型吗？**
不用。`frontpage/vendor/` 已经包含模型和 13 个语言包；把整个项目目录拷过去即可。

---

## 更多文档

- 产品与架构、规则库、降级路径：[`frontpage/README.md`](frontpage/README.md)
- 视觉识别 / OCR / 扫描 PDF：[`docs/视觉识别-skill.md`](docs/视觉识别-skill.md)
- 15 国报纸版面参数：[`docs/新闻编辑部-skill.md`](docs/新闻编辑部-skill.md)
- 决策与测试记录：[`docs/开发日志.md`](docs/开发日志.md)
- 75 秒演示视频分镜与旁白：[`docs/演示视频脚本.md`](docs/演示视频脚本.md)
- 贡献与新增国家门槛：[`frontpage/CONTRIBUTING.md`](frontpage/CONTRIBUTING.md)

---

本项目代码以 MIT 许可发布。报纸名、记者、评论者、品牌均为虚构演示，不指向真实机构。
