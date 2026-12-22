# Radix 设计语言规范

> 版本 1.0.0 · 可访问性优先的 12 阶语义色、分层阴影与稳定交互状态

## 1. 设计定位

Radix 是一套以**可访问性、可预测状态和语义色阶**为核心的通用界面语言。它先从交互原语出发定义焦点、悬停、选中、禁用与弹层行为，再让颜色、半径、阴影和间距为这些状态服务。

适用场景：

- 设置中心、工作台、文档、后台表单、账户与权限管理等中高密度界面。
- 需要明确键盘操作、焦点管理、ARIA 状态与屏幕阅读器语义的 React 应用。
- 希望在统一中性色与 Indigo 主色基础上，通过 token 快速切换品牌色的产品。
- 同时支持浅色和深色主题，且对交互一致性要求较高的 Web 应用。

不适用场景：

- 需要强拟物、厚重阴影或大面积品牌插画装饰的界面。
- 以高饱和多色块作为主要视觉语言的营销活动页。
- 完全不需要键盘操作和状态反馈的单屏展示页。

资产边界：本目录只提供 token、通用 CSS 元素、React 基础组件、Lucide 图标子集和自包含预览，不包含业务路由、页面模板或站点级 CSS。

## 2. 设计原则

1. **状态先于装饰。** 每个可交互元素都先定义默认、悬停、按下、聚焦、选中、禁用与加载状态，再讨论视觉表现。
2. **属性驱动。** `aria-pressed`、`aria-selected`、`aria-checked`、`aria-expanded`、`aria-invalid` 等状态是样式的唯一来源，不额外创建平行的 `.is-active` 业务类。
3. **色阶语义化。** 背景、组件底、边框、实心底与文字分别落在色阶的固定层级，避免随意取中间色。
4. **层级靠边界与亮度。** 面板和菜单用 1px 边框区分，弹层才使用更强阴影；深色模式主要靠表面明度与边框分层。
5. **焦点永远可见。** 移除了默认 outline 的元素必须提供等价的 `:focus-visible` 方案，且对比度不低于 3:1。
6. **减少动态不牺牲可理解性。** 动效时长足够短，用户开启 reduced-motion 时仍能通过静态形态和 ARIA 状态明确反馈。

## 3. 色彩系统

### 3.1 色彩架构

色彩分为语义 token 与色阶 token 两层：

- **语义色**：`--color-*`，组件唯一默认入口，浅色定义在 `:root`，深色通过 `.dark` 或 `[data-theme="dark"]` 覆盖。
- **原语色阶**：`--ra-<scale>-<step>`，用于图表、分类、封面和扩展组件。

默认主题选择 Slate 中性色与 Indigo 强调色，并用 Green、Amber、Red、Cyan 表示成功、警告、错误和信息。

### 3.2 语义色映射

| Token | 浅色 | 深色 | 用途 |
| --- | --- | --- | --- |
| `--color-bg` | `#fcfcfd` | `#111113` | 页面背景 |
| `--color-surface` | `#ffffff` | `#18191b` | 卡片、输入、菜单表面 |
| `--color-surface-raised` | `#ffffff` | `#212225` | 浮层与抬升表面 |
| `--color-surface-muted` | `#f9f9fb` | `#18191b` | 弱化区域、分段控件底 |
| `--color-text` | `#1c2024` | `#edeef0` | 主文字 |
| `--color-text-secondary` | `#60646c` | `#b0b4ba` | 次级说明与未选中文字 |
| `--color-text-muted` | `#80838d` | `#8a8f98` | 占位符、元信息 |
| `--color-border` | `#d9d9e0` | `#363a3f` | 默认边框与分隔线 |
| `--color-border-hover` | `#b9bbc6` | `#5a6169` | 悬停边框 |
| `--color-primary` | `#3e63dd` | `#3e63dd` | 主操作与实心强调 |
| `--color-primary-hover` | `#3358d4` | `#5472e4` | 主操作悬停 |
| `--color-primary-foreground` | `#ffffff` | `#ffffff` | 主色上的文字 |
| `--color-primary-soft` | `#edf2fe` | `#182449` | 浅强调底与悬停背景 |
| `--color-accent` | `#3e63dd` | `#8da4ef` | 焦点、链接与次要强调 |
| `--color-ring` | `#3e63dd` | `#8da4ef` | 全局 focus ring |
| `--color-selection` | `#c1d0ff` | `#435db1` | 文本选中背景 |

### 3.3 状态色

| 语义 | 浅色 | 浅色底 | 深色 | 深色底 |
| --- | --- | --- | --- | --- |
| 成功 `success` | `#218358` | `#e6f6eb` | `#3dd68c` | `#132d21` |
| 警告 `warning` | `#ab6400` | `#fff7c2` | `#ffca16` | `#302008` |
| 错误 `error` | `#ce2c31` | `#feebec` | `#ff9592` | `#3b1219` |
| 信息 `info` | `#107d98` | `#def7f9` | `#4ccce6` | `#082c36` |

状态色不能单独传递含义。错误必须伴随错误文案和 `aria-invalid`，成功/警告横幅必须带标题或描述，危险操作必须使用明确动词。

### 3.4 12 阶色阶语义

`gray` 与 `indigo` 各包含 12 阶，`green`、`amber`、`red`、`cyan` 提供 9 阶常用区间。12 阶按以下职责使用：

| 阶 | 职责 | 典型用途 |
| --- | --- | --- |
| 1–2 | 背景 | 页面、弱背景、分区底 |
| 3–5 | 组件背景 | 卡片、输入、悬停、按下、选中 |
| 6–8 | 边框 | 默认、悬停、强边界 |
| 9–10 | 实心色 | 主按钮、选中实心块、图表主色 |
| 11–12 | 文字 | 低对比文字、高对比标题与正文 |

使用规则：

- 正文优先使用 11/12 阶或对应语义 token；不要把 8 阶以下颜色用于正文文字。
- 同一种颜色最多承担一个主要语义；不要用 Indigo 既表示主按钮又表示危险状态。
- 数据可视化和分类标签可使用 9 阶实心或低阶背景，界面主结构保持语义色。
- 深色模式不是简单反转：强调色提升明度，边框与表面按亮度递进，状态背景降低饱和度。

## 4. 字体与排版

### 4.1 字体栈

- 无衬线：系统 UI 字体（`-apple-system`、`Segoe UI`、`Roboto`、`Helvetica Neue`）与 `Noto Sans SC`。
- 等宽：`Menlo`、`SFMono-Regular`、`Consolas`、`Liberation Mono`。
- 不依赖网络字体；如需品牌字体，只在应用层覆盖 `--font-sans` / `--font-display`。

### 4.2 字号阶梯

| Token | 字号 | 行高 | 字重 | 用途 |
| --- | --- | --- | --- | --- |
| `--text-display` | 48px | 1.2 | 650 | 展示标题 |
| `--text-h1` | 35px | 1.3 | 650 | 页面主标题 |
| `--text-h2` | 28px | 1.3 | 600 | 区域标题 |
| `--text-h3` | 24px | 1.3 | 600 | 卡片/弹层标题 |
| `--text-h4` | 20px | 1.35 | 600 | 小节标题 |
| `--text-body-lg` | 18px | 1.55 | 400 | 引导文案 |
| `--text-base` | 16px | 1.55 | 400 | 默认正文 |
| `--text-sm` | 14px | 1.55 | 400/500 | 辅助说明、导航 |
| `--text-caption` | 12px | 1.45 | 400 | 元信息、标签 |
| `--text-code` | 13px | 1.65 | 400 | 代码、键帽、日志 |

### 4.3 排版规则

- 基础正文为 16px，行高 1.55；高密度表格和标签可使用 13–14px，不小于 12px。
- 大标题使用轻微负字距：display 约 `-0.03em`，页面标题约 `-0.02em`。
- 正文单行宽度控制在 60–75 个西文字符或 30–40 个中文字符。
- 数字列、统计值和进度百分比使用 `font-variant-numeric: tabular-nums`。
- 标题与正文至少相差 4px 字号或 600 字重中的一个层级，避免层级模糊。
- 中文正文避免过窄行宽；弹层正文以 14–16px、行高 1.65–1.7 为佳。

## 5. 空间、圆角、阴影

### 5.1 间距刻度

基础单位为 4px，定义为 `--space-1` 至 `--space-9`：

`4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 64`

- 图标与文字间距：6–8px。
- 表单标签与控件之间：6px。
- 控件组内部：8–12px。
- 面板内边距：20–24px，默认 `.ra-panel` 为 22px。
- 表单网格间距：16px；卡片网格间距：14–16px。
- 页面区块间距：24–32px；页面上下留白：40–64px。

### 5.2 圆角

| Token | 值 | 用法 |
| --- | --- | --- |
| `--radius-xs` | 4px | 标签、键帽、角标 |
| `--radius-sm` | 6px | 小按钮、菜单项、分段控件项 |
| `--radius-md` | 8px | 按钮、输入、Select、下拉菜单 |
| `--radius-lg` | 12px | 面板、模态、命令面板 |
| `--radius-xl` | 16px | 特殊展示容器，默认少用 |
| `--radius-full` | 9999px | 开关、进度、头像 |

高密度控件优先使用 6–8px 圆角。只有天然圆形对象或明确的“胶囊状态”才使用 `full`，不要让整页所有控件都胶囊化。

### 5.3 阴影

本资产将原体系的多层复合阴影归一化为四档语义 token：

| Token | 组合方式 | 适用层级 |
| --- | --- | --- |
| `--shadow-sm` | 1px 边缘环 + 近距离扩散 | 输入、标签、选中分段项 |
| `--shadow-md` | 1px 边缘环 + 中距离扩散 | 面板、主按钮悬停 |
| `--shadow-lg` | 1px 边缘环 + 远距离扩散 | 下拉菜单、Toast |
| `--shadow-xl` | 1px 边缘环 + 大面积扩散 | Modal、ConfirmDialog |

规则：

- 面板使用 `--shadow-md` 与 1px 边框共同定义边界。
- 深色模式更依赖表面明度和边框，不要让黑色阴影吞没边界。
- 阴影使用中性黑并保持克制，不用彩色发光阴影。

### 5.4 缩放策略

默认缩放为 1.0×：控件高度 36px、紧凑控件 28px、间距基数 4px。需要紧凑或宽松密度时，应成组调整 `--ra-control-height`、`--ra-control-sm-height`、`--space-*` 与 `--radius-*`，而不是只缩小字体或给单个组件写固定像素。

## 6. 动效与反馈

### 6.1 时长与缓动

- 快速 `120ms`：悬停、颜色、边框变化。
- 基础 `160ms`：焦点光晕、分段控件切换、轻量展开。
- 慢速 `240ms`：主题切换与较大面板过渡。
- 缓动：`cubic-bezier(0.16, 1, 0.3, 1)`，进入快、收尾稳。

### 6.2 状态反馈

- 按钮 hover 通过背景色和阴影变化表达，位移不超过 1px；按下时回到原位。
- 输入框 focus-visible 使用 `--color-ring` 边框与 2px 32% 透明光圈，保证边界清晰。
- 选中 Chip/Tab 使用 `aria-pressed` 或 `aria-selected` 驱动状态，不只改变文字颜色。
- 禁用状态使用 `disabled` / `aria-disabled`、透明度约 0.55 与 `cursor: not-allowed`。
- 加载中用 `Spinner`、`Skeleton` 或进度条；超过 300ms 的操作才显示 Spinner，避免闪烁。
- Toast 使用 live region，提示自动消失前留足阅读时间，错误提示不自动消失或需明确关闭。

### 6.3 Reduced motion

在 `prefers-reduced-motion: reduce` 下：

- 所有过渡与动画缩短到 `0.01ms`，全局 `scroll-behavior` 设为 `auto`。
- Spinner 停止旋转并保持静态圆形指示，仍保留 `role="status"`。
- 不使用弹跳、缩放、视差或持续脉冲表达状态。
- Modal 与 Dropdown 通过显隐与焦点变化表达状态，不依赖滑动动画。

## 7. 图标

### 7.1 图标资产

- 来源：Lucide 子集，ISC 许可，共 91 个图标。
- 文件：`icons/svg/*.svg`、`icons/icon-nodes.ts`、`icons/manifest.json`、`icons/LICENSE-lucide.txt`。
- 组件：`components/react/Icon.tsx`，通过 `IconName` 提供类型安全名称。

### 7.2 规格

- 统一 24×24 viewBox，默认 `stroke-width: 1.75`，圆角端点。
- 常用尺寸：`sm` 14px、`md` 17px、`lg` 19px、`xl` 26px。
- 颜色继承 `currentColor`，不写死语义色。
- 纯装饰图标设置 `aria-hidden="true"` 和 `focusable="false"`。
- 独立表达含义的图标必须传 `label`，渲染为 `role="img"` 与 `aria-label`。
- 图标按钮必须包含可访问名称，并同时提供 `title` 或 tooltip 作为视觉补充。

### 7.3 使用规则

- 导航图标 18–19px，按钮内 14–16px，空状态 26px。
- 图标不能单独表示成功/失败；必须与文案、状态标签或 ARIA 信息组合。
- 不在同一界面混用填充式与线性图标；强调状态时用颜色、底座或标签表达。
- 图标与文字保持 6–8px 间距，不把图标挤压到文字基线下方。

## 8. 布局与响应式

### 8.1 页面结构

- 标准内容最大宽度 1120px，宽屏应用壳可扩展至 1440px。
- 页面水平边距：移动端 16px，平板 24px，桌面 32px。
- 推荐结构：顶部栏 + 可选侧栏 + 主内容区；主内容中再用面板分组，不用卡片包裹整页。
- `.ra-page` 定义纵向节奏：区块间距 28px，上方 40px、下方最多 64px。
- 侧栏与主内容间距 24–32px；移动端侧栏折叠为抽屉或顶部导航。

### 8.2 断点

| 名称 | 范围 | 布局策略 |
| --- | --- | --- |
| `sm` | 0–639px | 单列，操作换行，Modal 变为底部面板 |
| `md` | 640–767px | 双列卡片，工具栏精简 |
| `lg` | 768–1023px | 主内容 + 可折叠侧栏 |
| `xl` | 1024–1279px | 标准桌面布局 |
| `2xl` | 1280px+ | 居中限宽，增加左右留白 |

### 8.3 响应式规则

- 表格始终放在 `.ra-table-wrap` 内，窄屏横向滚动而不是把列压到不可读。
- 在 ≤520px 时，`.ra-modal` 贴底全宽显示，保留顶部圆角；操作按钮等宽排列。
- Tabs 横向滚动且隐藏滚动条，保持选项卡单项不换行。
- 触控设备上 Chip 提升到 36px；独立图标按钮优先使用 40px 的 `--lg` 尺寸。
- 移动端主操作保持可见；次要操作可折叠进 Dropdown。
- Dialog、Popover 打开时不能让背景页面继续滚动或保持可聚焦。

## 9. 主题化架构

### 9.1 加载顺序

```html
<link rel="stylesheet" href="tokens/tokens.css" />
<link rel="stylesheet" href="ui/base.css" />
<link rel="stylesheet" href="ui/elements.css" />
```

`tokens.css` 必须先加载；`base.css` 提供 reset、typography、focus 与 reduced-motion；`elements.css` 只消费 token 与语义类。

### 9.2 明暗切换

- 浅色默认定义在 `:root`。
- 深色通过 `html.dark` 或 `html[data-theme="dark"]` 激活。
- 组件不判断主题，不写 `@media (prefers-color-scheme)` 分支，只读取 `--color-*`。
- 应用侧负责持久化偏好并同步 `data-theme`；首次渲染前设置可避免闪烁。

### 9.3 Token 分层

1. **语义层**：`--color-bg`、`--color-surface`、`--color-text`、`--color-primary` 等。
2. **原语层**：`--ra-gray-*`、`--ra-indigo-*` 与状态色阶。
3. **尺度层**：字体、字号、间距、圆角、阴影、动效。
4. **组件辅助层**：`--ra-accent-ink`、`--ra-success-ink`、`--ra-control-height`、`--ra-focus-ring-width` 等。

禁止在组件 CSS 中直接写 `#fff`、`#000` 或任意 `rgb()`，除非是遮罩、透明混合或第三方集成层。

### 9.4 品牌主题覆盖

品牌化优先覆盖语义变量，不修改 `.ra-*` 规则：

```css
:root {
  --color-primary: #4f46e5;
  --color-primary-hover: #4338ca;
  --color-primary-foreground: #ffffff;
  --color-ring: #4f46e5;
}

.dark,
[data-theme="dark"] {
  --color-primary: #8b8cf8;
  --color-primary-hover: #a5a6ff;
  --color-primary-foreground: #16172a;
  --color-ring: #8b8cf8;
}
```

覆盖后必须检查浅色与深色的正文、主按钮与焦点环对比度。

### 9.5 Tailwind 集成

先引入 `tokens/tokens.css`，再引入 `tokens/tailwind.css`。Tailwind v4 映射提供 `bg-bg`、`bg-surface`、`text-text`、`border-border`、`bg-primary`、`ring-ring`、`rounded-md`、`shadow-sm` 等工具类；颜色与尺度仍来自同一份 token。

## 10. UI 元素速查

### 10.1 按钮与操作

| 元素 | 类名 | 说明 |
| --- | --- | --- |
| 主按钮 | `.ra-btn.ra-btn--primary` | 36px 高、8px 圆角、Indigo 实心、轻阴影 |
| 次按钮 | `.ra-btn.ra-btn--ghost` | 透明底 + 1px 边框，悬停使用弱表面 |
| 危险按钮 | `.ra-btn.ra-btn--danger` | 错误色实心，仅用于不可逆或破坏性操作 |
| 小按钮 | `.ra-btn--sm` | 28px 高、12px 字号、6px 圆角 |
| 图标按钮 | `.ra-icon-btn` / `--lg` | 32px / 40px 方形，透明底、悬停弱强调 |
| 文字链接 | `.ra-link` | 使用辅助强调色，悬停下划线 |
| 分段控件 | `.ra-segmented > .ra-segment` | `aria-pressed` 驱动，多选一或密度切换 |

### 10.2 标签与筛选

| 元素 | 类名 | 说明 |
| --- | --- | --- |
| 筛选 Chip | `.ra-chip[aria-pressed]` | 选中为实心主色，触控设备 36px 高 |
| 中性标签 | `.ra-tag--neutral` | 默认元信息 |
| 强调标签 | `.ra-tag--accent` | 分类或当前焦点 |
| 信息标签 | `.ra-tag--info` | 进行中、提示 |
| 成功标签 | `.ra-tag--success` | 已完成、可用 |
| 警告标签 | `.ra-tag--warning` | 需注意、待处理 |
| 危险标签 | `.ra-tag--danger` | 失败、阻塞 |

### 10.3 表单

| 元素 | 类名 | 说明 |
| --- | --- | --- |
| 字段壳 | `.ra-field` | label + 控件 + hint/error |
| 输入框 | `.ra-input` | 36px 高、8px 圆角，invalid 使用 `aria-invalid="true"` |
| 文本域 | `.ra-textarea` | 8px 圆角，可纵向缩放 |
| 选择器 | `.ra-select-wrap > .ra-select` | 原生 select + chevron |
| 搜索框 | `.ra-search` | `focus-within` 高亮，内置 sr-only label |
| 开关 | `.ra-switch[role="switch"]` | `aria-checked` 驱动滑块位置 |
| 复选框 | `.ra-checkbox` | 原生 input + 自绘方框，保留键盘行为 |

### 10.4 容器、数据与反馈

| 元素 | 类名 | 说明 |
| --- | --- | --- |
| 面板 | `.ra-panel` / `--quiet` | 12px 圆角、md 阴影，可有标题与 CTA |
| Callout | `.ra-callout--info/success/warning/danger` | 比 Banner 更轻的上下文说明块 |
| Banner | `.ra-banner--info/success/warn/error` | 顶部或区域内联状态横幅 |
| EmptyState | `.ra-empty` | 图标、标题、描述、可选 CTA |
| Progress | `.ra-progress` | 6px 轨道 + 百分比文本 |
| Skeleton | `.ra-skel` / `--title` | shimmer 占位，不引起布局抖动 |
| Spinner | `.ra-spinner` / `--lg` | 状态加载指示 |
| Avatar | `.ra-avatar` / `--sm` / `--lg` | 图片或首字母兜底 |
| DataList | `.ra-datalist` | 键值对说明列表 |
| Table | `.ra-table-wrap > .ra-table` | 横向滚动、弱表头 |
| Kbd | `.ra-kbd` | 等宽键帽，带底部内阴影 |
| Code | `.ra-code` | 等宽代码块，保留换行 |
| Diff | `.ra-diff` / `--add` / `--del` / `--hunk` | 增删与上下文行 |
| Timeline | `.ra-timeline` | 纵向活动时间线 |
| Command | `.ra-command` | 搜索输入 + 分组结果列表 |
| Toast | `.ra-toaster` / `.ra-toast` | live region 通知 |
| Tooltip | `.ra-tooltip[data-tooltip]` | CSS 提示，支持顶部与底部 |

## 11. 组件规范

### 11.1 基础组件（25 个）

| 组件 | 关键约定 |
| --- | --- |
| `Button` | 默认 `type="button"`；primary / ghost / danger；md / sm；disabled 原生禁用 |
| `IconButton` | `label` 必填；输出 `aria-label`、`data-label`、`title` |
| `Chip` | `pressed` 映射 `aria-pressed`，选中样式完全由属性驱动 |
| `Tag` | 6 种语义 tone，只读展示，不承担点击交互 |
| `Dropdown` | 点击外部与 Escape 关闭；支持左右对齐；role="menu" |
| `Tabs` | 左右方向键循环切换；roving tabindex；`aria-selected` |
| `Field` | 通过 `htmlFor` 绑定控件；hint/error 提供可连接 id |
| `Input` / `Textarea` | `forwardRef`；`invalid` 映射 `aria-invalid` |
| `Select` | 原生 select，保留移动端系统选择器 |
| `Checkbox` | 原生 checkbox 保留空格键与表单行为 |
| `Switch` | button + `role="switch"` + `aria-checked` |
| `SearchField` | 内置可访问 label；受控 value 与 onValueChange |
| `Panel` | 语义化 section，可带标题、元信息与 CTA |
| `Banner` | 错误使用 `role="alert"`，其余使用 `role="status"` |
| `EmptyState` | 图标装饰性隐藏；仅在有动作时渲染 CTA |
| `Progress` | 自动夹紧 0..max，并输出 `aria-valuemin` / `aria-valuemax` / `aria-valuenow` |
| `Spinner` / `Skeleton` | Spinner 提供 status；Skeleton 标记 aria-hidden |
| `Avatar` | 图片缺失时首字母兜底；图片必须有 alt |
| `Modal` | Portal、Escape、遮罩关闭、Tab 循环、关闭后恢复焦点 |
| `ConfirmDialog` | 默认焦点在取消按钮；支持 destructive 变体 |
| `Toaster` | 单一 live region，按顺序渲染 toast |
| `Tooltip` | 基于 data-tooltip，触发元素必须可聚焦 |
| `Icon` | 类型安全 `IconName`，支持 label、尺寸与 currentColor |

### 11.2 系统扩展组件（3 个）

| 组件 | 语义类 | 约定 |
| --- | --- | --- |
| `Kbd` | `.ra-kbd` | 只表示键盘按键，不用于普通标签 |
| `Callout` | `.ra-callout` | tone 四选一；danger 使用 `role="alert"` |
| `DataList` | `.ra-datalist` | `dl` / `dt` / `dd` 语义；term 唯一作 key |

### 11.3 组合与扩展规则

- 组件只接受 props 和语义类，不引入路由、数据请求、状态管理或业务文案。
- 所有交互组件必须同时具备键盘、指针和触控操作路径。
- 浮层组件统一 Portal 到 body，并管理焦点进入、循环、Escape 与恢复。
- 新增组件前先检查能否由已有原语组合；不能组合时再新增最小边界。
- 组件变体通过 BEM 风格修饰符表达（如 `.ra-btn--danger`），不要堆叠无语义工具类。
- 每个新组件都必须更新 `components/react/index.ts`、`components/README.md`、`ui/elements.css` 与预览。

## 12. 可访问性

### 12.1 键盘与焦点

- 所有可操作元素都能通过 Tab 到达，`.ra-sr-only` 提供仅屏幕阅读器文本。
- `:focus-visible` 使用 `--color-ring`，2px outline、2px offset；输入类控件额外使用柔和光晕。
- Tabs 支持左右方向键并维护 roving tabindex；Dropdown 支持 Escape 关闭；Modal 捕获 Tab 循环并在关闭后还原焦点。
- Tooltip 的触发元素必须可聚焦，不能只依赖 hover。
- 禁用控件保留在 DOM 中时不得进入 Tab 顺序，或用 `disabled` 原生属性移除可交互性。

### 12.2 语义与状态

- 按钮使用真实 `<button>`，链接使用 `<a>`；不用 div 模拟。
- 表单控件必须有 label；错误信息使用 `role="alert"`，并通过 `aria-describedby` 关联到控件。
- 可切换状态使用 `aria-pressed`、`aria-selected`、`aria-checked`、`aria-expanded`。
- Modal 使用 `role="dialog"`、`aria-modal="true"` 和 `aria-labelledby`。
- Progress 提供 min/max/now；Spinner 提供 `role="status"` 与文本名称。
- Toast 使用 `aria-live="polite"`；破坏性错误可提高为 `assertive` 但需避免频繁打断。

### 12.3 对比度与颜色独立性

- 正文与背景至少 4.5:1；大号标题至少 3:1。
- 边框、图标、焦点环等非文本元素至少 3:1。
- 选中、错误、警告、成功不能只靠颜色：同时使用文字、图标、线型或 ARIA 状态。
- 检查深色模式下 `--color-text-muted`、`--color-border` 与 `--color-primary-soft` 的组合对比。

### 12.4 动效与缩放

- 支持 `prefers-reduced-motion: reduce`。
- 200% 浏览器缩放下，表单、Tabs、Modal 和表格仍可完整操作。
- 表格只在局部横向滚动，不让整页产生不可恢复的横向滚动。
- 不固定多行容器高度，错误与说明文本可以自然撑开。

## 13. 复用指南

### 13.1 React 项目接入

```tsx
import './design-system/tokens/tokens.css'
import './design-system/ui/base.css'
import './design-system/ui/elements.css'
import { Button, Callout, Field, Input, Panel, Tag } from './design-system/components/react'

export function SettingsPanel() {
  return (
    <Panel title="账户设置" meta="保存后立即生效">
      <Callout tone="info" title="提示">
        修改邮箱后需要重新验证。
      </Callout>
      <Field label="邮箱" htmlFor="email" hint="用于登录与通知">
        <Input id="email" type="email" aria-describedby="email-hint" placeholder="name@example.com" />
      </Field>
      <div className="ra-panel__cta">
        <Tag tone="success">已验证</Tag>
        <Button>保存更改</Button>
      </div>
    </Panel>
  )
}
```

### 13.2 纯 HTML / 其它框架

按 `tokens.css → base.css → elements.css` 顺序引入样式，使用第 10 节列出的语义类，并用原生属性与 ARIA 表达状态：

```html
<button class="ra-chip" type="button" aria-pressed="true">全部</button>
<button class="ra-chip" type="button" aria-pressed="false">进行中</button>
```

### 13.3 与 Tailwind 混用

- Tailwind 负责布局（flex/grid/gap/width），设计系统类负责控件、语义色与状态。
- 不要用任意值覆盖 `--color-*`；品牌化通过变量覆盖完成。
- 不要在 `.ra-*` 元素上额外叠加另一套设计系统的前缀类。

### 13.4 新项目最小配置

1. 复制 `tokens/`、`ui/base.css`、`ui/elements.css`、`components/react/` 与 `icons/`。
2. 设置应用的语言与 `color-scheme`。
3. 如需品牌色，仅覆盖 `--color-primary*`、`--color-accent*` 与 `--color-ring`。
4. 运行校验脚本和预览检查，确认浅色/深色、键盘路径与图标数量。

### 13.5 禁止事项

- 不复制原站页面 CSS、路由或业务类。
- 不在组件内部写死品牌色、业务文案或接口路径。
- 不把 `aria-*` 状态改成自定义 `.is-active` 作为唯一状态来源。
- 不在同一样式表中混用 `.ra-*` 与其它系统前缀。
- 不删除焦点样式来“让界面更干净”。

## 14. 资产索引

| 路径 | 内容 |
| --- | --- |
| `tokens/tokens.css` | 浅/深语义色、6 组色阶、字体、间距、圆角、阴影、动效 |
| `tokens/tokens.json` | 平台无关 token 镜像 |
| `tokens/tailwind.css` | Tailwind v4 `@theme inline` 映射 |
| `ui/base.css` | Reset、排版、全局焦点、sr-only、reduced-motion |
| `ui/elements.css` | 25 类基础元素 + 分段控件、表格、键帽、代码、diff、时间线、命令面板、Callout、DataList |
| `ui/preview.html` | 自包含预览：色板、色阶、排版、表单、面板、浮层、图标网格与主题切换 |
| `components/README.md` | 组件清单、导入方式与约定 |
| `components/react/` | 25 个基础组件 + Kbd、Callout、DataList |
| `icons/svg/` | 91 个 Lucide SVG |
| `icons/icon-nodes.ts` | 类型安全图标节点 |
| `icons/manifest.json` | 图标索引与数量 |
| `icons/LICENSE-lucide.txt` | Lucide ISC 许可 |

维护校验：

```bash
node ../skills/design-asset-distillation/scripts/validate.mjs . --prefix ra --strict
```

验收清单：

- 浅色/深色语义 token 完整，所有组件无硬编码主色。
- `ui/preview.html` 通过 `file://` 打开 0 console error / 0 pageerror。
- 键盘能操作 Tabs、Dropdown、Modal、Switch 与表单。
- `icons/manifest.json`、SVG 与 `icon-nodes.ts` 数量一致。
- 组件通过 TypeScript 严格模式检查。
