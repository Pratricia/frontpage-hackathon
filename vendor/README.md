# 本地视觉模型

这些文件只用于浏览器端图片识别，图片不会上传。

| 目录 | 内容 | 来源 / 许可 |
|---|---|---|
| `tfjs/` | TensorFlow.js、COCO-SSD、MobileNet 运行库 | npm / Apache-2.0 |
| `coco-lite/` | ssdlite_mobilenet_v2 权重（5 个 shard） | tfjs-models / Apache-2.0 |
| `mobilenet/` | MobileNet v2 1.0 权重（4 个 shard） | tfjs-models / Apache-2.0 |
| `tesseract/` | Tesseract.js、worker、WASM core | tesseract.js / Apache-2.0 |
| `tessdata/` | 13 个语言包（eng / chi_sim / ind / ara / deu / jpn / fra / por / kor / vie / tha / pol / hin） | tessdata_fast / Apache-2.0 |
| `pdfjs/` | pdf.js 文本层解析 + 页面渲染 | Mozilla / Apache-2.0 |

模型只在首次使用时加载，之后浏览器缓存；离线也能继续识别。
