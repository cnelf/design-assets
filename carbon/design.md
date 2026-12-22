# Carbon 设计语言规范

> 版本 1.0.0 · 2026-12-20
> 一套可移植的 **企业级数据界面 · 直角网格 · 高可读性** 设计系统：Tokens + CSS Elements + React Components + Icons。
> 命名空间：`.cb-*`；主题切换：`.dark` / `[data-theme="dark"]`。

---

## 1. 设计定位

这套系统面向复杂企业应用：数据表格、仪表盘、告警中心、配置流和需要严格对齐的多面板界面。所有容器以直角或极小圆角为基础，强调栅格、列宽与清晰边界。

视觉识别来自 8px 迷你单位、40px 标准控件、蓝色主操作和分层灰表面。它不依赖装饰性阴影，焦点与状态通过高对比色、边框和结构表达。

本资产包抽取可复用的 tokens、控件、数据展示、浮层和图标；业务图表、页面路由和产品模块不在范围内。

**关键词：** enterprise、data dense、square geometry、accessible contrast。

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

1. **网格对齐**：所有间距遵循 8px 基准与 2/4px 微调，元素边界对齐栅格。
2. **信息密度可控**：默认提供 40px 舒适控件与 32px 紧凑控件两档密度。
3. **轮廓清晰**：直角几何与 1px 边框构成结构，阴影只用于浮层。
4. **状态强对比**：错误、警告、成功和焦点颜色在所有主题下保持可辨识。
5. **可预测交互**：相同控件在不同页面保持相同高度、焦点环和键盘行为。

这些原则用于解决设计评审中的分歧：先检查信息层级、状态表达和交互可预测性，再讨论装饰。

---

## 3. 色彩系统

### 3.1 语义色

| Token | Light | Dark | 用途 |
| --- | --- | --- | --- |
| `--color-bg` | `#ffffff` | `#161616` | 页面背景 |
| `--color-surface` | `#f4f4f4` | `#262626` | 默认表面 / 卡片 |
| `--color-surface-muted` | `#f4f4f4` | `#262626` | 嵌套分组 / 次级表面 |
| `--color-surface-raised` | `#ffffff` | `#393939` | 浮层、弹窗、菜单 |
| `--color-surface-hover` | `#e8e8e8` | `#333333` | 悬停表面 |
| `--color-surface-selected` | `#e0e0e0` | `#393939` | 选中表面 |
| `--color-text` | `#161616` | `#f4f4f4` | 主文字 |
| `--color-text-secondary` | `#525252` | `#c6c6c6` | 次要文字 / 说明 |
| `--color-text-muted` | `#6f6f6f` | `#a8a8a8` | 弱提示 / 占位 |
| `--color-border` | `#c6c6c6` | `#525252` | 默认边框 |
| `--color-border-subtle` | `#e0e0e0` | `#393939` | 分隔线 / 弱边框 |
| `--color-border-strong` | `#8d8d8d` | `#6f6f6f` | 强调边框 / hover |
| `--color-primary` | `#0f62fe` | `#0f62fe` | 主操作 / 品牌强调 |
| `--color-primary-hover` | `#0353e9` | `#0353e9` | 主操作 hover |
| `--color-primary-soft` | `#edf5ff` | `#0f62fe26` | 主色弱背景 |
| `--color-accent` | `#0f62fe` | `#78a9ff` | 链接 / 焦点 / 选中强调 |
| `--color-accent-soft` | `#edf5ff` | `#0f62fe26` | 强调弱背景 |
| `--color-success` | `#24a148` | `#42be65` | 成功状态 |
| `--color-warning` | `#8a6d00` | `#f1c21b` | 警告状态 |
| `--color-error` | `#da1e28` | `#fa4d56` | 错误 / 危险状态 |
| `--color-info` | `#0043ce` | `#4589ff` | 信息状态 |
| `--color-focus` | `#0f62fe` | `#ffffff` | 焦点环 |

### 3.2 使用规则

- 主操作与交互高亮使用 `--color-primary` 蓝色；层级表面通过 `surface` / `surfaceRaised` 区分。
- 页面与卡片保持白/灰层差，不使用彩色大面积背景；状态底色使用浅色 soft 变体并配深色文字。
- 暗色主题以 `#161616` 为页面底、`#262626` 为第一层表面、`#393939` 为抬升表面；焦点使用白色。
- 错误使用 `--color-error`，警告使用 `--color-warning`，成功使用 `--color-success`；不要只靠颜色传达状态。
- 代码与数据块使用等宽字体和独立表面对比，确保表格与日志可长时间阅读。

### 3.3 状态与对比度

- 成功、警告、错误、信息四种状态都同时提供颜色、文案和可选图标；不要让颜色成为唯一线索。
- 普通文本与背景至少达到 WCAG AA（4.5:1）；大号标题与控件边界至少 3:1。
- 焦点色和错误色在明暗主题分别定义，暗色主题不可直接复用浅色值。
- 大面积背景只使用 `surface` / `surfaceMuted` / `bg`；高饱和色只用于小面积状态和主操作。

---

## 4. 字体与排版

### 4.1 字体栈

- 无衬线：`"IBM Plex Sans", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
- 等宽：`"IBM Plex Mono", Menlo, "DejaVu Sans Mono", "Bitstream Vera Sans Mono", Courier, monospace`
- 展示字体：`"IBM Plex Sans", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
- 字重：regular `400` / medium `500` / semibold `600` / bold `700`

### 4.2 字号层级

| Token | 字号 | 行高 | 用途 |
| --- | --- | --- | --- |
| `--text-xs` | 12px | 16px | 标签 / 辅助信息 |
| `--text-sm` | 14px | 20px | 默认正文 / 表单 |
| `--text-md` | 16px | 24px | 层级文字 |
| `--text-lg` | 20px | 28px | 层级文字 |
| `--text-xl` | 24px | 30px | 层级文字 |
| `--text-2xl` | 28px | 36px | 页面标题 |
| `--text-3xl` | 36px | 44px | 层级文字 |

### 4.3 排版规则

- 正文使用 14px/20px，表格与说明可使用 12px/16px，页面标题使用 20–36px。
- 标题使用 600 字重；正文 400；轻量展示标题可选 300。避免全大写长文本。
- 数字表格使用等宽数字，列宽和行高保持稳定；表头使用 12px 半粗体。
- 行高偏紧但保证可读：表格单元 16–20px，面板正文 20px，长文 24px。

### 4.4 代码与数据

- 行内代码使用 `.cb-code`，代码块使用 `.cb-code-block`。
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
| `--radius-xs` | 0 | 控件与小表面 |
| `--radius-sm` | 0 | 控件与小表面 |
| `--radius-md` | 0 | 默认卡片 / 容器 |
| `--radius-lg` | 2px | 控件与小表面 |
| `--radius-xl` | 4px | 控件与小表面 |
| `--radius-full` | 9999px | 圆点、胶囊、Switch |

### 5.3 阴影层级

| Token | Light | Dark |
| --- | --- | --- |
| `--shadow-xs` | none | none |
| `--shadow-sm` | 0 1px 2px #16161614 | 0 1px 2px #00000066 |
| `--shadow-md` | 0 4px 8px #1616161f | 0 4px 10px #00000080 |
| `--shadow-lg` | 0 8px 16px #16161629 | 0 10px 20px #000000a6 |
| `--shadow-overlay` | 0 4px 16px #16161629 | 0 4px 16px #000000b3, 0 0 0 1px #525252 |

### 5.4 使用规则

- 迷你单位 8px；组件内使用 8/12/16px，区块使用 24/32/48px。
- 默认圆角为 0，标签允许 2px；弹窗与面板保持直角以强化网格感。
- 阴影只用于弹窗、下拉和 Toast；静态卡片使用 1px 边框和表面层差。

---

## 6. 动效与反馈

### 6.1 时长与缓动

| Token | 值 | 用途 |
| --- | --- | --- |
| `--duration-fast` | 70ms | hover / focus / 小状态变化 |
| `--duration-base` | 110ms | 浮层、弹窗、Toast 进入 |
| `--duration-slow` | 240ms | 面板、折叠与较大布局变化 |
| `--ease-hover` | cubic-bezier(0.2, 0, 0.38, 0.9) | 悬停与颜色变化 |
| `--ease-enter` | cubic-bezier(0, 0, 0.38, 0.9) | 进入视口 / 展开 |
| `--ease-exit` | cubic-bezier(0.2, 0, 1, 0.9) | 退出 / 收起 |
| `--ease-standard` | cubic-bezier(0.4, 0.14, 0.3, 1) | 位移与标准状态变化 |

### 6.2 反馈规则

- 悬停 70ms，状态切换 110ms，浮层和面板 150–240ms；节奏偏快。
- 进入使用减速曲线，退出使用加速曲线；连续动画使用标准曲线。
- 减少动效时取消位移与循环旋转，只保留必要透明度变化。

- 提交按钮在异步耗时超过 300ms 时显示 loading，禁用重复提交。
- 错误提示出现在字段下方或页面顶部 Banner，不使用只闪烁一次的 Toast。
- 选择、展开、保存成功都应有可被辅助技术读取的状态更新。

---

## 7. 图标

- 图标库：Lucide 子集，SVG 位于 `icons/svg/`，节点位于 `icons/icon-nodes.ts`。
- 默认线宽：`1.5`；尺寸映射：sm=16 / md=20 / lg=24 / xl=32。
- 列出全部图标：`icons/manifest.json`。

- 图标尺寸采用 16 / 20 / 24 / 32px 阶梯，默认线宽 1.5，与直角网格匹配。
- 图标与文字基线对齐；工具栏图标保持统一尺寸，不使用混合线宽。
- 仅图标按钮必须有 `aria-label`、`title` 与可见焦点；装饰图标隐藏于辅助技术。

---

## 8. 布局与响应式

### 8.1 断点

| 断点 | 宽度 | 行为 |
| --- | --- | --- |
| sm | 320px | 4 列网格，单列内容 |
| md | 672px | 8 列网格，16px 边距 |
| lg | 1056px | 16 列网格，完整工作区 |
| xlg | 1312px | 16 列网格，宽数据表 |

### 8.2 布局规则

- 采用 4/8/16 列响应式网格，内容最大宽度 1312px。
- 数据表格与日志面板支持内部滚动和固定表头；不要让宽表格撑破页面。
- 紧凑模式下控件降为 32px，表格 padding 减少到 8px；触控设备恢复 40px 以上热区。

- 主内容最大宽度：1312px。
- 页面内边距：桌面 `var(--space-6)`，移动端 16px；区块间距 24–32px。
- 侧栏折叠后仍保留当前页标识；移动端浮层优先使用全宽或底部面板。

---

## 9. 主题化架构

### 9.1 Token 分层

| 层级 | 位置 | 说明 |
| --- | --- | --- |
| L1 全局语义 | `tokens/tokens.css` | 颜色、字体、间距、圆角、阴影、动效 |
| L2 组件测量 | `tokens/tokens.css` | `--cb-*` 控件高度、圆角、焦点偏移等 |
| L3 元素样式 | `ui/elements.css` | 全部 `.cb-*` 类，只消费 token |
| L4 组件组件 | `components/react/` | 只组合语义类与 props |

### 9.2 组件测量 Token

| Token | 值 |
| --- | --- |
| `--cb-control-height` | `40px` |
| `--cb-control-height-sm` | `32px` |
| `--cb-control-height-lg` | `48px` |
| `--cb-control-radius` | `0` |
| `--cb-control-radius-sm` | `0` |
| `--cb-control-px` | `16px` |
| `--cb-tag-radius` | `2px` |
| `--cb-button-weight` | `400` |
| `--cb-heading-weight` | `600` |
| `--cb-card-radius` | `0` |
| `--cb-modal-radius` | `0` |
| `--cb-focus-offset` | `-2px` |
| `--cb-input-focus-offset` | `-2px` |
| `--cb-progress-height` | `8px` |

### 9.3 主题规则

- 通过 `.dark` 或 `[data-theme="dark"]` 切换；主题差异通过 CSS 变量表达。
- 蓝、灰、白构成主层级；暗色主题使用白焦点环以保证可见性。
- 允许按项目覆盖品牌色，但不要改动表面层级与状态色的相对关系。

```css
/* 自定义一个项目主题：覆盖语义变量即可 */
:root {
  --color-primary: #1f883d;
  --color-primary-hover: #1c8139;
}
```

---

## 10. UI 元素速查

所有类名均以 `.cb-` 开头。

| 元素 | 类名 | 状态 / 变体 |
| --- | --- | --- |
| 按钮 | `.cb-btn` | `--primary` / `--secondary` / `--ghost` / `--danger` / `--sm` / `--lg` / `--block` |
| 图标按钮 | `.cb-icon-btn` | `--sm` / `--lg` |
| 筛选 chip | `.cb-chip` | `aria-pressed="true"` |
| 标签 | `.cb-tag` | `--neutral` / `--accent` / `--success` / `--warning` / `--danger` / `--info` |
| 输入框 | `.cb-input` | `aria-invalid="true"` / `:disabled` |
| 文本域 | `.cb-textarea` | 同上 |
| 下拉选择 | `.cb-select-wrap` + `.cb-select` | 自绘 chevron |
| 搜索框 | `.cb-search` | 左侧图标 + 内嵌 label |
| 复选框 | `.cb-checkbox` | `:checked` / `:indeterminate` / `:disabled` |
| 开关 | `.cb-switch` | `role="switch"` + `aria-checked` |
| Tabs | `.cb-tabs` + `.cb-tab` | `aria-selected="true"` |
| 分段控件 | `.cb-segmented` + `.cb-segment` | `aria-pressed` |
| 进度 | `.cb-progress` | track / bar / value |
| 头像 | `.cb-avatar` | `--sm` / `--lg` |
| Banner | `.cb-banner` | info / success / warn / error |
| 面板 | `.cb-panel` | `--quiet` |
| 表格 | `.cb-table-wrap` + `.cb-table` | compact / numeric / selected / empty |
| 模态框 | `.cb-modal-overlay` + `.cb-modal` | `--wide` / actions |
| 确认对话框 | `.cb-confirm-overlay` + `.cb-confirm` | destructive |
| 下拉菜单 | `.cb-dropdown` + `.cb-dropdown__menu` | left / right / danger / separator |
| 命令菜单 | `.cb-command` | search / group / item / shortcut |
| Toast | `.cb-toaster` + `.cb-toast` | success / error / info |
| Tooltip | `.cb-tooltip` | bottom / right |
| 工具条 | `.cb-toolbar` | 左右分组 |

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

- 所有交互控件具有可见焦点，焦点宽度 2px；Carbon 风格允许内嵌焦点环。
- 表格使用语义化 `<table>`、`<th>`、`<caption>`；排序或选择状态通过 aria 表达。
- 模态框、菜单与下拉支持键盘操作与 Escape 关闭；焦点在关闭后恢复。
- 长文本与数据保持足够对比度；状态色必须搭配文字或图标。
- 动效遵循 `prefers-reduced-motion`，不阻挡阅读和操作。

---

## 13. 复用指南

### 13.1 原生 HTML

```html
<link rel="stylesheet" href="tokens/tokens.css" />
<link rel="stylesheet" href="ui/base.css" />
<link rel="stylesheet" href="ui/elements.css" />

<button class="cb-btn cb-btn--primary">Primary</button>
<button class="cb-btn cb-btn--secondary">Secondary</button>
<span class="cb-tag cb-tag--info">Info</span>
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

- 按 tokens、base、elements、组件的顺序引入，避免只复制单个组件样式。
- 先确定密度（默认 40px / 紧凑 32px），再调整表格和表单布局。
- 主题定制只覆盖语义 token；不要修改 CSS 类命名空间前缀 `cb-`。
- 图标按需选择子集，并为数据密集型页面优先选择表格、筛选、图表类图标。

- 只在项目的主题层覆盖变量，不在页面里写死十六进制色。
- 若加载多个设计系统，保留各自的 cb 前缀，避免类名冲突。
- 修改 tokens 后运行校验，确保 JSON 与 CSS 同步。

### 13.4 Do / Don't

| Do | Don't |
| --- | --- |
| 使用语义 token 与 cb 组件类 | 直接复制页面级 CSS |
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
| `ui/elements.css` | 全部 `.cb-*` 元素 | 每个状态使用语义 token |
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
node ../skills/design-asset-distillation/scripts/validate.mjs . --prefix cb --strict
```
