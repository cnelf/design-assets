# Polaris 设计语言规范

> 版本 1.0.0 · 2026-12-20
> 一套可移植的 **管理后台 · 任务导向 · 柔和表面与清晰状态** 设计系统：Tokens + CSS Elements + React Components + Icons。
> 命名空间：`.po-*`；主题切换：`.dark` / `[data-theme="dark"]`。

---

## 1. 设计定位

这套系统面向“完成任务”的后台体验：商品、订单、客户、营销、财务和设置页。界面以清晰的页面标题、主操作、表单分组和状态反馈组织任务，减少用户在复杂流程里的判断成本。

视觉上用浅灰画布托起白色工作区，主按钮使用高对比中性色而非高饱和品牌色；蓝色仅用于链接、焦点、选中和强调反馈。警告、严重和成功色使用低饱和底色，配合明确文案。

可复用资产聚焦 tokens、表单与表格、消息提示、空状态、模态框、工具栏和 React 组件；具体业务页面不进入设计系统目录。

**关键词：** admin、commerce operations、task flow、soft surfaces。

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

1. **一屏一个主任务**：每个页面只给一个主要提交或保存按钮，其余动作降级为次级或菜单。
2. **状态先于样式**：错误、警告、成功和加载态先定义清楚，再决定颜色与边框。
3. **表面有层次**：浅灰画布、白色卡片和淡灰嵌套区构成三级表面，不依赖重阴影。
4. **说明下一步**：空状态、错误和引导界面必须包含下一步动作，而不是只展示结论。
5. **表单可恢复**：保留用户输入，错误就地说明，危险操作需要明确确认。

这些原则用于解决设计评审中的分歧：先检查信息层级、状态表达和交互可预测性，再讨论装饰。

---

## 3. 色彩系统

### 3.1 语义色

| Token | Light | Dark | 用途 |
| --- | --- | --- | --- |
| `--color-bg` | `#f1f1f1` | `#1a1a1a` | 页面背景 |
| `--color-surface` | `#ffffff` | `#303030` | 默认表面 / 卡片 |
| `--color-surface-muted` | `#f7f7f7` | `#ffffff0f` | 嵌套分组 / 次级表面 |
| `--color-surface-raised` | `#ffffff` | `#3a3a3a` | 浮层、弹窗、菜单 |
| `--color-surface-hover` | `#f7f7f7` | `#4a4a4a` | 悬停表面 |
| `--color-surface-selected` | `#f1f1f1` | `#616161` | 选中表面 |
| `--color-text` | `#303030` | `#e3e3e3` | 主文字 |
| `--color-text-secondary` | `#616161` | `#b5b5b5` | 次要文字 / 说明 |
| `--color-text-muted` | `#8a8a8a` | `#8a8a8a` | 弱提示 / 占位 |
| `--color-border` | `#e3e3e3` | `#4a4a4a` | 默认边框 |
| `--color-border-subtle` | `#ebebeb` | `#ffffff14` | 分隔线 / 弱边框 |
| `--color-border-strong` | `#cccccc` | `#616161` | 强调边框 / hover |
| `--color-primary` | `#303030` | `#ffffff` | 主操作 / 品牌强调 |
| `--color-primary-hover` | `#1a1a1a` | `#f3f3f3` | 主操作 hover |
| `--color-primary-soft` | `#e3e3e3` | `#ffffff14` | 主色弱背景 |
| `--color-accent` | `#005bd3` | `#6ea8ff` | 链接 / 焦点 / 选中强调 |
| `--color-accent-soft` | `#eaf4ff` | `#005bd333` | 强调弱背景 |
| `--color-success` | `#047b5d` | `#52d1a4` | 成功状态 |
| `--color-warning` | `#b28400` | `#ffc453` | 警告状态 |
| `--color-error` | `#c70a24` | `#ff7a86` | 错误 / 危险状态 |
| `--color-info` | `#0094d5` | `#6ecbff` | 信息状态 |
| `--color-focus` | `#005bd3` | `#6ea8ff` | 焦点环 |

### 3.2 使用规则

- 主按钮使用中性深色 `--color-primary`，蓝色 `--color-accent` 负责链接、焦点、选中和进度；不要把蓝色主按钮和深色主按钮混在同一流程。
- 画布使用 `--color-bg`，卡片使用 `--color-surface`，嵌套分组使用 `--color-surface-muted`。
- 严重状态使用 `--color-error`，警告使用 `--color-warning`，成功使用 `--color-success`，并同时提供图标或文案。
- 暗色模式以 `#1a1a1a` 画布、`#303030` 卡片和白色主按钮为骨架，强调色提亮为 `#6ea8ff`。
- 焦点环必须可见，模态遮罩使用 `--color-backdrop`，不要用低透明度遮罩隐藏背景错误。

### 3.3 状态与对比度

- 成功、警告、错误、信息四种状态都同时提供颜色、文案和可选图标；不要让颜色成为唯一线索。
- 普通文本与背景至少达到 WCAG AA（4.5:1）；大号标题与控件边界至少 3:1。
- 焦点色和错误色在明暗主题分别定义，暗色主题不可直接复用浅色值。
- 大面积背景只使用 `surface` / `surfaceMuted` / `bg`；高饱和色只用于小面积状态和主操作。

---

## 4. 字体与排版

### 4.1 字体栈

- 无衬线：`"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif`
- 等宽：`ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace`
- 展示字体：`"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif`
- 字重：regular `450` / medium `550` / semibold `650` / bold `700`

### 4.2 字号层级

| Token | 字号 | 行高 | 用途 |
| --- | --- | --- | --- |
| `--text-xs` | 12px | 16px | 标签 / 辅助信息 |
| `--text-sm` | 13px | 20px | 默认正文 / 表单 |
| `--text-md` | 14px | 20px | 层级文字 |
| `--text-lg` | 16px | 24px | 层级文字 |
| `--text-xl` | 20px | 24px | 层级文字 |
| `--text-2xl` | 24px | 28px | 页面标题 |
| `--text-3xl` | 30px | 36px | 层级文字 |

### 4.3 排版规则

- 默认正文为 13px/20px，表单标签与表格正文使用 12–13px，页面标题使用 20–30px。
- 字重使用 450/550/650/700 层级；普通正文 450，按钮与标签 550，标题 650。
- 长表单的字段标题和帮助文本保持同列左对齐，帮助文本使用 `--color-text-secondary`。
- 数字密集的表格使用等宽数字特性，金额和数量右对齐。

### 4.4 代码与数据

- 行内代码使用 `.po-code`，代码块使用 `.po-code-block`。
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
| `--radius-md` | 8px | 默认卡片 / 容器 |
| `--radius-lg` | 12px | 控件与小表面 |
| `--radius-xl` | 16px | 控件与小表面 |
| `--radius-full` | 9999px | 圆点、胶囊、Switch |

### 5.3 阴影层级

| Token | Light | Dark |
| --- | --- | --- |
| `--shadow-xs` | 0 1px 0 0 #1a1a1a12 | 0 1px 0 0 #0000004d |
| `--shadow-sm` | 0 1px 0 0 #1a1a1a12, 0 1px 3px 0 #1a1a1a0f | 0 2px 4px 0 #00000066 |
| `--shadow-md` | 0 4px 6px -2px #1a1a1a33 | 0 6px 12px -2px #00000080 |
| `--shadow-lg` | 0 12px 20px -8px #1a1a1a3d | 0 12px 24px -8px #000000a6 |
| `--shadow-overlay` | 0 8px 16px -4px #1a1a1a38, 0 0 0 1px #00000014 | 0 8px 24px -4px #000000b3, 0 0 0 1px #ffffff1f |

### 5.4 使用规则

- 页面区块间距使用 24/32px，卡片内边距使用 16/20px，表单字段间距使用 12/16px。
- 控件默认 32px 高，圆角 8px；小尺寸控件 28px，圆角 4px。
- 卡片和模态框使用 12/16px 圆角；阴影只用于下拉、Toast 和模态等真正浮起的层。

---

## 6. 动效与反馈

### 6.1 时长与缓动

| Token | 值 | 用途 |
| --- | --- | --- |
| `--duration-fast` | 100ms | hover / focus / 小状态变化 |
| `--duration-base` | 150ms | 浮层、弹窗、Toast 进入 |
| `--duration-slow` | 200ms | 面板、折叠与较大布局变化 |
| `--ease-hover` | cubic-bezier(0.25, 0.1, 0.25, 1) | 悬停与颜色变化 |
| `--ease-enter` | cubic-bezier(0.19, 0.91, 0.38, 1) | 进入视口 / 展开 |
| `--ease-exit` | cubic-bezier(0.42, 0, 1, 1) | 退出 / 收起 |
| `--ease-standard` | cubic-bezier(0.42, 0, 0.58, 1) | 位移与标准状态变化 |

### 6.2 反馈规则

- 状态反馈使用 100–150ms，浮层进入使用 150–200ms；业务操作不使用夸张弹跳。
- 悬停只改变背景、边框或轻微阴影；按钮不做大幅位移。
- 减弱动效模式下禁用位移和旋转动画，保留透明度与即时状态切换。

- 提交按钮在异步耗时超过 300ms 时显示 loading，禁用重复提交。
- 错误提示出现在字段下方或页面顶部 Banner，不使用只闪烁一次的 Toast。
- 选择、展开、保存成功都应有可被辅助技术读取的状态更新。

---

## 7. 图标

- 图标库：Lucide 子集，SVG 位于 `icons/svg/`，节点位于 `icons/icon-nodes.ts`。
- 默认线宽：`1.75`；尺寸映射：sm=14 / md=16 / lg=20 / xl=24。
- 列出全部图标：`icons/manifest.json`。

- 线性图标默认 1.75 线宽，常规尺寸 14 / 16 / 20 / 24px；导航与工具栏保持统一尺寸。
- 图标按钮必须带 `aria-label` 与可见或悬浮提示；危险操作图标使用错误色并配文字。
- 空状态与引导使用 24–32px 图标，正文内状态使用 14–16px。

---

## 8. 布局与响应式

### 8.1 断点

| 断点 | 宽度 | 行为 |
| --- | --- | --- |
| sm | 490px | 单栏表单，导航进入抽屉 |
| md | 768px | 双栏卡片，表格压缩列 |
| lg | 1040px | 完整侧栏 + 内容区 |
| xl | 1440px | 宽表格与辅助信息栏 |

### 8.2 布局规则

- 内容区建议使用 12 栏网格和 16/24px 间距；宽表格允许内部滚动。
- 移动端将侧栏折叠为抽屉，页面操作改为底部操作条或页面头部菜单。
- 触控设备上控件高度不低于 40px，图标按钮热区不低于 40px。

- 主内容最大宽度：1280px。
- 页面内边距：桌面 `var(--space-6)`，移动端 16px；区块间距 24–32px。
- 侧栏折叠后仍保留当前页标识；移动端浮层优先使用全宽或底部面板。

---

## 9. 主题化架构

### 9.1 Token 分层

| 层级 | 位置 | 说明 |
| --- | --- | --- |
| L1 全局语义 | `tokens/tokens.css` | 颜色、字体、间距、圆角、阴影、动效 |
| L2 组件测量 | `tokens/tokens.css` | `--po-*` 控件高度、圆角、焦点偏移等 |
| L3 元素样式 | `ui/elements.css` | 全部 `.po-*` 类，只消费 token |
| L4 组件组件 | `components/react/` | 只组合语义类与 props |

### 9.2 组件测量 Token

| Token | 值 |
| --- | --- |
| `--po-control-height` | `32px` |
| `--po-control-height-sm` | `28px` |
| `--po-control-height-lg` | `40px` |
| `--po-control-radius` | `8px` |
| `--po-control-radius-sm` | `4px` |
| `--po-control-px` | `14px` |
| `--po-tag-radius` | `8px` |
| `--po-button-weight` | `550` |
| `--po-heading-weight` | `650` |
| `--po-card-radius` | `12px` |
| `--po-modal-radius` | `16px` |
| `--po-focus-offset` | `2px` |
| `--po-input-focus-offset` | `1px` |
| `--po-progress-height` | `8px` |

### 9.3 主题规则

- 通过 `.dark` 或 `[data-theme="dark"]` 切换主题，全部色值来自语义 token。
- 布局组件不感知主题，只消费 `--color-*`、`--shadow-*` 与 `--po-*` 尺寸变量。
- 覆盖品牌时优先替换 `--color-primary`，保留状态色与焦点色的语义对比。

```css
/* 自定义一个项目主题：覆盖语义变量即可 */
:root {
  --color-primary: #1f883d;
  --color-primary-hover: #1c8139;
}
```

---

## 10. UI 元素速查

所有类名均以 `.po-` 开头。

| 元素 | 类名 | 状态 / 变体 |
| --- | --- | --- |
| 按钮 | `.po-btn` | `--primary` / `--secondary` / `--ghost` / `--danger` / `--sm` / `--lg` / `--block` |
| 图标按钮 | `.po-icon-btn` | `--sm` / `--lg` |
| 筛选 chip | `.po-chip` | `aria-pressed="true"` |
| 标签 | `.po-tag` | `--neutral` / `--accent` / `--success` / `--warning` / `--danger` / `--info` |
| 输入框 | `.po-input` | `aria-invalid="true"` / `:disabled` |
| 文本域 | `.po-textarea` | 同上 |
| 下拉选择 | `.po-select-wrap` + `.po-select` | 自绘 chevron |
| 搜索框 | `.po-search` | 左侧图标 + 内嵌 label |
| 复选框 | `.po-checkbox` | `:checked` / `:indeterminate` / `:disabled` |
| 开关 | `.po-switch` | `role="switch"` + `aria-checked` |
| Tabs | `.po-tabs` + `.po-tab` | `aria-selected="true"` |
| 分段控件 | `.po-segmented` + `.po-segment` | `aria-pressed` |
| 进度 | `.po-progress` | track / bar / value |
| 头像 | `.po-avatar` | `--sm` / `--lg` |
| Banner | `.po-banner` | info / success / warn / error |
| 面板 | `.po-panel` | `--quiet` |
| 表格 | `.po-table-wrap` + `.po-table` | compact / numeric / selected / empty |
| 模态框 | `.po-modal-overlay` + `.po-modal` | `--wide` / actions |
| 确认对话框 | `.po-confirm-overlay` + `.po-confirm` | destructive |
| 下拉菜单 | `.po-dropdown` + `.po-dropdown__menu` | left / right / danger / separator |
| 命令菜单 | `.po-command` | search / group / item / shortcut |
| Toast | `.po-toaster` + `.po-toast` | success / error / info |
| Tooltip | `.po-tooltip` | bottom / right |
| 工具条 | `.po-toolbar` | 左右分组 |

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

- 表单控件均有标签、帮助文本与错误关联；错误信息使用 `role="alert"`。
- 模态框与确认框使用 portal、焦点循环、Escape 关闭与焦点恢复。
- Tab、下拉菜单、命令菜单支持方向键与 Enter；焦点指示清晰。
- 空状态和 Toast 使用可读的语义角色；不要只靠色彩传达成功或失败。
- 文本与背景对比达到 WCAG AA；焦点环与相邻背景至少 3:1。

---

## 13. 复用指南

### 13.1 原生 HTML

```html
<link rel="stylesheet" href="tokens/tokens.css" />
<link rel="stylesheet" href="ui/base.css" />
<link rel="stylesheet" href="ui/elements.css" />

<button class="po-btn po-btn--primary">Primary</button>
<button class="po-btn po-btn--secondary">Secondary</button>
<span class="po-tag po-tag--info">Info</span>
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

- 先引入 `tokens.css`、`base.css`、`elements.css`，再按需引入 React 组件。
- 在业务页面中用组件和语义类组合布局，不复制组件内部 CSS。
- 若需要更紧凑的后台密度，只调整 `--po-control-height*` 与间距 token，不要改组件 API。
- 图标采用子集打包，避免引入未使用图标。

- 只在项目的主题层覆盖变量，不在页面里写死十六进制色。
- 若加载多个设计系统，保留各自的 po 前缀，避免类名冲突。
- 修改 tokens 后运行校验，确保 JSON 与 CSS 同步。

### 13.4 Do / Don't

| Do | Don't |
| --- | --- |
| 使用语义 token 与 po 组件类 | 直接复制页面级 CSS |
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
| `ui/elements.css` | 全部 `.po-*` 元素 | 每个状态使用语义 token |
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
node ../skills/design-asset-distillation/scripts/validate.mjs . --prefix po --strict
```
