# Fluent 2 设计语言规范

> 版本 1.0.0 · 将注重效率、清晰层级与桌面级密度的界面语言沉淀为可跨项目复用的设计系统。

## 1. 设计定位

Fluent 2 面向生产力工具、控制台、工作台、设置中心和需要长时间操作的专业软件。它的核心气质是**精确、克制、低噪音、信息密度适中**：用细微的表面阶梯和清晰描边建立层级，用品牌蓝只强调真正重要的操作，用短促动效确认状态，而不是制造装饰性注意力。

它适合：

- 桌面优先、同时兼容窄屏和触控的 Web 应用。
- 列表、表格、工具栏、命令条、分栏面板和密集表单。
- 明暗主题、紧凑与宽松密度并存的界面。
- 需要键盘效率、可预测焦点和明确错误状态的工作流。

它不适合：

- 需要情绪表达、氛围插画或强品牌叙事的营销首页。
- 以游戏化、拟物材质或大量渐变为主的产品界面。
- 只面向单一内容消费、不需要高密度控制的阅读页面。

这套资产只保留语义 token、通用元素、React 基础组件和图标子集，不包含任何具体业务页面、路由或站点样式。

## 2. 设计原则

1. **先保证清晰，再增加装饰。** 层级优先由表面、描边、间距和字重建立；阴影只在浮层和可抬起对象上使用。
2. **命令和内容分离。** 工具栏、命令条、导航属于 chrome；表格、表单、文本属于内容层。二者使用不同的表面与密度规则，不混用大面积品牌色。
3. **密度是 token，不是临时补丁。** 通过 `data-density="compact"` 或 `spacious` 调整控制高度、水平内边距和行高，不在页面里零散压缩间距。
4. **稳定可预测。** 相同语义始终使用相同颜色和状态；hover、pressed、selected、disabled 只改变对应状态 token。
5. **键盘与可访问性是默认能力。** 任何可点击元素都必须有可见焦点、可读名称和明确禁用状态；颜色不能成为唯一状态信号。

## 3. 色彩系统

### 3.1 语义层级

| 层级 | Token | 浅色参考 | 深色参考 | 用途 |
| --- | --- | --- | --- | --- |
| 页面底色 | `--color-bg` | `#f5f5f5` | `#141414` | 应用外层背景 |
| 主表面 | `--color-surface` | `#ffffff` | `#292929` | 面板、输入、表格、菜单 |
| 次表面 | `--color-surface-alt` | `#fafafa` | `#1f1f1f` | 表头、悬停区、分组底板 |
| 下沉表面 | `--color-surface-sunken` | `#f0f0f0` | `#0a0a0a` | 禁用控件、骨架、凹槽 |
| 反相表面 | `--color-surface-inverse` | `#292929` | `#ffffff` | Tooltip、反相提示 |
| 主文本 | `--color-text` | `#242424` | `#ffffff` | 标题、正文、控件标签 |
| 次文本 | `--color-text-secondary` | `#424242` | `#d6d6d6` | 说明、表头、次级内容 |
| 弱文本 | `--color-text-muted` | `#616161` | `#adadad` | 辅助信息、占位、图标 |
| 描边 | `--color-border` | `#d1d1d1` | `#666666` | 输入、控件、分隔边 |
| 弱描边 | `--color-border-subtle` | `#e0e0e0` | `#525252` | 面板、表格线、分栏线 |
| 强描边 | `--color-border-strong` | `#616161` | `#adadad` | 复选框、输入底边、高对比边界 |

### 3.2 品牌与状态

| 角色 | 浅色 | 深色 | 规则 |
| --- | --- | --- | --- |
| Primary | `#0f6cbd` | `#115ea3` | 主按钮、选中指示、链接、进度 |
| Primary hover | `#115ea3` | `#0f6cbd` | 悬停只提升一档，不改变色相 |
| Primary soft | `#ebf3fc` | `#082338` | 选中底、Tag、Chip 和 Banner 底色 |
| Success | `#107c10` | `#107c10` | 成功状态，必须配合文字或图标 |
| Warning | `#f7630c` | `#f7630c` | 风险提示、需要关注但不阻断 |
| Error | `#c50f1f` | `#c50f1f` | 破坏性操作、校验错误、阻断状态 |

### 3.3 使用限制

- 组件 CSS 只能引用语义 token，不直接写十六进制色值；唯一例外是彩色实底上的白字。
- 大面积区域不使用纯品牌蓝，品牌色只用于主按钮、选中态、焦点、链接和小面积状态。
- 错误、成功、警告必须同时具备文本、图标或形状差异，不能只靠颜色。
- 浅色与深色使用同一套语义键；切换 `.dark` 时只替换 token，不替换组件样式。
- 文本与背景对比度至少达到 WCAG AA（普通文本 4.5:1，大文本 3:1）。

## 4. 字体与排版

### 4.1 字体栈

```css
--font-sans:
  "Segoe UI Variable Text", "Segoe UI", -apple-system, BlinkMacSystemFont,
  Roboto, "Helvetica Neue", "Noto Sans SC", "PingFang SC", sans-serif;
--font-display:
  "Segoe UI Variable Display", "Segoe UI", -apple-system, BlinkMacSystemFont,
  Roboto, "Noto Sans SC", "PingFang SC", sans-serif;
--font-numeric:
  Bahnschrift, "Segoe UI Variable Text", "Segoe UI", sans-serif;
--font-mono:
  Consolas, "Cascadia Code", "SFMono-Regular", "JetBrains Mono", monospace;
```

中文正文使用系统无衬线回退；英文界面优先使用可变文本字体。数字、指标、时间戳和表格计数使用 `--font-numeric` 与 `font-variant-numeric: tabular-nums`。

### 4.2 字号阶梯

| 名称 | 字号 | 行高 | 字重 | 典型用途 |
| --- | --- | --- | --- | --- |
| `xs` | 10px | 14px | 400–600 | 角标、极小辅助信息 |
| `sm` | 12px | 16px | 400–600 | 元信息、字段提示、Tag、表头 |
| `base` | 14px | 20px | 400–600 | 默认正文、控件、表格、菜单 |
| `md` | 16px | 22px | 400–600 | 面板标题、较大的输入 |
| `lg` | 20px | 28px | 600 | 对话框标题、小节标题 |
| `xl` | 24px | 32px | 600 | 页面标题 |
| `2xl` | 28px | 36px | 600 | 大标题 |
| `3xl` | 32px | 40px | 600 | 页面主标题 |
| `4xl` | 40px | 52px | 600 | 展示标题 |
| `5xl` | 68px | 92px | 700 | 仅大型展示数字或 Hero |

### 4.3 排版规则

- 默认正文为 14/20，不使用低于 12px 的正文；10px 只能作为非关键角标。
- 标题使用 `--font-display`，正文与控件使用 `--font-sans`，避免同一区域混用三种字体。
- 字重只使用 400 / 500 / 600 / 700；按钮与表头使用 600，强调文本使用 500 或 600。
- 数字列右对齐并使用等宽数字；金额、百分比、进度和时间戳保持位数稳定。
- 中英文混排保持默认字距；大标题可收紧至 `-0.01em`，正文不额外收紧。
- 正文最大阅读宽度建议 72–90 个拉丁字符；长说明优先换行，不压缩到 11px。

## 5. 空间、圆角、阴影

### 5.1 间距刻度

```text
0   2   4   6   8   10   12   16   20   24   32   48 px
0   .5  1  1.5  2   2.5  3    4    5    6    8    12
```

- 基础节奏以 4px 为主，2 / 6 / 10px 用于图标、标签和紧凑控件的微调。
- 控件内水平间距默认 12px；紧凑模式 8px；宽松模式 16px。
- 表单字段垂直间距默认 12–16px；字段内部 label 到控件 4px，控件到 hint 4px。
- 面板内边距默认 16px；紧凑面板 12px；对话框 20px。
- 相邻按钮间距 8px；工具栏内图标按钮间距 2–4px；分组间距 12–16px。

### 5.2 圆角阶梯

| Token | 值 | 用途 |
| --- | --- | --- |
| `--radius-sm` | 2px | 小 Tag、紧凑按钮 |
| `--radius-md` | 4px | 默认按钮、输入、菜单项、复选框 |
| `--radius-lg` | 6px | 面板、Banner、Toast、下拉菜单 |
| `--radius-xl` | 8px | 对话框、较大容器 |
| `--radius-2xl` | 12px | 大型卡片、引导面板 |
| `--radius-full` | 9999px | 头像、开关、胶囊 |

默认控件使用 4px 圆角，保持精密、低圆润感；不要把所有元素都做成胶囊。

### 5.3 阴影层级

| Token | 值 | 用途 |
| --- | --- | --- |
| `--shadow-2` | `0 0 2px / 0 1px 2px` | 默认按钮、面板轻抬升 |
| `--shadow-4` | `0 0 2px / 0 2px 4px` | 卡片、悬浮工具条 |
| `--shadow-8` | `0 0 2px / 0 4px 8px` | Tooltip、小型菜单 |
| `--shadow-16` | `0 0 2px / 0 8px 16px` | 下拉菜单、Toast |
| `--shadow-28` | `0 0 8px / 0 14px 28px` | 高级浮层 |
| `--shadow-64` | `0 0 8px / 0 32px 64px` | 模态对话框 |

阴影只表达层级；静态面板优先使用 1px 描边而不是重阴影。深色主题下阴影更暗，不能把浅色阴影直接复用到深色。

## 6. 动效与反馈

### 6.1 时长

| 场景 | Token | 时长 |
| --- | --- | --- |
| 按压、图标切换 | `--duration-ultra-fast` | 50ms |
| Hover、颜色变化 | `--duration-faster` | 100ms |
| 菜单淡入、状态确认 | `--duration-fast` | 150ms |
| 对话框、Toast | `--duration-normal` | 200ms |
| 展开收起 | `--duration-gentle` | 250ms |
| 进度条宽度变化 | `--duration-slow` | 300–400ms |

### 6.2 缓动

```css
--ds-ease: cubic-bezier(0.33, 0, 0.67, 1);        /* 通用状态变化 */
--ds-ease-out: cubic-bezier(0.1, 0.9, 0.2, 1);    /* 进入画面 */
--ds-ease-in: cubic-bezier(0.9, 0.1, 1, 0.2);     /* 离开画面 */
```

### 6.3 反馈规则

- Hover 只改变背景、描边或文本色，不做明显上浮；按下使用极轻的 `scale(0.985)` 或颜色加深。
- 对话框从 `translateY(8px)` + `scale(0.985)` 进入，退出可省略动画以缩短等待。
- 异步操作必须有 loading 状态：按钮禁用、Spinner 或骨架屏三选一，并保持区域尺寸稳定。
- `prefers-reduced-motion: reduce` 下移除旋转、闪烁、位移动画；Spinner 改为静态状态，骨架不再 shimmer。
- 不以动画代替状态文案；错误、保存成功和加载中都要有可读文本。

## 7. 图标

- 图标采用 Lucide 线性子集，默认 `viewBox="0 0 24 24"`、圆角线帽、圆角连接。
- 默认线宽 1.75；紧凑界面可用 1.5，小尺寸不要超过 2，避免糊成块。
- 图标尺寸跟随系统密度：`sm=12`、`md=16`、`lg=20`、`xl=24`；图标按钮内部常用 16px 或 20px。
- 图标与 14px 文本并排时，使用 16px 图标、4–6px 间距，垂直居中。
- 图标按钮必须提供 `aria-label`、`title` 或可见 Tooltip；仅有装饰作用的图标设置 `aria-hidden="true"`。
- 图标颜色继承 `currentColor`；可用 `--color-text-secondary` 降低噪声，选中或危险操作再切换语义色。
- 没有语义匹配的图标时宁可不用，不用装饰性图标填充空白。

## 8. 布局与响应式

### 8.1 结构与宽度

- 主内容最大宽度 1440px，左右安全边距桌面 24px、窄屏 16px。
- 标准侧边栏 240px，可折叠为 48px 图标轨；工具栏高度 48px。
- 桌面内容区建议使用 12 列栅格：列间距 16px，卡片区域可降为 8px。
- 表单两列布局在 760px 以下折叠为单列；数据表格在窄屏保留横向滚动，不压缩文字。
- 对话框默认宽 360px，宽版 600px，最大高度不超过视口减去 32px。
- 内容区垂直分组使用 24–32px 间距，组内使用 8–16px 间距。

### 8.2 断点建议

| 断点 | 宽度 | 行为 |
| --- | --- | --- |
| Compact | `< 640px` | 单列、底部浮层、触控目标 44px |
| Medium | `640–1023px` | 两列表单，侧栏可抽屉化 |
| Expanded | `1024–1439px` | 标准桌面布局，固定侧栏 |
| Wide | `≥ 1440px` | 内容居中，限制阅读宽度 |

### 8.3 密度模式

| 模式 | 控件高度 | 水平内边距 | 行高 | 典型场景 |
| --- | --- | --- | --- | --- |
| Compact | 24px | 8px | 28px | 专业表格、工具栏、调试面板 |
| Default | 32px | 12px | 36px | 常规应用与设置 |
| Spacious | 40px | 16px | 44px | 触控优先、低密度表单 |

在粗指针设备（`pointer: coarse`）上，无论密度模式如何，按钮、输入和导航目标都应达到 44px 可点击高度。

## 9. 主题化架构

- 浅色是 `:root` 默认值；在祖先元素添加 `.dark` 启用深色主题。
- 深色不是简单反色：品牌实底加深，品牌前景提亮，soft 底色改为深蓝，描边提高亮度。
- 组件只消费 `--color-*`、`--font-*`、`--space-*`、`--radius-*`、`--shadow-*`、`--ds-*`，禁止在组件内写死颜色。
- 主题覆盖在宿主容器上重新声明语义 token，不通过 CSS 选择器逐组件覆盖。
- 键盘焦点使用高对比双环：`--color-focus` 外环 + `--color-focus-inner` 内垫圈；深色与浅色分别反转。
- 高对比模式通过 `prefers-contrast: more` 提高描边与弱文本对比；强制色模式通过 `forced-colors: active` 保留浏览器系统色。
- 主题切换不应改变布局尺寸；所有控件的边框宽度、行高和 padding 在明暗主题中保持一致。

## 10. UI 元素速查

### 10.1 按钮

| 类名 | 高度 | 用途 | 状态 |
| --- | --- | --- | --- |
| `.fl-btn--primary` | 32px | 页面唯一主操作 | hover 加深 / pressed 更深 / disabled 灰化 |
| `.fl-btn--secondary` | 32px | 次要操作、对话框取消 | 描边 + 轻阴影 |
| `.fl-btn--subtle` / `--ghost` | 32px | 工具栏、行内操作 | 仅 hover 背景 |
| `.fl-btn--danger` | 32px | 删除、不可逆操作 | 红色实底 |
| `.fl-btn--sm` | 24px | 高密度区域 | 8px 内边距 |
| `.fl-btn--lg` | 40px | 表单底部主操作 | 16px 内边距 |

按钮默认最小宽度 64px，文本使用 600 字重，图标放在文字左侧；主操作一般在同一视图中只出现一次。

### 10.2 表单

| 元素 | 类名 | 规格 | 关键状态 |
| --- | --- | --- | --- |
| 字段壳 | `.fl-field` | label + 控件 + hint/error | error 使用 `role="alert"` |
| 单行输入 | `.fl-input` | 高 32px，1px 边框，底边加重 | hover / focus / invalid / disabled |
| 多行输入 | `.fl-textarea` | 最小高 80px，可垂直拉伸 | 同上 |
| 选择器 | `.fl-select-wrap` + `.fl-select` | 原生 select + 箭头 | 右侧保留 32px |
| 搜索框 | `.fl-search` | 图标 + 无边框内部输入 | `focus-within` 高亮 |
| 复选框 | `.fl-checkbox` | 20px 自绘方框 + 原生 input | checked / focus / disabled |
| 开关 | `.fl-switch` | 40×20px，滑块 12px | `aria-checked` 驱动 |

### 10.3 状态与导航

| 元素 | 类名 | 规格 | 说明 |
| --- | --- | --- | --- |
| Chip | `.fl-chip` | 高 32px、4px 圆角 | `aria-pressed` 驱动选中 |
| Tag | `.fl-tag` | 高 22px、2px 圆角 | tone：neutral / accent / success / warning / danger / info |
| Tabs | `.fl-tabs` / `.fl-tab` | 高 36px，选中下划线 2px | 左/右/Home/End 移动 |
| Banner | `.fl-banner` | 左边框 3px | info / success / warn / error |
| Progress | `.fl-progress` | 轨道高 4px | 支持确定与不确定 |
| Tooltip | `.fl-tooltip` | 反相表面、4px 圆角 | 支持左/下两方向 |
| Dropdown | `.fl-dropdown*` | 菜单项高 32px | 支持右对齐、分隔线和危险项 |

### 10.4 数据与浮层

| 元素 | 类名 | 规格 | 说明 |
| --- | --- | --- | --- |
| Panel | `.fl-panel` | 16px 内边距、1px 描边 | 标题行 + 内容 + CTA |
| CommandBar | `.fl-commandbar` | 高 40px、内嵌 32px 项 | `role="toolbar"` |
| Table | `.fl-table` | 行高 36px、dense 28px | 可点击行支持键盘操作 |
| Modal | `.fl-modal` | 默认 360px、wide 600px | 焦点循环、Escape、遮罩关闭 |
| ConfirmDialog | `.fl-confirm` | 360px 紧凑对话框 | 默认聚焦取消按钮 |
| Toast | `.fl-toaster` / `.fl-toast` | 右下角 260–360px | `aria-live="polite"` |
| EmptyState | `.fl-empty` | 48px 图标圆底 | 标题 + 说明 + 可选 CTA |
| Skeleton | `.fl-skel` | 高 16px，title 24px | `aria-hidden="true"` |

## 11. 组件规范

### 11.1 基础约定

- 组件位于 `components/react/`，只接收 props 与语义类，不依赖路由、store 或业务字段。
- 所有组件导出 Props 类型；扩展原生属性时保留 `ref` 与 `aria-*` 透传能力。
- 交互元素必须支持 `disabled` 或明确禁用态；不可用控件不保留 hover 反馈。
- 浮层组件使用 `createPortal` 挂到 `document.body`，处理 Escape、遮罩点击、初始焦点和焦点恢复。
- 图标统一通过 `Icon` 组件读取 `icons/icon-nodes.ts`，保证名称类型安全。

### 11.2 组件清单

| 组件 | 关键 Props | 状态模型 | 可访问性要点 |
| --- | --- | --- | --- |
| `Button` | `variant`, `size`, `icon`, `disabled` | primary / secondary / subtle / danger | 原生 button，name 来自文本 |
| `IconButton` | `label`, `icon`, `large`, `disabled` | default / active | `aria-label` + `title` 必填 |
| `Input` / `Textarea` | 原生属性 + `invalid` | default / focus / invalid / disabled | `aria-invalid` 与 Field 联动 |
| `Select` | 原生属性 + `invalid` | 同 Input | 原生 select，保留键盘行为 |
| `Checkbox` | 原生复选框属性 + `label` | checked / indeterminate / disabled | label 包裹命中区 |
| `Switch` | `checked`, `onCheckedChange`, `label` | on / off / disabled | `role="switch"` + `aria-checked` |
| `Field` | `label`, `htmlFor`, `hint`, `error` | default / error | error 使用 `role="alert"` |
| `SearchField` | `value`, `onValueChange`, `label` | empty / filled | 视觉隐藏 label，Escape 清空交给原生 search |
| `Tabs` | `items`, `value`, `onChange` | selected / disabled | roving tabindex、方向键、Home/End |
| `Chip` | `pressed`, `children` | pressed / unpressed | `aria-pressed` |
| `Dropdown` | `trigger`, `items`, `align` | closed / open | menu / menuitem，方向键与 Escape |
| `Modal` | `open`, `title`, `actions`, `wide` | closed / open | `role="dialog"`, `aria-modal`, 焦点陷阱 |
| `ConfirmDialog` | `title`, `message`, `destructive` | open / confirm / cancel | 默认聚焦取消，Escape 取消 |
| `Banner` | `tone`, `title`, `onDismiss` | info / success / warn / error | error 自动 `role="alert"` |
| `Toaster` | `toasts` | empty / stacked | `role="status"` + `aria-live="polite"` |
| `Tooltip` | `content`, `placement` | hidden / visible | 触发元素需可聚焦 |
| `Progress` | `value`, `max`, `label`, `indeterminate` | determinate / indeterminate | `role="progressbar"` |
| `Table` | `columns`, `rows`, `rowKey`, `dense`, `onRowClick` | empty / rows / selected | 表头语义、可点击行键盘可达 |
| `CommandBar` | `items`, `ariaLabel` | default / pressed / disabled | `role="toolbar"`，按钮可读名称 |

### 11.3 组合关系

- `Field` 包裹 `Input`、`Textarea` 或 `Select`；错误状态同时设置控件的 `aria-invalid` 与 `aria-describedby`。
- `Modal` 的 `actions` 槽通常放一个 secondary 按钮和一个 primary 按钮；破坏性操作改用 `ConfirmDialog`。
- `EmptyState` 位于 Panel 或主内容区，只保留一个主 CTA；不要在空状态里放多个竞争操作。
- `CommandBar` 承载高频命令，低频操作收进 `Dropdown`；不与页面主按钮重复。
- `Table` 的单元格可组合 `Tag`、`Avatar`、`Progress` 和行内 `IconButton`，避免在单元格里再放完整面板。

## 12. 可访问性

### 12.1 键盘与焦点

- 所有可操作元素可 Tab 到达，顺序与视觉顺序一致；不要把 `div` 伪装成按钮。
- 焦点环使用 2px 外环 + 1px 内垫圈，任何主题和表面上都必须清晰可见。
- `Tabs` 使用左右方向键切换、Home/End 到首尾；`Dropdown` 使用上下方向键、Home/End 和 Escape。
- 打开 Modal / ConfirmDialog 后焦点移入对话框；Tab 在内部循环；关闭后恢复到触发元素。
- 下拉菜单打开后焦点进入首个可用菜单项；选择或 Escape 后关闭并把焦点还给触发器。

### 12.2 语义与状态

- 错误信息使用 `role="alert"`，并与出错控件通过 `aria-describedby` 关联。
- 开关使用 `role="switch"` + `aria-checked`；筛选芯片使用 `aria-pressed`；Tab 使用 `aria-selected`。
- 状态 Banner 使用 `role="status"`；错误 Banner 使用 `role="alert"`；Toast 使用 `aria-live="polite"`。
- 可点击表格行提供 `tabIndex={0}`、Enter/Space 激活和 `aria-selected`。
- 图标按钮同时提供 `aria-label`、`title` 和 `data-label`；纯装饰图标设置 `aria-hidden="true"`。

### 12.3 视觉与动效

- 正文与背景对比度 ≥ 4.5:1；大文本与图形边界 ≥ 3:1。
- 控件状态不能只依赖颜色：同时使用文本、图标、边框或形状。
- 目标尺寸桌面 ≥ 32px，触控 ≥ 44px；相邻目标间距至少 8px。
- `prefers-reduced-motion` 下关闭旋转、闪动和大幅位移。
- 高对比与强制色模式下保留边界、焦点和禁用态差异。

## 13. 复用指南

### 13.1 最小引入

```html
<link rel="stylesheet" href="tokens/tokens.css" />
<link rel="stylesheet" href="ui/base.css" />
<link rel="stylesheet" href="ui/elements.css" />
```

```tsx
import { Button, Field, Input, Panel, Tag } from './components/react'

export function Example() {
  return (
    <Panel title="账户设置" meta="常规">
      <Field label="显示名称" htmlFor="display-name" hint="最多 32 个字符">
        <Input id="display-name" placeholder="输入名称" />
      </Field>
      <div className="fl-row" style={{ marginTop: 'var(--space-4)' }}>
        <Button variant="primary">保存</Button>
        <Button variant="subtle">取消</Button>
        <Tag tone="success">已同步</Tag>
      </div>
    </Panel>
  )
}
```

### 13.2 主题与品牌覆盖

在宿主根节点覆盖 token：

```css
:root {
  --color-primary: #0067c0;
  --color-primary-hover: #005a9e;
  --color-primary-pressed: #004578;
  --color-primary-soft: #e8f3fc;
  --color-primary-foreground: #0067c0;
}
```

不要覆盖 `.fl-btn` 等组件规则。需要新的品牌层级时，先添加语义 token，再让组件消费新 token。

### 13.3 Tailwind 与其它平台

- Tailwind v4 引入 `tokens/tokens.css` 后再引入 `tokens/tailwind.css`。
- 非 Web 平台直接读取 `tokens/tokens.json`，颜色以 sRGB 十六进制或 alpha 表示，阴影需按平台转换为 elevation。
- React 组件依赖 `react` 与 `react-dom`；`Modal`、`ConfirmDialog` 使用 `createPortal`。
- 图标目录可单独复制到其它项目；保留 `LICENSE-lucide.txt`。

### 13.4 扩展规则

1. 先在 `design.md` 定义语义与状态，不在页面里临时造色。
2. 在 `tokens/tokens.css` 增加浅色与深色两个值，并同步 `tokens.json`。
3. 在 `ui/elements.css` 新建 `.fl-*` 类，覆盖 hover / focus-visible / disabled / 窄屏。
4. 在 `components/react/` 新建函数组件和 Props 类型，并导出到 `index.ts`。
5. 在 `ui/preview.html` 增加示例，运行校验器和浏览器检查。

## 14. 资产索引

```text
fluent2/
├── README.md
├── design.md
├── tokens/
│   ├── tokens.css          CSS 变量：浅色、深色、密度、动效
│   ├── tokens.json         平台无关 token 镜像
│   └── tailwind.css        Tailwind v4 映射
├── ui/
│   ├── base.css            reset、排版、焦点、工具类
│   ├── elements.css        全部 .fl-* 元素与状态
│   └── preview.html        自包含组件与图标预览
├── components/
│   ├── README.md           组件清单、用法与 a11y 检查表
│   └── react/              27 个零业务 React 组件
└── icons/
    ├── svg/                107 个 Lucide SVG
    ├── icon-nodes.ts       类型安全的图标节点
    ├── manifest.json       图标索引与元数据
    └── LICENSE-lucide.txt  ISC 许可
```

更新约定：

- token 改动必须同时更新 CSS、JSON、Tailwind 映射和本文件对应表格。
- 新增组件必须同步更新 `components/README.md`、`components/react/index.ts` 和预览页。
- 图标变更使用 `fetch_icons.mjs` 重建，保证 `svg/`、`icon-nodes.ts` 和 `manifest.json` 一一对应。
- 交付前运行 `validate.mjs`，并用浏览器检查浅色、深色、窄屏、键盘焦点和浮层交互。
- 本目录不存放采集证据、截图、登录态、业务页面或页面级 CSS。
