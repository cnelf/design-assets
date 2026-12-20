---
name: design-asset-distillation
description: 从真实网站、截图或现有前端代码中逆向沉淀可跨项目复用的设计资产包（design.md + tokens.css/json/tailwind + 通用 CSS elements + React 组件 + Lucide 图标子集 + 自包含预览页）。用于：把某个网站/系统的设计语言整理成其它项目可直接引用的设计系统；采集线上 CSS/JS/图标；用 REA 对公开页或登录态页面做可验证捕获；抽取 tokens、组件、图标；把页面 CSS 收敛成通用设计规范；给已有设计系统补组件、图标或预览；校验设计资产完整性与可复用性。触发词：沉淀设计资产、设计系统提取、design system extraction、tokens 抽取、组件库沉淀、reverse-engineer design system、设计语言规范化、REA capture design system。
---

# Design Asset Distillation

把任意网站、截图或前端代码沉淀成**可被其它项目直接引用的设计系统**。产物不是页面 CSS 备份，而是经过拆解、去品牌、去业务绑定后的 tokens、通用元素、组件、图标与预览。

## 核心原则

1. **可复用优先于保真。** 页面级 CSS、模块 CSS、路由、截图证据和站点业务类不进主路径。
2. **一个设计系统一个目录。** 多个系统互相独立；根 README 只做索引。
3. **命名空间化。** CSS class 用统一前缀（默认 `ds-`），token 用 `--ds-*` / `--color-*`；原站业务前缀必须消失。
4. **采集要留证据，产物要脱源。** REA 证据、截图、登录态、cookie 只放临时目录或 archive，不进交付目录。
5. **一切都要能验证。** JSON 可解析、CSS 括号平衡、SVG 平衡、预览页 0 console/page error、组件类型检查通过。

## 工作流

### Step 0 — 定边界

确定：目标 URL / 代码目录 / 截图；产物技术栈（React + CSS + Tailwind 可选）；目标目录（默认 `design-assets/<name>/`）；命名空间前缀（默认 `ds-`）；是否需要登录态与明暗/移动端矩阵。

### Step 1 — 采集源材料

优先用 REA 做可验证的浏览器捕获；无 REA 时用 Playwright/CDP 降级。详见 `references/capture.md` 与 `references/rea.md`。

- **公开站点**：REA `capture-browser-scenario` launch 模式抓 URL、DOM、accessibility、screenshot、storage、console/page-errors；同时拉 HTML 与全部 CSS chunk。
- **登录态站点**：启动独立 Chrome profile + `--remote-debugging-port=9222`，人工登录后 REA connect 模式抓每个页面；必须设置 `service_workers: "allow"`，登录态只留临时目录。
- **源站代码**：收集 tokens/theme/tailwind 配置、全局 CSS、组件 CSS、图标引用。
- **截图/Figma**：取色、量间距、识别组件清单。

### Step 2 — 拆成四层

详见 `references/extraction.md`：

- **L1 语义 token**：色彩（明/暗）、字体、字号、间距、圆角、阴影、动效。
- **L2 领域 token**：阅读主题、划线色、纸张、封面调色等，仅在确有领域时保留。
- **L3 通用元素**：按钮、输入、表单、chip、tag、panel、modal、dropdown、toast、empty、progress、tooltip。
- **L4 业务模块**：只保留可模式化的空状态/列表骨架；其余进 archive 或丢弃。

### Step 3 — 归一化

- 选一个 CSS 前缀，默认 `ds-`；语义类替换业务类名。
- 原站 token 前缀（如 `--ls-*`）改成 `--ds-*`；语义色保留 `--color-*`。
- 原站品牌名从 README、design.md、manifest、tokens.json、preview 标题里全部去掉。

### Step 4 — 写设计规范

用 `assets/scaffold/design.md` 作 14 节骨架填充。合格规模约 250–400 行；内容必须是可执行规范，不是页面说明。

### Step 5 — 写 tokens

- `tokens/tokens.css`：`:root` 浅色、`.dark` 深色、必要的领域主题块。
- `tokens/tokens.json`：平台无关镜像，`$meta` 记 name/version/source/updated。
- `tokens/tailwind.css`：Tailwind v4 `@theme inline` 映射。

### Step 6 — 写通用元素 CSS

- `ui/base.css`：reset、排版、焦点、reduced-motion。
- `ui/elements.css`：全部 `.ds-*` 元素，覆盖默认/hover/focus-visible/disabled/aria 状态/移动端降级。

### Step 7 — 组件与图标

- `components/react/`：零业务依赖函数组件，只吃 props + 语义类；清单见 `references/component-catalog.md`。
- `icons/`：Lucide 子集（建议 60–160 个），包含 `svg/`、`icon-nodes.ts`、`manifest.json`、`LICENSE-lucide.txt`，并实现 `Icon` 组件。
- 用 `scripts/fetch_icons.mjs` 拉图标；用 `scripts/extract_icons.mjs` 从源站 SVG/HTML/CSS/JS 提取候选。

### Step 8 — 预览页

`ui/preview.html` 必须自包含、无外部依赖、`file://` 可直接打开；覆盖语义色、按钮/标签、表单、面板、浮层、阅读排版、图标网格，并支持主题切换与基础交互。

### Step 9 — 校验

运行 `scripts/validate.mjs <system-dir>`；再按 `references/validation.md` 跑 Playwright 预览与可选 TypeScript 检查。把结果写进交付说明。

### Step 10 — 交付与索引

在 `design-assets/README.md` 登记新系统；确认目录里没有原站品牌、业务前缀、页面 CSS、截图证据或登录态。

## 目录契约

```
design-assets/
├── README.md
└── <name>/
    ├── README.md
    ├── design.md
    ├── tokens/{tokens.css,tokens.json,tailwind.css}
    ├── ui/{base.css,elements.css,preview.html}
    ├── components/{README.md,react/*.tsx,index.ts}
    └── icons/{svg/*.svg,icon-nodes.ts,manifest.json,LICENSE-lucide.txt}
```

## 脚本

- `scripts/scaffold.mjs <name> [--out design-assets] [--prefix ds] [--style "..."]` — 生成完整骨架与根索引条目。
- `scripts/fetch_icons.mjs --out <dir>/icons --names a,b,c [--keep-default] [--clear]` — 从 `lucide-static` 生成图标子集。
- `scripts/extract_icons.mjs <source-dir-or-url> --out <dir>/candidates.json [--download-dir <dir>]` — 从 HTML/CSS/JS/SVG 中收集图标候选（可下载 SVG）。
- `scripts/rea_capture.mjs <scenario-or-url> --out <evidence.json> [--mode launch|connect] [--cdp http://127.0.0.1:9222] [--target-id id] [--name <route-name>] [--wait-ms 4000]` — 调用 REA `capture-browser-scenario`，支持公开页 launch 与登录态 connect。
- `scripts/validate.mjs <system-dir> [--prefix ds] [--source-name <brand>] [--strict]` — 结构、JSON、CSS、SVG、外部资源、品牌残留、组件导出、图标一致性检查。

## 参考

- `references/capture.md` — REA 两种模式、登录态流程、采集清单、产物落盘规则。
- `references/extraction.md` — 四层拆解与命名归一化。
- `references/component-catalog.md` — 25 个必备组件与可选扩展。
- `references/validation.md` — 自动检查、Playwright 与 TypeScript 验收。
- `references/rea.md` — REA CLI 命令、scenario schema 字段、证据结构与排障。

## 常见坑

- **把整站 CSS 当设计系统交付。** 业务模块进 archive；主路径只保留通用元素。
- **登录态忘记 `service_workers: "allow"`。** 站点注册 Service Worker 时 connect 模式会挂起或失败。
- **REA connect 选错 target。** 先用 `curl http://127.0.0.1:9222/json/list` 找目标标签页的 `id`。
- **输出目录带品牌残留。** `validate.mjs --source-name <原站名>` 会查。
- **预览页外部 CDN。** 必须自包含；校验器会查远程 script/link/img。
- **图标无许可文件或 manifest 不一致。** manifest、svg、icon-nodes 必须同名对齐。
