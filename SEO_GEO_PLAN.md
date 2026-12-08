# SEO + GEO 计划（smartpanda.sg）

> 正式域名：**https://smartpanda.sg/**（canonical）。`www.smartpanda.sg`、`pandasmarthome.xunleix8.workers.dev` 301 到它；GitHub Pages 副本的 canonical 也指向它。
> GEO = 面向 ChatGPT / Perplexity / Google AI Overviews / Copilot 等生成式引擎的优化。
> 本文最后更新：2026-12-07。
> 站点定位已升级为 **Panda Smart（Panda 智能）——Smart AI 硬件与本地化开放系统**；原智能家居业务作为旗舰系统产品独立于 `/smart-home/` 与 `/zh/smart-home/`，保留全部既有 URL。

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
| 作者 / 更新日期 | 原先无可见作者，专题页不显示日期 | 已修：指南页和专题页都显示"Panda Smart Home 团队"和"更新于"（`Guides.tsx`；作者为团队，不写个人） |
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
| 2026-12-25 | Meeting room booking panels: what to check before you buy | meeting room booking display Singapore、room booking panel、会议室门牌 | Panda Signage | 门牌真实截图（替换线稿）；能否对接 Google / Outlook 日历的确切答复（页面现写"按项目评估"） | 计划 |
| 2026-11-22（原计划 2027-01-08，提前） | Wi-Fi and network planning for a multi-storey landed home（`landed-home-network-multi-floor`） | landed house Wi-Fi Singapore、multi-storey home network、有地住宅 网络 | 智能家居安装 | 无（通用知识即可写）；可选：真实布线照片 | **已发布** |
| 2026-11-22（计划外新增） | ESP32-S3 camera devices: what on-device vision can do（`esp32-camera-vision-what-it-can-do`） | ESP32 camera Singapore、ESP32-S3 vision、ESP32 摄像头 定制 | 硬件定制 | 无（配合 /custom-hardware/ 新增的视觉能力） | **已发布** |
| 2026-11-22（计划外新增） | Presence sensors: mmWave radar or a motion sensor?（`presence-sensor-mmwave-radar-vs-motion`） | mmWave presence sensor、PIR vs radar、人体存在传感器 | 智能家居安装 | 无（通用知识；术语表“人体存在雷达”已链入） | **已发布** |
| 2026-11-22（计划外新增） | Looking after a home controller: backups, updates and failures（`home-assistant-controller-backups-updates`） | Home Assistant backup、smart home controller failure、智能家居主机 备份 | 智能家居安装 | 无（交付内容沿用站内已写明的管理员账号与文档、支持安排另行写明） | **已发布** |
| 2027-01-22 | WhatsApp replies and bookings for a small shop: when custom is worth it | WhatsApp booking bot Singapore、SME booking system、小店 预约系统 定制 | 软件定制 | 是否使用 WhatsApp Business API 及其费用由谁承担；有无可演示的样例 | 计划 |
| 2027-02-05 | How much does a smart home cost in Singapore? | smart home cost Singapore、新加坡智能家居 多少钱 | 智能家居安装 | **真实价格区间**（按户型或房间） | 待素材。备选题"太阳能 / EV 充电桩家庭的能耗监测"已于 2026-11-22 先行发布（`solar-ev-charger-energy-monitoring`），本题仍等真实价格区间 |
| 2026-12-07（AI 硬件主线新增） | ESP32-S3 vs ESP32-P4 for custom AI hardware（`esp32-s3-vs-esp32-p4-custom-hardware`） | ESP32-S3 vs ESP32-P4、ESP32-P4 touch panel Singapore、ESP32-S3 和 ESP32-P4 区别 | 硬件定制 | 无（芯片规格来自乐鑫官方数据手册，联动 `/products/` 86 盒与桌面设备） | **已发布** |
| 2026-12-07（AI 硬件主线新增） | Custom ESP32 hardware: prototype to small batch（`esp32-prototype-to-small-batch-hardware-handover`） | custom ESP32 hardware Singapore、ESP32 prototype small batch、ESP32 样机 小批量 交付 | 硬件定制 | 无（复述 `/custom-hardware/` 既有 1 台 / 2–10 台交付范围与源码归属，不写未确认交期或报价） | **已发布** |
| 2026-12-07（AI 硬件主线新增，PR #24 待合并） | Local wake word vs cloud LLM on ESP32 voice（`esp32-voice-local-wake-word-vs-cloud-llm`） | offline wake word ESP32-S3、local voice assistant latency Singapore、ESP32 离线唤醒 延迟 | 硬件定制 | 无（补充语音助手指南的架构分工、延迟与隐私细节） | **已发布（PR #24）** |
| 2026-12-14（每周轮换 · AI 硬件） | Custom Singapore desk display: NEA weather, LTA bus & Home Assistant（`singapore-desk-display-nea-weather-lta-bus-esp32`） | LTA bus display ESP32、NEA weather desk screen Singapore、新加坡 巴士到站 桌面屏 | 桌面 AI 设备 / 硬件定制 | 无（基于新加坡公开数据接口与 `/products/` 既有四款设备能力） | 已起草（PR 待合并） |
| 2026-12-21（每周轮换 · 小型系统/App） | Custom web app, mobile app, or SaaS for a small Singapore business（`small-business-custom-web-app-vs-mobile-app-vs-saas-singapore`） | custom web app small business Singapore、custom app development SME Singapore、新加坡 小型系统 App 定制 | 软件定制 | 无（紧扣 `/software/` 既有预约、库存、内部工具与 S$600–S$1,800 起参考价，对比 Web App/PWA、原生 App 与现成 SaaS） | 计划 |
| 2026-12-28（每周轮换 · AI 硬件） | ESP32-S3 AI companion and language-practice desk devices（`esp32-ai-companion-language-practice-device`） | AI companion device ESP32、ESP32 language practice gadget Singapore、AI 陪伴 桌面机器人 定制 | 硬件定制 | 无（紧扣 `/custom-hardware/` 既有的 AI 陪伴桌面机器人与中英翻译/口语练习能力） | 计划 |
| 2027-01-04（每周轮换 · 小型系统/App） | Scoping a small shop system: bookings, inventory, and staff rosters（`small-shop-inventory-roster-booking-system-scope-singapore`） | small shop booking inventory system Singapore、staff roster app SME Singapore、新加坡 小店 预约 库存 排班 系统 | 软件定制 | 无（复述 `/software/` 既有五大模块与起步价，讲清小店如何写清一页需求范围避免超支） | 计划 |
| 2027-01-11（每周轮换 · AI 硬件） | Battery-powered and wearable ESP32 AI devices: power and sleep trade-offs（`battery-wearable-esp32-ai-device-power-design`） | battery ESP32 AI device、wearable ESP32 deep sleep Singapore、电池 便携 ESP32 AI 硬件 | 硬件定制 | 无（紧扣 `/custom-hardware/` 既有的电池供电与可穿戴/工牌设备能力） | 计划 |
| 2027-01-18（每周轮换 · 硬件+小系统） | Pairing a shop screen with a small custom backend system（`shop-display-screen-with-custom-small-system-singapore`） | shop queue display custom software Singapore、menu screen backend system、门店 屏幕 配套 小系统 定制 | 软件定制 / 信息屏 | 无（紧扣 `/software/`「也可以搭配屏幕」与 `/signage/`、`/products/` 既有能力，不编造案例） | 计划 |

> **每周定时选题轮换比例（`SmartPanda Weekly Content Update` 自动执行依据）**：围绕当前官网核心业务宣传，按 **Smart AI 硬件与桌面设备（~50%）→ 小型业务系统 / 轻量 Web App / 手机 App 与内部工具定制（~30%）→ Panda Signage 信息屏与 Panda 智能家居补充（~20%）** 交替排期；每篇紧扣站内对应落地页（`/products/`、`/custom-hardware/`、`/software/`、`/signage/`、`/smart-home/`）自然导流，只引用站内已写明的能力与参考起步价，绝不编造案例或未确认的交付周期。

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
- GBP：搜索 / 地图展示量、来电、路线、网站点击、评价数。
