# 2026-12-13 首页继续优化 + SEO / GEO 规划

整体规划写进了权威文档 `SEO_GEO_PLAN.md` 的新 §0。本报告只记这次改了什么、怎么查的。

## 怎么查的

- 读线上首页和中文首页的原始 HTML：标题、description、h1/h2、结构化数据、站内链接。
- 本地构建（`VITE_SITE_URL=https://smartpanda.sg`）后扫描全部 152 个页面：标题宽度、description 宽度，以及每个页面在正文（`<main>`）里有几个页面链到它。
- 方法按 `~/ai-skills/seo-audit-consultant.md`。没有 Search Console 的按页数据，所以不判断排名。

## 发现与改动

| 发现 | 改动 |
|---|---|
| 智能家居服务页 `/smart-home/` 是“smart home installation Singapore”的主页面，但全站只有 2 个页面在正文里链到它 | `/homes/` 和 `/solutions/` 下 15 个方案页（中英各一份）的标题上方加了一级“智能家居 ›”链接，和已有的面包屑结构化数据（首页 › 智能家居 › 分组 › 页面）一致。正文链到它的英文页面从 2 个变成 17 个，中文同样 |
| 首页正文没有链到四个住宅类型页（BTO、组屋转售、公寓、有地） | 首页智能家居卡片下加四个链接，文字用住宅类型区块已有的名称。页面路径表挪到 `src/lib/homes.ts`，首页和智能家居页共用 |
| 上一轮改首页常见问题时拿掉了“Panda 智能是做什么的？”，这是 AI 引擎回答“这家公司做什么”时最容易直接引用的问答 | 放回首位，首页常见问题现为 7 问；FAQPage 标记读同一份列表 |
| 结构化数据里的标语还是 “Smart AI hardware and local systems in Singapore” | 改为与首页 h1 一致：“Smart home installation and digital signage in Singapore / 新加坡智能家居安装与数字信息屏” |
| 首页 description 后半句在说“桌面设备没有现货” | 改成卖点：断网可用、无月费（都是智能家居 FAQ 已写明的）。英文 156 字符，中文宽度 128。“没有现货”仍写在首屏导语和产品页 |
| 全站唯一超过 65 宽度的标题（`/guides/singapore-desk-display-nea-weather-lta-bus-esp32/`，69） | 改为 “ESP32 desk display for Singapore: NEA weather and LTA bus times”（62）。页面大标题和分享卡用的是 `heading`，不变 |

扫描中没有问题的项：
- 152 页标题不重复，description 都有且不超过 160 宽度；
- 每页一个 h1；
- 首页的正文和 FAQ 都在原始 HTML 里，不靠 JS 渲染。

## SEO_GEO_PLAN.md 的变化

- **开头定位**：从“Smart AI 硬件优先”改为 2026-12-12 起的“安装优先”，并写明公司名和业务线名。
- **新 §0**：
  - 页面分工：每类查询交给哪个页面。说明了首页和 `/smart-home/` 标题都以 “Smart Home Installation Singapore” 开头，以及什么数据出现时再改首页标题。
  - 本次改动。
  - P1–P3 优先级表：GBP、真实照片和评价、作者真名、统计、内容比例。
  - 每月固定问 AI 引擎的 10 个问题。
- **§6 每周选题轮换比例**：从“AI 硬件约 50%、软件约 30%、信息屏与智能家居合计约 20%”改为“智能家居约 40%、信息屏约 20%、AI 硬件约 25%、软件约 15%”。另加两篇不需要站长提供素材的智能家居选题：热水器定时、Zigbee / Wi-Fi / Thread 怎么选。
- **§1 作者一行**：文档原写“Panda Smart Home 团队”，实际页面署名是“Panda”（JSON-LD 是 Person “Panda”）。已改成实际情况，并列为 P2，等站长决定署真名还是公司名。
- **§7**：加了“看 smart home installation singapore 这类查询落在哪个网址”。

## 检查

- `npm run lint`、`npm run typecheck`、`VITE_SITE_URL=https://smartpanda.sg npm run build` 通过，预渲染 152 页；两个 Worker 自检通过。
- 浏览器冒烟测试 49 项全部通过。
- 构建产物核对：
  - 中英文首页的新 description 和新标语都已生效；
  - FAQPage 的 7 个问题与页面上显示的逐条一致；
  - 首页正文有四个住宅类型链接。
- 截图看过桌面和手机的首页智能家居卡片，以及 BTO 方案页的新路径。

## 线上核对（2026-12-13，提交 `194671d`）

部署流水线（Deploy run 49076551815）通过，Cloudflare 与 GitHub Pages 同时发布。线上逐项核对：

- `/`、`/zh/`、`/smart-home/`、`/homes/bto-smart-home/`、`/zh/homes/bto-smart-home/`、改了标题的那篇指南、`/faq/` 均返回 200。
- 中英文首页：新 description（断网可用、无月费）和新标语（JSON-LD slogan）已生效；FAQPage 7 问，第一问是“Panda 智能是做什么的？”/“What does Panda Smart do?”；正文有四个住宅类型链接。
- `/homes/bto-smart-home/` 与中文版标题上方有“智能家居 ›”链接，分别指向 `/smart-home/` 和 `/zh/smart-home/`。
- 指南标题线上为 “ESP32 desk display for Singapore: NEA weather and LTA bus times”。
