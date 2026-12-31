# AGENTS.md — Panda Smart 官网

本文件是 Claude Code 与 Codex 共用的项目记忆。`CLAUDE.md` 只有一行 `@AGENTS.md`，
不要在两处写重复内容。README 是英文正文，保持英文；本文件用中文。

## 项目是什么

Panda Smart（Panda 智能）的双语静态营销站，线上 <https://smartpanda.sg>。

**品牌名（2026-12-12 站长确认）**：对外公司名是 **Panda Smart**，中文 **Panda 智能**（`src/config/brand.ts`）。凡是指公司本身的地方（WhatsApp 开场白、隐私政策里的运营方、关于页、兼容声明、网页标题后缀、网站图标名称）都用它。**Panda Smart Home / Panda 智能家居**和 **Panda Signage** 是业务线名，只在专指那条业务时用（系统区块标题、导航里的业务名、咨询表单的项目类型），不要再拿来当公司名。
英文在 `/`，中文在 `/zh/`，无后端。Vite + React 19 + TypeScript + Tailwind CSS v4。

业务线（2026-12-22 站长定下的方向：商用在前，智能家居在后）：
- **Panda Control 会议室中控** —— `/room-control/`（站长自己的 av-control 系统；参考起价 2026-12-22 由站长要求定下：第一间 S$1,200、每多一间 S$800、会议室方案 S$1,500，平板和现场电脑另按成本报；页内 `#meeting-room` 是会议室方案：中控 + 门牌 + 信息屏）。可控设备清单只写有驱动的协议和产品系列，多数驱动按厂商公开协议编写，交付前现场逐台测试，页面上照实写。
- **Panda Signage 信息屏与会议室门牌** —— `/signage/`
- **WhatsApp AI 客服** —— `/ai-booking/`（原 `/software/`；站长的 wa-booking 系统；月费 S$99 起，Meta 消息费另计、由店家支付；是站长按同行约五折定的：2026-12-22 SleekFlow Pro 新加坡价 S$209/月按年付）。只按商家自己的常见问题回答，不是通用聊天机器人。
- **小型系统定制** —— `/custom-systems/`（2026-12-28 站长要求加；`src/content/pages/custom-systems.*.md`）。站长当天确认：起步价网站或内部工具 S$600、排班 S$1,000、预约 S$1,200、库存 S$1,800；新系统含 3 个月基础支持；接手别人的系统前检查不收费；交接默认包含源代码；拿不到源代码的旧系统不接小修补和主机管理，只谈重做。
- **网站与系统维护** —— `/website-maintenance/`（`content/en|zh/maintenance.ts`，`Maintenance.tsx`）。2026-12-31 站长定“标准档”：网站每月 S$80 起含 1 小时工时，小型系统每月 S$160 起含 2 小时，紧急故障 4 个工作小时内**开始**处理（不是修好），星期一到五 10:00–18:00。首屏五题自查只在浏览器里运行，WhatsApp 消息只带没人管的项目名称，访客自己按发送。不写渗透测试和代管安全监控（要 CSA 牌照），不写 7×24、月报、修复时限或合同期（站长没定过）。
- **智能家居**：新加坡住宅（HDB / BTO / 公寓 / 有地）的设计与安装 —— `/smart-home/`（含随方案供货安装的设备，锚点沿用旧 `/products/`）、`/solutions/…`、`/homes/…`、`/how-it-works/`、`/guides/…`
- 已撤下（2026-12-22）：桌面 AI 设备 `/products/`、硬件定制 `/custom-hardware/`、对比页 `/compare/`、`/solutions/upcoming-products/`、8 篇 ESP32 指南。旧地址由 `worker/index.js` 的 `MOVED` 301 到最接近的页面。雷达跌倒检测和 CCTV AI 两篇指南按站长要求保留，只留在指南列表里，不进导航。`content/en|zh/products.ts` 里桌面设备的文案暂时还在（`install` 部分仍在用），以后可以清理。
- 另有 **3D 样板间** `/showroom/`（独立构建）；**关于我们** `/about/`、**隐私政策** `/privacy/`（`src/content/pages/` 下的 md）

## 权威文档

**README.md 是权威文档。** 动手前先读相关章节；改动涉及它描述的范围（脚本、环境变量、
目录、SEO、部署、品牌）时，收尾同步更新 README，别让它和代码漂移。
其他：`showroom/README.md`（样板间，中文）、`SEO_GEO_PLAN.md`、`ASSET_SOURCES.md`（素材来源与授权）。

## 目录与两个构建

- `src/`：主站。`content/`（全部文案）、`config/`（brand / site / ogImages）、`components/`、`entry-server.tsx`（预渲染入口、sitemap、robots、llms.txt）
- `scripts/`：`prerender.mjs`（每页每语言一份静态 HTML）、`make-og.mjs`（品牌 PNG 与分享图）、`indexnow.mjs`、`check-form.mjs`（线上表单每周自检，`.github/workflows/form-check.yml`，见 README "Weekly form check"）
- `worker/`：Cloudflare Worker（301 跳转 + 安全头），`wrangler.jsonc`
- `serverless/telegram-relay.js`：可选的表单 → Telegram 中转 Worker
- `showroom/`：独立 Vite 项目（JS），不参与主站 lint / typecheck；产物不入库
- 两个构建：`npm run build` 只建主站；`npm run build:all` = 主站 + showroom，并复制到 `dist/showroom/`

## 常用命令

```bash
npm run lint && npm run typecheck && npm run build   # 改完必跑
VITE_SITE_URL=https://smartpanda.sg npm run build    # 检查 canonical / og:image 等绝对地址
npm run build:all && npm run preview                 # 本地看主站 + 样板间（4173）
npm run og                                           # 重新生成 favicon / 图标 / 分享图（仅 macOS 生成分享卡）
node serverless/telegram-relay.test.mjs              # 中转 Worker 自检
node worker/index.test.mjs                           # 站点 Worker 自检
npm run test:e2e                                     # 浏览器冒烟测试（自己构建一份；本机可设 CHROMIUM 复用已有浏览器）
node scripts/check-form.mjs --dry                    # 每周表单自检的解析自测（不发请求）
(cd showroom && node src/three/cameraPath.test.mjs)  # 样板间镜头不穿墙自检（三个户型）
```

## 部署

- PR（含 Dependabot 每周一开的依赖更新 PR）由 `.github/workflows/ci.yml` 检查：lint、typecheck、四个自检（含样板间镜头不穿墙）、主站与样板间构建、浏览器冒烟测试（`tests/smoke.spec.ts`），不部署、不用密钥。合并到 `main` 即部署，合并前等 CI 通过。
- 推 `main` → `.github/workflows/deploy.yml` 一次运行同时发布 **GitHub Pages**（副本，`BASE_PATH=/pandasmarthome/`）与 **Cloudflare**（根路径，canonical）。CI 先跑 lint、typecheck、两个 Worker 自检和浏览器冒烟测试（不过就不发布），并检查 `VITE_*` 是否真的进了包。直接推 main 的提交不经过 PR 检查，所以冒烟测试也放在部署流程里。
- canonical 是 `https://smartpanda.sg`（`VITE_SITE_URL`）；www 与旧 workers.dev 地址由 Worker 301。
- **不要用 Cloudflare Workers Builds**（必须保持断开），否则两条流水线互相覆盖。原因见 README「Why not Cloudflare Workers Builds」。
- 配置来自 GitHub 仓库变量（Actions → Variables），本地是 `.env.local`（不入库）。

## 内容约定

- **加页面**：指南 / 专题页只需 md 文件（指南另在 `TOPICS` 登记）；其他页面在 `src/config/routes.ts` 加一行（路径、渲染它的 view、它显示的文案区块），预渲染、sitemap、日期、分包加载和语言切换都从这里读。view 写错类型检查报错，文案区块名写错构建失败。菜单（`Header.tsx` / `Footer.tsx`）和页面专属的结构化数据（`Seo.tsx`）仍要单独考虑。

- **标题和描述有自动检查**（`tests/smoke.spec.ts`）：每页标题不重复，description 宽度不超过 160（中文算 2），canonical 指向自己，结构化数据能解析，分享图文件存在。不过就不发布。
- **价格写在这些地方**，改价时一起改：各页 content 块的 `prices` / `packages`、`homePage.faq`、`meta.ts` 的首页描述、`signage` 的 metaDescription、`custom-systems.*.md`、`maintenance`（维护价还写在 `custom-systems.*.md`、两篇维护指南的结尾和 `ogImages.ts`）、三篇价格指南（`meeting-room-control-system-cost-singapore`、`digital-signage-cost-singapore`、`whatsapp-booking-bot-cost-singapore`）。llms.txt 和结构化数据自动读取。
- **价格指南里的外部价格**都写了查询日期和来源链接，每季度重查一次；来源页没了就删掉那一行，不凭记忆改数字。
- 指南正文支持 `| 表格 |`（第二行是 `|---|---|`），窄屏横滑；对比和价格用表格，AI 引擎更容易引用。
- 用户可见文案在 `src/content/en/` 与 `src/content/zh/`，每个文案区块一个文件、以区块命名（如产品页是 `en/products.ts` 和 `zh/products.ts`），类型在 `types.ts`；`en.ts` / `zh.ts` 只负责组装。**两种语言同一批改**（类型检查会拦住只改一边）。下文说的“content 的 `xxx` 块”就是 `en/xxx.ts` 和 `zh/xxx.ts`。新增区块要同时加类型、两个文件和两个组装文件里的一行。
- 指南 / 专题页是 `src/content/guides/`、`src/content/pages/` 下的 `<slug>.en.md` + `.zh.md`，两种语言都必须有。
- 常见问题页 `/faq/` 自动汇总首页、Panda Control、信息屏、WhatsApp AI 客服、网站与系统维护各页的 FAQ（`src/content/faqGroups.ts`），不单独写问题；改问题去各页的 content 块。
- 询价页 `/contact/` 复用首页的 `Contact` 表单（同一端点、同一 CSP），文案在 content 的 `contactPage` 块；不承诺档期、不写回复时限。独立询价页先放表单，再放后续流程。预购选型号，住宅选户型和需求；切换项目时只提交当前类型的字段。**首页没有联系区块**：咨询按钮（页眉“咨询项目”、首屏、问题区、各页收尾块）都是指向 `/contact/` 的真链接，带 `data-contact-dialog`，点击时由 `ContactDialog`（`src/components/ContactDialog.tsx`，原生 `<dialog>`，表单只在打开时才渲染）拦截并弹出；无 JS 时直接打开 `/contact/`。`/smart-home/` 和 `/contact/` 自带表单，按钮滚到 `#contact`（名单在 `src/lib/contact.ts` 的 `hasInlineContact`）。旧的 `/#contact` 链接（指南正文里还有）到首页后自动弹出。新加咨询按钮时记得加 `data-contact-dialog`。
- 场景方案页（`src/content/pages/scenario-*.md`，路径 `/solutions/away-from-home/`、`nights-and-sleep/`、`family-home/`、`heat-and-humidity/`）按使用情境把已有方案页和指南串起来：只复述那些页面已写明的能力。新增时在 `src/content/guides.ts` 的 `SITUATION_PATHS` 登记（决定顺序，也让各方案页底部的“按情境看”列出它），并在 `Hub.tsx` 的 `SITUATIONS` 配图标。住宅类型（有地 / 公寓等）归 `/homes/`，不在这里重复。
- `/products/` 各现有分类里放 12 张 ESP32 硬件示例卡（开关与照明、传感器、窗帘门锁与安防、主机与网关、桌面屏幕设备）。文案在 `src/content/hardwareCases.en.ts` 与 `hardwareCases.zh.ts`，只在产品页加载；名称和摘要只复述数据里的原句，不另加事实、价格或客户。卡片只显示图片、名称、厂商、芯片和摘要。页面上不放来源说明、不放「第三方示例」标签、不链到原页面、不写「我们的项目」。来源 URL 只记在代码注释和 `ASSET_SOURCES.md`。
- 对比页 `/compare/` 的文案在 content 的 `compare` 块：设备列与 `products.items` 同 id、同顺序；只写各页已写明的能力，不写价格、不比竞品。产品说明改了要同步这里。型号表头直达产品规格，窄屏横滑时固定行名；语音助手要区分本地服务器与云服务的联网条件。
- 术语表词条在 `src/content/glossary.en.ts` / `glossary.zh.ts`（只在 /glossary/ 加载；两边 id 必须一致、链接必须是站内真实页面，构建会检查）。每条只复述指南里已有的说法。
- 每页末尾要有下一步：没有自己询价按钮的页面放 `src/components/PageCta.tsx`（文案在 content 的 `cta` 块，主按钮开 `/contact/`）。新增页面时一并检查。
- 所有 wa.me 链接走 `src/lib/whatsapp.ts`；各页预填开场白在 content 的 `whatsapp` 块，不带访客个人信息。通用入口使用中性问候，产品预订保留型号。
- 定制页需求单的文案在 `hardware.brief` / `software.brief`；选项只能是页面已写明的能力，不写价格、交期。
- 住宅总览页需求小问卷的文案在 content 的 `planner` 块；只指向 `products.install` 的设备类别，不写价格、数量；WhatsApp 消息只带访客的选择。
- 指南分类（装修前 / 设备选型 / 协议与平台 / 信息屏与定制）在 `src/content/guides.ts` 的 `TOPICS`，新指南要登记：指南末尾的“更多指南”取同一分类里排在它后面的三篇（轮转），不登记就落到默认分类。
- 例外：分享卡的文字与 alt 在 `src/config/ogImages.ts`（生成脚本要直接 import，必须自包含）。

## 红线

- **不编造**价格、库存、客户、评价、案例、认证、奖项、合作关系、成立时间、联系方式。要加就带证据、有意识地加。
- 电话、邮箱、WhatsApp、UEN 只来自 `VITE_*` 环境变量；没配就不显示，绝不放占位值。
  公开地点是站长 2026-11-29 确认的新加坡邮编 330066（`addressLocality` Singapore、`addressCountry` SG，没有街道），写在 `src/config/business.ts`，页脚及关于/隐私页英文显示 “Singapore 330066”、中文显示 “新加坡 330066”。`VITE_OFFICE_ADDRESS_*` 可以覆盖它。不要编造街道。
- Worker 发 CSP（`worker/index.js`）。换表单端点（如 Telegram 中转）或统计脚本域名前，**先在 CSP 里放行**，否则表单会静默失败，每周自检也发现不了。
- `VITE_*` 会被内联进前端包，**绝不放密钥**。`VITE_FORM_ACCESS_KEY` 是公开提交 key，例外。
- Telegram bot token 只在 Worker 里，前端永远不直接调 Telegram API。
- 结构化数据不写虚假 `review` / `aggregateRating`。
- 预购的四款桌面设备可以写 `Product` + `Offer`，但只能重复页面上已经写明的参考价，`availability` 用 `https://schema.org/PreOrder`。不写 `review`、`aggregateRating`、照片、运费或退货政策（这些都还没有）。没有标价的安装设备不要写成 Product。Google 商家列表检查仍可能因为缺照片和配送政策报错；这是 2026-11-29 SEO 审计里站长明确要求保留的标记。见 `src/components/Seo.tsx` 的 productList。
- 不把管理后台、数据库控制台之类暴露给普通用户。

## 设计约定

- 当前视觉方向是 **Tropical Monograph**（暖色石灰石纸面 `#f4efe6`、植物绿墨 `#14221c` / 品牌绿 `#18523c`、黄铜 `ember`）。衬线标题（`--font-display` / `--font-display-zh`）配 Inter 正文与等宽规格标注。`ember` 用于眉标、编号和结构强调，不只用于灯光场景；`ember-500` 是文字色，已调到 `#855720`，在 `paper` / `paper-alt` / `surface` 上都 ≥ 4.5:1，别再调浅。设计令牌全在 `src/index.css`。详见 `docs/reports/2026-11-22-gemini-tropical-monograph.md`。
- 标题用这几档类：`.title-display`（页 / 区块标题）、`.title-article`（指南和主题页的 h1）、`.title-section`（页内小节）、`.title-group`（FAQ / 术语表等长列表的分组标题）、`.title-card`（卡片标题），标题下的导语用 `.text-lead`，内页顶部留白用 `.page-head`，别再写一次性的字号。卡片图标用 `.icon-tile`，“了解更多 →”用 `.link-more`。区块眉标写成 `<p className="eyebrow">`（自带短横线），卡片里的眉标用 `<span>`。
- 导航按“商用优先”排（2026-12-22 起，与首页定位一致）：桌面页眉依次是会议室与办公 ▾（Panda Control、信息屏与会议室门牌、小型系统定制、网站与系统维护）、WhatsApp AI 客服、智能家居 ▾（总览、功能与场景、3D 样板间）、指南。手机菜单和页脚分组同序：会议室与办公、智能家居、资料（`Footer.tsx` 的 `columns`）。面包屑用菜单里的名称：智能家居专题页是“首页 › 智能家居 › 按功能与场景 / 按住宅类型 › 页面”。冒烟测试会检查页眉前三项。
- 熊猫标识几何**只在** `src/components/brand/pandaPath.ts`；favicon、og-image.svg、分享卡都由 `npm run og` 从它生成，别手抄 path、别手改 `public/favicon.svg`。熊猫只用于 logo / favicon / 分享卡。
- 图库照片必须标明 illustrative（`PhotoTag` + alt 以 "Illustrative photo" 开头），不能冒充本公司案例。
- 首页用的样板间截图（`showroom-*.webp`，`scripts/capture-showroom-stills.mjs` 生成）是渲染图，每处都要带 `footer.renderTag`（“3D 样板间渲染”）标签，alt 以 “3D render” / “3D … 渲染图”开头。没有渲染图可用的卡片用 `CardArt.tsx` 的线稿，线稿里不放读数和数字。
- 全站一级页面（首页、产品、硬件定制、信息屏、软件定制、智能家居、指南、FAQ 等）统一使用浅色纸面首屏（`bg-paper`）配 `.title-display` 衬线大标题与浅色页眉，深色植物绿只作对比色带与页脚。大图卡用 `FeatureCard.tsx` / `media-card`。页眉当前页用品牌绿文字与下划线（下拉菜单内用绿字加浅底色）。
- 首页以浅色纸面为主，深色植物绿只作对比色带，顺序（`Home.tsx`）：hero（纸面：标题 + 一张会议室线稿 + 四条要点）→ 系统（浅灰：Panda Control / 信息屏 / WhatsApp AI 客服三张卡，然后智能家居卡片，带四个住宅类型链接和五步服务流程的步骤名，步骤详情只在 `/how-it-works/`）→ 常见问题（浅）→ 页脚（深）；咨询表单是弹窗，不占首页版面。首页同一个说法只出现一次（住宅类型、本地运行、交付清单、信息屏部署方式）：首屏导语和四条要点、系统区块各讲各的，改其中一处先对照另一处，别又重复。首页常见问题商用在前（2026-12-30 起）：先是 `homePage.faq` 的“做什么”“多少钱”，再取智能家居 FAQ（content 的 `faq` 块）的三条（地区、装修规定、工期，按位置取，见 `faqGroups.ts` 的 `homeFaqItems`），最后是 `homePage.faq` 的“是不是最终价”和“图片”。“多少钱”里写了各业务起步价，改价时一起改；首页的 FAQPage 标记读同一份。下面的三篇指南是中控价格、WhatsApp 预约、装修准备。手机底栏是 WhatsApp + 咨询项目（智能家居各页换成 3D 样板间）。加区块时保持浅色节奏，不要再把首屏做成通屏深色 3D 舞台；首页要瘦：手机上设备卡两列，定制硬件只列三项，完整清单留给各自的页面。
- 联系方式（邮箱 / 电话 / WhatsApp / 地址 / 服务范围）只在页脚完整列出，`Contact` 表单和弹窗里都不再重复这份清单。
- 分享卡（`public/og/*.png`）在 macOS 本机生成并**提交入库**，CI 不生成（Ubuntu 无苹方，中文会缺字）。改后逐张看图，每张 ≤ 60 KB。每篇指南另有一张 `public/og/guides/<slug>-<lang>.jpg`，由 `npm run og` 从 front matter 的标题生成；新增指南或改标题后要重跑并提交。2026-12-22 新增的 `room-control`、`ai-booking` 卡、新的中文首页卡和小店系统那篇指南的卡是在 Linux 上用 Noto Sans SC 生成的（脚本里中文字体在苹方之后回退到 Noto Sans SC）；下次在 Mac 上跑 `npm run og` 会统一换回苹方。

## 样板间约定（详见 showroom/README.md）

- 每个户型一份 `showroom/src/plans/*.json`，是该户型的唯一数据源，在 `plans/index.js` 登记。
- 材质只在 `showroom/src/three/materials.js` 定义，组件用 `getMat()` 取共享材质。
- 只有 `light` 域设备才表现为发光 / 照亮环境；其他指示灯、屏幕都压在 Bloom 阈值以下。
- 中文地址是 `/showroom/zh/`，由样板间构建生成（`showroom/tools/zhPage.js`）；站内链接统一用 `src/lib/showroom.ts` 的 `showroomHref()`，英文是规范地址 `/showroom/`（不带 `?lang=en`），中文是 `/showroom/zh/`。样板间里切语言仍只改 `?lang=`。

## 验证习惯

- 改完跑 `npm run lint && npm run typecheck && npm run build`。
- 内置浏览器窗格隐藏时 WebGL 不出帧，样板间截图 / 交互验证用 Playwright。
- 改 SEO / 分享图时，用 `VITE_SITE_URL=https://smartpanda.sg` 构建后直接查 `dist/**/index.html`。

## 提交信息

英文，祈使句标题，常带范围前缀（`Signage: …`、`SEO: …`、`Showroom: …`）；
正文说明做了什么和为什么，具体数字与取舍写清楚。只在被要求时提交 / 推送。

## 待站长处理（2026-11-13 记；办完一项删一项）

**2026-12-22 改版后留下的**
- 首页大图是会议室线稿（`MeetingRoomFigures.tsx`），以后有真实现场照片可以换。
- `/projects/` 案例页：有真实试点项目和照片后再建。
- 每日内容任务的提示词还写着旧的选题比例（含 AI 硬件 35%），由站长改成 `SEO_GEO_PLAN.md` §6 的现行比例。
- 2026-12-30 之前缺的指南分享图已在 Linux 上用 Noto Sans SC 补齐；下次在 Mac 上跑 `npm run og` 会统一换回苹方。新指南没有自己的图时自动用 Guides 图（页头和结构化数据都是），不会指向不存在的文件。

站长说这些下次再做。开工前先问站长要处理哪几项，不要自己编内容去填。
本仓库是公开的，这里只记可以公开的事项。

**配置（GitHub 仓库 → Settings → Variables，改完重跑部署）**
- 转化统计：设 `VITE_PLAUSIBLE_DOMAIN`（先在 Plausible 注册该站点）或 `VITE_GA_MEASUREMENT_ID`。
  未配置时不加载任何统计脚本。启用 GA 或更换表单服务后，同步改 `/privacy/` 并更新其 `updated` 日期。
- 公司信息：`VITE_COMPANY_NAME` / `_ZH`、`VITE_COMPANY_REGISTRATION_NO`、`VITE_OFFICE_ADDRESS_*`。
  配好后自动显示在 `/about/`、`/privacy/` 底部和 JSON-LD 里。
- 品牌邮箱，以及是否单设个人数据请求邮箱（现在用 `VITE_CONTACT_EMAIL`）。
- 每周表单自检（周一 09:00 新加坡时间）：确认 GitHub 通知设置里 Actions 失败邮件是开着的。想验证 access key 仍有效可设
  `FORM_CHECK_REAL_SUBMIT=true`（每周多一封邮件；Web3Forms 免费版可能拒绝服务端提交，见 README）。

**需要站长提供的真实素材**
- `/about/`：成立时间、团队介绍、真实照片。
- 真实安装现场照片（替换首页户型卡片的图库图）、客户评价、Google Business Profile。
- 预购设备的实物照片、运费、退货政策——齐了补进已有的 Product 标记（图片、配送、退货），Google 商家列表的报错才会消失（见 `Seo.tsx` 的 productList）；
  有真实评价后再加 review / aggregateRating。
- Panda Signage 的管理后台或门牌真实截图（现在是线稿示意图）。
- "新加坡智能家居多少钱"这篇指南需要真实价格区间才能写。
- 内容日历（`SEO_GEO_PLAN.md` §6）每篇所需材料：HDB 主门改动规定的官方出处、门牌真实截图与日历对接答复、
  WhatsApp Business API 方案等。缺材料的那篇顺延，不编。

**需要站长确认或决定**
- 确认或调整参考起步价：Panda Signage 部署 S$800、
  每加一块屏 S$60、会议室门牌 S$400。
- Panda Signage：是否提供代为托管（页面写"按项目评估"）；除 Android 11+ 外还能宣称支持哪些平台、
  有无实测过的播放盒型号；交付时是否给源码。
- 表单统计口径：走邮件客户端兜底也记为 `contact_form_submit`（带 `method: mailto`）；
  只想统计真正提交成功的话，删 `Contact.tsx` 里那一行。
- 隐私政策请律师或 PDPA 专业人士过目（跨境传输、撤回同意的处理时限两处尤其要看）。

**需要站长亲自操作**
- Search Console：商家信息报告点"验证修复"；Google 和 Bing 各重新提交 sitemap。
  "备用网页（有适当的规范标记）"是正常现象，不用处理。
- 通读 2026-11-13 发布的 5 篇指南、各指南开头的要点，以及硬件定制 / 信息屏 / 关于我们的中文文案。
  HDB 装修那篇里 "Directory of Renovation Contractors" 的中文名是自译，需核对。
- 通读 2026-11-13 新增的两篇指南（信息屏选型、ESP32 定制还是买现成）和可打印清单 `/renovation-checklist/`（打印一次看看效果）。
- 通读 2026-11-22 发布的两篇指南：多层有地住宅的网络规划（`landed-home-network-multi-floor`）、ESP32-S3 摄像头设备（`esp32-camera-vision-what-it-can-do`），中英文；后者提到 PDPA 摄像头告知义务，属一般性说明。
- 通读 2026-11-22 新增的三个场景方案页：出门在外（`/solutions/away-from-home/`）、睡前与夜间（`nights-and-sleep/`）、几代同住（`family-home/`），中英文；内容都来自已有方案页和指南，确认这些组合与你实际做的方案一致。
- 通读 2026-11-22 新增的两篇指南：人体存在传感器选型（`presence-sensor-mmwave-radar-vs-motion`）、主机的备份 / 更新 / 故障恢复（`home-assistant-controller-backups-updates`，提到“支持安排另行写明”），中英文。
- 通读 2026-11-22 发布的另两篇指南：Home Assistant 触控面板怎么选（`home-assistant-touch-panel-buy-or-build`，提到自家触控面板，未写价格）、太阳能 / 充电桩家庭的用电监测（`solar-ev-charger-energy-monitoring`，提到 LTA 监管充电桩，只写“先查现行要求”），中英文。
- 通读 2026-11-22 在 `/custom-hardware/` 新增的 6 类通用 AI 硬件能力（语音动手 / MCP、离线唤醒词、摄像头视觉、AI 陪伴与桌面机器人、翻译与口语练习、电池与可穿戴）和需求单新增的 4 个选项，确认都是你愿意接的活（content 的 `hardware.groups` / `hardware.brief`，中英文）。
- 通读 2026-11-14 新增的硬件 / 软件定制需求单（content 的 `hardware.brief` / `software.brief`，中英文），确认选项与你实际接的活一致（数量只列了“1 台”和“几台（2–10 台）”）。
- 通读 2026-11-13 新增的首页需求小问卷（content 的 `planner` 块，中英文）并在手机上试一次；核对指南的四个分类是否合理。
- 通读 2026-11-13 新增的术语表 `/glossary/`（中英 40 条）与各页 WhatsApp 预填开场白（content 的 `whatsapp` 块）。
- 另一台电脑若有未推送的本地改动：先 `git pull`，有冲突再处理。

**技术尾项（不急）**
- Dependabot 的 PR（`.github/dependabot.yml`）需要站长或 Claude 审核合并；合并即部署，先等 CI 通过。deploy.yml 里 `actions/checkout@v4`、`actions/setup-node@v4` 的 Node 20 弃用提示留给 Dependabot 提升级 PR。
- 首页短片后半段（约 8 秒）停在观影场景不动，可再剪短或加一个镜头。
- 样板间再次访问约 1.8 秒离开加载屏，目标 1.5 秒。
