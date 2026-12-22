# Geist 设计语言规范

> 版本 1.0.0 · 黑白高对比、单像素描边与克制的开发者工具感

## 1. 设计定位

Geist 面向开发者工具、控制台、文档、API 产品和高信息密度的 SaaS 界面。它不是装饰性的品牌主题，而是一套以**清晰、可读、可预测**为第一目标的界面语言：黑白承担主要层级，蓝色只用于链接、焦点和交互提示，状态色只用于表达结果。

适用场景：

- 项目、部署、日志、监控、文档、设置等以文字和结构化数据为主的界面。
- 既需要营销页的克制高级感，也需要控制台的高密度操作效率的产品。
- 需要同时支持浅色与深色、桌面与移动端的现代 React 应用。

不适用场景：

- 需要强烈品牌插画、拟物材质或大面积高饱和装饰的界面。
- 以游戏、社交娱乐或儿童内容为主的产品。
- 希望依赖单一颜色替代状态文本与图标表达的界面。

资产边界：本目录只提供 token、基础元素、通用 React 组件、图标与自包含预览，不包含任何业务路由、页面模板或页面级 CSS。

## 2. 设计原则

1. **黑白先建立层级。** 文字、背景、边框和主按钮优先使用中性色；蓝色与状态色只做语义强调。
2. **一像素就足够。** 容器、输入框和分隔线使用 1px 边框，不用厚重阴影或大面积渐变区分层级。
3. **内容密度优先。** 默认控件高度 36px、代码字号 12.5px，在触控安全和信息密度之间取平衡。
4. **状态必须可读。** 悬停、焦点、禁用、错误、加载状态同时通过颜色、边框、文案或 ARIA 属性表达。
5. **动效服务于反馈。** 只对悬停、弹层、提示和主题切换使用短促过渡，不做持续漂浮或装饰动画。
6. **可访问性是底线。** 焦点环始终可见，图标按钮有名称，浮层支持 Escape 与焦点恢复，减少动态效果时全部动画降级。

## 3. 色彩系统

### 3.1 语义色

浅色主题定义在 `:root`，深色主题通过 `.dark` 或 `[data-theme="dark"]` 覆盖。组件只能消费语义 token，不直接写十六进制色值。

| Token | 浅色 | 深色 | 用途 |
| --- | --- | --- | --- |
| `--color-bg` | `#ffffff` | `#000000` | 页面底色 |
| `--color-surface` | `#ffffff` | `#0a0a0a` | 卡片、输入框、弹层表面 |
| `--color-surface-muted` | `#fafafa` | `#111111` | 次级区域与表头 |
| `--color-text` | `#000000` | `#ffffff` | 主文字与标题 |
| `--color-text-secondary` | `#444444` | `#a1a1a1` | 描述、导航与次级操作 |
| `--color-text-muted` | `#666666` | `#888888` | 占位符、元信息 |
| `--color-border` | `#eaeaea` | `#333333` | 默认边框与分隔线 |
| `--color-border-hover` | `#999999` | `#666666` | 悬停边框 |
| `--color-primary` | `#000000` | `#ffffff` | 主按钮与实体强调 |
| `--color-primary-hover` | `#333333` | `#eaeaea` | 主操作悬停 |
| `--color-primary-foreground` | `#ffffff` | `#000000` | 主色上的文字 |
| `--color-accent` | `#0070f3` | `#3291ff` | 链接、焦点环、选中强调 |
| `--color-accent-soft` | `#eaf4ff` | `#102a4c` | 焦点光晕与信息底色 |
| `--color-ring` | `#0070f3` | `#3291ff` | 全局 focus-visible |
| `--color-selection` | `#79ffe1` | `#f81ce5` | 文本选中背景 |

### 3.2 状态色

| 语义 | 浅色 | 浅色底 | 深色 | 深色底 |
| --- | --- | --- | --- | --- |
| 成功 `success` | `#17b26a` | `#eafaf1` | `#3dd68c` | `#0f2f20` |
| 警告 `warning` | `#b45309` | `#fff4dc` | `#f7b955` | `#382a12` |
| 错误 `error` | `#e00000` | `#fff0f0` | `#ff5c5c` | `#3b1111` |
| 信息 `info` | `#0070f3` | `#eaf4ff` | `#3291ff` | `#102a4c` |

状态色不能单独承载含义。错误输入必须同时有 `aria-invalid="true"` 与错误文本；成功提示必须带可读文案；危险按钮必须使用明确的动作动词。

### 3.3 色阶

提供六组 9 阶色板，CSS 变量为 `--ge-<scale>-<1..9>`：

- `gray`：`#fafafa` 到 `#111111`，用于中性层级与边界。
- `blue`：`#f5faff` 到 `#0550ae`，用于链接、焦点、信息。
- `green`：`#ecfdf3` 到 `#05603a`，用于成功与完成状态。
- `amber`：`#fffbeb` 到 `#92400e`，用于警告与待处理。
- `red`：`#fff1f0` 到 `#7f0000`，用于错误与危险操作。
- `violet`：`#f5f0ff` 到 `#361b63`，用于辅助标签、图表与分类。

色阶只用于图表、标签、封面和需要更细分层的场景。业务界面默认优先选择语义 token，不要为了“更丰富”而随意使用中间阶。

### 3.4 使用规则

- 页面背景与卡片表面在浅色下可同为白色，通过 1px 边框区分，而不是用大阴影。
- 深色模式不是简单反色：主色反转为白色，蓝色提高亮度，状态底色改为低明度实色或透明混合。
- 强调色面积保持克制：一屏通常只有主按钮、链接和焦点环使用蓝色。
- 文本层级优先使用 `--color-text`、`--color-text-secondary`、`--color-text-muted` 三档。

## 4. 字体与排版

### 4.1 字体栈

- 无衬线：`Geist`，回退到 `Inter`、系统 UI 字体与中文字体。
- 等宽：`Geist Mono`，回退到 `SFMono-Regular`、`Menlo`、`Monaco`、`Consolas`。
- 标题与正文使用同一字体体系，不引入额外展示字体。

### 4.2 字号阶梯

| Token | 字号 | 行高 | 字重 | 典型用途 |
| --- | --- | --- | --- | --- |
| `--text-display` | 48px | 1.1–1.2 | 650 | 营销主标题、空状态大标题 |
| `--text-h1` | 36px | 1.2 | 650 | 页面主标题 |
| `--text-h2` | 28px | 1.25 | 600 | 区域标题 |
| `--text-h3` | 22px | 1.3 | 600 | 卡片或弹层标题 |
| `--text-h4` | 18px | 1.35 | 600 | 小节标题 |
| `--text-body-lg` | 16px | 1.55 | 400 | 引导文案与说明 |
| `--text-base` | 14px | 1.55 | 400 | 默认正文与控件 |
| `--text-sm` | 13px | 1.5 | 500 | 表头、辅助标签 |
| `--text-caption` | 12px | 1.45 | 400 | 元信息、说明文字 |
| `--text-code` | 12.5px | 1.65 | 400 | 代码、键帽、日志 |

### 4.3 排版规则

- 标题使用轻微负字距：display 约 `-0.03em`，h1/h2 约 `-0.02em`，正文保持默认字距。
- 正文单行长度控制在 60–75 个西文字符或 30–40 个中文字符。
- 中文与英文、数字混排时不要手动插入空格；依赖字体间距与自然断行。
- 标签与 eyebrow 可使用大写字母与 `0.04em` 字距，但不可用于长句。
- 数字型数据使用等宽或 `font-variant-numeric: tabular-nums`，避免表格跳位。

## 5. 空间、圆角、阴影

### 5.1 间距刻度

基础单位 4px：`4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 64`，对应 `--space-1` 至 `--space-16`。

- 图标与文字间距：6–8px。
- 表单标签与控件间距：6px。
- 卡片内边距：16–20px。
- 区块间距：32–48px。
- 页面水平边距：移动端 16px，桌面端 24–32px。

### 5.2 圆角

| Token | 值 | 用途 |
| --- | --- | --- |
| `--radius-xs` | 4px | 键帽、标签、复选框 |
| `--radius-sm` | 6px | 按钮、输入框、菜单项 |
| `--radius-md` | 8px | 面板、下拉菜单、代码块 |
| `--radius-lg` | 12px | 弹层、大卡片 |
| `--radius-xl` | 16px | 特殊容器，默认不用 |
| `--radius-full` | 9999px | 开关、进度、头像 |

Geist 的圆角应保持紧致。普通控件不使用胶囊形状，避免削弱工具感。

### 5.3 阴影

- `--shadow-sm`：`0 1px 2px rgb(0 0 0 / 0.06)`，用于按钮或卡片轻抬升。
- `--shadow-md`：`0 4px 12px rgb(0 0 0 / 0.08)`，用于菜单与浮层。
- `--shadow-lg`：`0 12px 32px rgb(0 0 0 / 0.12)`，用于弹窗。
- `--shadow-xl`：`0 24px 64px rgb(0 0 0 / 0.18)`，用于高优先级模态。

默认面板不加阴影，只有浮层、悬停和焦点状态使用阴影。深色模式下更依赖边框而非阴影。

## 6. 动效与反馈

### 6.1 时长与缓动

- 快速 `120ms`：颜色、边框、透明度变化。
- 基础 `180ms`：按钮悬停、菜单展开、提示出现。
- 慢速 `280ms`：主题切换、抽屉或大面积过渡。
- 缓动：`cubic-bezier(0.2, 0, 0, 1)`，开始迅速、结束稳定。

### 6.2 反馈约定

- 按钮 hover 可以上移 1px 并增加 `--shadow-sm`；按下时恢复原位。
- 输入框 focus-visible 使用 `--color-ring` 边框与 3px 柔和光晕。
- 禁用状态使用透明度 `0.55` 与 `cursor: not-allowed`，同时保留 `disabled` 属性。
- 加载状态使用 `Spinner`、`Skeleton` 或 `aria-busy="true"`，不要只用旋转图标替代状态文本。
- 错误提示必须紧邻对应控件，并通过 `aria-describedby` 与 `role="alert"` 建立关联。
- 所有按钮和可点击区域至少 32×32px；移动端触控目标建议 40×40px。

### 6.3 Reduced motion

在 `prefers-reduced-motion: reduce` 下：

- 全局动画与过渡时长降为 `0.01ms`。
- Spinner 停止旋转并保持清晰静态形态。
- 菜单、弹窗和 Toast 不依赖位移动画表达状态。
- 页面滚动行为改为 `auto`。

## 7. 图标

### 7.1 图标资产

- 来源：Lucide 子集，ISC 许可。
- 数量：90 个图标，位于 `icons/svg/`。
- 数据：`icons/icon-nodes.ts` 提供类型安全的 `ICON_NODES` 与 `IconName`。
- 索引：`icons/manifest.json` 记录名称、标签、线宽与尺寸。
- 许可：`icons/LICENSE-lucide.txt`。

### 7.2 规格

- 统一 24×24 viewBox，默认 `stroke-width: 1.75`。
- 尺寸阶梯：`sm` 14px、`md` 17px、`lg` 19px、`xl` 26px，或直接传像素数值。
- 图标颜色继承 `currentColor`，不单独写死颜色。
- 装饰性图标设置 `aria-hidden="true"` 与 `focusable="false"`。
- 有语义的独立图标必须传入 `label`，渲染为 `role="img"` 与 `aria-label`。
- 图标按钮必须同时提供 `label`、`aria-label` 与 `title`。

### 7.3 使用建议

- 导航使用 18–19px，按钮内使用 14–16px，空状态使用 26px。
- 不要混用不同线宽或填充式图标；需要强调时改用容器、颜色或标签。
- 图标不能替代明确的动作文案；图标按钮仅用于空间受限且含义明确的场景。

## 8. 布局与响应式

### 8.1 页面结构

- 内容最大宽度：标准 1120px，宽屏控制台 1440px。
- 页面水平边距：移动端 16px，平板 24px，桌面 32px。
- 标准页面由页头、内容区、可选侧栏和操作区组成；不要用卡片包裹整页。
- 侧栏与主内容的间距建议 24–32px；移动端折叠为抽屉或顶部导航。

### 8.2 断点

| 名称 | 范围 | 布局策略 |
| --- | --- | --- |
| `sm` | 0–639px | 单列，按钮与操作换行，弹层贴底 |
| `md` | 640–767px | 双列卡片，侧栏可折叠 |
| `lg` | 768–1023px | 主内容 + 可折叠侧栏 |
| `xl` | 1024–1279px | 标准桌面布局 |
| `2xl` | 1280px+ | 最大宽度内居中，增加留白 |

### 8.3 响应式规则

- 表格在窄屏使用 `.ge-table-wrap` 横向滚动，不压缩列宽到不可读。
- 弹窗在 ≤520px 时变为底部抽屉式弹层，占满宽度，顶部圆角保留。
- 页头操作在移动端可换行，主操作保持最右或最下。
- 手势与触控设备上，Chip 高度提升到 36px。
- 装饰性列与次要信息优先隐藏，核心状态与主操作永远保留。

## 9. 主题化架构

### 9.1 加载顺序

```html
<link rel="stylesheet" href="tokens/tokens.css" />
<link rel="stylesheet" href="ui/base.css" />
<link rel="stylesheet" href="ui/elements.css" />
```

`tokens.css` 必须先加载，`base.css` 负责 reset 与全局行为，`elements.css` 负责组件样式。

### 9.2 明暗切换

- 浅色为默认值，定义在 `:root`。
- 深色通过 `html.dark` 或 `html[data-theme="dark"]` 激活。
- 组件不判断主题，只消费 `--color-*`。
- 若需要保存偏好，在应用侧把 `data-theme` 与 `localStorage` 同步。

### 9.3 Token 分层

1. **语义层**：`--color-bg`、`--color-text`、`--color-primary` 等，组件默认使用。
2. **原语层**：`--ge-gray-*`、`--ge-blue-*` 等色阶，供图表与扩展组件使用。
3. **尺度层**：`--space-*`、`--radius-*`、`--shadow-*`、字体与动效。
4. **组件辅助层**：`--ge-accent-ink`、`--ge-control-height`、`--ge-focus-ring-width` 等。

禁止在组件中直接写 `#fff`、`#000` 或任意 `rgb()`，除非是遮罩背景或第三方集成层。

### 9.4 Tailwind 集成

项目使用 Tailwind v4 时，先引入 `tokens/tokens.css`，再引入 `tokens/tailwind.css`。Tailwind 类名可直接使用 `bg-bg`、`text-text`、`bg-primary`、`border-border`、`rounded-md`、`shadow-sm` 等映射。

## 10. UI 元素速查

### 10.1 按钮与操作

| 元素 | 类名 | 默认状态 |
| --- | --- | --- |
| 主按钮 | `.ge-btn.ge-btn--primary` | 36px 高、6px 圆角、主色底 |
| 次按钮 | `.ge-btn.ge-btn--ghost` | 表面底 + 1px 边框 |
| 危险按钮 | `.ge-btn.ge-btn--danger` | 错误色底、白字 |
| 小按钮 | `.ge-btn--sm` | 30px 高、12px 字号 |
| 图标按钮 | `.ge-icon-btn` / `.ge-icon-btn--lg` | 32px / 40px 方形 |
| 文字链接 | `.ge-link` | 强调色、下划线悬停 |

### 10.2 标签与筛选

| 元素 | 类名 | 说明 |
| --- | --- | --- |
| 可切换筛选 | `.ge-chip[aria-pressed]` | 选中反色，移动端 36px 高 |
| 状态标签 | `.ge-tag--neutral` | 默认中性 |
| 强调标签 | `.ge-tag--accent` | 品牌或操作强调 |
| 信息标签 | `.ge-tag--info` | 进行中、提示 |
| 成功标签 | `.ge-tag--success` | 已完成、可用 |
| 警告标签 | `.ge-tag--warning` | 待处理、需注意 |
| 危险标签 | `.ge-tag--danger` | 失败、阻塞 |

### 10.3 表单

| 元素 | 类名 | 说明 |
| --- | --- | --- |
| 字段壳 | `.ge-field` | label + 控件 + hint/error |
| 单行输入 | `.ge-input` | 36px 高，invalid 使用 `aria-invalid` |
| 多行输入 | `.ge-textarea` | 最小高度 96px，可垂直缩放 |
| 下拉选择 | `.ge-select-wrap > .ge-select` | 原生 select + chevron |
| 搜索框 | `.ge-search` | 图标 + 输入框，focus-within 高亮 |
| 开关 | `.ge-switch[role="switch"]` | aria-checked 驱动 |
| 复选框 | `.ge-checkbox` | 原生 input + 自绘方框 |

### 10.4 容器与反馈

| 元素 | 类名 | 说明 |
| --- | --- | --- |
| 面板 | `.ge-panel` | 可选标题行、元信息、内容与 CTA |
| 横幅 | `.ge-banner--info/success/warn/error` | 内联状态提示 |
| 空状态 | `.ge-empty` | 图标、标题、描述与 CTA |
| 进度 | `.ge-progress` | 原生 ARIA progressbar |
| 骨架 | `.ge-skel` / `.ge-skel--title` | 不引起布局抖动 |
| 头像 | `.ge-avatar` / `--sm` / `--lg` | 图片或首字母兜底 |
| Toast | `.ge-toaster` / `.ge-toast` | `aria-live="polite"` |
| 键帽 | `.ge-kbd` | 等宽、细边框、内阴影 |
| 代码块 | `.ge-code` | 深色底、等宽、可滚动 |
| 数据表 | `.ge-table-wrap > .ge-table` | 可横向滚动、表头弱底色 |

## 11. 组件规范

### 11.1 基础交互组件

| 组件 | 关键 props | 行为与状态 |
| --- | --- | --- |
| `Button` | `variant`, `size`, `icon` | 默认 `type="button"`；disabled 原生禁用；hover 仅桌面抬升 |
| `IconButton` | `label`, `icon`, `large` | `label` 必填，同时写 aria-label、data-label、title |
| `Chip` | `pressed` | `aria-pressed` 驱动选中样式 |
| `Tag` | `tone` | 6 种语义，不用于可点击操作 |
| `Dropdown` | `trigger`, `items`, `align`, `label` | 点击外部与 Escape 关闭，role="menu" |
| `Tabs` | `items`, `value`, `onChange`, `ariaLabel` | 左右方向键循环，aria-selected，roving tabindex |

### 11.2 表单组件

| 组件 | 关键约定 |
| --- | --- |
| `Field` | 通过 `htmlFor` 连接控件；error 使用 `role="alert"`，hint/error 与 aria-describedby 关联 |
| `Input` / `Textarea` | `forwardRef`；`invalid` 映射 `aria-invalid`；不覆盖用户传入的 aria 属性 |
| `Select` | 原生 select，保持移动端系统选择器与键盘行为 |
| `Checkbox` | 原生 input 隐藏但可聚焦，label 包裹扩大点击区域 |
| `Switch` | 使用 button + role="switch" + aria-checked，支持 space/enter |
| `SearchField` | 内建 `.ge-sr-only` label；受控 value/onValueChange |

### 11.3 反馈与浮层组件

| 组件 | 关键约定 |
| --- | --- |
| `Panel` | 语义化 section，标题为 h2；不包含业务请求或路由 |
| `Banner` | error 使用 role="alert"，其余 role="status"；可关闭按钮带 aria-label |
| `EmptyState` | 图标装饰性隐藏；有 actionLabel 与 onAction 时才渲染 CTA |
| `Progress` | 自动夹紧 value 到 0..max；输出 aria-valuemin/max/now |
| `Spinner` / `Skeleton` | Spinner 提供 role="status"；Skeleton 标记 aria-hidden |
| `Avatar` | 无图片时使用首字母兜底；有图片时要求 alt |
| `Modal` | Portal 渲染；Escape 与遮罩关闭；Tab 焦点循环；关闭后恢复焦点 |
| `ConfirmDialog` | 紧凑确认弹层；默认焦点放在取消按钮；支持 destructive 变体 |
| `Toaster` | 单一 live region，按列表顺序渲染 toast |
| `Tooltip` | CSS data-tooltip，触发元素必须可聚焦 |
| `Kbd` | 仅表示键盘输入，不用于普通标签 |
| `CodeBlock` | 保留换行与滚动，不做语法高亮依赖 |
| `Table` | 裸 table + 可滚动 wrapper，样式由使用方决定列宽 |

### 11.4 扩展规则

- 新组件必须只使用语义 token 或 `--ge-*` 辅助 token。
- 组件不得引入路由、数据请求、状态管理或业务文案依赖。
- 所有交互状态必须有 CSS 与 ARIA 双实现。
- 浮层组件必须管理焦点，不能仅依赖视觉遮罩。
- 新增 `.tsx` 后同步更新 `components/react/index.ts`、`components/README.md` 与预览。

## 12. 可访问性

### 12.1 键盘

- 所有可操作元素必须可用 Tab 到达，并有清晰 focus-visible。
- 菜单使用 `role="menu"` / `role="menuitem"`，Escape 关闭。
- Tabs 使用左右方向键移动，Enter/Space 选择。
- Modal 与 ConfirmDialog 捕获 Tab 循环，Escape 关闭，关闭后焦点返回触发元素。
- Tooltip 的触发元素必须可聚焦，不能只依赖 hover。

### 12.2 语义与命名

- 按钮使用真实 `<button>`；链接使用 `<a>`，不要用 div 模拟。
- 图标按钮必须有可访问名称。
- 表单标签必须与控件 id 关联；错误信息使用 `role="alert"` 并通过 aria-describedby 关联。
- 进度、开关、选项卡、菜单必须使用对应 ARIA role 与状态属性。
- Toast 放入 `aria-live="polite"` 区域，避免打断当前朗读。

### 12.3 对比度与色彩

- 正文与背景至少 4.5:1，大标题至少 3:1。
- 焦点环与相邻背景至少 3:1；焦点样式不可移除，只能替换为更高对比的实现。
- 状态不可只靠颜色区分，必须同时有文本、图标或边框变化。
- 深色模式下检查 `--color-text-muted` 与 `--color-border`，避免在低亮度表面消失。

### 12.4 动效与缩放

- 支持 `prefers-reduced-motion: reduce`。
- 页面在 200% 缩放时不出现不可恢复的横向滚动，表格允许局部滚动。
- 不锁定用户字体缩放；使用相对行高与弹性布局。

## 13. 复用指南

### 13.1 在 React 项目中使用

```tsx
import './design-system/tokens/tokens.css'
import './design-system/ui/base.css'
import './design-system/ui/elements.css'
import { Button, Field, Input, Panel, Tag } from './design-system/components/react'

export function SettingsCard() {
  return (
    <Panel title="项目设置" meta="保存后立即生效">
      <Field label="项目名称" htmlFor="project-name" hint="用于导航与通知">
        <Input id="project-name" placeholder="输入项目名称" />
      </Field>
      <div className="ge-panel__cta">
        <Tag tone="success">已同步</Tag>
        <Button>保存</Button>
      </div>
    </Panel>
  )
}
```

### 13.2 在非 React 项目中使用

直接引入 `tokens.css`、`base.css`、`elements.css`，按照第 10 节的类名组织 HTML。所有状态使用原生属性与 ARIA 属性，不创建新的状态类。

### 13.3 与 Tailwind 混用

- 先引入 `tokens/tokens.css`，再引入 `tokens/tailwind.css`。
- Tailwind 负责布局（flex/grid/gap），设计系统类负责颜色、控件与状态。
- 不要用 Tailwind 任意值覆盖 token 色值；需要新色时先扩展 token。

### 13.4 扩展主题

1. 复制 `tokens/tokens.css` 中的语义变量映射，保持语义键不变。
2. 在 `tokens.json` 中镜像新增值。
3. 如需新增色阶，沿用 `--ge-<scale>-<step>` 命名。
4. 不修改组件类名；组件应自动响应 token 变化。

### 13.5 禁止事项

- 不复制源站页面 CSS、业务类名、路由名或截图。
- 不在组件中硬编码业务文案或接口路径。
- 不新增 `--blue`、`--gray` 等无语义变量。
- 不在同一项目混用其它设计系统的 `.ge-*` / `.sh-*` 类。

## 14. 资产索引

| 路径 | 内容 |
| --- | --- |
| `tokens/tokens.css` | 语义色、原语色阶、字体、间距、圆角、阴影、动效 |
| `tokens/tokens.json` | 平台无关 token 镜像 |
| `tokens/tailwind.css` | Tailwind v4 `@theme inline` 映射 |
| `ui/base.css` | Reset、基础排版、焦点、reduced-motion、sr-only |
| `ui/elements.css` | 25 类基础元素 + 表格、键帽、代码、diff、时间线、命令面板等扩展模式 |
| `ui/preview.html` | 自包含预览：色板、排版、表单、面板、浮层、图标网格与主题切换 |
| `components/README.md` | 组件导入、清单与约定 |
| `components/react/` | 25 个基础组件 + Kbd、Table、CodeBlock |
| `icons/svg/` | 90 个 Lucide SVG |
| `icons/icon-nodes.ts` | 类型安全图标节点 |
| `icons/manifest.json` | 图标索引与数量 |
| `icons/LICENSE-lucide.txt` | Lucide ISC 许可 |

维护检查：

```bash
node ../skills/design-asset-distillation/scripts/validate.mjs . --prefix ge --strict
```

预览检查：

- 使用 `file://` 打开 `ui/preview.html` 无外部网络请求。
- 浅色/深色切换后 body 背景与文字对比正常。
- Modal 可通过按钮打开，并可通过 Escape、遮罩和取消按钮关闭。
- Tabs、Switch、Chip、Segmented、Dropdown 均可键盘或点击操作。
- 图标网格数量与 `icons/manifest.json` 中 `count` 一致。
