# Primer 设计语言规范

> 版本 1.0.0 · 高信息密度、语义状态完备与开发者协作界面语言

## 1. 设计定位

Primer 面向开发者工具、代码协作、任务跟踪、版本控制、日志与后台管理等高信息密度界面。它以**快速扫描、清晰状态和稳定操作**为核心，让大量文本、标签、差异与时间信息在同一屏内保持可读。

适用场景：

- 代码仓库、Pull Request、Issue、提交历史、变更审查和 CI 状态界面。
- 需要展示 diff、状态标签、活动时间线、数据表格与命令面板的开发者产品。
- 表单与设置页较多、需要紧凑控件和明确主次操作的管理后台。
- 同时支持浅色与深色主题、桌面高密度与移动端降级的 Web 应用。

不适用场景：

- 以品牌故事、插画、沉浸式动效为主的内容营销页。
- 需要大面积色彩表达情绪或氛围的消费级产品。
- 仅依赖巨大留白和超大字号建立的展示型页面。

资产边界：本目录只保留 token、通用 CSS 元素、React 基础组件、Lucide 图标子集与自包含预览，不包含任何业务路由、页面模板或站点级 CSS。

## 2. 设计原则

1. **信息优先。** 默认控件 32px 高、正文 14px、代码 12px，用密度换取同屏信息量，但不牺牲可读性。
2. **语义先行。** 成功、警告、错误、信息与 diff 均有独立语义 token；颜色服务于状态，不做装饰。
3. **边界清晰。** 面板、表格、输入与菜单以 1px 边框和弱背景分层，阴影只用于浮层和少量抬升。
4. **状态显式。** 开放、关闭、进行中、需注意等状态必须同时具备标签文本与语义色，禁止只靠颜色表达。
5. **操作稳定。** 主按钮悬停只改变背景，不做夸张位移；危险操作必须使用明确动词与破坏性样式。
6. **开发者可扩展。** 组件和元素只消费 token，新增主题、密度或品牌色不应修改组件源码。

## 3. 色彩系统

### 3.1 色彩架构

色彩分为两层：

- **语义色**：`--color-*`，覆盖页面、表面、文字、边框、主色、强调与状态；组件默认只使用语义色。
- **原语色阶**：`--pr-<scale>-<step>`，包含 `gray`、`blue`、`green`、`amber`、`red`、`purple`，用于图表、标签与扩展主题。

浅色主题使用白色画布与淡灰表面；深色主题使用 `#0d1117` 画布与 `#151b23` 表面，并通过边框和表面明度区分层级。

### 3.2 语义色映射

| Token | 浅色 | 深色 | 用途 |
| --- | --- | --- | --- |
| `--color-bg` | `#ffffff` | `#0d1117` | 页面画布 |
| `--color-surface` | `#f6f8fa` | `#151b23` | 卡片、输入、菜单表面 |
| `--color-surface-raised` | `#ffffff` | `#212830` | 弹层与抬升区域 |
| `--color-surface-muted` | `#f6f8fa` | `#151b23` | 表头、弱区、禁用背景 |
| `--color-text` | `#1f2328` | `#f0f6fc` | 主文字与标题 |
| `--color-text-secondary` | `#59636e` | `#b7bdc8` | 次级说明与表头 |
| `--color-text-muted` | `#656d76` | `#9198a1` | 元信息、占位符 |
| `--color-border` | `#d1d9e0` | `#3d444d` | 默认边框与分隔线 |
| `--color-border-hover` | `#818b98` | `#656c76` | 悬停边框 |
| `--color-primary` | `#1f883d` | `#238636` | 主操作、正向确认 |
| `--color-primary-hover` | `#1c8139` | `#29903b` | 主操作悬停 |
| `--color-primary-foreground` | `#ffffff` | `#ffffff` | 主色上的文字 |
| `--color-primary-soft` | `#dafbe1` | `#2ea04326` | 选中与正向弱背景 |
| `--color-accent` | `#0969da` | `#4493f8` | 链接、焦点、信息强调 |
| `--color-accent-hover` | `#0550ae` | `#58a6ff` | 链接悬停 |
| `--color-accent-soft` | `#ddf4ff` | `#388bfd1a` | 信息弱背景 |
| `--color-ring` | `#0969da` | `#4493f8` | 全局 focus ring |
| `--color-selection` | `#b6e3ff` | `#1550a6` | 文本选中背景 |

### 3.3 状态色与 diff 色

| 语义 | 浅色 | 浅色底 | 深色 | 深色底 |
| --- | --- | --- | --- | --- |
| 成功 `success` | `#1a7f37` | `#dafbe1` | `#3fb950` | `#2ea04326` |
| 警告 `warning` | `#9a6700` | `#fff8c5` | `#d29922` | `#bb800926` |
| 错误 `error` | `#cf222e` | `#ffebe9` | `#f85149` | `#f851491a` |
| 信息 `info` | `#0969da` | `#ddf4ff` | `#58a6ff` | `#388bfd1a` |
| Diff 新增 | `#116329` 文本 | `#dafbe1` | `#7ee787` 文本 | `#2ea04326` |
| Diff 删除 | `#82071e` 文本 | `#ffebe9` | `#ffa198` 文本 | `#f851491a` |
| Diff 区块头 | `#0550ae` 文本 | `#ddf4ff` | `#79c0ff` 文本 | `#388bfd1a` |

规则：

- 主操作使用绿色，链接、焦点和信息使用蓝色，两者不能混用为同一语义。
- 深色模式的状态底色使用低透明混合，避免高饱和背景覆盖文字。
- Diff 行除背景色外，必须保留 `+` / `-` / `@` 符号和代码文本；颜色不能是唯一区分方式。
- 状态色只用于状态与标签，默认正文和界面框架保持中性。

### 3.4 色阶

- `gray` 为 12 阶中性色，从 `#f6f8fa` 到 `#25292e`，覆盖背景、边框、次级文字与主文字。
- `blue`、`green`、`amber`、`red`、`purple` 各为 9 阶，用于图表、标签、状态扩展与时间线节点。
- 色阶变量命名为 `--pr-<scale>-<step>`，不要把色阶直接当作组件主色。
- 新增色阶必须同时提供浅色与深色值，并将低阶用于背景、高阶用于文字。

## 4. 字体与排版

### 4.1 字体栈

- 无衬线：系统 UI 字体、`Noto Sans`、`Helvetica`、`Arial` 与 `Noto Sans SC`。
- 等宽：`ui-monospace`、`SFMono-Regular`、`SF Mono`、`Menlo`、`Consolas`。
- 不加载远程字体；需要品牌字体时在应用层覆盖 `--font-sans` / `--font-display`。

### 4.2 字号阶梯

| Token | 字号 | 行高 | 字重 | 用途 |
| --- | --- | --- | --- | --- |
| `--text-display` | 40px | 1.2 | 650 | 大标题与空状态主视觉 |
| `--text-h1` | 32px | 1.3 | 650 | 页面标题 |
| `--text-h2` | 24px | 1.3 | 600 | 区域与面板组标题 |
| `--text-h3` | 20px | 1.35 | 600 | 卡片与弹窗标题 |
| `--text-h4` | 16px | 1.4 | 600 | 小节标题 |
| `--text-body-lg` | 16px | 1.55 | 400 | 引导与说明 |
| `--text-base` | 14px | 1.55 | 400 | 默认正文与控件 |
| `--text-sm` | 12px | 1.5 | 400/500 | 表头、标签、元信息 |
| `--text-caption` | 12px | 1.45 | 400 | 辅助说明 |
| `--text-code` | 12px | 1.65 | 400 | 代码、diff、键帽 |

### 4.3 排版规则

- 正文默认 14px；12px 用于密度较高的次要信息，但重要说明和错误文案优先使用 14px。
- 标题使用 600–650 字重和轻微负字距，正文保持 400，操作控件使用 500。
- 代码与 diff 使用等宽字体与 1.65 行高，行距足够区分增删行。
- 数字列、时间与指标使用 `font-variant-numeric: tabular-nums`。
- 长文本描述建议控制到 60–75 个西文字符或 30–40 个中文字符一行。
- 全大写文本只用于 11px 分组标题或眉题，并增加约 `0.04em` 字距，不用于正文。

## 5. 空间、圆角、阴影

### 5.1 间距刻度

基础单位为 4px，定义为 `--space-1` 至 `--space-16`：

`4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 64`

- 图标与文字：6–8px。
- 标签与控件之间：6px。
- 面板内边距：16–20px。
- 列表行垂直内边距：8–12px。
- 卡片与表单网格：12–16px。
- 页面区块：24–40px；页面上下留白：32–48px。

### 5.2 圆角

| Token | 值 | 用法 |
| --- | --- | --- |
| `--radius-xs` | 3px | 键帽、细小徽标 |
| `--radius-sm` | 6px | 按钮、输入、面板、下拉菜单 |
| `--radius-md` | 6px | 表格容器、代码块、提示块 |
| `--radius-lg` | 12px | Modal、较大浮层 |
| `--radius-xl` | 16px | 特殊容器，默认少用 |
| `--radius-full` | 9999px | 开关、状态标签、头像 |

Primer 默认圆角较紧。代码、表格、输入与按钮采用 6px，避免圆角过大压缩高密度界面的可用空间。

### 5.3 阴影

| Token | 值 | 用途 |
| --- | --- | --- |
| `--shadow-sm` | `0 1px 0 rgb(31 35 40 / 0.04)` | 卡片与面板轻边界 |
| `--shadow-md` | `0 3px 12px rgb(31 35 40 / 0.12)` | 抬升卡片与 toast |
| `--shadow-lg` | `0 8px 24px rgb(140 149 159 / 0.2)` | 下拉、Modal、命令面板 |
| `--shadow-xl` | `0 20px 48px rgb(31 35 40 / 0.2)` | 高优先级模态（可选） |

规则：

- 默认面板使用 1px 边框与 `--shadow-sm`，不要每个卡片都加厚重投影。
- 菜单、Modal 和命令面板才使用 `--shadow-lg`。
- 深色模式下阴影可见度降低，必须同时保留边框，避免层级丢失。
- 任何控件都不得用彩色外发光作为默认样式，焦点环除外。

## 6. 动效与反馈

### 6.1 时长与缓动

- 快速 `80ms`：颜色、边框、透明度和轻量悬停变化。
- 基础 `120ms`：菜单项、开关、Tabs 和 Toast 进入。
- 慢速 `200ms`：主题切换与较大区域过渡。
- 缓动：`cubic-bezier(0.25, 0.46, 0.45, 0.94)`。

Primer 的动效应短促，接近即时反馈；高密度页面不使用大幅位移或长时动画。

### 6.2 反馈规范

- 主按钮悬停只改变背景色，不做上移和阴影膨胀。
- 次按钮悬停使用弱表面与边框变化，按下时加深表面。
- 输入框 focus-visible 使用 `--color-ring` 与 3px 20% 透明光圈。
- 开关状态由 `aria-checked` 驱动；Chip 与分段控件由 `aria-pressed` 驱动；Tabs 由 `aria-selected` 驱动。
- 禁用状态使用原生 `disabled`，并降低透明度到约 0.55。
- 加载时间超过 300ms 再显示 Spinner 或 Skeleton；按钮提交中必须同步 `disabled` 与 `aria-busy`。
- 错误反馈紧邻对应字段，且不能只改变边框颜色。

### 6.3 Reduced motion

- `prefers-reduced-motion: reduce` 下所有过渡与动画降至 `0.01ms`。
- Spinner 停止旋转并保留静态轮廓与 `role="status"`。
- 全局滚动改为 `auto`，不自动平滑滚动。
- 不使用自动轮播、持续脉冲或视差效果。
- 浮层显示/隐藏不依赖位移动画传达状态。

## 7. 图标

### 7.1 图标资产

- 来源：Lucide 子集，ISC 许可，共 91 个图标。
- 文件：`icons/svg/*.svg`、`icons/icon-nodes.ts`、`icons/manifest.json`、`icons/LICENSE-lucide.txt`。
- 组件：`components/react/Icon.tsx`，通过 `IconName` 约束名称。
- 开发者场景补充：Git 分支/PR/合并/提交、Bug、Shield Check、List Checks、Tag、Message Square、Terminal、Table 等。

### 7.2 规格

- 统一 24×24 viewBox，默认 `stroke-width: 1.75`，圆角端点。
- 尺寸：`sm` 14px、`md` 17px、`lg` 19px、`xl` 26px。
- 颜色继承 `currentColor`，不在 SVG 中写死颜色。
- 装饰性图标必须 `aria-hidden="true"` 与 `focusable="false"`。
- 独立语义图标传入 `label`，渲染为 `role="img"` 与 `aria-label`。
- 图标按钮必须提供 label、`aria-label` 与 `title`。

### 7.3 使用规则

- 导航与工具栏使用 16–19px；表格行内操作使用 14–16px；空状态使用 26px。
- 图标不替代文本：状态标签、主操作和危险操作都必须有可读文案。
- 同一组操作保持同一线宽与风格；不要在同一行混用 emoji 和线性图标。
- 密集列表中的图标按钮至少保留 32×32px 点击区域，移动端提升到 40×40px。

## 8. 布局与响应式

### 8.1 页面结构

- 内容最大宽度 1120px；宽屏工作台可扩展为“侧栏 + 主内容 + 辅助面板”。
- 页面水平边距：移动端 16px，平板 20px，桌面 24–32px。
- 推荐结构：紧凑顶部栏 + 可选左侧导航 + 主内容；需要时增加右侧详情或检查器面板。
- 使用 1px 分隔线划分导航、内容与辅助区，减少卡片嵌套。
- 表格、diff 与代码块是主要高密度区域，必须提供局部滚动容器。

### 8.2 断点

| 名称 | 范围 | 布局策略 |
| --- | --- | --- |
| `sm` | 0–639px | 单列；工具栏换行；Modal 变为底部面板 |
| `md` | 640–767px | 双列表单/卡片；隐藏次要元信息 |
| `lg` | 768–1023px | 主内容 + 可折叠侧栏 |
| `xl` | 1024–1279px | 三栏布局可出现辅助面板 |
| `2xl` | 1280px+ | 居中限宽，保持内容区密度 |

### 8.3 响应式规则

- `.pr-table-wrap` 在窄屏横向滚动；不隐藏关键列，不把文本压成竖排。
- Diff 与代码块保持等宽字体并可独立滚动，不导致整页横向溢出。
- 工具栏操作在移动端换行；主操作保持最右或固定位置。
- 在 ≤520px 时，Modal 贴底显示并占满宽度，操作按钮等宽。
- 次要元信息（提交 SHA、更新时间、额外标签）优先折叠或移入详情，而非缩小到 10px。
- 移动端交互目标至少 40×40px；紧凑桌面控件可用 32px。

## 9. 主题化架构

### 9.1 加载顺序

```html
<link rel="stylesheet" href="tokens/tokens.css" />
<link rel="stylesheet" href="ui/base.css" />
<link rel="stylesheet" href="ui/elements.css" />
```

`tokens.css` 必须位于最前；`base.css` 负责 reset、默认排版、全局焦点和动效降级；`elements.css` 只消费语义类与 token。

### 9.2 明暗切换

- 浅色定义在 `:root`。
- 深色通过 `.dark` 或 `[data-theme="dark"]` 激活，并同步 `color-scheme`。
- 组件不感知主题，不写硬编码主题分支。
- 应用可把偏好保存到 `localStorage`，并在首屏渲染前设置 `data-theme`。

### 9.3 Token 分层

1. **语义色层**：`--color-*`，包括页面、表面、文字、边框、主色、强调与状态。
2. **Diff 语义层**：`--color-diff-add*`、`--color-diff-del*`、`--color-diff-hunk*`。
3. **原语色阶层**：`--pr-gray-*`、`--pr-blue-*`、`--pr-green-*`、`--pr-amber-*`、`--pr-red-*`、`--pr-purple-*`。
4. **尺度层**：字号、间距、圆角、阴影、动效。
5. **组件辅助层**：`--pr-control-height`、`--pr-control-sm-height`、`--pr-focus-ring-width`、`--pr-accent-ink`、`--pr-success-ink`。

组件中禁止直接写十六进制色值与任意 `rgb()`，过渡与阴影也优先消费 token。

### 9.4 品牌覆盖

只覆盖语义 token，不改 `.pr-*` 规则：

```css
:root {
  --color-accent: #2563eb;
  --color-accent-hover: #1d4ed8;
  --color-ring: #2563eb;
  --color-primary: #16a34a;
  --color-primary-hover: #15803d;
}
```

同时提供 `.dark` 下的对应色值。覆盖后需重新检查主按钮、危险按钮、Diff 与焦点环的对比度。

### 9.5 Tailwind 集成

先引入 `tokens/tokens.css`，再引入 `tokens/tailwind.css`。Tailwind v4 映射支持 `bg-bg`、`bg-surface`、`text-text`、`text-text-muted`、`border-border`、`ring-ring`、`rounded-sm`、`shadow-md` 等语义类，不在 Tailwind 中重复定义品牌色。

## 10. UI 元素速查

### 10.1 按钮与操作

| 元素 | 类名 | 说明 |
| --- | --- | --- |
| 主按钮 | `.pr-btn.pr-btn--primary` | 32px 高、6px 圆角、绿色实心 |
| 次按钮 | `.pr-btn.pr-btn--ghost` | 表面底 + 1px 边框，悬停变弱表面 |
| 危险按钮 | `.pr-btn.pr-btn--danger` | 错误红实心，用于删除等破坏性操作 |
| 小按钮 | `.pr-btn--sm` | 28px 高、12px 字号 |
| 图标按钮 | `.pr-icon-btn` / `--lg` | 32px / 40px 方形 |
| 文字链接 | `.pr-link` | 蓝色强调，悬停下划线 |
| 分段控件 | `.pr-segmented > .pr-segment` | 用于密度或视图切换，`aria-pressed` 驱动 |

### 10.2 标签与筛选

| 元素 | 类名 | 说明 |
| --- | --- | --- |
| 筛选 Chip | `.pr-chip[aria-pressed]` | 状态筛选，选中为实心主色 |
| 状态标签 | `.pr-tag--neutral/accent/info/success/warning/danger` | 6 种语义，圆角胶囊 |
| 开发者 Label | `.pr-label--neutral/accent/success/warning/danger` | 20px 高、12px 字号，用于 PR/Issue 状态 |

`Tag` 适合一般分类与状态，`Label` 简洁紧凑，适合表格、列表与开发者工作流中的短状态词。二者都必须提供文本，不只用颜色。

### 10.3 表单

| 元素 | 类名 | 说明 |
| --- | --- | --- |
| 字段壳 | `.pr-field` | label + 控件 + hint/error |
| 输入框 | `.pr-input` | 32px 高、6px 圆角 |
| 文本域 | `.pr-textarea` | 6px 圆角，最小高度约 96px |
| 下拉选择 | `.pr-select-wrap > .pr-select` | 原生 select + token 化 chevron |
| 搜索框 | `.pr-search` | 图标 + 输入，focus-within 高亮 |
| 开关 | `.pr-switch[role="switch"]` | 紧凑切换，`aria-checked` 驱动 |
| 复选框 | `.pr-checkbox` | 原生 input + 自绘方框，保留表单语义 |

### 10.4 数据、代码与反馈

| 元素 | 类名 | 说明 |
| --- | --- | --- |
| 面板 | `.pr-panel` / `--quiet` | 6px 圆角、1px 边框、弱阴影 |
| 数据表 | `.pr-table-wrap > .pr-table` | 表头弱底、行间分隔、横向滚动 |
| 代码块 | `.pr-code` / `.pr-code__line` | 等宽、可滚动、保留换行 |
| Diff | `.pr-diff` / `__line--add` / `--del` / `--hunk` | 增删与区块头，保留符号列 |
| Timeline | `.pr-timeline` / `__item` / `__meta` / `__title` | 活动与提交历史 |
| Kbd | `.pr-kbd` | 快捷键提示，等宽、底部内阴影 |
| Callout | `.pr-callout--info/success/warning/danger` | 上下文说明块 |
| Banner | `.pr-banner--info/success/warn/error` | 页面级或区域内联提示 |
| Command | `.pr-command` | 搜索框 + 分组结果列表 |
| EmptyState | `.pr-empty` | 图标、标题、描述与可选 CTA |
| Progress | `.pr-progress` | 6px 进度轨道 |
| Toast | `.pr-toaster` / `.pr-toast` | live region 通知 |

## 11. 组件规范

### 11.1 基础组件（25 个）

| 组件 | 约定 |
| --- | --- |
| `Button` | 默认 `type="button"`；primary / ghost / danger；md / sm |
| `IconButton` | label 必填；输出 `aria-label`、`data-label` 与 `title` |
| `Chip` | `pressed` 映射 `aria-pressed`，用于筛选与视图切换 |
| `Tag` | 6 种语义 tone，只读展示 |
| `Dropdown` | 点击外部与 Escape 关闭，role="menu" 与 menuitem |
| `Tabs` | 左右方向键切换，roving tabindex，`aria-selected` |
| `Field` | label + htmlFor；hint/error 生成可关联 id |
| `Input` / `Textarea` | `forwardRef`；invalid 映射 `aria-invalid` |
| `Select` | 原生 select，保留系统移动选择器 |
| `Checkbox` | 原生 input 保留空格键与表单行为 |
| `Switch` | button + role="switch" + `aria-checked` |
| `SearchField` | 内置可访问 label，受控 value / onValueChange |
| `Panel` | 语义化 section，可选标题、元信息与 CTA |
| `Banner` | error 用 role="alert"，其余用 role="status" |
| `EmptyState` | 图标装饰性隐藏；仅在有动作时渲染 CTA |
| `Progress` | 夹紧值到 0..max，输出 aria-valuemin/max/now |
| `Spinner` / `Skeleton` | Spinner 提供 status；Skeleton 不进入可访问树 |
| `Avatar` | 无图时显示首字母；图片必须有 alt |
| `Modal` | Portal、Escape、遮罩、焦点循环、焦点恢复 |
| `ConfirmDialog` | 默认焦点在取消；支持 destructive |
| `Toaster` | 单一 live region，按列表顺序渲染 |
| `Tooltip` | data-tooltip 驱动，触发元素可聚焦 |
| `Icon` | 类型安全 IconName，支持标签与尺寸 |

### 11.2 系统扩展组件（3 个）

| 组件 | 语义类 | 约定 |
| --- | --- | --- |
| `Label` | `.pr-label` | 5 种 tone；用于 PR、Issue 或表格状态 |
| `DiffBlock` | `.pr-diff` | `lines` 支持 context/add/del/hunk；`label` 必填；符号列 aria-hidden |
| `Timeline` | `.pr-timeline` | 有序列表；`label` 必填；每项可带 meta 与 description |

### 11.3 设计约定

- 组件零业务依赖，不引入路由、接口、数据层或业务文案。
- 交互组件必须同时支持键盘、指针与触控，且 `disabled` 使用原生属性。
- 浮层组件通过 Portal 渲染并管理焦点；关闭后焦点回到触发器。
- Diff、Timeline 等语境组件必须接受 `label`，不能只依赖视觉上下文。
- 新增组件需同步更新 `components/react/index.ts`、`components/README.md`、`ui/elements.css` 与预览。
- 变体通过 `.pr-<component>--<variant>` 表达，不引入平行的 `.is-*` 状态类。

## 12. 可访问性

### 12.1 键盘与焦点

- 所有交互元素可用 Tab 到达，并提供清晰 `:focus-visible` 焦点环。
- Tabs 使用左右方向键循环并维护 roving tabindex。
- Dropdown 支持 Escape 关闭与菜单项键盘访问。
- Modal / ConfirmDialog 捕获 Tab 循环、Escape 关闭，并在关闭后恢复焦点。
- Tooltip 的触发元素必须可聚焦；纯装饰图标不进入 Tab 顺序。
- 高密度表格中的行操作可通过键盘逐项到达，不能只支持悬停。

### 12.2 语义与状态

- 使用真实 button、a、input、select、textarea，不用非语义容器模拟控件。
- 可切换状态使用 `aria-pressed`、`aria-checked`、`aria-selected`、`aria-expanded`。
- 表单错误使用 `aria-invalid="true"`、`role="alert"` 与 `aria-describedby`。
- Modal 使用 `role="dialog"`、`aria-modal="true"`、`aria-labelledby`。
- DiffBlock 使用 `role="group"` 与 `aria-label`；`+` / `-` / `@` 符号保留，避免只靠颜色识别。
- Timeline 使用 `<ol>` 与 `aria-label`，保持阅读顺序。
- Toast 放入 `aria-live="polite"`，避免打断当前操作。

### 12.3 对比度与信息冗余

- 正文对比度至少 4.5:1；大标题与 UI 边界至少 3:1。
- 12px 次要文字必须使用 `--color-text-secondary` 或 `--color-text-muted`，不能在低对比表面上叠加透明度。
- 状态同时提供文字、标签、符号或边框变化，禁止只用颜色。
- Diff 除底色外保留增删符号；成功/错误 Banner 保留标题与正文。
- 深色模式使用不透明表面与明亮文字，不用低透明度整块叠加导致文字发灰。

### 12.4 动效与缩放

- 尊重 `prefers-reduced-motion`，统一降级动画。
- 200% 缩放时，工具栏、表单、Diff 与表格仍可操作。
- 高密度布局使用可滚动容器，不锁定高度导致内容被裁剪。
- 不依赖悬停展示唯一关键信息；关键操作与状态必须在静态状态可见。

## 13. 复用指南

### 13.1 React 项目接入

```tsx
import './design-system/tokens/tokens.css'
import './design-system/ui/base.css'
import './design-system/ui/elements.css'
import {
  Button,
  DiffBlock,
  Field,
  Input,
  Label,
  Panel,
  Timeline,
} from './design-system/components/react'

export function ChangeReview() {
  return (
    <Panel title="变更审查" meta="#482 · 2 个文件">
      <div className="pr-panel__cta">
        <Label tone="accent">in review</Label>
        <Label tone="warning">needs attention</Label>
      </div>
      <Field label="审阅者" htmlFor="reviewer" hint="输入用户名或团队名">
        <Input id="reviewer" placeholder="octocat" />
      </Field>
      <DiffBlock
        label="半径调整"
        lines={[
          { type: 'hunk', content: '@@ -1,2 +1,2 @@' },
          { type: 'del', content: 'radius = 4' },
          { type: 'add', content: 'radius = 6' },
        ]}
      />
      <Timeline
        label="审阅活动"
        items={[
          { meta: '10:42 · 设计系统', title: '更新 token' },
          { meta: '10:48 · 评审', title: '通过对比度检查' },
        ]}
      />
      <div className="pr-panel__cta">
        <span />
        <Button>批准并合并</Button>
      </div>
    </Panel>
  )
}
```

### 13.2 纯 HTML / 其它框架

引入三份 CSS 后，按第 10 节语义类组织结构；Diff 使用 `role="group"` 与 aria-label，时间线使用 `<ol>`：

```html
<div class="pr-diff" role="group" aria-label="Diff 示例">
  <div class="pr-diff__line pr-diff__line--del">
    <span class="pr-diff__sign" aria-hidden="true">-</span>
    <code>old value</code>
  </div>
  <div class="pr-diff__line pr-diff__line--add">
    <span class="pr-diff__sign" aria-hidden="true">+</span>
    <code>new value</code>
  </div>
</div>
```

### 13.3 与 Tailwind 混用

- Tailwind 负责布局与响应式断点，设计系统类负责控件、表格、Diff 与语义色。
- 不在 Tailwind 中硬编码 `#0969da` 或 `#1f883d`；使用 `bg-accent`、`bg-primary` 等映射。
- 需要新语义时先扩展 token，再同步 `tokens.json` 与 `tailwind.css`。
- 不在同一元素混用 `.pr-*` 与其他系统前缀。

### 13.4 扩展与品牌化

1. 复制 `tokens/`、`ui/`、`components/react/` 与 `icons/`。
2. 覆盖语义色而非组件规则，浅色与深色同步提供。
3. 密度变更时成组调整控件高度、间距与圆角，不单独缩小字体。
4. 新增状态色时同时定义浅色/深色实心、弱背景与文本对比。

### 13.5 禁止事项

- 不复制原站页面 CSS、路由或业务类。
- 不把颜色作为 Diff 或状态的唯一表达。
- 不在业务代码中直接修改 `.pr-btn` 的颜色来创建品牌变体。
- 不缩小正文到 12px 以下来塞入更多信息。
- 不省略浮层焦点管理、Escape 关闭或 ARIA 标签。

## 14. 资产索引

| 路径 | 内容 |
| --- | --- |
| `tokens/tokens.css` | 浅/深语义色、Diff 色、6 组色阶、字体、尺度、阴影、动效 |
| `tokens/tokens.json` | 平台无关 token 镜像 |
| `tokens/tailwind.css` | Tailwind v4 主题映射 |
| `ui/base.css` | Reset、基础排版、焦点、sr-only、reduced-motion |
| `ui/elements.css` | 25 类基础元素 + Label、Diff、Timeline、Table、Code、Command、Kbd 等模式 |
| `ui/preview.html` | 自包含预览：色板、色阶、排版、表单、面板、Diff/Label/Timeline、浮层与图标 |
| `components/README.md` | React 组件清单与约定 |
| `components/react/` | 25 个基础组件 + Label、DiffBlock、Timeline |
| `icons/svg/` | 91 个 Lucide SVG |
| `icons/icon-nodes.ts` | 类型安全图标节点 |
| `icons/manifest.json` | 图标索引与数量 |
| `icons/LICENSE-lucide.txt` | Lucide ISC 许可 |

维护校验：

```bash
node ../skills/design-asset-distillation/scripts/validate.mjs . --prefix pr --strict
```

验收清单：

- 浅色/深色状态色、Diff 色与边框完整，组件无硬编码主色。
- `ui/preview.html` 通过 `file://` 打开 0 console error / 0 pageerror。
- Label、DiffBlock、Timeline 语义与键盘可访问性通过检查。
- `icons/manifest.json`、SVG 与 `icon-nodes.ts` 数量一致。
- 组件通过 TypeScript 严格模式检查。
