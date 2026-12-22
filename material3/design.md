# Material 3 设计语言规范

> 版本 1.0.0 · 将动态色彩、清晰角色层级、柔和形状与触感反馈沉淀为可跨项目复用的 Web 设计系统。

## 1. 设计定位

Material 3 面向需要跨移动端、平板和桌面保持一致体验的产品界面。它的核心气质是**清晰、包容、层次柔和、反馈明确**：用一组语义角色而不是零散色值组织表面与强调色，用 4px 间距和形状阶梯建立节奏，用状态层、圆角与轻抬升表达可交互性，而不是依赖厚重阴影或装饰性渐变。

它适合：

- 移动优先、同时支持平板和桌面的响应式 Web 应用。
- 工作台、内容消费、设置流、表单流、导航壳层和卡片式信息结构。
- 明暗主题、强对比模式、大触控目标与多种输入方式并存的界面。
- 需要从品牌种子色生成一致色阶，但仍希望组件 API 稳定的产品。

它不适合：

- 高密度专业桌面工具中必须同时容纳数百个控件的界面。
- 需要强烈编辑感、纸张纹理、手绘线条或极端品牌个性的页面。
- 以细描边、紧凑表格和键盘命令为主导的传统企业控制台。

本资产只保留语义 token、通用元素、React 组件与图标子集，不包含具体业务页面、路由或整站 CSS 备份。静态颜色以种子色 `#6750a4` 生成，运行时可以替换为动态色，但组件只消费语义角色。

## 2. 设计原则

1. **角色优先于色值。** 使用 `primary`、`surface-container`、`outline` 等角色表达意图，组件不得直接写十六进制颜色。
2. **可交互性必须可见。** 每个按钮、Chip、Tab、Rail item 和菜单项都要有 hover、focus、pressed、disabled 状态，状态层与形状变化共同传达反馈。
3. **层级由表面与形状建立。** 优先使用 surface container 阶梯、圆角和间距区分区域；阴影仅用于按钮抬升、菜单、对话框、抽屉与 Snackbar。
4. **触控与键盘同等重要。** 默认控件高度 40px，粗指针环境提升到 48px 命中区；所有交互必须完整支持键盘和可见焦点。
5. **动态色是主题能力，不是组件逻辑。** 更换种子色时只更新 color roles；组件、布局与可访问性规则保持不变。

## 3. 色彩系统

### 3.1 角色结构

Material 3 使用成对的角色：一个基色、一个前景色、一个容器色和一个容器前景色。它们不是十级灰阶的替代品，而是语义明确的界面角色。

| 角色组 | 代表 token | 浅色参考 | 深色参考 | 用途 |
| --- | --- | --- | --- | --- |
| Primary | `--m3-primary` / `--m3-on-primary` | `#6750a4` / `#ffffff` | `#d0bcff` / `#381e72` | 主操作、焦点、选中态 |
| Primary container | `--m3-primary-container` / `--m3-on-primary-container` | `#eaddff` / `#4f378b` | `#4f378b` / `#eaddff` | 选中指示、柔和强调块 |
| Secondary | `--m3-secondary` / `--m3-on-secondary` | `#625b71` / `#ffffff` | `#ccc2dc` / `#332d41` | 次于 primary 的辅助操作 |
| Secondary container | `--m3-secondary-container` / `--m3-on-secondary-container` | `#e8def8` / `#4a4458` | `#4a4458` / `#e8def8` | Tonal 按钮、选中项、Chip |
| Tertiary | `--m3-tertiary` / `--m3-on-tertiary` | `#7d5260` / `#ffffff` | `#efb8c8` / `#492532` | 对比强调、非阻断的辅助焦点 |
| Tertiary container | `--m3-tertiary-container` / `--m3-on-tertiary-container` | `#ffd8e4` / `#633b48` | `#633b48` / `#ffd8e4` | 情绪强调与辅助容器 |
| Error | `--m3-error` / `--m3-on-error` | `#b3261e` / `#ffffff` | `#f2b8b5` / `#601410` | 校验错误、破坏性操作 |
| Error container | `--m3-error-container` / `--m3-on-error-container` | `#f9dedc` / `#410e0b` | `#8c1d18` / `#f9dedc` | 错误 Banner、Toast、Tag |
| Outline | `--m3-outline` / `--m3-outline-variant` | `#79747e` / `#cac4d0` | `#938f99` / `#49454f` | 输入描边、分隔线、边界 |
| Surface | `--m3-surface` / `--m3-on-surface` | `#fef7ff` / `#1d1b20` | `#141218` / `#e6e0e9` | 页面与主要表面 |
| Surface variant | `--m3-surface-variant` / `--m3-on-surface-variant` | `#e7e0ec` / `#49454f` | `#49454f` / `#cac4d0` | 次级表面与次级文本 |

### 3.2 Surface container 阶梯

| 容器 | 浅色 | 深色 | 典型用途 |
| --- | --- | --- | --- |
| `surface-container-lowest` | `#ffffff` | `#0f0d13` | 最高对比卡片、输入底 |
| `surface-container-low` | `#f7f2fa` | `#1d1b20` | 页面分区、列表底 |
| `surface-container` | `#f3edf7` | `#211f26` | 默认面板、菜单 |
| `surface-container-high` | `#ece6f0` | `#2b2930` | 对话框、搜索框、悬浮层 |
| `surface-container-highest` | `#e6e0e9` | `#36343b` | 骨架、开关轨道、强分区 |

同一页面通常只使用 2–4 个相邻容器层级。不要为了增加“层次感”把每个区块都抬升到最高层，层级过多会失去 M3 的柔和秩序。

### 3.3 状态层

M3 使用当前前景色叠加的状态层表达交互，而不是为每个组件单独发明 hover 颜色：

| 状态 | Token | 不透明度 | 说明 |
| --- | --- | --- | --- |
| Hover | `--m3-state-hover` | 8% | 指针悬停、键盘高亮 |
| Focus | `--m3-state-focus` | 10% | 键盘焦点伴随 3px 外轮廓 |
| Pressed | `--m3-state-pressed` | 12% | 按下、触控反馈 |
| Dragged | `--m3-state-dragged` | 16% | 拖动中的对象 |
| Disabled container | `--m3-disabled-container` | 12% | 禁用容器底 |
| Disabled content | `--m3-disabled-content` | 38% | 禁用文字与图标 |

### 3.4 状态色扩展

Material 3 官方核心角色中没有单独的 success 与 warning。本资产将它们定义为可复用的扩展语义，并同时提供浅色与深色版本：

| 语义 | 浅色 | 深色 | 使用场景 |
| --- | --- | --- | --- |
| Success | `#146c2e` / `#d9f5df` | `#6dd58c` / `#103d20` | 完成、同步成功、健康状态 |
| Warning | `#7a5900` / `#ffefc2` | `#f7bd48` / `#422f00` | 需检查、配额临近、非阻断风险 |
| Error | `--m3-error` / `--m3-error-container` | `--m3-error` / `--m3-error-container` | 失败、阻断、破坏性操作 |

状态色必须配合文字、图标或形状差异，不能只依赖颜色。成功和警告不得替代 Primary 作为普通主按钮色。

### 3.5 动态色与禁用规则

- 默认静态主题由种子色 `#6750a4` 生成；产品可以把种子色替换为品牌色，但必须重新计算成对角色并验证对比度。
- 组件只读取 `--color-*` 与 `--m3-*` 语义 token，不直接读取种子色或硬编码调色板。
- 大面积背景使用 surface 或 surface-container；primary 与 tertiary 只用于强调、图标和少量容器。
- 文本和背景必须达到 WCAG AA：普通文本 4.5:1，大号文本与图形 3:1。
- 错误态同时改变描边、文本与辅助说明；成功、警告不得只改变背景色。

## 4. 字体与排版

### 4.1 字体栈

```css
--font-sans:
  "Roboto Flex", "Roboto", "Noto Sans SC", "PingFang SC",
  "Microsoft YaHei", system-ui, -apple-system, sans-serif;
--font-display:
  "Roboto Flex", "Roboto", "Noto Sans SC", "PingFang SC",
  "Microsoft YaHei", system-ui, -apple-system, sans-serif;
--font-mono:
  "Roboto Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace;
```

资产不加载远程字体。若项目已接入 Roboto Flex，则优先使用可变字体；否则回退到系统无衬线。中文使用系统字体保证可读性，代码、快捷键和精确数字使用等宽字体。

### 4.2 完整字号阶梯

| 类别 | Token | 字号 / 行高 | 字重 | 典型用途 |
| --- | --- | --- | --- | --- |
| Display Large | `--text-display-lg` | 57 / 64 | 400 | 大型展示标题 |
| Display Medium | `--text-display-md` | 45 / 52 | 400 | 首屏主标题 |
| Display Small | `--text-display-sm` | 36 / 44 | 400 | 页面级大标题 |
| Headline Large | `--text-headline-lg` | 32 / 40 | 400 | 一级标题 |
| Headline Medium | `--text-headline-md` | 28 / 36 | 400 | 大型分区标题 |
| Headline Small | `--text-headline-sm` | 24 / 32 | 400 | 对话框标题 |
| Title Large | `--text-title-lg` | 22 / 28 | 400–500 | 面板主标题 |
| Title Medium | `--text-title-md` | 16 / 24 | 500 | 卡片和分组标题 |
| Title Small | `--text-title-sm` | 14 / 20 | 500 | Tab、紧凑标题 |
| Body Large | `--text-body-lg` | 16 / 24 | 400 | 输入值、大正文 |
| Body Medium | `--text-body-md` | 14 / 20 | 400 | 默认正文 |
| Body Small | `--text-body-sm` | 12 / 16 | 400 | 辅助文本 |
| Label Large | `--text-label-lg` | 14 / 20 | 500 | 按钮、导航标签 |
| Label Medium | `--text-label-md` | 12 / 16 | 500 | 小按钮、Tag、Badge |
| Label Small | `--text-label-sm` | 11 / 16 | 500 | 极小角标 |

### 4.3 排版规则

- 默认正文使用 14/20；长内容和大输入值使用 16/24。
- 按钮和导航标签使用 500 字重，不使用 700；大标题使用 400 字重，避免官僚化的全粗标题。
- 标题与正文保持 1–2 个层级的跳跃；不要用 18px、19px、21px 等阶梯外字号临时补丁。
- 表格数字、百分比、时间戳使用 `--font-numeric` 与 `tabular-nums`，右对齐的数字列保持稳定宽度。
- 中文与拉丁字符混排时不额外收紧正文；只有 Display Large 可使用 `-0.25px` 字距。
- 正文最大阅读宽度建议 60–80 个拉丁字符，长表单标签不超过两行。
- 行高使用 token 而不是 `normal`；按钮和输入框内部使用固定行高确保垂直居中。

## 5. 空间、圆角、阴影

### 5.1 间距刻度

Material 3 使用 4px 基础单元，并提供 2px、6px、10px、14px 等细步以适应图标与控件对齐：

```text
0   2   4   6   8   10  12  14  16  20  24  32  36  40  48  56  64  72 px
```

常用组合：

- 图标与文字：6–8px。
- 表单标签与输入：6px；输入与提示：6px。
- 卡片内边距：16px；紧凑列表项：12px 16px。
- 面板之间的垂直间隔：12–24px。
- 页面边距：移动端 16px，平板 24px，桌面 24–32px。
- 对话操作区上边距：24px，按钮间距 8px。

### 5.2 圆角阶梯

| 名称 | Token | 数值 | 用途 |
| --- | --- | --- | --- |
| Extra small | `--m3-shape-extra-small` | 4px | 输入框、菜单、Toast |
| Small | `--m3-shape-small` | 8px | Chip、Tag、Tooltip、搜索结果 |
| Medium | `--m3-shape-medium` | 12px | 面板、卡片 |
| Large | `--m3-shape-large` | 16px | 大卡片、分组容器 |
| Extra large | `--m3-shape-extra-large` | 28px | 对话框、底部抽屉 |
| Full | `--m3-shape-full` | 9999px | 按钮、Chip、头像、Rail 指示器、开关 |

形状表达层级：按钮和导航以胶囊或全圆角呈现；输入框使用 4px 保持可辨；卡片 12–16px；大面积浮层使用 28px。不要在同一视图里同时使用全圆角、尖角和多种随意圆角。

### 5.3 阴影与抬升

| Level | Token | 典型对象 |
| --- | --- | --- |
| 0 | `--m3-elevation-0` | 默认面板、卡片、静态区域 |
| 1 | `--m3-elevation-1` | Elevated 按钮悬停、轻抬升卡片 |
| 2 | `--m3-elevation-2` | 下拉菜单、Tooltip、Tonal 按钮悬停 |
| 3 | `--m3-elevation-3` | 对话框、抽屉、Toast |
| 4 | `--m3-elevation-4` | 需要强分隔的高层浮层 |
| 5 | `--m3-elevation-5` | 临时最高层，例如拖拽对象 |

M3 的 elevation 由两级阴影组成：一层 1px 边界阴影，一层扩散阴影。浅色与深色各自定义，避免深色主题直接复用浅色阴影造成“发白边缘”。

## 6. 动效与反馈

### 6.1 缓动

```css
--m3-ease-standard: cubic-bezier(0.2, 0, 0, 1);
--m3-ease-standard-accelerate: cubic-bezier(0.3, 0, 1, 1);
--m3-ease-standard-decelerate: cubic-bezier(0, 0, 0, 1);
--m3-ease-emphasized: cubic-bezier(0.2, 0, 0, 1);
--m3-ease-emphasized-accelerate: cubic-bezier(0.3, 0, 0.8, 0.15);
--m3-ease-emphasized-decelerate: cubic-bezier(0.05, 0.7, 0.1, 1);
```

- 颜色、边框、透明度等小状态变化使用 Standard。
- 菜单出现、对话框进入、底部抽屉滑入使用 Emphasized Decelerate。
- 退出使用 Emphasized Accelerate，并比进入更快。
- 进度、开关和选中指示使用 Emphasized 或 Standard。

### 6.2 时长

| 档位 | 时长 | 场景 |
| --- | --- | --- |
| Short 1–4 | 50 / 100 / 150 / 200ms | hover、pressed、图标颜色、小状态层 |
| Medium 1–4 | 250 / 300 / 350 / 400ms | 菜单、Tab、进度、按钮抬升 |
| Long 1–4 | 450 / 500 / 550 / 600ms | 对话框、展开面板 |
| Extra long 1–4 | 700 / 800 / 900 / 1000ms | 大型转场，谨慎使用 |

### 6.3 状态反馈

- 按钮悬停增加 8% 状态层；按下增加 12% 状态层。Filled 与 Elevated 在悬停时允许增加 Level 1 shadow。
- 输入框聚焦时描边变为 Primary 并增厚至 2px（通过 `box-shadow: inset` 实现），错误时改为 Error。
- 开关的 thumb 在按下时扩大并水平拉伸；状态改变后轨道变为 Primary。
- 加载使用 24px / 36px 环形 Spinner，或 4px 线性不确定进度条。
- 将 `prefers-reduced-motion: reduce` 视为一等状态：移除位移动画、循环动画和 shimmer，保留静态状态。

## 7. 图标

- 使用 24px 网格的 Lucide 线性图标子集，默认 `stroke-width: 1.75`，圆头圆角。
- 常见尺寸：18px（按钮、导航标签）、20px（输入前缀）、24px（标准图标）、28px（空状态次级）、32px（强调图标）。
- M3 圆形 FAB 或 IconButton 内图标居中；不要在同一行混用不同视觉粗细。
- 仅装饰图标设置 `aria-hidden="true"`；独立图标按钮必须有可读 `aria-label` 与 `title`。
- 图标颜色继承文字色；选中 Rail 项使用 `on-primary-container`，禁用项使用 disabled content。
- 图标与文字间距 6–8px；不要把图标当作唯一状态信号。

## 8. 布局与响应式

### 8.1 栅格与断点

| 断点 | 宽度 | 页面边距 | 典型布局 |
| --- | --- | --- | --- |
| Compact | `< 600px` | 16px | 单列、底部或紧凑导航、全宽抽屉 |
| Medium | `600–839px` | 24px | 2 列、Navigation rail、可并排卡片 |
| Expanded | `840–1199px` | 24px | 3 列、固定 Rail + 内容区 |
| Large | `>= 1200px` | 32px | 内容最大宽度约束 + 辅助面板 |

### 8.2 应用壳层

- Desktop / Expanded 使用 80px 折叠 NavigationRail；需要分组标签时可扩展为 256px 侧栏，但本资产默认只提供折叠 Rail。
- Content 区域最大宽度按内容类型控制在 840–1200px；表格与日志可占满，阅读正文限制到 60–80ch。
- 主操作固定在内容流中，不依赖悬浮 FAB；需要悬浮操作时使用 Primary 或 Primary container 的圆形按钮。
- Modal 在宽屏居中并限制宽度 360px / 640px；紧凑屏改为底部 Sheet 式对齐。
- Bottom Sheet 最大宽度 640px、最大高度 86vh；Side Sheet 宽度 400px 以内。

### 8.3 响应式规则

- 多列表单在 `< 720px` 折叠为单列；按钮组换行并保持 8px 间距。
- Tabs 与 SegmentedButton 允许横向滚动，不压缩文字到不可读。
- 文本截断仅用于单行导航与表格单元格，关键操作和错误信息必须可完整换行。
- 触控设备最小命中区为 48px；小按钮和 IconButton 周围必须保留透明可点击范围。

## 9. 主题化架构

### 9.1 主题切换

```html
<html>                  <!-- light -->
<html class="dark">     <!-- dark -->
```

主题切换只替换 token，不修改组件结构。`color-scheme` 跟随主题，确保原生表单控件、滚动条和系统 UI 一致。

### 9.2 Token 分层

1. **M3 角色层**：`--m3-primary`、`--m3-surface-container`、`--m3-outline` 等原始角色。
2. **语义别名层**：`--color-bg`、`--color-text`、`--color-border` 等跨系统通用名称。
3. **组件几何层**：`--ds-control-height`、`--m3-touch-target`、`--m3-rail-width`。
4. **动效与形状层**：`--m3-ease-*`、`--duration-*`、`--radius-*`、`--m3-elevation-*`。

### 9.3 自定义主题规则

- 品牌换肤必须成对替换 `primary/on-primary/primary-container/on-primary-container`，并验证所有组合对比度。
- 不直接覆盖 `.m3-btn` 的背景色；优先覆盖语义角色或增加局部 token 作用域。
- 领域主题可在容器上覆盖 `--color-surface` 等别名，但不得改变交互组件的状态模型。
- 高对比模式通过 `@media (prefers-contrast: more)` 增强描边与焦点宽度，不另起一套组件。
- 强制色模式保证边框、焦点和开关状态仍有系统色可见。

## 10. UI 元素速查

### 10.1 按钮与操作

| 类 / 组件 | 变体 | 高度 | 规则 |
| --- | --- | --- | --- |
| `.m3-btn--filled` | 默认主操作 | 40px | Primary 底、on-primary 字；每屏只保留一个最强调主操作 |
| `.m3-btn--tonal` | 次强调 | 40px | Secondary container 底；用于辅助但重要的操作 |
| `.m3-btn--elevated` | 抬升操作 | 40px | Low surface 底 + Level 1；适合与内容重叠的轻操作 |
| `.m3-btn--outlined` | 描边操作 | 40px | 透明底 + outline 边框；用于并列次要操作 |
| `.m3-btn--text` | 轻操作 | 40px | 无底无边；用于对话框取消、行内操作 |
| `.m3-btn--danger` | 破坏性操作 | 40px | Error 底 + on-error 字；必须配合确认流程 |
| `.m3-btn--sm` / `--lg` | 尺寸 | 32 / 56px | 紧凑工具栏 / 主视觉行动 |
| `.m3-icon-btn` | 图标按钮 | 40 / 48px | 必须有 `aria-label`；`aria-expanded` 随菜单状态更新 |
| `.m3-chip` | 筛选 / 选择 | 32px | 用 `aria-pressed` 表达选中；选中态使用 secondary container |

### 10.2 表单

| 元素 | 类名 | 规范 |
| --- | --- | --- |
| Field | `.m3-field` | 标签、控件、hint/error 为固定纵向顺序 |
| Input | `.m3-input` | 48px 高、4px 圆角、outline 描边；错误用 `aria-invalid="true"` |
| Textarea | `.m3-textarea` | 最小 112px，高度可调；不得自动压缩 |
| Select | `.m3-select-wrap` + `.m3-select` | 右侧 18px chevron；保留原生命中区 |
| Search | `.m3-search` | 48px 全圆角，surface-container-high；内部 input 无边框 |
| Checkbox | `.m3-checkbox` | 18px 方框 + 2px 圆角；checked 使用 Primary |
| Switch | `.m3-switch` | 52×32px；使用 `role="switch"` 与 `aria-checked` |

### 10.3 导航与组织

| 元素 | 类名 | 规范 |
| --- | --- | --- |
| Tabs | `.m3-tabs` / `.m3-tab` | 48px 高、3px Primary 指示条；支持左右方向键 |
| Navigation rail | `.m3-rail` | 80px 宽，56×32px 胶囊指示器；`aria-current="page"` |
| Segmented button | `.m3-segmented` | 胶囊外框、分段分隔；单选语义使用 `role="radio"` |
| Panel | `.m3-panel` | Surface container 底、12px 圆角、16px 内边距 |
| Tag | `.m3-tag` | 24px 高、8px 圆角，语义色成对使用 |
| Avatar | `.m3-avatar` | 圆形，32 / 40 / 56px |

### 10.4 反馈与浮层

| 元素 | 类名 | 规范 |
| --- | --- | --- |
| Banner | `.m3-banner` | 内联状态；info / success / warn / error 必须带文字 |
| Progress | `.m3-progress` | 4px 轨道；可确定或不确定 |
| Skeleton | `.m3-skel` | 仅占位，不包含真实文本；独立时 `aria-hidden` |
| Spinner | `.m3-spinner` | 24 / 36px；必须提供可读状态标签 |
| Tooltip | `.m3-tooltip` | 反相表面、4px 圆角；补充而非替代可访问名称 |
| Dropdown | `.m3-dropdown` | Level 2 浮层、4px 圆角；支持方向键与 Escape |
| Modal | `.m3-modal` | 360 / 640px、28px 圆角、Level 3；焦点循环 |
| Sheet | `.m3-sheet` | Bottom / Right 两种；有手柄和明确关闭路径 |
| Toast | `.m3-toast` | 反相表面或语义软底；自动消失前保留可读时间 |

## 11. 组件规范

### 11.1 通用 API 约定

- 所有组件使用函数组件；表单组件通过 `forwardRef` 暴露 DOM ref。
- 变体使用 `variant` 与 `size` 枚举，传递类名而不是接收任意样式对象。
- 原生语义属性透传：`disabled`、`aria-*`、`onClick`、`name`、`required` 等由组件透传到底层元素。
- 每个组件只支持 `className` 扩展，不接收 `style` 作为主要主题入口。
- 组件不得依赖具体路由、全局 store 或特定业务模型。

### 11.2 交互组件

| 组件 | 关键行为 | 键盘与焦点 |
| --- | --- | --- |
| `Button` | 默认 `type="button"`，避免误提交 | Enter / Space；disabled 移除命中 |
| `IconButton` | 必须有 `label`，自动设置 `aria-label` 与 `title` | Enter / Space；展开状态同步 `aria-expanded` |
| `Chip` | 用 `aria-pressed` 表达切换 | Enter / Space；选中态不只靠颜色 |
| `Switch` | 受控 `checked` + `onCheckedChange` | Enter / Space 切换，`aria-checked` 同步 |
| `Checkbox` | 包装原生 checkbox | Space 切换，标签点击可聚焦 |
| `Tabs` | 受控 `value`，箭头键循环切换 | ArrowLeft/Right、Home/End；roving tabindex |
| `SegmentedButton` | `role="radiogroup"`，箭头键切换 | 仅选中项 `tabIndex=0`，方向键循环 |
| `NavigationRail` | 受控 `value`，选中项 `aria-current="page"` | 每项保持可聚焦按钮 |

### 11.3 浮层组件

- `Modal`、`ConfirmDialog`、`Sheet` 使用 Portal 渲染到 `document.body`，避免被父级 `overflow` 裁剪。
- 打开时记录原焦点并聚焦第一个可操作元素；关闭时恢复原焦点。
- Tab 焦点必须循环在浮层内部；Escape 请求关闭；点击遮罩等同于取消。
- ConfirmDialog 默认将初始焦点放在取消按钮，防止误删。
- Dropdown 打开后聚焦首个可用菜单项；方向键、Home/End 移动；Escape 创建关闭并返回 trigger。
- Tooltip 只负责视觉补充；搜索、图标按钮等必须有自己的可访问名称。

### 11.4 复合组件

- `Field` 负责 label、hint/error 与 `id` 关联；输入组件本身不重复渲染标签。
- `Banner` 的 error 使用 `role="alert"`，其余使用 `role="status"`。
- `EmptyState` 保留可选图标、标题、描述和单个主操作，不堆叠多个 CTA。
- `Panel` 标题用语义标题元素；meta 仅作辅助时间或计数。
- `Toaster` 使用 `role="status"` + `aria-live="polite"`，错误提示可加重但避免连续打断。

## 12. 可访问性

### 12.1 键盘与焦点

- 所有可交互元素可通过 Tab 到达，或通过复合组件内部的 roving tabindex 到达。
- 焦点指示器为 3px Primary 外轮廓 + 2–3px offset；深色主题同样清晰。
- 不使用 `outline: none` 而不提供替代焦点样式。
- 禁用的控件不进入 Tab 顺序，但保留在 DOM 中以便屏幕阅读器理解上下文。
- 模态和抽屉必须限制焦点，关闭后返回触发元素。

### 12.2 静态随机检查

- 对比度：正文与背景至少 4.5:1；大号文字、图标、描边控件至少 3:1。
- 状态不能只靠颜色：选中、错误、禁用和成功需要文字、图标、边框或形状配合。
- 触控目标：粗指针环境达到 48px；相邻目标之间至少 8px 间距。
- 图标按钮必须有可读名称；纯装饰图标标记 `aria-hidden="true"`。
- 表单错误使用 `aria-invalid` 与 `aria-describedby` 关联，并在错误出现时使用 `role="alert"`。
- 动画遵循 `prefers-reduced-motion`；透明度、焦点和边框不应完全依赖动画呈现。
- 高对比模式和强制色模式下，控件边界、焦点和开关状态仍然可见。

### 12.3 屏幕阅读器

- 组件不隐藏真实文本；视觉上的 `m3-sr-only` 仅用于辅助标签。
- 图标与文字同时存在时，图标设为装饰，避免重复朗读。
- 动态 Toast 使用 live region；错误 Banner 使用 alert；不要把整页内容包进 live region。
- `Tabs` 使用 `role="tablist"` / `role="tab"`；`SegmentedButton` 使用 `radiogroup`；`Switch` 使用 `role="switch"`。
- 旋转、展开、当前页等状态通过 ARIA 属性表达，不只依赖 CSS 类名。

## 13. 复用指南

### 13.1 CSS 接入

按固定顺序加载：

```html
<link rel="stylesheet" href="tokens/tokens.css" />
<link rel="stylesheet" href="ui/base.css" />
<link rel="stylesheet" href="ui/elements.css" />
```

不要跳过 `base.css`，否则焦点、排版、表单字体和 reduced-motion 规则不会生效。第三方 CSS 应放在本资产之前加载，避免覆盖 M3 语义。

### 13.2 Tailwind 接入

```css
@import "./tokens/tokens.css";
@import "./tokens/tailwind.css";
```

Tailwind 类用于布局与间距，复杂组件仍优先使用 `.m3-*` 语义类。不要在模板里用 `bg-[#6750a4]` 写死角色色。

### 13.3 React 接入

```tsx
import { Button, Field, Input, Switch } from './components/react'

export function Preferences() {
  return (
    <div className="m3-stack">
      <Field label="显示名称" htmlFor="display-name">
        <Input id="display-name" placeholder="输入名称" />
      </Field>
      <Button variant="filled">保存</Button>
    </div>
  )
}
```

组件目录不依赖本项目的路径别名；复制到新项目时保持相对导入和 `icons/icon-nodes` 的位置即可。需要服务端渲染时，Portal 组件只在 `open` 且存在 `document` 时渲染。

### 13.4 主题覆盖

在一个容器内覆盖 token：

```css
.brand-scope {
  --m3-primary: #0b57d0;
  --m3-on-primary: #ffffff;
  --m3-primary-container: #d3e3fd;
  --m3-on-primary-container: #041e49;
}
```

覆盖必须成对进行，并在浅色、深色和高对比模式下重新验证。不要只覆盖 `--color-primary` 而保留旧的 `--m3-primary`，否则组件之间会出现不一致。

### 13.5 不建议的用法

- 不引入源站页面 CSS 或业务模块 CSS。
- 不为单个页面复制一份按钮样式。
- 不将面板全部替换成浮层阴影；M3 的层级优先依赖 surface container 与空间。
- 不使用 10px 以下正文、44px 以下正文控件或全屏纯 Primary 背景。
- 不把动态色算法写进组件内部；组件只消费最终角色值。

## 14. 资产索引

| 路径 | 内容 | 更新约定 |
| --- | --- | --- |
| `tokens/tokens.css` | 浅色 / 深色 M3 color roles、状态层、形状、排版、间距、阴影、动效 | 角色变更同步更新 `tokens.json` 与 `tailwind.css` |
| `tokens/tokens.json` | 平台无关 token 镜像与元数据 | 保持 JSON 可解析，新增角色需保留成对关系 |
| `tokens/tailwind.css` | Tailwind v4 `@theme inline` 映射 | 仅映射已有 token，不新增独立值 |
| `ui/base.css` | Reset、排版默认、焦点、工具类、reduced-motion | 不放入业务布局和页面专属选择器 |
| `ui/elements.css` | 全部 `.m3-*` 元素与组件状态 | 新增组件必须补齐 hover / focus / disabled / coarse pointer |
| `ui/preview.html` | 自包含设计系统预览 | 不引入远程 CDN；主题切换和交互需 0 console error |
| `components/README.md` | React 组件 API、组合方式和可访问性说明 | 与 `components/react/index.ts` 导出保持同步 |
| `components/react/` | 28 个零业务依赖组件 | 组件只消费语义类与 props，默认 `type="button"` |
| `icons/svg/` | 107 个 Lucide SVG 子集 | 由 `fetch_icons.mjs` 生成，24px viewBox |
| `icons/icon-nodes.ts` | React `Icon` 组件使用的节点数据 | 与 manifest、svg 三处名称一致 |
| `icons/manifest.json` | 图标名称、标签、数量与来源元数据 | `$meta.count` 必须等于图标数 |
| `icons/LICENSE-lucide.txt` | Lucide ISC 许可 | 保持原样随资产分发 |
| `design.md` | 本规范 | 修改 token 或组件行为时同步更新对应章节 |
| `README.md` | 快速开始、目录与验证命令 | 仅保留入口说明，不复制完整规范 |
| `ui/preview.html` | 视觉与交互验收入口 | 发布前用 Playwright 验证明暗切换、浮层与 107 图标 |

维护规则：

1. 任何新 token 先确认是否能映射到已有 M3 角色；无法映射时记录为扩展语义并同时定义明暗值。
2. 新增组件先补组件规范、CSS 状态与 React API，再更新预览与 README。
3. 发布前运行 `node ../skills/design-asset-distillation/scripts/validate.mjs . --prefix m3 --strict`。
4. 视觉验收覆盖浅色 / 深色、桌面 / 移动、键盘焦点、禁用和错误态；结构验收覆盖 JSON、CSS、SVG 与导出。
5. 资产中不得出现登录态、截图证据、源站业务路由或页面级 CSS。
