# Apple HIG 设计语言规范

> 版本 1.0.0 · 将原生平台材质、清晰层级与触控优先沉淀为可跨项目复用的 Web 设计系统。

## 1. 设计定位

Apple Human Interface Guidelines 所代表的界面语言强调**内容优先、层级清楚、触控自然、材质克制**。它不依靠密集的装饰线框，而是用精细的字号阶梯、半透明材质、系统色、连续圆角和明确的内容分组建立秩序。用户应该先感知内容与任务，再注意到控件；控件颜色和状态必须与平台语义一致。

它适合：

- 移动优先、同时兼容平板与桌面 Web 的产品界面。
- 设置页、内容浏览、阅读器、媒体库、工作台、侧栏 + 工具栏应用壳。
- 需要分组表单、列表、Segmented Control、Toolbar、Sidebar 与浮层的场景。
- 需要深色外观、材质层级、半透明导航层和清晰触控目标的产品。

它不适合：

- 信息密度极高、必须在一屏容纳大量筛选器与表头的企业控制台。
- 强调强几何网格、锐利直角和工业感的品牌页面。
- 希望所有区域都用实色高对比边框分隔的界面。

本资产是依据 Apple HIG 规范整理的 **Web 参考映射**，不是 Apple 官方 Web token 包，也不包含 Apple 私有字体文件或平台 API。所有 token、组件和 CSS 都经过去业务化处理，可用于任意 Web 项目。

## 2. 设计原则

1. **内容先于界面。** 让文字、媒体与任务成为视觉主体；工具栏、侧栏和材质只做导航与组织，不与内容争夺注意力。
2. **用途决定材质。** 导航层和控件层可以使用 regular / clear 玻璃与薄材质；正文、表格和长阅读内容使用实色表面，避免透明度伤害阅读。
3. **触控优先，精确输入不退化。** 默认触控目标不小于 44×44px；桌面端保持紧凑节奏，但不把命中区缩小到无法触达。
4. **色彩表达系统语义。** System Blue 用于主要操作与链接，System Red 只用于破坏性操作与错误，System Green 用于成功与开启状态；颜色必须配合文字、图标或位置。
5. **层级连续，动效克制。** 圆角、间距、透明度与转场保持连续一致；动效用于说明状态来源与去向，不用于装饰性炫技。

## 3. 色彩系统

### 3.1 系统色 Web 参考映射

以下数值是 HIG System Colors 在浅色与深色外观下的常用 Web 参考值。使用语义 token，不要直接复制十六进制值到组件中。

| 名称 | Token | 浅色 | 深色 | 典型用途 |
| --- | --- | --- | --- | --- |
| System Blue | `--hig-system-blue` | `#007aff` | `#0a84ff` | 主要操作、链接、焦点、选中 |
| System Green | `--hig-system-green` | `#34c759` | `#30d158` | 成功、开启、完成 |
| System Indigo | `--hig-system-indigo` | `#5856d6` | `#5e5ce6` | 次级强调与标签 |
| System Orange | `--hig-system-orange` | `#ff9500` | `#ff9f0a` | 警告与非阻断提醒 |
| System Pink | `--hig-system-pink` | `#ff2d55` | `#ff375f` | 情绪或内容分类 |
| System Purple | `--hig-system-purple` | `#af52de` | `#bf5af2` | 内容分类与可视化 |
| System Red | `--hig-system-red` | `#ff3b30` | `#ff453a` | 破坏性操作、错误、录制中 |
| System Teal | `--hig-system-teal` | `#30b0c7` | `#40cbe0` | 辅助分类 |
| System Yellow | `--hig-system-yellow` | `#ffcc00` | `#ffd60a` | 高亮、注意但不阻断 |
| System Gray | `--hig-system-gray` | `#8e8e93` | `#8e8e93` | 中性图标与元信息 |

### 3.2 层级标签与可访问性映射

Apple 的 `label` 不是单一颜色，而是四级层级：

| HIG 语义 | Token | 浅色参考 | 深色参考 | 用途 |
| --- | --- | --- | --- | --- |
| Label | `--hig-label` | `#000000` | `#ffffff` | 主标题、正文、控件标签 |
| Secondary Label | `--hig-label-secondary` | `rgba(60,60,67,.6)` | `rgba(235,235,245,.6)` | 次级说明、分组标题 |
| Tertiary Label | `--hig-label-tertiary` | `rgba(60,60,67,.3)` | `rgba(235,235,245,.3)` | 占位、禁用、背景信息 |
| Quaternary Label | `--hig-label-quaternary` | `rgba(60,60,67,.18)` | `rgba(235,235,245,.18)` | 仅装饰或极弱辅助 |

为满足 Web 文本对比度，语义别名 `--color-text-secondary` 使用更稳的 `#636366` / `#aeaeb2`，而不是直接把 60% 透明标签用于长正文。`tertiary` 与 `quaternary` 不应用于关键任务信息或小号正文。

### 3.3 背景、分组与填充

| 角色 | Token | 浅色 | 深色 | 用途 |
| --- | --- | --- | --- | --- |
| Primary background | `--hig-background-primary` | `#ffffff` | `#000000` | 基础页面与模态实底 |
| Secondary background | `--hig-background-secondary` | `#f2f2f7` | `#1c1c1e` | 分组背景、输入区域 |
| Tertiary background | `--hig-background-tertiary` | `#ffffff` | `#2c2c2e` | 嵌套容器 |
| Grouped primary | `--hig-grouped-primary` | `#f2f2f7` | `#000000` | 页面底色 `--color-bg` |
| Grouped secondary | `--hig-grouped-secondary` | `#ffffff` | `#1c1c1e` | 卡片与分组面 `--color-surface` |
| Fill primary | `--hig-fill-primary` | `rgba(120,120,128,.2)` | `rgba(120,120,128,.36)` | 控件底、开关轨道 |
| Fill secondary | `--hig-fill-secondary` | `rgba(120,120,128,.16)` | `rgba(120,120,128,.32)` | 次级控件、头像 |
| Fill tertiary | `--hig-fill-tertiary` | `rgba(118,118,128,.12)` | `rgba(118,118,128,.24)` | 搜索框、分段轨道 |
| Fill quaternary | `--hig-fill-quaternary` | `rgba(116,116,128,.08)` | `rgba(116,116,128,.18)` | 轻量输入底、悬停 |
| Separator | `--hig-separator` | `rgba(60,60,67,.29)` | `rgba(84,84,88,.6)` | 非不透明分隔线 |
| Opaque separator | `--hig-separator-opaque` | `#c6c6c8` | `#38383a` | 需要稳定对比的边界 |

### 3.4 使用限制

- System Blue 是默认交互色；不要把大面积背景染成蓝色。
- System Red 不用于普通强调；破坏性按钮和错误文案使用 `--color-error-*`。
- 浅色和深色必须使用同一语义键；页面不能为深色主题复制一套组件样式。
- 视觉层级优先通过背景分组、间距、字重与标签层级实现，而不是添加更多边框。
- 任何纯色状态都必须同时提供文本、图标或形状辅助；普通文本对比度至少 4.5:1。

## 4. 字体与排版

### 4.1 字体栈

```css
--font-sans:
  -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
  "Helvetica Neue", "Noto Sans SC", "PingFang SC", Arial, sans-serif;
--font-display:
  -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text",
  "Helvetica Neue", "Noto Sans SC", "PingFang SC", Arial, sans-serif;
--font-serif: "New York", ui-serif, Georgia, "Songti SC", serif;
--font-mono: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace;
```

系统字体通过本地回退解析，不嵌入、不下载。Apple 平台优先解析 SF Pro / SF Pro Display / SF Mono；其它平台使用相邻系统字体，保持自然字形和中文混排。编辑性长文可使用 `--font-serif`，但界面控件不混用衬线字体。

### 4.2 iOS 字号层级（Large 默认）

| 样式 | Token | 字号 / 行高 | 字重 | 用途 |
| --- | --- | --- | --- | --- |
| Large Title | `--text-ios-large-title` | 34 / 41 | 400–700 | 大页面标题 |
| Title 1 | `--text-ios-title-1` | 28 / 34 | 400–700 | 页面主标题 |
| Title 2 | `--text-ios-title-2` | 22 / 28 | 400–600 | 分区标题 |
| Title 3 | `--text-ios-title-3` | 20 / 25 | 400–600 | 卡片标题 |
| Headline | `--text-ios-headline` | 17 / 22 | 600 | 强调正文与对话框标题 |
| Body | `--text-ios-body` | 17 / 22 | 400 | 默认正文、输入值 |
| Callout | `--text-ios-callout` | 16 / 21 | 400 | 辅助操作与强调文本 |
| Subheadline | `--text-ios-subheadline` | 15 / 20 | 400–600 | Web 通用正文与按钮 |
| Footnote | `--text-ios-footnote` | 13 / 18 | 400–600 | 说明、字段标签、侧栏项 |
| Caption 1 | `--text-ios-caption-1` | 12 / 16 | 400 | 元信息、标签 |
| Caption 2 | `--text-ios-caption-2` | 11 / 13 | 400–500 | 最小角标，不用于正文 |

### 4.3 macOS 字号层级

| 样式 | Token | 字号 / 行高 | 字重 | 用途 |
| --- | --- | --- | --- | --- |
| Large Title | `--text-mac-large-title` | 26 / 32 | 400–700 | 桌面大标题 |
| Title 1 | `--text-mac-title-1` | 22 / 26 | 400–700 | 窗口标题 |
| Title 2 | `--text-mac-title-2` | 17 / 22 | 400–600 | 面板标题 |
| Title 3 | `--text-mac-title-3` | 15 / 20 | 400–600 | 小节标题 |
| Headline | `--text-mac-headline` | 13 / 16 | 700 | 强强调 |
| Body | `--text-mac-body` | 13 / 16 | 400 | 桌面密集正文 |
| Callout | `--text-mac-callout` | 12 / 15 | 400 | 次级控件 |
| Subheadline | `--text-mac-subheadline` | 11 / 14 | 400–600 | 轻量辅助 |
| Footnote | `--text-mac-footnote` | 10 / 13 | 400 | 角标与说明 |

### 4.4 排版规则

- iOS 最小正文为 17pt、最小可读信息为 11pt；Web 复用默认以 15/20 为正文基准，兼顾桌面密度。
- macOS 默认 13pt，可用于高密度面板；不要把 macOS 的 10–11pt 直接用于长正文。
- 标题使用负字距：Large Title `-0.02em`、Title `-0.01em`；正文保持 `0`。
- 按钮、标签和导航文字使用 500–600 字重；不要把普通正文全部加粗。
- 数字、时间、百分比使用 `--font-numeric` 和等宽数字；表格数字右对齐。
- 长正文最大宽度 60–75 个拉丁字符；不要把正文拉满 1440px 容器。
- 动态字体场景应优先使用相对单位扩展；本资产提供静态像素阶梯，项目可替换为 `rem` 等价映射。

## 5. 空间、圆角、阴影

### 5.1 间距刻度

采用 4pt 基础栅格：

```text
0   2   4   6   8   10  12  14  16  20  24  28  32  40  48  56  64 px
```

常用组合：

- 图标与文字：6–8px。
- 表单标签与控件：6px；控件与错误提示：6px。
- 卡片内边距：16px；列表行水平内边距：14–16px。
- 分组之间：20–24px；同组卡片之间：12–16px。
- 页面边距：紧凑 16px，常规 24px，桌面 32px。
- 模态内容内边距：20px；确认框操作行高 48px。

### 5.2 圆角阶梯

| 名称 | Token | 数值 | 用途 |
| --- | --- | --- | --- |
| Small | `--hig-radius-small` | 6px | 标签、菜单项、输入内部元素 |
| Medium | `--hig-radius-medium` | 10px | 输入框、搜索框、小卡片 |
| Large | `--hig-radius-large` | 12px | 通知、Banner、分组卡片 |
| Extra large | `--hig-radius-xlarge` | 20px | 模态窗口、确认框 |
| Continuous | `--hig-radius-continuous` | 26px | 大面板、沉浸式浮层 |
| Full | `--radius-full` | 9999px | 按钮、Chip、头像、开关 |

圆角应体现对象大小：小控件 6–10px，卡片 12–16px，对话框 20px，大浮层可达 26px。不要使用 2–3px 的锐利工业圆角，也不要让每个容器都变成全圆角胶囊。

### 5.3 阴影与层级

| 层级 | Token | 典型对象 |
| --- | --- | --- |
| 1 | `--hig-shadow-1` | 卡片、分段控件选中项 |
| 2 | `--hig-shadow-2` | Tooltip、Toast、轻浮层 |
| 3 | `--hig-shadow-3` | 菜单、Popover、材质面板 |
| 4 | `--hig-shadow-4` | Modal、确认框、最高层浮层 |

Apple 风格通常通过材质、背景分组与留白建立层级，阴影只用于让浮层从背景中分离。阴影应柔和且范围大，不使用硬边投影；深色模式下阴影更深，同时配合边框维持边界。

## 6. 动效与反馈

### 6.1 缓动与时长

```css
--hig-ease-standard: cubic-bezier(0.25, 0.1, 0.25, 1);
--hig-ease-decelerate: cubic-bezier(0.2, 0.8, 0.2, 1);
--hig-ease-accelerate: cubic-bezier(0.4, 0, 1, 1);
--hig-ease-spring: cubic-bezier(0.34, 1.36, 0.64, 1);
```

- 状态颜色与透明度变化：100–150ms。
- 按钮按下反馈、Chip 切换：150–200ms。
- 开关 thumb、Modal 进入、菜单出现：200–300ms。
- Spring 只用于小尺寸物理反馈（开关、复选框、轻按压），不用于大范围位移。
- 退出动画使用 accelerate，通常比进入更快。

### 6.2 反馈规则

- Button 按下略微缩放至 `0.985`；触控反馈必须伴随背景或透明度变化，不能只靠缩放。
- IconButton 悬停使用 tertiary fill，按下使用 secondary fill；不是所有图标按钮都默认带边框。
- Switch 开启时轨道变为 System Green，thumb 使用弹簧位移；按下瞬间 thumb 可短暂变宽。
- Segmented Control 选中段使用实底表面与柔和投影；切换时不要突然改变整个控件宽度。
- Modal、菜单和 Toast 从各自锚点方向进入；不旋转、不弹跳。
- 在 `prefers-reduced-motion: reduce` 下关闭位移、缩放和循环动画，保留静态状态与即时切换。

## 7. 图标

- 本资产使用 24px 网格的 Lucide 线性图标子集，默认 `stroke-width: 1.75`，尺寸映射为 13 / 17 / 20 / 26px。
- 工具栏图标常用 17–20px；侧栏图标 18px；卡片内小操作 13–14px；空状态 26–28px。
- 图标默认继承文字颜色。Sidebar 图标保持 System Blue，选中行使用文字与背景共同强调。
- 独立 IconButton 必须有 `aria-label` 与 `title`；纯装饰图标 `aria-hidden="true"`。
- 图标与文字同时出现时，图标是装饰，不重复提供可访问名称。
- 避免在同一工具栏混用线框、实心、双色图标；本资产仅提供线性方向，必要时可替换为 SF Symbols 的等价图标集。

## 8. 布局与响应式

### 8.1 应用壳层

- 桌面端可使用 248px Sidebar + 52px Toolbar + 主内容区；Sidebar 采用 regular 材质并保留分隔线。
- 移动端保留内容优先级：收起侧栏，将主要导航移到 44px 触控目标组成的底部栏或抽屉。
- Toolbar 控件沿水平方向排列，支持方向键（Roving focus）与横向溢出滚动；不要把 Toolbar 换成多层按钮墙。
- 内容区最大宽度根据任务控制在 840–1200px；长正文 60–75ch；表格可占满并横向滚动。
- 模态默认 360px、宽版 640px；紧凑屏使用全宽底部对齐并保留 16px 边距。

### 8.2 断点

| 断点 | 宽度 | 布局建议 |
| --- | --- | --- |
| Compact | `< 600px` | 单列、隐藏 Sidebar、全宽控件、底部模态 |
| Medium | `600–899px` | 2 列、可折叠 Sidebar、工具栏保留核心动作 |
| Expanded | `900–1199px` | Sidebar + 内容双栏、Segmented Control 与表格完整显示 |
| Large | `>= 1200px` | 主内容 + 可选辅助面板，最大宽度约束 |

### 8.3 触控与指针

- 触控目标最小 44×44px；小按钮（32px）必须通过透明 padding 或外层容器扩展命中区。
- 细指针桌面环境可使用 28px Mini、32px Small 按钮，但正文输入仍不低于 36–44px。
- 相邻触控目标之间至少 8px 间距；菜单项在粗指针环境提升到 44px 行高。
- 输入框在 iOS 使用 17px 字号以减少自动缩放；本资产输入控件默认 17px。

## 9. 主题化架构

### 9.1 外观切换

```html
<html>                  <!-- light -->
<html class="dark">     <!-- dark -->
```

`color-scheme` 跟随主题。切换外观只替换 token，不改变结构、布局或组件类名。

### 9.2 材质层级

| 材质 | Token | 用途 | 禁止场景 |
| --- | --- | --- | --- |
| Ultra Thin | `--hig-material-ultrathin` | 极轻的覆盖层、沉浸式控制 | 正文长阅读、复杂表格 |
| Thin | `--hig-material-thin` | 临时控制层、过渡态面板 | 高信息密度内容 |
| Regular | `--hig-material-regular` | Sidebar、Toolbar、导航 chrome | 需要最高可读性的正文 |
| Thick | `--hig-material-thick` | 菜单、Popover、Alert、Toast | 大面积主内容底 |
| Liquid Glass Regular | `--hig-glass-regular` | 导航、浮动控制、工具栏 | 内容卡片与正文面板 |
| Liquid Glass Clear | `--hig-glass-clear` | 覆盖在明亮媒体上的控制层 | 纯文字内容、复杂表单 |

### 9.3 Liquid Glass 使用规则

- Liquid Glass 分为 `regular` 与 `clear`。`regular` 提供更稳的可读性，是默认选择；`clear` 只在需要强调底层内容且前景控件清晰可辨时使用。
- 仅用于控制与导航层，不用于内容层。不要给正文卡片、表格、长文本容器加玻璃材质。
- `clear` 覆盖明亮背景时必须增加约 35% 的暗化遮罩（本资产用 `--hig-glass-clear-darken` 内阴影映射），确保文字与图标可读。
- 不要在 `ultraThin` 或 `thin` 上使用 `quaternary` vibrancy 文本；材质越薄，文字层级越少。
- 提供 `@media (prefers-reduced-transparency: reduce)` 降级：移除 backdrop blur，改用实色 surface。

### 9.4 Token 分层

1. HIG 原始层：System Colors、label/fill/separator、materials。
2. 语义别名层：`--color-bg`、`--color-text`、`--color-border`、`--color-primary`。
3. 几何层：`--hig-control-*`、`--hig-touch-target`、`--hig-sidebar-width`、`--hig-toolbar-height`。
4. 动效层：`--hig-ease-*`、`--duration-*`、`--hig-shadow-*`。

## 10. UI 元素速查

### 10.1 按钮与操作

| 元素 | 类名 | 高度 | 规则 |
| --- | --- | --- | --- |
| Primary button | `.hig-btn--primary` | 44px | System Blue 底 + 白字；默认主操作 |
| Secondary button | `.hig-btn--secondary` | 44px | Fill tertiary 底 + 细描边；与主操作并列 |
| Plain button | `.hig-btn--plain` | 44px | 透明底 + 蓝字；工具栏、行内、取消 |
| Destructive | `.hig-btn--destructive` | 44px | System Red 底 + 白字；必须确认 |
| Small / Large | `--sm` / `--lg` | 32 / 52px | 紧凑工具栏 / 触控主操作 |
| IconButton | `.hig-icon-btn` | 44 / 52px | 圆形，必须有可读 label |
| Chip | `.hig-chip` | 32px | 圆角胶囊，`aria-pressed` 表示选中 |
| Tag | `.hig-tag` | 22px | 小号分组与状态；语义色成对使用 |

### 10.2 表单

| 元素 | 类名 | 规范 |
| --- | --- | --- |
| Field | `.hig-field` | 13px semibold 标签 + 控件 + 13px hint/error |
| Input | `.hig-input` | 44px 高、10px 圆角、17px 输入文字 |
| Textarea | `.hig-textarea` | 最小 112px，可垂直调整 |
| Select | `.hig-select-wrap` + `.hig-select` | 右侧 chevron，保留原生命中区 |
| Search | `.hig-search` | 44px 高、fill tertiary，focus-within 提升对比 |
| Checkbox | `.hig-checkbox` | 22px 方框、6px 圆角；选中为 System Blue |
| Switch | `.hig-switch` | 51×31px，开启为 System Green |

### 10.3 导航与容器

| 元素 | 类名 | 规范 |
| --- | --- | --- |
| Segmented Control | `.hig-segmented` | 32px 轨道、2px 内边距、选中段浮起；radiogroup 语义 |
| Sidebar | `.hig-sidebar` | 248px、regular 材质、分组标题、36px 行高 |
| Toolbar | `.hig-toolbar` | 52px、regular 材质、底部分隔线、横向滚动 |
| Tabs | `.hig-tabs` | 44px、2px 蓝色底边指示、roving tabindex |
| Panel | `.hig-panel` | 12px 圆角、surface 底、轻柔阴影；quiet 去除阴影 |
| Popover | `.hig-popover` | thick 材质、12px 圆角、Shadow 3 |
| Table | `.hig-table-wrap` | 分组表面、胶囊圆角容器、行悬停浅填充 |

### 10.4 反馈与浮层

| 元素 | 类名 | 规范 |
| --- | --- | --- |
| Banner | `.hig-banner` | 12px 圆角、语义软底；error 使用 alert |
| Progress | `.hig-progress` | 4px 轨道，主色填充；可确定/不确定 |
| Skeleton | `.hig-skel` | 柔和 fill 底与轻微 shimmer；独立时 aria-hidden |
| Spinner | `.hig-spinner` | 22 / 32px，必须提供状态标签 |
| Tooltip | `.hig-tooltip` | thick 材质小标签；仅补充视觉 |
| Dropdown | `.hig-dropdown` | thick 菜单、12px 圆角、Shadow 3；方向键与 Escape |
| Modal | `.hig-modal` | 360 / 640px、20px 圆角、焦点循环 |
| Confirm dialog | `.hig-confirm` | 300px Alert 风格、两列操作与顶部细分隔线 |
| Toast | `.hig-toast` | 通知条风格、thick 材质、左侧 3px 状态线 |

## 11. 组件规范

### 11.1 通用约束

- 所有组件是零业务依赖函数组件，只接收 props、透传原生属性和 `className`。
- 不依赖路由、全局 store、特定数据模型或平台私有 API。
- 默认 `type="button"`，防止在表单中误提交。
- 图标按钮必须提供 `label`，由组件映射为 `aria-label`、`title` 与 `data-label`。
- 表单组件通过 `forwardRef` 暴露底层 DOM ref。

### 11.2 交互与导航

| 组件 | 行为 | 键盘与 ARIA |
| --- | --- | --- |
| `Button` | `primary / secondary / plain / destructive` | Enter / Space；disabled 不可触发 |
| `IconButton` | `label`、`large` | `aria-label` + tooltip；`aria-expanded` 随状态 |
| `Chip` | 受控 `pressed` | `aria-pressed`；选中态蓝底白字 |
| `Switch` | 受控 `checked` + `onCheckedChange` | `role="switch"`、`aria-checked`；Space / Enter |
| `SegmentedControl` | 单选分段，`role="radiogroup"` | 仅选中项 `tabIndex=0`；方向键、Home/End 循环 |
| `Sidebar` | 分组导航，受控 `value` | 当前项 `aria-current="page"`；保持每项可聚焦 |
| `Toolbar` | 横向工具条 | `role="toolbar"`；ArrowLeft/Right、Home/End 移动焦点 |
| `Tabs` | 受控值切换 | `role="tablist"/"tab"`；方向键与 roving tabindex |

### 11.3 表单

- `Field` 负责 label、hint/error 与 `htmlFor`，输入组件不重复渲染标签。
- `Input`、`Textarea`、`Select` 用 `invalid` 映射 `aria-invalid="true"`。
- `SearchField` 使用 `sr-only` label，保持可见占位提示但不丢失可访问名称。
- `Checkbox` 包装原生 checkbox，支持表单提交与 ref；标签文本可点击。
- 错误信息在 `Field` 中使用 `role="alert"`；错误描边和文案同时出现。

### 11.4 浮层

- `Modal`、`ConfirmDialog` 使用 Portal；打开时保存原焦点，聚焦首个可操作元素，关闭时恢复。
- Tab 键焦点在对话框内循环；Escape 与遮罩点击请求关闭。
- `ConfirmDialog` 初始焦点位于取消按钮；破坏性操作在确认按钮上使用 System Red，而不是把整个警示框染红。
- `Dropdown` 打开后聚焦第一个可用菜单项；ArrowUp/Down、Home/End、Escape、外部点击都必须可用。
- `Tooltip` 只负责视觉补充；触发器必须有自身可访问名称。

### 11.5 内容与反馈

- `Panel` 用于分组内容，不嵌套多层阴影；同一组卡片使用同一种表面。
- `Banner` 的 error 使用 `role="alert"`，其余使用 `role="status"`；信息不可只靠色块。
- `EmptyState` 只保留一个主要 CTA；图标为装饰时 `aria-hidden`。
- `Toaster` 使用 live region；通知条保持简短，不重复播报整页内容。
- `Skeleton` 只占位，不覆盖真实可操作控件。

## 12. 可访问性

### 12.1 触控与键盘

- 最小触控命中区 44×44px；小按钮必须在容器层补足命中区。
- 所有可操作元素均可通过键盘到达；复合组件使用 roving tabindex 避免 Tab 顺序膨胀。
- 焦点样式为 2px 蓝色轮廓 + 4px 半透明聚焦环，在浅色、深色、高对比下都清晰可见。
- 不隐藏真实内容；使用 `sr-only` 提供视觉隐藏但可朗读的标签。
- 模态与菜单限制焦点范围；关闭后焦点回到触发元素。

### 12.2 颜色、材质与对比

- 普通文本至少 4.5:1；大号文字与非文本控件至少 3:1。
- `tertiary` / `quaternary` label 只用于非关键信息；长正文使用 `--color-text-secondary` 的 Web 可访问映射。
- 材质叠加后仍需验证文字对比度；不要在 `ultraThin` / `thin` 材质上使用最低层级文字。
- `prefers-reduced-transparency: reduce` 时把所有材质与玻璃切换为实色表面。
- `prefers-contrast: more` 时加强边框、焦点宽度和控件边界。
- 强制色模式下，按钮、Tab、Sidebar item、Segmented item 与开关状态必须仍可辨。

### 12.3 屏幕阅读器与动态状态

- IconButton 的可读 label 不得只包含装饰性符号。
- `SegmentedControl` 使用 `radiogroup` + `radio`，`Switch` 使用 `switch`，`Tabs` 使用 `tablist`。
- Tooltip 不替代 `aria-label` 或可见文字。
- Error Banner 与表单错误使用 alert；Toast 使用 polite live region。
- 状态更新通过 ARIA 属性表达，而不是只切换 class。

### 12.4 动效与内容适配

- `prefers-reduced-motion: reduce` 时关闭缩放、弹簧、shimmer、spinner 旋转与位移动画。
- 正文与容器允许换行；只在 Sidebar/Toolbar/表格单元格中使用省略号。
- 关键操作、错误说明和表单标签不得被截断。
- 页面缩放到 200% 时，布局仍应保持单列可读且操作可触达。

## 13. 复用指南

### 13.1 CSS 接入顺序

```html
<link rel="stylesheet" href="tokens/tokens.css" />
<link rel="stylesheet" href="ui/base.css" />
<link rel="stylesheet" href="ui/elements.css" />
```

`base.css` 提供系统字体、焦点环与 reduced transparency 基础规则，不能省略。若项目已有 reset，请确保不会移除本资产的焦点与表单可访问性样式。

### 13.2 Tailwind 接入

```css
@import "./tokens/tokens.css";
@import "./tokens/tailwind.css";
```

布局和间距可使用 Tailwind 工具类；颜色、圆角、阴影与控件状态使用语义 token 或 `.hig-*` 类。不要写 `bg-[#007aff]` 绕过主题。

### 13.3 React 接入

```tsx
import { Button, Input, Panel, SegmentedControl, Sidebar } from './components/react'

export function Workspace() {
  return (
    <Panel title="外观">
      <SegmentedControl
        ariaLabel="字号"
        value="regular"
        onChange={() => {}}
        items={[
          { value: 'small', label: '小' },
          { value: 'regular', label: '默认' },
          { value: 'large', label: '大' },
        ]}
      />
      <Input placeholder="搜索设置" />
      <Button variant="primary">保存</Button>
    </Panel>
  )
}
```

复制组件时保持 `components/react` 与 `icons/icon-nodes.ts` 的相对位置。Portal 组件仅在 `open` 且存在 `document` 时渲染，可用于 SSR。

### 13.4 自定义外观

```css
.brand-scope {
  --hig-system-blue: #0066cc;
  --color-primary: #0066cc;
  --color-primary-hover: #005bb5;
  --color-primary-soft: rgba(0, 102, 204, 0.12);
}
```

替换蓝色时应同步更新 `--hig-system-blue`、`--color-primary*` 与焦点色；同时验证浅色、深色、材质叠加和粗指针模式。不要只改 `--color-primary` 而遗留组件里的 `--hig-system-blue`。

### 13.5 禁止用法

- 不把整站 CSS、业务页面路由、登录态或截图证据放入资产。
- 不在正文卡片、表格或长文本区域上使用 Liquid Glass。
- 不在低对比材质上使用最低层级文字。
- 不写死 26px 以下的正文字号。
- 不为单个页面复制一份 Button、Input 或 Modal 样式。

## 14. 资产索引

| 路径 | 内容 | 维护约定 |
| --- | --- | --- |
| `tokens/tokens.css` | 明暗 System Colors、labels、fills、materials、字体、间距、形状、阴影、动效 | 修改品牌/语义色时同步更新 `tokens.json` 与 `tailwind.css` |
| `tokens/tokens.json` | 平台无关 token 镜像，包括 iOS/macOS 字号和材质参考值 | JSON 必须可解析；保留 Web 参考映射说明 |
| `tokens/tailwind.css` | Tailwind v4 `@theme inline` 映射 | 只映射已有 token，不新增孤立刻度 |
| `ui/base.css` | Reset、系统字体、焦点环、reduced-motion、reduced-transparency 基础 | 不混入页面布局和业务选择器 |
| `ui/elements.css` | 28 个组件所需的 `.hig-*` 类、材质、状态与响应式降级 | 与 React 组件类名保持一一对应 |
| `ui/preview.html` | 自包含预览、主题切换、交互与 107 图标网格 | 无远程资源；Playwright 验收 0 console/page error |
| `components/README.md` | 组件 API、组合方式、键盘和 ARIA 约定 | 与 `components/react/index.ts` 同步 |
| `components/react/` | 28 个零业务依赖组件，含 Sidebar、Toolbar、SegmentedControl | 所有交互控件默认 `type="button"` |
| `icons/svg/` | 107 个 Lucide SVG 子集 | 24px viewBox、1.75 stroke，由脚本生成 |
| `icons/icon-nodes.ts` | React `Icon` 组件节点数据 | 与 manifest、svg 名称一致 |
| `icons/manifest.json` | 图标名称、标签、来源与数量 | `$meta.count` 等于 SVG 数 |
| `icons/LICENSE-lucide.txt` | Lucide ISC 许可 | 随资产原样分发 |
| `design.md` | 本规范 | 组件或 token 变化时更新对应章节 |
| `README.md` | 快速开始、目录、验证命令 | 仅作入口说明 |

发布前检查：

1. 运行 `node ../skills/design-asset-distillation/scripts/validate.mjs . --prefix hig --strict`。
2. 使用 Playwright 打开 `ui/preview.html`，确认浅色/深色切换、Sidebar、Toolbar、SegmentedControl、Tabs、Dropdown、Modal、Confirm 和 107 个图标，无 console error / pageerror。
3. 检查 `prefers-reduced-transparency` 与 `prefers-reduced-motion` 降级。
4. 确认目录中没有源站页面 CSS、业务路由、品牌截图或登录态信息。
