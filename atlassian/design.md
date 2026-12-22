# Atlassian 设计语言规范

> 版本 1.0.0 · 2026-12-20
> 一套可移植的 **协作工作台 · 中性表面 · 紧凑控件与清晰状态** 设计系统：Tokens + CSS Elements + React Components + Icons。
> 命名空间：`.at-*`；主题切换：`.dark` / `[data-theme="dark"]`。

---

## 1. 设计定位

这套系统服务于协作与工作管理：议题、任务、文档、评论、看板、团队空间和通知中心。它需要在紧凑空间里同时容纳身份、状态、时间、标签与操作，并保持轻松的阅读节奏。

视觉识别是柔和的中性表面、蓝系强调、6px 控件圆角与紧凑的 32px 控件。边界使用半透明中性色而非纯灰，状态色饱和度克制但清晰。

本资产包提供可跨项目复用的 tokens、元素、组件与图标；具体协作业务的数据模型和页面结构不进入库。

**关键词：** collaboration、work management、compact controls、clear status。

**适用场景**

- 管理后台与运营工作台
- 数据列表、表格与筛选
- 多步骤表单与设置页
- 弹窗、下拉、命令菜单和 Toast 反馈
- 需要跨项目复用的组件与主题

**不包含**

- 特定产品的路由、状态管理和页面级 CSS
- 业务卡片、营销页、业务图表
- 需要强品牌插画或大量装饰动效的展示页

---

## 2. 设计原则

1. **协作上下文清晰**：在同一视图内明确谁在做什么、当前状态是什么、下一步可以做什么。
2. **紧凑但可读**：默认 32px 控件与 14px/20px 正文，在信息密度和阅读舒适之间保持平衡。
3. **中性表面托内容**：颜色集中在操作、状态与身份上，背景和边框尽量中性。
4. **状态可组合**：标签、头像、时间、计数和操作可以稳定组合，不互相争抢层级。
5. **轻量反馈**：悬停与状态切换快速、位移小，不打断连续工作流。

这些原则用于解决设计评审中的分歧：先检查信息层级、状态表达和交互可预测性，再讨论装饰。

---

## 3. 色彩系统

### 3.1 语义色

| Token | Light | Dark | 用途 |
| --- | --- | --- | --- |
| `--color-bg` | `#f8f8f8` | `#18191a` | 页面背景 |
| `--color-surface` | `#ffffff` | `#1f1f21` | 默认表面 / 卡片 |
| `--color-surface-muted` | `#f1f2f4` | `#242528` | 嵌套分组 / 次级表面 |
| `--color-surface-raised` | `#ffffff` | `#242528` | 浮层、弹窗、菜单 |
| `--color-surface-hover` | `#f1f2f4` | `#2b2c2f` | 悬停表面 |
| `--color-surface-selected` | `#e9f2fe` | `#1c2b42` | 选中表面 |
| `--color-text` | `#292a2e` | `#cecfd2` | 主文字 |
| `--color-text-secondary` | `#505258` | `#a9abaf` | 次要文字 / 说明 |
| `--color-text-muted` | `#6b6e76` | `#96999e` | 弱提示 / 占位 |
| `--color-border` | `#0b120e24` | `#e3e4f21f` | 默认边框 |
| `--color-border-subtle` | `#0b120e14` | `#e3e4f214` | 分隔线 / 弱边框 |
| `--color-border-strong` | `#0b120e3d` | `#e3e4f233` | 强调边框 / hover |
| `--color-primary` | `#1868db` | `#669df1` | 主操作 / 品牌强调 |
| `--color-primary-hover` | `#1558bc` | `#8fb8f6` | 主操作 hover |
| `--color-primary-soft` | `#e9f2fe` | `#1c2b42` | 主色弱背景 |
| `--color-accent` | `#1868db` | `#669df1` | 链接 / 焦点 / 选中强调 |
| `--color-accent-soft` | `#e9f2fe` | `#1c2b42` | 强调弱背景 |
| `--color-success` | `#4c6b1f` | `#b3df72` | 成功状态 |
| `--color-warning` | `#9e4c00` | `#fbc828` | 警告状态 |
| `--color-error` | `#ae2e24` | `#fd9891` | 错误 / 危险状态 |
| `--color-info` | `#1558bc` | `#8fb8f6` | 信息状态 |
| `--color-focus` | `#4688ec` | `#8fb8f6` | 焦点环 |

### 3.2 使用规则

- 交互与品牌强调统一使用蓝色 `--color-primary` / `--color-accent`；次要动作使用白色或透明表面。
- 成功、警告、错误和信息的浅色背景用于标签、Banner 与状态块，深色文字保证可读。
- 选中状态使用 `--color-surface-selected` 或 `--color-accent-soft`，不要使用整行高饱和色。
- 暗色主题使用 `#18191a` 页面底、`#1f1f21` 表面和 `#669df1` 强调，边框使用透明中性色。
- 焦点颜色使用 `--color-focus`，在明暗主题中都应与相邻背景有明显区别。

### 3.3 状态与对比度

- 成功、警告、错误、信息四种状态都同时提供颜色、文案和可选图标；不要让颜色成为唯一线索。
- 普通文本与背景至少达到 WCAG AA（4.5:1）；大号标题与控件边界至少 3:1。
- 焦点色和错误色在明暗主题分别定义，暗色主题不可直接复用浅色值。
- 大面积背景只使用 `surface` / `surfaceMuted` / `bg`；高饱和色只用于小面积状态和主操作。

---

## 4. 字体与排版

### 4.1 字体栈

- 无衬线：`"Atlassian Sans", ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif`
- 等宽：`"Atlassian Mono", ui-monospace, Menlo, "Segoe UI Mono", "Ubuntu Mono", monospace`
- 展示字体：`"Atlassian Sans", ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif`
- 字重：regular `400` / medium `500` / semibold `600` / bold `650`

### 4.2 字号层级

| Token | 字号 | 行高 | 用途 |
| --- | --- | --- | --- |
| `--text-xs` | 12px | 16px | 标签 / 辅助信息 |
| `--text-sm` | 14px | 20px | 默认正文 / 表单 |
| `--text-md` | 16px | 24px | 层级文字 |
| `--text-lg` | 20px | 24px | 层级文字 |
| `--text-xl` | 24px | 28px | 层级文字 |
| `--text-2xl` | 28px | 32px | 页面标题 |
| `--text-3xl` | 32px | 36px | 层级文字 |

### 4.3 排版规则

- 正文默认 14px/20px；元数据和标签使用 12px/16px；页面标题使用 20–32px。
- 标题字重 650，正文 400，按钮与标签 500；字重差异比字号差异更重要。
- 评论和长文保持 1.5–1.65 行高；表格和列表行内容保持单行截断并可展开。
- 用户名、时间、计数和标签保持一致的字体大小与基线。

### 4.4 代码与数据

- 行内代码使用 `.at-code`，代码块使用 `.at-code-block`。
- 表格数字启用 `font-variant-numeric: tabular-nums`，金额和数量右对齐。
- 过长文本使用省略号或换行，不让一个单元格撑破整张表。

---

## 5. 空间、圆角、阴影

### 5.1 间距刻度

| Token | 值 | 常见用途 |
| --- | --- | --- |
| `--space-1` | 4px | 微间距 / 图标与文本 |
| `--space-2` | 8px | 微间距 / 图标与文本 |
| `--space-3` | 12px | 布局与页面留白 |
| `--space-4` | 16px | 卡片与区块 |
| `--space-5` | 20px | 布局与页面留白 |
| `--space-6` | 24px | 卡片与区块 |
| `--space-8` | 32px | 布局与页面留白 |
| `--space-10` | 40px | 布局与页面留白 |
| `--space-12` | 48px | 布局与页面留白 |
| `--space-16` | 64px | 布局与页面留白 |
| `--space-0-5` | 2px | 布局与页面留白 |

### 5.2 圆角刻度

| Token | 值 | 常见用途 |
| --- | --- | --- |
| `--radius-xs` | 2px | 控件与小表面 |
| `--radius-sm` | 4px | 控件与小表面 |
| `--radius-md` | 6px | 默认卡片 / 容器 |
| `--radius-lg` | 8px | 控件与小表面 |
| `--radius-xl` | 12px | 控件与小表面 |
| `--radius-full` | 9999px | 圆点、胶囊、Switch |

### 5.3 阴影层级

| Token | Light | Dark |
| --- | --- | --- |
| `--shadow-xs` | 0 1px 1px #1e1f2140 | 0 1px 1px #00000066 |
| `--shadow-sm` | 0 1px 1px #1e1f2126, 0 0 0 1px #1e1f2114 | 0 1px 1px #00000080, 0 0 0 1px #e3e4f21f |
| `--shadow-md` | 0 4px 8px -2px #1e1f2126 | 0 6px 12px -2px #00000099 |
| `--shadow-lg` | 0 8px 12px #1e1f2126, 0 0 0 1px #1e1f214f | 0 8px 12px #0104045c, 0 0 0 1px #01040480 |
| `--shadow-overlay` | 0 8px 12px #1e1f2126, 0 0 0 1px #1e1f214f | 0 8px 12px #0104045c, 0 0 0 1px #e3e4f21f |

### 5.4 使用规则

- 基础间距为 2/4/8/12/16/24/32/40/48/64px；卡片内边距通常 12/16px。
- 控件默认 32px 高、6px 圆角；标签采用全圆角，卡片 8px，模态框 12px。
- 卡片以 1px 半透明边框为主，浮层使用紧凑阴影与 1px 边界组合。

---

## 6. 动效与反馈

### 6.1 时长与缓动

| Token | 值 | 用途 |
| --- | --- | --- |
| `--duration-fast` | 100ms | hover / focus / 小状态变化 |
| `--duration-base` | 150ms | 浮层、弹窗、Toast 进入 |
| `--duration-slow` | 200ms | 面板、折叠与较大布局变化 |
| `--ease-hover` | cubic-bezier(0.4, 1, 0.6, 1) | 悬停与颜色变化 |
| `--ease-enter` | cubic-bezier(0, 0.4, 0, 1) | 进入视口 / 展开 |
| `--ease-exit` | cubic-bezier(0.6, 0, 0.8, 0.6) | 退出 / 收起 |
| `--ease-standard` | cubic-bezier(0.4, 0, 0, 1) | 位移与标准状态变化 |

### 6.2 反馈规则

- 悬停与按钮反馈 100ms，弹层与面板 150–200ms；动作快速但不突兀。
- 进入使用轻量减速，退出使用加速；不使用大幅缩放或弹跳。
- 减弱动效模式下关闭滑入和弹跳，只保留即时显隐。

- 提交按钮在异步耗时超过 300ms 时显示 loading，禁用重复提交。
- 错误提示出现在字段下方或页面顶部 Banner，不使用只闪烁一次的 Toast。
- 选择、展开、保存成功都应有可被辅助技术读取的状态更新。

---

## 7. 图标

- 图标库：Lucide 子集，SVG 位于 `icons/svg/`，节点位于 `icons/icon-nodes.ts`。
- 默认线宽：`1.75`；尺寸映射：sm=14 / md=16 / lg=20 / xl=24。
- 列出全部图标：`icons/manifest.json`。

- Lucide 线性图标默认线宽 1.75，常用尺寸 14 / 16 / 20 / 24px。
- 导航和工具栏优先使用 16/20px；标签内图标 12–14px。
- 只有图标的按钮必须提供 `aria-label` 和提示；危险图标同时使用错误色和文字。

---

## 8. 布局与响应式

### 8.1 断点

| 断点 | 宽度 | 行为 |
| --- | --- | --- |
| sm | 480px | 单列内容，侧栏进入全屏面板 |
| md | 768px | 主内容 + 可折叠导航 |
| lg | 1024px | 双栏工作台与常驻侧边栏 |
| xl | 1440px | 三栏协作工作台 |

### 8.2 布局规则

- 内容最大宽度 1320px；工作台使用侧边栏 + 主内容 + 可选详情栏。
- 移动端将侧边栏变成可关闭面板；列表项和按钮触控热区至少 40px。
- 卡片网格和列表在窄屏自动改为单列，工具栏允许换行。

- 主内容最大宽度：1320px。
- 页面内边距：桌面 `var(--space-6)`，移动端 16px；区块间距 24–32px。
- 侧栏折叠后仍保留当前页标识；移动端浮层优先使用全宽或底部面板。

---

## 9. 主题化架构

### 9.1 Token 分层

| 层级 | 位置 | 说明 |
| --- | --- | --- |
| L1 全局语义 | `tokens/tokens.css` | 颜色、字体、间距、圆角、阴影、动效 |
| L2 组件测量 | `tokens/tokens.css` | `--at-*` 控件高度、圆角、焦点偏移等 |
| L3 元素样式 | `ui/elements.css` | 全部 `.at-*` 类，只消费 token |
| L4 组件组件 | `components/react/` | 只组合语义类与 props |

### 9.2 组件测量 Token

| Token | 值 |
| --- | --- |
| `--at-control-height` | `32px` |
| `--at-control-height-sm` | `28px` |
| `--at-control-height-lg` | `40px` |
| `--at-control-radius` | `6px` |
| `--at-control-radius-sm` | `4px` |
| `--at-control-px` | `12px` |
| `--at-tag-radius` | `9999px` |
| `--at-button-weight` | `500` |
| `--at-heading-weight` | `650` |
| `--at-card-radius` | `8px` |
| `--at-modal-radius` | `12px` |
| `--at-focus-offset` | `2px` |
| `--at-input-focus-offset` | `1px` |
| `--at-progress-height` | `6px` |

### 9.3 主题规则

- 通过 `.dark` 或 `[data-theme="dark"]` 切换主题，所有颜色只来自语义 token。
- `at-` 前缀隔离组件类名，`--at-*` 保存控件尺寸与密度参数。
- 品牌定制时替换蓝色强调与字体，不要改变状态色的语义顺序。

```css
/* 自定义一个项目主题：覆盖语义变量即可 */
:root {
  --color-primary: #1f883d;
  --color-primary-hover: #1c8139;
}
```

---

## 10. UI 元素速查

所有类名均以 `.at-` 开头。

| 元素 | 类名 | 状态 / 变体 |
| --- | --- | --- |
| 按钮 | `.at-btn` | `--primary` / `--secondary` / `--ghost` / `--danger` / `--sm` / `--lg` / `--block` |
| 图标按钮 | `.at-icon-btn` | `--sm` / `--lg` |
| 筛选 chip | `.at-chip` | `aria-pressed="true"` |
| 标签 | `.at-tag` | `--neutral` / `--accent` / `--success` / `--warning` / `--danger` / `--info` |
| 输入框 | `.at-input` | `aria-invalid="true"` / `:disabled` |
| 文本域 | `.at-textarea` | 同上 |
| 下拉选择 | `.at-select-wrap` + `.at-select` | 自绘 chevron |
| 搜索框 | `.at-search` | 左侧图标 + 内嵌 label |
| 复选框 | `.at-checkbox` | `:checked` / `:indeterminate` / `:disabled` |
| 开关 | `.at-switch` | `role="switch"` + `aria-checked` |
| Tabs | `.at-tabs` + `.at-tab` | `aria-selected="true"` |
| 分段控件 | `.at-segmented` + `.at-segment` | `aria-pressed` |
| 进度 | `.at-progress` | track / bar / value |
| 头像 | `.at-avatar` | `--sm` / `--lg` |
| Banner | `.at-banner` | info / success / warn / error |
| 面板 | `.at-panel` | `--quiet` |
| 表格 | `.at-table-wrap` + `.at-table` | compact / numeric / selected / empty |
| 模态框 | `.at-modal-overlay` + `.at-modal` | `--wide` / actions |
| 确认对话框 | `.at-confirm-overlay` + `.at-confirm` | destructive |
| 下拉菜单 | `.at-dropdown` + `.at-dropdown__menu` | left / right / danger / separator |
| 命令菜单 | `.at-command` | search / group / item / shortcut |
| Toast | `.at-toaster` + `.at-toast` | success / error / info |
| Tooltip | `.at-tooltip` | bottom / right |
| 工具条 | `.at-toolbar` | 左右分组 |

---

## 11. 组件规范

### 11.1 组件清单

| 组件 | Props | 约定 |
| --- | --- | --- |
| `Avatar` | `AvatarProps` | 首字母或图片头像；sm / md / lg |
| `Banner` | `BannerProps` | info / success / warn / error；可关闭 |
| `Button` | `ButtonProps` | primary / secondary / ghost / danger；sm / md / lg；loading |
| `Checkbox` | `CheckboxProps` | 原生 input + 自绘 box；支持 indeterminate |
| `Chip` | `ChipProps` | aria-pressed 驱动筛选选中态 |
| `ConfirmDialog` | `ConfirmDialogProps` | 紧凑确认，支持 destructive |
| `Dropdown` | `DropdownProps` | 菜单项、分隔线、危险项、快捷键提示 |
| `EmptyState` | `EmptyStateProps` | 图标 + 标题 + 描述 + 行动按钮 |
| `Field` | `FieldProps` | label + hint / error + aria-describedby |
| `Icon` | `IconProps` | 类型安全图标名；sm / md / lg / xl 或像素尺寸 |
| `IconButton` | `IconButtonProps` | 必填 label，输出 aria-label 与 title |
| `Input` | `InputProps` | forwardRef；invalid 输出 aria-invalid |
| `Modal` | `ModalProps` | portal、焦点循环、Escape、遮罩点击、焦点恢复 |
| `Panel` | `PanelProps` | 标题 / meta / 内容 / footer 槽位 |
| `Progress` | `ProgressProps` | role="progressbar"，可选百分比 |
| `SearchField` | `SearchFieldProps` | 内嵌 label、默认搜索图标、受控 value / onValueChange |
| `Select` | `SelectProps` | 原生 select + 自绘 chevron |
| `Skeleton` | `SkeletonProps` | 标题 / 文本占位，aria-hidden |
| `Spinner` | `SpinnerProps` | role="status"；md / lg |
| `Switch` | `SwitchProps` | role="switch" 与 aria-checked |
| `Tabs` | `TabsProps` | 左右方向键切换，aria-selected |
| `Tag` | `TagProps` | neutral / accent / success / warning / danger / info |
| `Textarea` | `TextareaProps` | forwardRef；invalid 输出 aria-invalid |
| `Toaster` | `ToasterProps` | aria-live 状态区域，支持 tone |
| `Tooltip` | `TooltipProps` | CSS-only，支持 left / bottom / right |
| `Accordion` | `AccordionProps` | 单项/多项展开，aria-expanded / aria-controls |
| `Breadcrumb` | `BreadcrumbProps` | 语义 nav + ol，当前页 aria-current |
| `CommandMenu` | `CommandMenuProps` | 搜索、分组、方向键、Enter 与 Escape |
| `Pagination` | `PaginationProps` | 上一页 / 下一页 / 当前页 / 省略号 |
| `SegmentedControl` | `SegmentedControlProps` | 紧凑筛选或切换，aria-pressed |
| `Table` | `TableProps` | 列定义、行数据、caption、compact、空态 |

### 11.2 组合规则

- 表单：`Field + Input / Textarea / Select`，错误信息关联到控件。
- 列表：`Table + Pagination + Toolbar`；空数据用 `EmptyState`。
- 浮层：Modal / ConfirmDialog 负责焦点循环与关闭后焦点恢复；Dropdown / CommandMenu 支持方向键、Enter 与 Escape。
- 状态：`Banner / Tag / Toast / StatusDot` 使用同一套状态色语义。
- 按钮主次：每个视图只出现一个 `primary`；破坏性操作必须使用 `danger` 与确认。
- 图标按钮与文字按钮并排时保持一致高度和间距。

### 11.3 Props 原则

- 交互组件继承原生 HTML 属性，保留 `className`、`disabled`、`aria-*`。
- 受控组件使用 `value` / `onChange` 或明确的 `on...Change` 命名。
- Props 类型从组件文件导出，并在 `index.ts` 汇总。
- 不使用隐式全局状态；组件可以在任意 React 应用中独立渲染。

---

## 12. 可访问性

### 12.1 键盘

| 组件 | 键盘行为 |
| --- | --- |
| Button / IconButton | Tab 聚焦，Enter / Space 触发 |
| Tabs / SegmentedControl | Tab 进入，方向键切换，Enter / Space 选择 |
| Dropdown / CommandMenu | 方向键移动，Enter 选择，Escape 关闭 |
| Modal / ConfirmDialog | 焦点循环，Escape 关闭，关闭后恢复焦点 |
| Accordion | Enter / Space 展开或收起 |

### 12.2 ARIA 与语义

- 对话框：`role="dialog"`、`aria-modal="true"`、`aria-labelledby` / `aria-describedby`。
- 开关：`role="switch"` + `aria-checked`；Tab：`role="tablist" / "tab"` + `aria-selected`。
- 进度条：`role="progressbar"` + `aria-valuemin / max / now`。
- 错误：`role="alert"`；Toast：`role="status"` + `aria-live="polite"`。
- 图标按钮：`aria-label` 与 `title` 同时提供。

### 12.3 对比度与动效

- 表单字段具备显式标签、帮助与错误关联；危险确认使用对话框和焦点循环。
- Tab、分段控件、菜单、命令面板提供键盘操作与清晰焦点。
- 状态标签不能只靠颜色区分，必须包含文字或图标。
- 模态框与通知使用合适的 `role`、`aria-modal`、`aria-live`。
- 对比度达到 WCAG AA；焦点轮廓在亮色和暗色表面均清晰可见。

---

## 13. 复用指南

### 13.1 原生 HTML

```html
<link rel="stylesheet" href="tokens/tokens.css" />
<link rel="stylesheet" href="ui/base.css" />
<link rel="stylesheet" href="ui/elements.css" />

<button class="at-btn at-btn--primary">Primary</button>
<button class="at-btn at-btn--secondary">Secondary</button>
<span class="at-tag at-tag--info">Info</span>
```

### 13.2 React

```tsx
import { Banner, Button, Field, Input, Tag } from './components/react'

export function SaveBar() {
  return (
    <div>
      <Field label="名称" htmlFor="name">
        <Input id="name" defaultValue="New record" />
      </Field>
      <Tag tone="success">Ready</Tag>
      <Button variant="primary">Save</Button>
    </div>
  )
}
```

### 13.3 覆盖主题

- 按 `tokens.css → base.css → elements.css` 顺序引入，再导入 React 组件。
- 通过 token 调整密度和品牌色，不重写组件内部选择器。
- 在卡片、列表和面板中复用同一套标签、头像与状态组件。
- 图标子集按需加载，避免整库体积。

- 只在项目的主题层覆盖变量，不在页面里写死十六进制色。
- 若加载多个设计系统，保留各自的 at 前缀，避免类名冲突。
- 修改 tokens 后运行校验，确保 JSON 与 CSS 同步。

### 13.4 Do / Don't

| Do | Don't |
| --- | --- |
| 使用语义 token 与 at 组件类 | 直接复制页面级 CSS |
| 用文字 + 颜色共同表达状态 | 只用颜色区分成功 / 失败 |
| 保持同一视图一个主按钮 | 在表格行里堆叠多个主按钮 |
| 使用 `prefers-reduced-motion` 降级 | 强制循环弹跳或大幅位移 |

---

## 14. 资产索引

| 路径 | 内容 | 更新约定 |
| --- | --- | --- |
| `tokens/tokens.css` | 明暗语义 token、尺寸、阴影、动效 | 先改 token，再同步 JSON 与预览 |
| `tokens/tokens.json` | 平台无关 token 镜像 | 与 CSS 的色值、版本、日期保持一致 |
| `tokens/tailwind.css` | Tailwind v4 `@theme inline` 映射 | 新增 token 时同步映射 |
| `ui/base.css` | Reset、排版、焦点、reduced-motion | 不写业务样式 |
| `ui/elements.css` | 全部 `.at-*` 元素 | 每个状态使用语义 token |
| `ui/preview.html` | 自包含视觉与交互预览 | 覆盖颜色、控件、浮层和图标网格 |
| `components/react/` | 31 个零业务依赖组件 | 导出集中到 `index.ts` |
| `components/README.md` | 组件用法与 props 摘要 | 组件 API 变化时同步 |
| `icons/svg/` | Lucide 子集 SVG | 与 manifest、icon-nodes 同步 |
| `icons/icon-nodes.ts` | Icon 组件节点与 IconName | 由 fetch 脚本生成 |
| `icons/manifest.json` | 图标名、标签与数量 | 校验 count 与文件数 |
| `icons/LICENSE-lucide.txt` | Lucide ISC 许可 | 随图标保留 |

### 交付前检查

- `design.md` 保持 14 节齐全，正文只描述通用规范。
- `ui/elements.css` 内没有业务前缀、页面路由或硬编码品牌色。
- `ui/preview.html` 无外链脚本 / 样式 / 图片，控制台 0 error。
- `icons/manifest.json` 数量、SVG 文件与 `icon-nodes.ts` key 一致。
- 运行：

```bash
node ../skills/design-asset-distillation/scripts/validate.mjs . --prefix at --strict
```
