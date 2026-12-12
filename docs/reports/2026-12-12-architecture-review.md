# 2026-12-12 网站架构审查与第一轮改进

基于 `2b53837`（12 月 11 日）的代码和线上实测。

## 结论

整体架构是健康的：双语静态预渲染，每类页面单独分包，首页约 132KB 脚本，部署前有自检。问题集中在两处：

- **定位和导航不一致**：首页讲安装，导航却是硬件优先。
- **多人协作时容易出错**：加一个页面要改好几处，而且没有浏览器级的自动化测试。Claude、Codex、Gemini 三方都在直接往 `main` 提交。

## 发现与处理

| # | 发现 | 处理 |
|---|---|---|
| 1 | 首页标题、首屏和 `<title>` 都是“智能家居安装与数字信息屏”，页眉却先列“桌面 AI 设备、AI 硬件定制” | **已改**：导航按安装优先排（见下） |
| 2 | 智能家居有 4 个入口（`/smart-home/`、`/solutions/`、`/homes/`、`/how-it-works/`），面包屑跳过“智能家居”这一层；同一个总览页，菜单叫“按功能与场景”，面包屑叫“Solutions” | **已改**：面包屑加上智能家居一层，名称和菜单一致；网址不变 |
| 3 | `/solutions/upcoming-products/`（AI 硬件预告）挂在智能家居方案下 | **已改**：面包屑和返回链接归到“桌面 AI 设备”；网址不变 |
| 4 | 公司名在代码里是“Panda Smart / Panda 智能”，产品线叫“Panda Smart Home”，项目文档又称网站为“Panda Smart Home” | **待站长决定** |
| 5 | 加一个非指南页面，要在页面清单、分包表、sitemap 日期来源三处分别登记 | **已改**：合成一张路由总表 |
| 6 | 没有浏览器级自动化测试；`check-enquiry.mjs` 要手动开服务器，而且上次别人改了选项顺序后它就失效了 | **已改**：加了 Playwright 冒烟测试，进 CI 和部署流程 |
| 7 | 5 个组件已无任何引用；`AGENTS.md` 红线和待办对 Product 标记的说法矛盾；首页组件名仍叫 `AiHero`、`aiHome` | **已改** |
| 8 | `en.ts` / `zh.ts` 各 2000 多行，每页都下载整份当前语言文案（约 27KB）；多人同时改易冲突 | 以后再说 |
| 9 | 没有可用性监控；转化统计变量没配，代码里埋的事件都没在记录 | **待站长**（都在「待站长处理」里） |

## 这一轮的改动

**1. 清理**

- 删除 `Custom`、`Deliver`、`Platform`、`Situations`、`Upcoming` 五个无人引用的组件，以及只有它们用到的文案字段（中英文和类型共约 120 行）。`llms.txt` 还在用的预告产品字段保留。
- 改名：`AiHero` → `HomeHero`，`AiHardwareSections` → `HomeSections`，`AiFaqSection` → `HomeFaqSection`，文案区块 `aiHome` → `homePage`。
- `AGENTS.md`：待办里“齐了才恢复 Product 标记”改成“齐了补进已有的 Product 标记”，与红线一致。README 删去已不存在的组件，更正 `Showroom.tsx` 的位置。
- 修了上周 sitemap 日期逻辑的一个缺陷：文案区块改名但还没提交时，构建会直接失败（因为它只在已提交版本里找区块）。现在区块是否存在按工作区判断，没提交的新区块算作当天改过。

**2. 导航（主推业务按“安装优先”，依据是首页已经这样定位）**

- 桌面页眉：智能家居 ▾ → 商业方案 ▾ → 桌面 AI 设备 → AI 硬件定制 → 指南（原来是桌面 AI 设备 → AI 硬件定制 → 智能家居 ▾ → 商业方案 ▾ → 指南）。
- 手机菜单和页脚分组同序：智能家居、商业方案、AI 硬件、资料。
- 没有增删任何链接，只是换顺序，随时可以换回。

**3. 面包屑（结构化数据）**

| 页面 | 改前 | 改后 |
|---|---|---|
| `/solutions/smart-lighting/` | Panda Smart › Solutions › … | Panda Smart › Smart Home › By function and scenario › … |
| `/homes/condo-smart-home/` | Panda Smart › Your home › … | Panda Smart › Smart Home › By home type › … |
| `/how-it-works/` | Panda Smart › … | Panda Smart › Smart Home › … |
| `/solutions/`、`/homes/` | Panda Smart › 整个网页标题（带“｜Panda Smart”） | Panda Smart › Smart Home › By function and scenario / By home type |
| `/solutions/upcoming-products/` | Panda Smart › Solutions › … | Panda Smart › Desk AI devices › … |
| `/products/`、`/faq/` 等总览页 | 最后一级带“｜Panda”后缀 | 去掉后缀 |

全站检查过，不再有任何一级面包屑带品牌后缀。预告页顶部的返回链接也从“全部方案”改为“桌面 AI 设备”。

**4. 路由总表 `src/config/routes.ts`**

- 每个非指南页面一行：路径、渲染它的 view、它显示的文案区块。页面清单（预渲染、sitemap、语言切换）、分包加载表、sitemap 日期来源都从这里读。
- 写错 view 名，类型检查报错；写错文案区块名，构建失败。两种情况都实际试过。
- **重构前后逐文件对比**：281 个输出文件（统一带哈希的资源名后）0 处差异，说明这一步没改变任何页面。
- 仍然分开维护的：页眉页脚菜单（放哪些、什么顺序是设计选择）和各页专属的结构化数据。

**5. 浏览器冒烟测试 `tests/smoke.spec.ts`（`npm run test:e2e`）**

- 依赖：`@playwright/test` 锁定 1.65.2（12 月 1 日发布；1.66.0 才发布两天，没用）。
- 测试前自己构建一份带“替身表单端点”的站点，提交请求被拦截，不会真发。
- 共 49 项，本地约 10 秒（不含构建）：
  - sitemap 里所有页面返回 200（样板间是单独构建，除外）。
  - 18 类页面 × 中英文：能打开、只有一个 h1、控制台无错误。
  - 页眉前两项是智能家居和商业方案；手机菜单里的咨询按钮在第一屏内。
  - 咨询弹窗：从首屏打开、Esc 关闭并还焦点、在产品页打开不跳走、点遮罩关闭、旧 `/#contact` 链接自动弹出、询价页不弹窗、手机上不超出屏幕且焦点不出弹窗。
  - 表单（中英文）：弹窗里预购提交的字段正确；询价页从住宅切到预购后只发预购字段、留言保留、提交后重置。
  - 对比表四个型号都链到产品页对应规格。
- 选项名从文案文件读取，改选项顺序或名字不会让测试失效。
- **确认测试真能抓问题**：故意去掉首屏按钮的弹窗标记，相关 4 项立即失败；还原后全部通过。
- 接入位置：PR 检查（`ci.yml`，超时放宽到 20 分钟）和部署流程（`deploy.yml`，放在发布之前，不过就不发布）。直接推 `main` 的提交不经过 PR 检查，所以部署流程里也要有。
- 已被覆盖的 `scripts/check-enquiry.mjs` 删除。

## 构建对比（今天开工前 vs 现在）

- 281 个输出文件中 155 个有变化，全部在预期之内：
  - 所有页面的页眉和页脚：导航顺序。
  - 60 个页面的结构化数据：面包屑。
  - 正文只有预告页变了（返回链接）。
  - sitemap 只有中英首页的日期变了。
- 没有页面增减。
- 提交后，首页和智能家居总览的 sitemap 日期会变成提交当天，因为它们用到的文案区块改了名或删了废弃字段。这是一次性的，而且这两页的导航本来就变了。

## 检查

lint、typecheck、两个 Worker 自检、表单自检解析测试、样板间镜头自检、构建（152 页）、49 项冒烟测试全部通过。本地测试用的是已缓存的 Chromium 1248（通过 `CHROMIUM` 变量）；CI 会安装 1.65.2 对应的浏览器，**那里还没实际跑过**。

## 留给站长

1. ~~定对外的公司名~~：站长 12 月 12 日确认以 **Panda Smart** 为主，已落实（见下节）。
2. 开转化统计（Plausible 或 GA），加外部可用性监控。
3. 顺带发现：别人 12 月 11 日新增的指南 `singapore-desk-display-nea-weather-lta-bus-esp32` 缺中英文分享卡（构建有提示），要在 macOS 上跑 `npm run og` 并提交。

## 后续：公司名统一为 Panda Smart（同日）

站长确认对外公司名以 **Panda Smart**（中文 **Panda 智能**）为主。`brand.ts` 本来就是这个名字，问题在于很多地方把业务线名“Panda Smart Home / Panda 智能家居”当成了公司名。

**改成 Panda Smart / Panda 智能的（指公司本身）**：
- 所有 WhatsApp 预填开场白：英文 35 处“Hi Panda Smart Home,”，中文 6 处。
- 兼容声明（“Panda Smart integrates compatible third-party products…”）。
- 智能家居页常见问题第一条“What does Panda Smart do?”，这条的回答讲的是整个公司。
- 404 页描述，以及智能家居页网页标题的后缀（其他页早已是“｜Panda Smart”）。
- 隐私政策里的运营方和描述，关于页第一句。这两页的 `updated` 改为 2026-12-12。
- 网站图标清单 `site.webmanifest` 的名称、订阅源标题、两处代码注释、`ASSET_SOURCES.md` 里引用的声明。

**保留 Panda Smart Home / Panda 智能家居的（专指智能家居业务线，与 Panda Signage 并列）**：系统区块标题和按钮、导航里的业务名、咨询表单的项目类型、AI 硬件常见问题里“能接入 Panda Smart Home 吗”、页脚简介“包括 Panda Smart Home 与 Panda Signage”、`llms.txt` 的业务列表、智能家居页的分享卡。

`AGENTS.md` 开头新增“品牌名”一条，写明这条区分，避免以后又被改回去。

检查：lint、typecheck、构建、49 项冒烟测试通过。

## 线上核对

两次部署都成功：`a90e960`（运行 48986476319）、`5a45e5a`（运行 48986728830）。**两次运行里的浏览器冒烟测试都在 CI 中通过**，这是它第一次在 CI 实际跑起来。

- **返回状态**：首页、中文首页、智能家居、服务总览、两个专题页、预告页、产品、对比、询价、关于、中英隐私政策、sitemap 和网站图标清单，共 15 个地址都返回 200。
- **线上桌面导航**：智能家居 ▾（总览、按功能与场景、3D 样板间）→ 商业方案 ▾（信息屏与会议室门牌、软件定制）→ 桌面 AI 设备 → AI 硬件定制 → 指南。
- **线上面包屑**：
  - `/solutions/smart-lighting/`：Panda Smart › Smart Home › By function and scenario › …
  - `/zh/homes/condo-smart-home/`：Panda 智能 › 智能家居 › 按住宅类型 › …
  - `/solutions/upcoming-products/`：Panda Smart › Desk AI devices › …
  - `/solutions/`：Panda Smart › Smart Home › By function and scenario
- **品牌名**：
  - 智能家居页标题后缀是“| Panda Smart”。
  - 隐私政策写明运营方是 Panda Smart。
  - 网站图标名称是 Panda Smart。
  - 线上 WhatsApp 开场白是 “Hi Panda Smart, …” 和 “你好，Panda 智能，…”。
