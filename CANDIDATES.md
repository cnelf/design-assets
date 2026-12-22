# 设计系统候选清单

候选来源分成三层：优先使用有公开文档或源码的开放设计系统，其次是从真实产品反推的视觉体系，最后是工具和编辑器类高密度界面。每项都给出建议目录、值得沉淀的组件与采集路线，直接对应 `design-assets/<name>/` 的目录契约。

> 说明：实站只作为视觉与交互证据来源，最终产物只保留去品牌、可跨项目复用的 tokens、元素、组件和图标，不把整站 CSS 或业务页面带进设计系统目录。

## 第一批：开放设计系统（优先做）

这类来源有公开的 tokens、组件 API、文档或可读源码，最容易稳定复用，适合先补齐现代 Web 基础组件与规范。

| 优先级 | 建议目录 | 来源 | 风格 / 适用场景 | 重点沉淀 | 采集路线 | 状态 |
| --- | --- | --- | --- | --- | --- | --- |
| P0 | `geist/` | [Vercel Geist](https://vercel.com/design) / [geist-ui.dev](https://geist-ui.dev) | 黑白高对比、几何无衬线、1px 描边、开发者工具感 | Color/space/type tokens、Button、Input、Select、Card、Menu、Table、Toast | 官方文档 + npm 包 + 实站 computed style | 可用 |
| P0 | `shadcn/` | [shadcn/ui](https://ui.shadcn.com) | 现代 SaaS 默认语言，CSS 变量 + React 组件 | Theme tokens、表单、Dialog、Dropdown、Tabs、Table、Command Menu、Sonner/Toast | 开源仓库 + 默认主题 CSS + 组件源码 | 可用 |
| P0 | `radix/` | [Radix Themes](https://www.radix-ui.com/themes) / [Primitives](https://www.radix-ui.com/primitives) | 可访问性优先的语义色阶与底层交互 | 9-step 色阶、focus/disabled 状态、Popover、Menu、Dialog、Combobox | npm 包 + 官方文档 + a11y 规范 | 可用 |
| P0 | `primer/` | [GitHub Primer](https://primer.style) | 开发者产品、高信息密度、版本控制界面 | 语义色、diff、timeline、label、代码块、表格、导航与操作栏 | 开源仓库 + 文档 + GitHub 实站 | 可用 |
| P1 | `polaris/` | [Shopify Polaris](https://polaris.shopify.com) | 管理后台、清晰表单、空状态与引导 | Admin shell、DataTable、Filter、Banner、EmptyState、Modal、Form | 官方文档 + npm 包 | 可用 |
| P1 | `carbon/` | [IBM Carbon](https://carbondesignsystem.com) | 企业级、多主题、栅格与数据密集 | Token 层、栅格、Button、DataTable、Notification、Tabs、Theme 切换 | 开源包 + 官方文档 + 组件示例 | 可用 |
| P1 | `fluent2/` | [Microsoft Fluent 2](https://fluent2.microsoft.design) | 跨平台桌面/Office、层级阴影与控制项 | Fluent tokens、Command Bar、Menu、Dialog、Field、Tooltip、桌面密度 | 官方 tokens + 文档 + 组件示例 | 可用 |
| P1 | `material3/` | [Material 3](https://m3.material.io) | 移动端与跨端 Material，动态色与 shape scale | Dynamic color、shape/state tokens、Navigation、Chip、Sheet、Dialog、Form | 官方文档 + Material Web/Compose 包 | 可用 |
| P1 | `atlassian/` | [Atlassian Design System](https://atlassian.design) | 产品后台、密度切换、协作与状态规范 | 语义 token、Density、Table、Filter、Navigation、Banner、Inline message | 官方文档 + 开源包 + 实站 | 可用 |
| P2 | `apple-hig/` | [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/) | 桌面材质、侧栏、工具栏、popover、控制项 | 字体/间距、材质层级、Toolbar、Sidebar、Popover、Segmented control | 官方文档 + macOS/iOS 视觉样本，不直接抄网页 CSS | 可用 |

## 第二批：实站视觉体系（Playwright / CSS 反推）

这些站点视觉辨识度高、交互模式强，适合从真实页面抽取 tokens 和组件模式。采集时优先拿公开 CSS、computed style、截图与 DOM 结构，最终去掉原站品牌和路由绑定。

| 优先级 | 建议目录 | 来源 | 风格 / 适用场景 | 重点沉淀 | 采集路线 | 状态 |
| --- | --- | --- | --- | --- | --- | --- |
| P0 | `linear/` | [Linear](https://linear.app) | 深色高密度、低饱和中性色、键盘优先 | 暗色 tokens、Command Menu、Issue/List、Filter、Shortcut keycap、Tooltip、Toast | Playwright 登录态采集 + CSS/computed style + 交互截图 | 待做 |
| P0 | `notion/` | [Notion](https://www.notion.com) | 纸张感、块编辑器、轻边框 | 文档/块排版、Slash Menu、Block Toolbar、Sidebar、Empty state、Property 控件 | Playwright 采集页面与编辑器状态 + CSS 规则 | 待做 |
| P0 | `figma/` | [Figma](https://www.figma.com) | 创作工具、画布、面板与检查器 | Canvas chrome、Toolbar、Inspector、Layer list、Selection state、Collaboration cursor | Playwright 采集公开画布/社区页 + 公开 CSS | 待做 |
| P1 | `excalidraw/` | [Excalidraw](https://excalidraw.com) | 手绘画布、工具栏、颜色板 | Canvas toolbar、Drawing palette、Floating panel、Undo/redo、Context menu | 开源仓库优先，实站补充截图 | 待做 |
| P1 | `tldraw/` | [tldraw](https://tldraw.dev) | 无限画布、上下文工具条 | Canvas chrome、Toolbar、Page menu、Context menu、Pointer/selection states | 开源仓库 + 官方示例 | 待做 |
| P1 | `raycast/` | [Raycast](https://www.raycast.com) | 命令面板、深色玻璃、键盘导航 | Launcher、Result list、Group header、Action panel、Shortcut hints | 实站 Playwright + 截图 + CSS/computed style | 待做 |
| P1 | `arc/` | [Arc](https://arc.net) | 浏览器外壳、空间切换、氛围渐变 | App shell、Sidebar、Tab/Space switcher、Glass surface、Gradient tokens | 产品截图 + 实站 CSS；桌面端仅保留可迁移 token | 待做 |
| P1 | `readwise-reader/` | [Readwise Reader](https://readwise.io/reader) | 阅读器、主题、高亮与注释 | Reader themes、Typographic scale、Highlight colors、Annotation panel、Toolbar | 登录态 Playwright + themes CSS + 阅读页截图 | 待做 |
| P1 | `obsidian/` | [Obsidian](https://obsidian.md) | 知识管理、双栏、文件树、Markdown | 侧栏/文件树、Editor typography、Theme variables、Tabs、Modal | 公开下载/官网 + 主题 CSS + 桌面截图 | 待做 |
| P2 | `stripe/` | [Stripe](https://stripe.com) | 商业感、细腻阴影、支付表单 | Marketing typography、Pricing card、Payment form、Button hierarchy、Badge | 实站 Playwright + Elements 文档 + 公开 CSS | 待做 |
| P2 | `framer/` | [Framer](https://www.framer.com) | 营销页排版、渐变、动效叙事 | Hero typography、Gradient/mesh tokens、Feature cards、Motion tokens、CTA | 实站 Playwright + computed style + 视觉截图 | 待做 |
| P2 | `height/` | [Height](https://height.app) | 高密度任务管理、轻量表格 | Task list、Filter bar、Keyboard hints、Table/board、Status chips | 实站 Playwright + 公开 CSS | 待做 |
| P2 | `are-na/` | [Are.na](https://www.are.na) | 收藏、频道、极简内容流 | Feed/Grid、Channel card、Block item、Typography、Meta rows | 实站 Playwright + CSS | 待做 |
| P2 | `craft/` | [Craft](https://www.craft.do) | 文档卡片、封面、阅读/编辑混合 | Document card、Cover palette、Block spacing、Toolbar、Reader typography | 官网/产品截图 + 公开 CSS | 待做 |
| P2 | `ghost/` | [Ghost](https://ghost.org) | 出版、博客、会员订阅 | Article typography、Theme tokens、Newsletter card、CTA、Membership form | 开源主题 + 实站 Playwright | 待做 |

## 第三批：工具 / 开发者控制台（补密度和状态）

这类站点适合补数据表格、日志、告警、配置流和后台导航，不必单独抄整站，重点抽通用组件模式。

| 优先级 | 建议目录 | 来源 | 重点沉淀 | 采集路线 | 状态 |
| --- | --- | --- | --- | --- | --- |
| P1 | `vercel-dashboard/` | [Vercel Dashboard](https://vercel.com/dashboard) | 项目/部署列表、日志流、状态 badge、项目卡片 | 登录态 Playwright + 公开页面截图 + CSS tokens | 待做 |
| P1 | `supabase/` | [Supabase](https://supabase.com/dashboard) | 数据库表格、SQL 编辑器、API 文档、暗色控制台 | 登录态 Playwright + 开源 Dashboard 源码 | 待做 |
| P1 | `sentry/` | [Sentry](https://sentry.io) | 错误详情、Breadcrumb、Stack trace、Issue 过滤 | 登录态 Playwright + 开源仓库 + 公开文档 | 待做 |
| P2 | `cloudflare-dashboard/` | [Cloudflare Dashboard](https://dash.cloudflare.com) | 告警、状态卡、配置流、表格密度 | 登录态 Playwright + 截图 + CSS/computed style | 待做 |
| P2 | `datadog/` | [Datadog](https://www.datadoghq.com) | 监控图表、仪表盘、筛选和时间范围 | 公开文档/截图 + 可访问页面 CSS；仪表盘需采样 | 待做 |
| P2 | `postman/` | [Postman](https://www.postman.com) | API 请求/响应、环境变量、集合树 | 实站 + 公开文档 + 组件截图 | 待做 |
| P2 | `retool/` | [Retool](https://retool.com) | 内部工具、数据表格、查询面板、表单 | 公开文档 + 实站 + 组件示例 | 待做 |

## 建议执行顺序

1. `geist` → `shadcn` → `radix` → `primer`：先建立基础 tokens、表单、弹层、表格和可访问性底座。
2. `linear` → `notion` → `figma`：补高密度暗色 SaaS、文档编辑器和创作工具三类核心应用壳。
3. `excalidraw` → `tldraw` → `raycast`：补画布工具条、快捷操作和 launcher。
4. `stripe` → `polaris` → `carbon`：补商业页面、支付表单和企业后台数据界面。
5. `readwise-reader` → `obsidian` → `arc`：补阅读主题、知识管理、桌面外壳和氛围视觉。
6. 最后补 `vercel-dashboard`、`supabase`、`sentry` 等开发者控制台，只抽通用表格、日志和告警模式。

## 每个系统的采集与验收契约

```text
design-assets/<name>/
├── README.md                 快速开始、目录和来源说明
├── design.md                 14 节通用设计语言规范
├── tokens/                   tokens.css / tokens.json / tailwind.css
├── ui/                       base.css / elements.css / preview.html
├── components/               README.md + react/
└── icons/                    svg/ + icon-nodes.ts + manifest.json + LICENSE-lucide.txt
```

每个候选完成后必须满足：

- 目录内不出现源站品牌、业务路由名和页面级 CSS 前缀；品牌名只出现在来源注记里时也要改为通用描述。
- 所有可复用 class 使用该系统的独立前缀，默认 `ds-`，多系统并存时使用不同前缀。
- `design.md` 覆盖定位、原则、色彩、排版、空间、动效、图标、布局、主题、元素、组件、可访问性、复用和索引 14 节。
- `ui/preview.html` 自包含，支持浅色/深色切换，无 console error / pageerror。
- React 组件无业务依赖，交互组件带 `aria-*`、键盘操作、`focus-visible` 和 `prefers-reduced-motion` 降级。
- 图标子集有 SVG、`icon-nodes.ts`、`manifest.json` 和许可文件；数量与 manifest 一致。
- 运行 `node design-assets/skills/design-asset-distillation/scripts/validate.mjs design-assets/<name> --prefix <prefix>`，结果 0 error。

## 采集备注

- 先确认来源是否公开了 license、设计文档或可读源码；开放系统优先直接读取官方 token 和组件 API。
- 实站采集用独立临时浏览器 profile，只把截图和 CSS 证据放临时目录；不要把登录态、cookie 或业务页面复制进 `design-assets/<name>/`。
- 先收集桌面浅色和深色，再补移动端和关键交互态：hover、focus、disabled、empty、loading、error、modal、dropdown、toast。
- 不要按页面逐个抄 CSS；先建立 L1 token、L2 领域 token、L3 通用元素、L4 业务模块四层，再把 L3 归一化成组件。
