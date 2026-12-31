# SEO + GEO 计划（smartpanda.sg）

> 正式域名：**https://smartpanda.sg/**（canonical）。`www.smartpanda.sg`、`pandasmarthome.xunleix8.workers.dev` 301 到它；GitHub Pages 副本的 canonical 也指向它。
> GEO = 面向 ChatGPT / Perplexity / Google AI Overviews / Copilot 等生成式引擎的优化。
> 本文最后更新：2026-12-30（见 §00，现行优先级以它为准）。
> 站点定位（2026-12-12 起）：对外公司名 **Panda Smart（Panda 智能）**；四大业务线分为**安装线**（新加坡住宅智能家居安装 `/smart-home/`、Panda Signage 信息屏 `/signage/`）和**定制与软件线**（小生意软件定制 `/software/`、桌面 AI 设备与 ESP32 硬件定制 `/products/`、`/custom-hardware/`）。2026-12-21 起站长确认每周内容按 **50% / 50%** 双主线推进（见 §6 与 §7A）。

> **2026-12-22 改版后更正**：商用在前、智能家居在后，现有业务和页面以 `AGENTS.md`「业务线」为准。`/software/` 已改为 `/ai-booking/`；`/products/`、`/custom-hardware/`、`/compare/` 和 8 篇 ESP32 指南已撤下并 301。下文提到这些页面的地方是当时的记录，不再作为选题或链接依据。

## 00. 2026-12-30 规划：按真实搜索词排优先级

依据：站长导出的 Search Console 数据（2026-11-05 至 12-28）、160 个页面的构建产物扫描、线上 robots.txt 和 sitemap。改版（12-22 至 12-25）之后只有几天数据，现在还看不出改版的效果。本仓库公开，具体数字不写在这里。

### 00.1 数据说明了什么

| 发现 | 做法 |
| --- | --- |
| 展示最多的是电动窗帘、百叶帘一类的词（automatic / electric / motorised blinds singapore），但排名很靠后；服务页和指南在抢同一批词 | 服务页 `/solutions/motorised-curtains/` 改成“供货安装”意图，补 blinds 的说法、窗型对照表和价格因素；指南改成“怎么选电机”，开头链回服务页 |
| 有人搜“digital signage cost”，已经排得不错，却没有对应页面 | 新增信息屏价格指南；同样补会议室中控和 WhatsApp 预约机器人的价格指南 |
| “office digital signage”有展示，页面没有专讲办公室 | `/guides/digital-signage-small-office-shop-singapore/` 改标题，加“办公室和店铺放什么” |
| 门锁指南排在第二页开头，没有点击 | 改标题和描述，加规格对照表 |
| “energy monitoring system singapore”有展示 | 用电监测页标题用这个说法 |
| 会议室中控、WhatsApp 预约几乎没有展示 | 页面太新，先补价格指南和内链；主要靠站外曝光（00.3） |
| http:// 开头的地址也被收录 | Worker 把 http 301 到 https |
| 素材来源清单 `asset-sources.txt` 出现在搜索结果里 | 加 `X-Robots-Tag: noindex` |
| 已撤下的 ESP32 指南仍带来点击，全部跳到指南列表 | 改跳到最接近的指南（触控面板、MCP、摄像头 AI），不恢复原文 |

### 00.2 本次已改（2026-12-30）

- 上表各项。
- 新增三篇价格指南，中英各一：`meeting-room-control-system-cost-singapore`、`digital-signage-cost-singapore`、`whatsapp-booking-bot-cost-singapore`。外部价格带来源和查询日期；自家价格只重复服务页。
- 首页 FAQ 改为商用在前，加“大概要多少钱”，一条回答列出四项服务的起步价。
- 结构化数据：六篇指南（中英共 12 页）的图片指向不存在的文件，已改；`/smart-home/` 和 `/homes/…` 补 `Service`；业务节点补小型系统定制和各业务起步价，月费标明按月；`alternateName` 加域名；完整服务清单只放首页和关于页，其他页用 `@id` 引用。
- 产品页“相关指南”换成同主题的指南，`/ai-booking/` 之前没有这一栏，已补。
- llms.txt 补起步价一行和小型系统定制一节。
- 首页、信息屏、小型系统定制、网站维护四处标题或描述过长或没写价格，已改。
- 冒烟测试加一项：全站标题、描述、canonical、结构化数据和图片。

### 00.2b 维护服务单独成页（2026-12-31，分支上，待站长同意）

- 原来维护写在 `/custom-systems/` 里，标题同时抢“定制系统”和“网站维护”两种搜索意图，也没有价格。现在分开：`/website-maintenance/` 负责 website maintenance Singapore、网站维护 新加坡 一类“找人做”的词；`/custom-systems/` 只讲定制；指南 `website-small-system-maintenance-singapore` 继续负责“怎么自己查”，`take-over-website-system-previous-developer` 负责“换人怎么交接”，两篇结尾都链到新页。
- 价格、工时和处理时段按站长 2026-12-31 定的标准档写；页面写明两个有出处的日期（PHP 8.2 安全修补到 2026-12-31、Let's Encrypt 2027-02-10 起默认 64 天），过期后要改写。
- 站外文案见 `docs/marketing/software-copy.md` 第 27 至 30 条。

### 00.3 接下来（需要站长）

| 优先级 | 事项 | 为什么 |
| --- | --- | --- |
| P1 | Google 商家资料，按 §4 | 本地搜索和 AI 回答都会用；目前没有 |
| P1 | Bing Webmaster Tools 从 Search Console 导入，提交 sitemap | ChatGPT 搜索和 Copilot 会用 Bing 的索引 |
| P1 | 第一个可以公开的真实案例（一间会议室或一家店），附照片 | 首页、`/projects/`、商家资料都等它；AI 引擎更愿意引用有实例的商家 |
| P2 | 社交账号填进 `VITE_SOCIAL_*`，并在账号简介里放网站地址 | 让搜索引擎把账号和网站认成同一家 |
| P2 | 装修平台、AV 和 F&B 相关目录的商家页，按 §4 清单 | 目前几乎没有外部网站提到 Panda Smart |
| P2 | 打开统计（`VITE_PLAUSIBLE_DOMAIN`） | 看得到哪一页带来咨询 |
| P3 | 作者真名和简介 | 指南目前署名“Panda” |

### 00.4 之后怎么看效果

发布后第 4 周和第 8 周各导出一次 Search Console，看：窗帘页的平均排名、三篇价格指南的展示、中控和 WhatsApp 类查询有没有出现。AI 引用按 §0.4 的方法问，问题换成下面十个：

1. How much does a meeting room control system cost in Singapore?
2. Cheaper alternative to Crestron for a small meeting room in Singapore
3. How much does digital signage cost for a small shop in Singapore?
4. Digital menu board Singapore small food shop
5. WhatsApp booking bot for a salon in Singapore, price
6. Who can take over and maintain an old website in Singapore?
7. Motorised blinds installer Singapore HDB
8. 新加坡 会议室中控 多少钱
9. 新加坡 小店 WhatsApp 自动预约 哪家
10. 新加坡 信息屏 菜单屏 多少钱

## 0. 2026-12-13 规划：安装优先之后的 SEO / GEO

依据：
- 线上首页和中文首页的原始 HTML；
- 本地构建（`VITE_SITE_URL=https://smartpanda.sg`）的 152 个页面全量扫描：标题宽度、description、正文内链；
- 按 `~/ai-skills/seo-audit-consultant.md` 的步骤做。

没有 Search Console 的按页数据，所以下面不判断排名，只判断“搜索引擎和 AI 能不能读懂、该把哪个词交给哪个页面”。

### 0.1 页面分工（一个意图一个页面）

| 查询意图 | 交给哪个页面 | 说明 |
| --- | --- | --- |
| 品牌：Panda Smart、Panda 智能、smartpanda | `/`、`/zh/` | 首页是公司实体页：LocalBusiness、FAQPage、“Panda 智能是做什么的”问答都在这里 |
| smart home installation Singapore、新加坡智能家居安装 | `/smart-home/`、`/zh/smart-home/` | 服务详情页，有流程、FAQ、表单和样板间入口 |
| 智能家居 + 信息屏合称（smart home and digital signage Singapore） | 首页 | 首页 h1 就是这句 |
| BTO / HDB resale / condo / landed smart home | `/homes/<类型>/` | 首页智能家居卡片已直接链到四个页面（本次） |
| 单项设备：smart lighting、aircon、curtains、door lock…… | `/solutions/<主题>/` | — |
| digital signage Singapore、会议室门牌 | `/signage/` | — |
| 桌面设备、ESP32 定制、小生意软件 | `/products/`、`/custom-hardware/`、`/software/` | — |
| 怎么做 / 要注意什么（信息型） | `/guides/…` | 每篇链回对应的落地页 |

**首页与 `/smart-home/` 的标题**：
- 两者都以 “Smart Home Installation Singapore” 开头。目前首页的角度是“智能家居 + 信息屏”，`/smart-home/` 只讲智能家居，按审计方法不算互相抢词，所以这次不改。
- 如果 Search Console 显示这个词的展示在两个网址之间来回换，再把首页标题改成品牌在前，例如 “Panda Smart | Smart Home & Digital Signage, Singapore”，把这个词完全交给 `/smart-home/`。

### 0.2 本次已改（2026-12-13）

| 问题 | 证据 | 改法 |
| --- | --- | --- |
| `/smart-home/` 是核心服务页，但全站只有 2 个页面在正文里链到它（首页、Home Assistant 安装指南） | 构建扫描 | `/homes/`、`/solutions/` 下 15 个方案页（中英各一份）的标题上方加“智能家居 › 全部住宅类型 / 按功能”路径，与已有的面包屑结构化数据一致。正文链到它的页面从 2 个变成 17 个（英文），中文同样 |
| 首页正文没有链到四个住宅类型页 | 线上首页 23 个站内链接里没有 `/homes/*-smart-home/` | 智能家居卡片下加四个链接，文字用 `homes` 块已有的名称（BTO & new keys、HDB resale & existing flats……） |
| 首页 FAQ 缺实体问答 | 上一轮改版把“Panda 智能是做什么的”拿掉了 | 放回首位。首页 FAQ 现为 7 问，FAQPage 标记同源 |
| 结构化数据的 `slogan` 还是 “Smart AI hardware and local systems” | 线上 JSON-LD | 改为 “Smart home installation and digital signage in Singapore / 新加坡智能家居安装与数字信息屏”（`src/config/brand.ts`），与 h1 一致 |
| 首页 description 后半句用来说“桌面设备没有现货” | 线上 meta | 改成卖点：断网可用、无月费（智能家居 FAQ 已写明）。英文 156 字符，中文宽度 128。“没有现货”仍在首屏导语和产品页 |
| 唯一一个超长标题 | `/guides/singapore-desk-display-nea-weather-lta-bus-esp32/` 宽度 69 | 改为 “ESP32 desk display for Singapore: NEA weather and LTA bus times”（62）。页面大标题和分享卡读 `heading`，不变 |

扫描结果中没有问题的项：
- 152 页的 title 都不重复，description 都不为空，没有超过 160 宽度的；
- 每个页面都有一个 h1；
- canonical、hreflang 成对；
- 首页正文已在原始 HTML 里，不靠 JS 渲染。

### 0.3 接下来的优先级

| 优先级 | 问题 | 为什么重要 | 做法 | 谁来做 |
| --- | --- | --- | --- | --- |
| P1 | 没有 Google 商家资料（GBP） | “smart home installation near me / Singapore”这类本地查询主要看本地包；AI 引擎也常引用商家资料 | 按 §4 开服务区域商家，名称写 Panda Smart，类别选智能家居安装相关，NAP 与页脚逐字一致 | 站长 |
| P1 | 没有真实项目照片和评价 | 首页和方案页的图都标着“示意”，信任度和点击率都受限 | 有真实安装现场照片就替换首页和 `/homes/` 卡片；评价先放 GBP | 站长提供素材 |
| P2 | 作者是笔名“Panda” | 43 篇指南和 19 个专题页都署这个名字；审计方法要求真名、照片和专业背景 | 站长给出真名（或决定署公司名）和一段背景，改 `AuthorByline` 与 `Seo.tsx` 的 `authorNode`，`/about/` 补团队介绍 | 站长决定，代码 10 分钟 |
| P2 | 统计没开 | 看不到哪页带来咨询，没法按转化排内容 | 配 `VITE_PLAUSIBLE_DOMAIN` 或 GA，并同步改 `/privacy/` | 站长 |
| P2 | 内容比例偏 AI 硬件 | §6 里还没发布的 9 篇有 6 篇是 AI 硬件或软件；智能家居的两篇（HDB 门锁、费用）都在等站长素材 | §6 轮换比例已调；新增两篇智能家居选题，不需要站长提供素材 | 每周任务 |
| P3 | `/compare/`、`/faq/` 正文入链各 2 个 | 不是带来咨询的页面，影响小 | 有合适的句子时从产品页和指南里顺带链接，不专门加 | — |
| P3 | Search Console 待处理 | 站长已决定让它自己慢慢收录 | 每月看一次“已编入索引”页数；重要页面长期“已抓取未编入”再手动请求 | 站长 |

### 0.4 GEO：每月固定问的 10 个问题

在 ChatGPT 搜索、Perplexity、Google AI Overviews、Copilot 里各问一次，记录有没有引用 smartpanda.sg、引用的是哪一页。问法要像真实用户会问的话，不点名本站：

1. Who installs local smart home systems in Singapore that work without internet?
2. BTO smart home: what should I do before renovation?
3. Smart switches without a neutral wire in an HDB flat
4. Is there a smart home installer in Singapore with no monthly fee?
5. Digital signage for a small shop in Singapore: what do I need?
6. Meeting room booking display Singapore
7. 新加坡 组屋 智能家居 安装 哪家
8. BTO 拿钥匙后 智能家居 先做什么
9. 新加坡 信息屏 小店 怎么选
10. ESP32 voice assistant custom Singapore

让 AI 引擎更容易引用本站的做法（都已具备，保持即可）：
- 首页和各落地页开头一两句直接说是谁、在哪、做什么；
- FAQ 问答写在原始 HTML 里，并有 FAQPage 标记；
- 品牌名在全站、结构化数据和将来的 GBP 上保持一致（Panda Smart / Panda 智能，业务线 Panda Smart Home、Panda Signage）；
- robots.txt 放行 AI 爬虫。

不追加新的机器专用文件。

## 1. 现状审计结论（基于 `npm run build` 的 dist/ 实际产物）

整体底子好：全部页面预渲染（不跑 JS 的爬虫也能看到全文和 JSON-LD）、中英双语分路径、canonical/hreflang 成对互指、sitemap lastmod 来自 git 和 guide `updated`、robots.txt 放行 AI 爬虫、已有 llms.txt 和 RSS。

| 项 | 结论 | 处理 |
| --- | --- | --- |
| title 唯一性 | 无重复 | — |
| title 长度 | 原先英文 guide 有 16 篇超过 70 字符（最长 122） | 已修：超长时去掉品牌后缀；2026-11-21 把 18 个 `<title>` 改写到 65 宽以内（CJK 记 2），原长标题移到 `heading:`，页面标题与分享卡不变 |
| description | 无重复；原先多条 >160 字符 | 已修：2026-11-21 起全站 description 都在 160 宽以内；中文首页去掉了副业务一句（各页有自己的描述） |
| canonical / hreflang | 每页自指 canonical，en / zh-Hans / x-default 互指 | — |
| sitemap | 有 en、zh-Hans alternates，缺 x-default；showroom 已在 | 已补 x-default |
| lastmod | 真实（git 提交日期 / guide `updated`） | — |
| robots.txt | 放行 GPTBot、ClaudeBot、PerplexityBot 等 | 补 Claude-User、Perplexity-User、Applebot、DuckAssistBot |
| llms.txt | 有服务、产品、guide 列表，但缺"品牌是谁 / 在哪 / 核心页面一句话"，无 showroom | 已重构（§2）；新增 llms-full.txt |
| JSON-LD | 有 LocalBusiness、FAQPage、WebSite、Article、BreadcrumbList、Service；但节点大多无 `@id`、互不引用；索引页（/homes/、/solutions/、/guides/、/products/、/software/）无页面节点和面包屑；专题页面包屑漏了 hub 一层 | 已修（§2） |
| SearchAction | 站内没有搜索功能，加了就是虚假声明 | **不加** |
| og:image | 绝对 URL ✓；中文页 `og:image:alt` 仍是英文 | 已修 |
| h1 | 原先 /homes/、/solutions/ 没有 h1，/guides/ 从 h1 跳到 h3 | 已修（2026-11-18 核对 dist：六个索引页各一个 h1，层级 h1→h2→h3 不跳级） |
| 孤儿页 | 无（每页都有站内入链） | — |
| 图片 alt | 预渲染 HTML 里所有 `<img>` 都有 alt | — |
| 答案式摘要 | guide 顶部显示 description；但 14 篇 guide 没有 `points:`（"简短版"三要点） | 已补齐 |
| 作者 / 更新日期 | 原先无可见作者，专题页不显示日期 | 已修：指南页和专题页都显示作者和“更新于”（`Guides.tsx`）。**现状（2026-12-13 核对）**：署名是“By Panda / 作者：Panda”，链到 `/about/`，JSON-LD 是 `Person`“Panda”。这是笔名，不是真人，见 §0 的 P2 |
| 安全/信任响应头 | 线上无 HSTS、X-Content-Type-Options、Referrer-Policy、Permissions-Policy | 已在 worker 里加（§2） |

## 2. 已实施项

**代码**

- `src/content/guides.ts`
  - `pageMeta`：标题加品牌后缀后，宽度超过约 65（CJK 记 2）就不加后缀。品牌仍在 `og:site_name` 和 JSON-LD 里。
  - 5 个新 guide 加进 TOPICS 筛选分类。
- `src/components/Seo.tsx`（追加式改动）
  - 商家节点：类型改为 `Organization + LocalBusiness + HomeAndConstructionBusiness`；logo 用 512×512 方形图标；加 `knowsAbout`；配了 `VITE_COMPANY_REGISTRATION_NO` 才输出 UEN `identifier`。
  - 每页节点都有 `@id`（`#webpage` / `#article` / `#faq` / `#breadcrumb` / `#service`），并用 `isPartOf → #website`、`breadcrumb`、`about → #business`、`author/publisher → #business` 互相引用。
  - 专题页面包屑补上 hub 一层（首页 › 你的家 › BTO）。
  - 索引页（hub、/guides/、/products/、/software/）加 `CollectionPage`/`WebPage` 节点和面包屑。
- `src/entry-server.tsx` + `scripts/prerender.mjs`
  - guide 页加 `article:published_time` / `article:modified_time`。
  - 中文页 `og:image:alt` 改为中文。
  - sitemap 补 `x-default`。
  - robots 补充爬虫名单。
  - llms.txt 重构：开头加 About（是谁、服务区域、语言、做法、价格口径、联系入口），以及 Core pages（每页一句话，带中文链接）；showroom 用一句话介绍为"可交互 3D HDB 样板间演示"。Core pages 由 `pagePaths` 自动生成，所以视觉同事把 `/custom-hardware/` 加进 `pagePaths` 后，它会自动出现。
  - 新增 `llms-full.txt`：全部 guide 和专题页的全文，中英都有，链接已转成绝对地址。
- `worker/index.js`：所有资源响应加 `Strict-Transport-Security: max-age=31536000`、`X-Content-Type-Options: nosniff`、`Referrer-Policy: strict-origin-when-cross-origin`、`Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`。
  - 放在 worker 而不是 `public/_headers`：开了 `run_worker_first` 后，响应由 Worker 返回，Cloudflare 文档不保证 `_headers` 对 Worker 响应生效，放在代码里是确定的。
  - `worker/index.test.mjs` 已加断言。
- README：Deployment 节的 canonical 改为 smartpanda.sg，Web3Forms Allowed Domains 加上 smartpanda.sg / www；SEO 节同步。

**内容**（`src/content/guides/`，中英各一份，含 FAQ 和内链）

1. `bto-key-collection-smart-home-timeline`：BTO 拿钥匙后智能家居的先后顺序
2. `smart-home-during-hdb-renovation`：HDB 装修期间智能家居谁做什么
3. `condo-smart-home-upgrade-cost-factors`：Condo 智能家居升级费用由什么构成（不报价）
4. `singapore-humidity-mould-aircon-dry-mode-automation`：新加坡全年潮湿：湿度传感器、除湿与冷气 Dry 模式自动化
5. `esp32-ai-voice-assistant-what-it-can-do`：ESP32-S3 AI 语音助手能做什么、不能做什么（配合 ESP32 硬件定制业务线）

另外：14 篇旧 guide 补了 `points:`（三条要点，从正文提炼，不加新事实），3 条英文 description 缩到 160 字符以内，`updated` 都改成了 2026-11-13。

Matter 选题已有 `what-is-matter`，没有重复写。

## 3. 需要老板提供的真实信任素材（**不能编造，没有就空着**）

没有这些，Google 本地包（Local Pack）和 AI 引擎的"可信商家"引用基本拿不到。站点代码已经预留，只从 env 读取，配上即可生效：

| 素材 | 去处 |
| --- | --- |
| UEN（公司注册号） | `VITE_COMPANY_REGISTRATION_NO` → JSON-LD `identifier`；建议也写进页脚 |
| 办公 / 服务地址（或明确的"上门服务、无门店"） | `VITE_OFFICE_ADDRESS_*` → JSON-LD `address`；与 GBP 完全一致 |
| 品牌邮箱 `hello@smartpanda.sg` | `VITE_CONTACT_EMAIL`（配好 MX 和转发后再换） |
| 电话 | `VITE_CONTACT_PHONE` |
| 真实项目照片（现在用的是标注 illustrative 的图库图） | 替换 `src/assets` 照片，并更新 ASSET_SOURCES.md |
| 客户评价（真实、可核实、经客户同意） | 先放 GBP；站内加 Review 结构化数据要等真实评价足够多 |
| Google Business Profile | 见 §4 |
| 社交账号（Instagram / 小红书 / Facebook / LinkedIn） | `VITE_SOCIAL_*` → JSON-LD `sameAs` |

## 4. 站长需要手动做的事

**搜索引擎**

1. Google Search Console：添加 **域名资源** `smartpanda.sg`（DNS TXT 验证），提交 `https://smartpanda.sg/sitemap.xml`。旧的 workers.dev 资源保留，用"地址更改"工具指向新域名。
2. Bing Webmaster Tools：从 GSC 导入，提交同一个 sitemap（Copilot / ChatGPT 搜索都依赖 Bing 索引）。IndexNow 已经自动 ping。
3. 用 Rich Results Test 抽查首页、一篇 guide、一个专题页。
4. HSTS 上线稳定一个月后，再考虑加 `includeSubDomains; preload` 并提交 hstspreload.org（不可轻易撤回，需老板确认）。
5. 后续加 CSP：内联 JSON-LD 需要 hash 或 nonce，showroom 要单独测，所以这次没上。

**Google Business Profile（本地包的关键）**

- 类别：Smart home installation / Home automation company（以 GBP 实际可选项为准）。
- 选"服务区域商家"，区域填 Singapore；没有门店就隐藏地址。
- NAP（名称、地址、电话）与网站和 JSON-LD **逐字一致**。
- 上传真实项目照片，每月发 1–2 条动态，邀请真实客户留评并逐条回复。

**反向链接 / 本地目录清单**（只做真实收录，不买链接）

- [ ] Google Business Profile、Bing Places、Apple Business Connect
- [ ] 新加坡本地目录：Yellow Pages SG、Streetdirectory 商家目录、SGPBusiness（基于 UEN 自动收录，核对信息即可）
- [ ] 装修 / 家居平台：Qanvast、Renopedia、Hometrust 等（按平台规则开商家页）
- [ ] 社区：HardwareZone 论坛 Home & Living 版、Reddit r/singapore / r/homeassistant（以真实回答问题为主，签名带站点）
- [ ] 小红书 / Facebook 群组（BTO 各期业主群）：发 guide 摘要并附原文链接
- [ ] GitHub：ESP32 固件 / ESPHome 配置的开源仓库 README 链回 /custom-hardware/
- [ ] 合作方：ID、电工、窗帘商互相在"合作伙伴"页链接（需真实合作关系）

**站内项**

- 2026-11-21：首页 FAQ 第一条改为"Panda Smart Home 是做什么的？"（中英），答案只复述已有的业务描述，同时进入 FAQPage 结构化数据，便于 AI 直接引用。
- 2026-12-13：首页 FAQ 改为 7 问，取自智能家居 FAQ 和两条全站问题，第一条仍是“What does Panda Smart do? / Panda 智能是做什么的？”，FAQPage 标记读同一份（见 §0）。

## 5. 关键词（四条业务线）

| 业务线 | 英文 | 中文 |
| --- | --- | --- |
| 全屋智能家居安装 | smart home Singapore、smart home installation Singapore、BTO smart home、HDB renovation smart home、condo smart home upgrade、no neutral smart switch、smart aircon control Singapore、motorised curtains Singapore | 新加坡智能家居、组屋智能家居、BTO 装修 智能家居、公寓 智能家居 |
| ESP32 AI 硬件定制 | ESP32 custom hardware Singapore、custom AI voice assistant device、ESP32-S3 voice assistant、Home Assistant touch panel custom、ESPHome custom device Singapore | 小智 AI 定制、ESP32 定制开发 新加坡、AI 语音助手 硬件定制 |
| 小企业软件定制 | custom software small business Singapore、booking system Singapore SME、WhatsApp bot Singapore | 新加坡 小企业 软件定制、预约系统 定制 |
| Panda Signage 信息屏系统（`/signage/`） | digital signage Singapore、meeting room display、room booking panel、digital signage software self-hosted | 信息屏系统 新加坡、会议室门牌、会议预约屏、信息发布系统 |

## 6. 内容日历（3 个月，每两周 1 篇，中英同发）

已发布文章的日期不回改；`updated` 只在有实质修改时才动。下表"计划日期"是目标发布日，没拿到"需要站长提供"一栏的材料就顺延，不拿编造的内容去填。

| 计划日期 | 选题（暂定英文标题） | 目标关键词 | 业务线 | 需要站长提供 | 状态 |
| --- | --- | --- | --- | --- | --- |
| 2026-11-13 | Digital signage for a small office or shop in Singapore: what you actually need（`digital-signage-small-office-shop-singapore`） | digital signage Singapore、small business digital signage、信息屏 新加坡 | Panda Signage | — | **已发布** |
| 2026-11-13 | Custom ESP32 device or off-the-shelf gadget: how to decide（`custom-esp32-device-or-off-the-shelf`） | custom ESP32 device Singapore、ESP32 定制开发 新加坡 | 硬件定制 | — | **已发布** |
| 2026-11-22（原计划 2026-11-27，提前） | Home Assistant touch panels: buy one or build an ESP32 panel?（`home-assistant-touch-panel-buy-or-build`） | Home Assistant touch panel、ESP32 touch panel Singapore、Home Assistant 触控面板 | 硬件定制 | 无（屏幕尺寸与方案沿用 /products/ 已写明的 4–7 寸 ESP32-S3 + ESPHome + LVGL）；可选：实物照片 | **已发布** |
| 2026-12-11 | Smart locks on an HDB main door: what to check first | HDB digital lock、HDB main door smart lock、组屋 智能门锁 | 智能家居安装 | HDB / SCDF 关于主门（防火门）改动的现行规定原文链接——没有官方出处就不写 | 计划 |
| 2026-12-24（原计划 2026-12-25） | Meeting room booking panels: what to check before you buy（`meeting-room-booking-panels-what-to-check`） | meeting room booking display Singapore、room booking panel、会议室门牌 | Panda Signage | 可选：门牌真实截图；能否对接 Google / Outlook 日历的确切答复（正文按页面现有口径写“按项目评估”） | **已发布** |
| 2026-11-22（原计划 2027-01-08，提前） | Wi-Fi and network planning for a multi-storey landed home（`landed-home-network-multi-floor`） | landed house Wi-Fi Singapore、multi-storey home network、有地住宅 网络 | 智能家居安装 | 无（通用知识即可写）；可选：真实布线照片 | **已发布** |
| 2026-11-22（计划外新增） | ESP32-S3 camera devices: what on-device vision can do（`esp32-camera-vision-what-it-can-do`） | ESP32 camera Singapore、ESP32-S3 vision、ESP32 摄像头 定制 | 硬件定制 | 无（配合 /custom-hardware/ 新增的视觉能力） | **已发布** |
| 2026-11-22（计划外新增） | Presence sensors: mmWave radar or a motion sensor?（`presence-sensor-mmwave-radar-vs-motion`） | mmWave presence sensor、PIR vs radar、人体存在传感器 | 智能家居安装 | 无（通用知识；术语表“人体存在雷达”已链入） | **已发布** |
| 2026-11-22（计划外新增） | Looking after a home controller: backups, updates and failures（`home-assistant-controller-backups-updates`） | Home Assistant backup、smart home controller failure、智能家居主机 备份 | 智能家居安装 | 无（交付内容沿用站内已写明的管理员账号与文档、支持安排另行写明） | **已发布** |
| 2026-12-28（原计划 2027-01-22，提前；原题“WhatsApp replies and bookings: when custom is worth it”与已发布的预约系统指南重复，改题） | How to write the FAQ your WhatsApp bot answers from（`write-faq-for-whatsapp-ai-bot-small-shop`） | WhatsApp auto reply FAQ small business Singapore、WhatsApp AI bot FAQ、WhatsApp 自动回复 常见问题 怎么写 | WhatsApp AI 客服 | 可选：真实的 FAQ 后台和对话截图 | **已发布** |
| 2027-02-05 | How much does a smart home cost in Singapore? | smart home cost Singapore、新加坡智能家居 多少钱 | 智能家居安装 | **真实价格区间**（按户型或房间） | 待素材。备选题"太阳能 / EV 充电桩家庭的能耗监测"已于 2026-11-22 先行发布（`solar-ev-charger-energy-monitoring`），本题仍等真实价格区间 |
| 2026-12-07（AI 硬件主线新增） | ESP32-S3 vs ESP32-P4 for custom AI hardware（`esp32-s3-vs-esp32-p4-custom-hardware`） | ESP32-S3 vs ESP32-P4、ESP32-P4 touch panel Singapore、ESP32-S3 和 ESP32-P4 区别 | 硬件定制 | 无（芯片规格来自乐鑫官方数据手册，联动 `/products/` 86 盒与桌面设备） | **已发布** |
| 2026-12-07（AI 硬件主线新增） | Custom ESP32 hardware: prototype to small batch（`esp32-prototype-to-small-batch-hardware-handover`） | custom ESP32 hardware Singapore、ESP32 prototype small batch、ESP32 样机 小批量 交付 | 硬件定制 | 无（复述 `/custom-hardware/` 既有 1 台 / 2–10 台交付范围与源码归属，不写未确认交期或报价） | **已发布** |
| 2026-12-07（AI 硬件主线新增，已合并） | Local wake word vs cloud LLM on ESP32 voice（`esp32-voice-local-wake-word-vs-cloud-llm`） | offline wake word ESP32-S3、local voice assistant latency Singapore、ESP32 离线唤醒 延迟 | 硬件定制 | 无（补充语音助手指南的架构分工、延迟与隐私细节） | **已发布（PR #24）** |
| 2026-12-14（每周轮换 · AI 硬件） | Custom Singapore desk display: NEA weather, LTA bus & Home Assistant（`singapore-desk-display-nea-weather-lta-bus-esp32`） | LTA bus display ESP32、NEA weather desk screen Singapore、新加坡 巴士到站 桌面屏 | 桌面 AI 设备 / 硬件定制 | 无（基于新加坡公开数据接口与 `/products/` 既有四款设备能力） | **已发布（PR #25）** |
| 2026-12-14（软件营销加发） | WhatsApp booking for small shops（`whatsapp-booking-system-small-shop-singapore`） | WhatsApp booking system Singapore、WhatsApp bot small business Singapore、新加坡 WhatsApp 预约系统 | 软件定制 | 预约平台演示、截图、可否提商家 | **已发布（PR #27、#28）** |
| 2026-12-15（旧草稿任务产出，核对后发布） | Smart home with pets（`smart-home-with-pets`） | smart home pets Singapore、养宠物 智能家居 | 智能家居 | 养宠物家庭的实际经验 | **已发布（PR #29）** |
| 2026-12-21（每周轮换 · 小型系统/App） | Custom web app, mobile app, or SaaS for a small Singapore business（`small-business-custom-web-app-vs-mobile-app-vs-saas-singapore`） | custom web app small business Singapore、custom app development SME Singapore、新加坡 小型系统 App 定制 | 软件定制 | 无（紧扣 `/software/` 既有预约、库存、内部工具与 S$600–S$1,800 起参考价，对比 Web App/PWA、原生 App 与现成 SaaS） | **已发布（PR #27）** |
| 2026-12-28（每周轮换 · AI 硬件） | ESP32-S3 AI companion and language-practice desk devices（`esp32-ai-companion-language-practice-device`） | AI companion device ESP32、ESP32 language practice gadget Singapore、AI 陪伴 桌面机器人 定制 | 硬件定制 | 无（紧扣 `/custom-hardware/` 既有的 AI 陪伴桌面机器人与中英翻译/口语练习能力） | **已发布（PR #32）** |
| 2027-01-04（每周轮换 · 小型系统/App） | Scoping a small shop system: bookings, inventory, and staff rosters（`small-shop-inventory-roster-booking-system-scope-singapore`） | small shop booking inventory system Singapore、staff roster app SME Singapore、新加坡 小店 预约 库存 排班 系统 | 软件定制 | 无（复述 `/software/` 既有五大模块与起步价，讲清小店如何写清一页需求范围避免超支） | **已发布（PR #33）** |
| 2027-01-11（每周轮换 · AI 硬件） | Battery-powered and wearable ESP32 AI devices: power and sleep trade-offs（`battery-wearable-esp32-ai-device-power-design`） | battery ESP32 AI device、wearable ESP32 deep sleep Singapore、电池 便携 ESP32 AI 硬件 | 硬件定制 | 无（紧扣 `/custom-hardware/` 既有的电池供电与可穿戴/工牌设备能力） | **搁置**：硬件定制业务 2026-12-22 已从网站撤下，没有落地页可链 |
| 2026-12-28（本周重点 · 维护） | Website and small system maintenance: what a shop should cover（`website-small-system-maintenance-singapore`） | website maintenance Singapore small business、system maintenance SME、新加坡 网站维护 小公司 系统维护 | 网站 / 系统维护 | （维护价格 2026-12-31 已定，见 §00.2b） | **已发布（PR #40）** |
| 2026-12-29（本周重点 · 小型系统定制） | When a shared spreadsheet stops working: moving one job to a small system（`replace-spreadsheet-with-small-system-singapore`） | replace Excel with custom system Singapore、small business internal tool、小公司 Excel 换系统 | 小型系统定制 | 起步价；可否演示。与“网页应用还是 App”“小店系统范围”区分：只讲从表格搬过来的时机、数据清理和并行期 | **已发布（2026-12-28，PR #43）** |
| 2026-12-30（本周重点 · 智能家居整合） | Too many smart home apps: bringing devices into one system（`combine-smart-home-apps-one-system-singapore`） | combine smart home apps Singapore、smart home integration Home Assistant、智能家居 系统整合 多个 App | 智能家居 | 无（与平台对比、Matter 两篇区分：讲已有多个品牌 App 时怎么盘点、哪些能并、哪些留在原 App） | **已发布（2026-12-28，PR #44）** |
| 2026-12-31（本周重点 · 接手旧系统） | Taking over a website or system someone else built: what to collect first（`take-over-website-system-previous-developer`） | take over website from previous developer Singapore、接手 旧系统 网站 交接 | 网站 / 系统维护 | 已确认：先免费检查，再决定能不能接；默认交源代码 | **已发布（2026-12-28，PR #45）** |
| 2026-12-29（会议室中控，按现行比例新增） | Can your meeting room equipment be controlled? How to check（`check-meeting-room-equipment-before-control-system`） | meeting room control system Singapore、PJLink projector control、会议室中控 现有设备 兼容 | Panda Control | 可选：驱动已在真机上测过的型号；串口和红外设备接不接。与 `av-control-meeting-rooms-hotels-singapore` 区分：那篇讲模式和范围，这篇讲现有设备怎么查 | **已发布** |
| 2026-12-30（WhatsApp，按现行比例新增） | When the WhatsApp bot should hand over to a person（`whatsapp-bot-hand-over-to-person-small-shop`） | WhatsApp bot human handover Singapore、WhatsApp 机器人 转人工 | WhatsApp AI 客服 | 无（功能以 wa-booking 实际代码为准；与“怎么写常见问题”区分：只讲转人工的时机、谁来接、下班后怎么办） | **已写，PR 待合并**（2026-12-31） |
| 2026-12-30（SEO 规划新增，见 §00） | 三篇价格指南：`meeting-room-control-system-cost-singapore`、`digital-signage-cost-singapore`、`whatsapp-booking-bot-cost-singapore` | meeting room control system cost、digital signage cost Singapore、WhatsApp booking bot price Singapore | Panda Control / Panda Signage / WhatsApp AI 客服 | 无（自家价格沿用服务页；外部价格每季度重查） | **已发布** |
| 2027-01-25（每周轮换 · 智能家居，2026-12-13 新增） | Smart water heater control in Singapore: timers, safety and what not to automate（`smart-water-heater-control-singapore`） | smart water heater Singapore、storage heater timer HDB、热水器 定时 智能 新加坡 | 智能家居安装 | 无（通用知识；强电部分只写“由持牌电工做”，与已有安防装修问答口径一致，不写价格） | 计划 |
| 2027-02-01（每周轮换 · 智能家居，2026-12-13 新增） | Zigbee, Wi-Fi or Thread: choosing smart devices for an HDB flat（`zigbee-wifi-thread-devices-hdb-flat`） | Zigbee vs Wi-Fi Singapore、Thread devices HDB、Zigbee 还是 Wi-Fi 智能设备 | 智能家居安装 | 无（与 `what-is-matter`、`wifi-for-smart-home` 区分：这篇讲按房型和设备数怎么选协议，不重写 Matter 原理和路由器选型） | 计划 |
| 2026-12-23（原计划 2027-01-18，提前；按 2026-12-22 改版后的业务调整） | WhatsApp orders and a menu screen for a small food shop（`whatsapp-orders-menu-screen-food-shop-singapore`，取代原 `shop-display-screen-with-custom-small-system-singapore`） | WhatsApp ordering system bakery Singapore、menu screen food shop Singapore、新加坡 烘焙店 WhatsApp 下单、菜单屏 | WhatsApp AI 客服 / 信息屏 | 可选：下单流程和菜单屏的真实截图；按订单量估算的 Meta 消息费 | **已发布（PR #34）** |

> **现行选题比例（2026-12-23 起，站长授权 Claude 决定）**：**会议室中控 + 信息屏 40%（`/room-control/`、`/signage/`）／WhatsApp AI 客服 40%（`/ai-booking/`）／智能家居 20%（`/smart-home/`）**。约每 5 篇：2 篇会议室或信息屏、2 篇 WhatsApp、1 篇智能家居。不写已撤下的硬件定制和通用软件定制。下面一段的 50% / 50% 已作废，只留作记录。

> **2026-12-28 当周例外（站长当天指定）**：本周侧重小型系统定制、网站 / 系统维护、智能家居系统整合，按上表标“本周重点”的行依次写，优先于上面的比例，也不受“不写通用软件定制”限制。定制与维护的服务页是 `/custom-systems/`，正文只引用该页写明的起步价、3 个月基础支持、免费检查和默认交源代码；维护价格和处理时段已于 2026-12-31 由站长定下，以 `/website-maintenance/` 页为准；文末链到该页和 `/contact/`。

> **每周定时选题轮换比例（`SmartPanda Weekly Content Update` 自动执行依据；2026-12-21 站长确认 50% / 50% 双主线）**：按 **安装线 50%（Panda 智能家居安装 + Panda Signage 信息屏）** 与 **定制与软件线 50%（小生意软件 / 轻量 Web App 与内部工具 + 桌面 AI 设备与 ESP32 硬件定制）** 交替排期；每篇紧扣站内对应落地页（`/smart-home/`、`/signage/`、`/software/`、`/products/`、`/custom-hardware/`）自然导流，只引用站内已写明的能力与参考起步价，绝不编造案例或未确认的交付周期。

另：2026-11-29 上线四篇指南（中英各一篇，`published` / `updated` 均为 2026-11-29）。选题避开已有指南的同一意图：小店信息屏那篇仍讲“屏、播放器、内容和谁来更新”；平台对比、隐私、备份、触控面板都不重复写成第二篇。

| 路径 | 目标查询 | 已有页面没写的角度 |
| --- | --- | --- |
| `/guides/av-control-meeting-rooms-hotels-singapore/` | AV central control meeting room / hotel Singapore；会议室 酒店 音视频集中控制 | 门牌只回答房间空不空；控制系统才开关显示、声音和灯光。编程前把房间、信号源和模式写进范围。逻辑不要只放在一台平板上。现场经验：新加坡酒店的集中控制、LED 视频墙安装。不点名场馆。 |
| `/guides/android-signage-rk3568-boards-tablets/` | Android digital signage RK3568；RK3568 信息屏 APK | Panda Signage 以 APK 装在 Android 11+ 上，通常不刷机。RK3568 开发板、平板、商用屏比的是供电和能不能装应用，不是芯片名字。定制系统镜像单独写进范围。 |
| `/guides/home-assistant-installation-singapore/` | Home Assistant installation Singapore；新加坡 Home Assistant 安装 | 安装交付什么、拔掉外网能检验什么、远程访问是另一项决定。新加坡差异只链到已有的零线、空调、Wi-Fi、装修指南，不重写。不报套餐价。 |
| `/guides/home-assistant-mcp-ai-assistant/` | Home Assistant MCP AI assistant；MCP 控制 Home Assistant | MCP 是助手调用工具的协议。Home Assistant 自带 MCP 服务器；我们也做过调用其 API 的集成，范围里写明用哪一种。云端模型能看见你开放的设备。不写令牌和端口步骤。 |

外部事实各有出处（Crestron 给 IT 的控制系统说明、瑞芯微 RK3568J 页面、Android 应用与系统镜像文档、Home Assistant 仓库与安装文档、MCP 规范、Home Assistant MCP 集成与 REST API）。价格、项目数量、年限、客户和认证都没有写。

另：2026-11-30 上线一篇指南（中英，`published` / `updated` 均为 2026-11-30）。小店信息屏和会议室音视频控制里，LED 视频墙只是带过一句；这一篇专写安装前和安装当天要核对的事，不重复门牌或播放器选型。

| 路径 | 目标查询 | 已有页面没写的角度 |
| --- | --- | --- |
| `/guides/led-video-wall-installation-singapore/` | LED video wall installation Singapore；LED video wall pixel pitch viewing distance；新加坡 LED 视频墙安装、像素间距 观看距离 | 最近观众决定像素间距（AVIXA 视觉敏锐距离、Barco 的经验算法，数字都链到原文）。前维护还是后维护、供电由持牌电工按最大功率来算、控制器和信号源、信息屏播放器只是一路源、房间控制只调布局、交付时要问的配置和备件。现场经验：新加坡 LED 视频墙安装，以及安装当天处理现场问题。不点名场馆，不写价格。 |

外部数字只来自 Barco、AVIXA（含 DISCAS 计算器）、Absen K V3 手册、Leyard TVF、Unilumin UpanelS 手册、NovaStar（NovaLCT、MSD300、A5s Plus）和 EMA（电气安全页、电气装置许可证手册）。

另：2026-11-30 上线一篇安防与装修问答（中英，`published` / `updated` 均为 2026-11-30），并在 `/software/`、`/signage/` 各加一节。问题来自公开帖子里的需求趋势，不写成客户案例。

| 路径 | 目标查询 | 写了什么、没写什么 |
| --- | --- | --- |
| `/guides/smart-home-security-renovation-faq-singapore/` | smart home security renovation Singapore；组屋 装修 智能开关 零线 门锁 门铃 监控 | 零线、门锁、可视门铃、摄像头、旧录像机、Home Assistant / Aqara、网线与 mesh。强电由 EMA 要求的持牌电工做，Panda 只规划和协调。本地录像只在型号支持时。Reolink、Tapo、Dahua、Aqara 只作为大家会问的品牌。不写安装价格、不写案例。 |
| `/software/#shops` | 餐饮 美发 诊所 补习 预约 库存 WhatsApp | 只重复本页已有起步价：预约 S$1,200、库存 S$1,800、机器人 S$800、网站或内部工具 S$600、排班 S$1,000，均写“起”，并含 3 个月基础支持。 |
| `/signage/#menus` | 餐饮 菜单屏 Android RK3568 | 只重复已有说法：APK 装在 Android 11+ 和 RK3568 上，正常安装不刷机。菜单在自建后台的浏览器里更新。不写“基础本地使用没有月费”，也不把后台写成页面上没有的云 CMS。 |

另：2026-11-22 上线了三个场景方案页（中英）：`/solutions/away-from-home/`（出门在外）、`/solutions/nights-and-sleep/`（睡前与夜间）、`/solutions/family-home/`（几代同住），内容全部来自已有方案页与指南，不写价格、案例；自带 WebPage + Service + FAQPage + 面包屑。同时 /solutions/、/homes/ 加了子页 `ItemList`，/compare/ 加了服务 `ItemList`。报告见 `docs/reports/2026-11-22-scenario-pages-seo.md`。

另：2026-11-22 上线了询价页 `/contact/`（中英，`ContactPage` 结构化数据）：复用首页表单，加“发送之后会怎样”三步（均来自已有流程说明）和“不预约日期、不构成承诺”的说明；页眉按钮在非首页改为打开它。

另：2026-11-22 上线了对比页 `/compare/`（中英）：四款桌面设备逐项对比 + 五条业务线各适合什么情况，内容全部来自产品 / 服务页，不写价格，从产品页和页脚链入。

另：2026-11-22 上线了常见问题页 `/faq/`（中英，33 问，全部来自首页 / 产品 / 软件 / 硬件定制 / 信息屏已有的 FAQ，带 FAQPage 结构化数据），页脚的“常见问题”和首页 FAQ 底部都链过去。

另：2026-11-13 上线了可打印的装修前清单页 `/renovation-checklist/`（不是文章，内容全部来自已有指南），已从两篇装修指南和 /homes/bto-smart-home/ 内链。

每篇的要求：开头 2–3 句直接回答；`points:` 三要点；`## Common questions` 3–4 问；3 个以上内链；不写编造的数字和规定。已有文章每季度复核一次，有实质修改再改 `updated`。

## 7. 监测指标（每月看一次）

- GSC：已编入索引的页数（目标：sitemap 里的 URL 全部编入）、展示量、点击、平均排名。按"BTO / HDB / condo / ESP32"分组看查询词。
- Bing WMT：索引数和点击（反映 Copilot / ChatGPT 搜索的可见度）。
- AI 引用：每月用固定的 10 个问题，在 ChatGPT 搜索、Perplexity、Google AI Overviews 里各问一次（例如"BTO 拿钥匙后智能家居先做什么""ESP32 voice assistant Singapore"），记录有没有引用 smartpanda.sg。
- 服务器日志 / Cloudflare Analytics：GPTBot、ClaudeBot、PerplexityBot、OAI-SearchBot 的抓取次数，以及 llms.txt 和 llms-full.txt 的请求量。
- 转化：联系表单提交数和 WhatsApp 点击数（按落地页区分）。
- 页面分工（§0.1）：在 GSC“效果 → 查询”里看 smart home installation singapore、新加坡智能家居安装等词的展示落在哪个网址。同一个词在首页和 `/smart-home/` 之间来回换，才算互相抢词，再按 §0.1 改首页标题。
- GBP：搜索 / 地图展示量、来电、路线、网站点击、评价数。

## 7A. 软件定制营销计划（2026-12-14 起 8 周，站长要求加大个人 / 小公司软件定制方向）

目标客户：新加坡个体经营者和小店（美发、补习、清洁、维修、Carousell / Shopee 卖家）。主推：WhatsApp 预约。转化动作：WhatsApp 咨询或表单。

- **选题比例（2026-12-23 起）**：**会议室中控 + 信息屏 40%（`/room-control/`、`/signage/`）／WhatsApp AI 客服 40%（`/ai-booking/`）／智能家居 20%（`/smart-home/`）**，说明见 §6。
- 站内：指南链到 `/ai-booking/`（原 `/software/`），只引用该页已有的功能和起步价（每月 S$99 起）。
- 站外：文案见 `docs/marketing/software-copy.md`，由站长本人发布；代理不代发、不群发、不冒充客户。WhatsApp 只发给同意接收的人。
- 节奏：每周站外 2 条（一条讲痛点，一条讲做法），每两周至少 1 篇软件类指南。
- 只有站长能做：Google 商家资料添加软件服务和帖子；提供预约平台演示和截图；征得商家同意后写案例。
- 衡量：每月看 Search Console 中软件类查询的展示和点击、表单与 WhatsApp 咨询条数（问一句“从哪看到的”）。
- 8 周后复盘：没有软件类咨询就换渠道或换主推行业，不加量硬发。
