# shadcn 设计语言规范

> 版本 1.0.0 · 中性色变量、轻量表面与可直接定制的现代 SaaS 组件语言

## 1. 设计定位

shadcn 是一套面向现代 Web 应用的中性设计系统：默认外观克制、黑白高对比，形态接近开发者熟悉的 SaaS 工具；同时通过 CSS 变量把主题、圆角、表面和状态完全暴露给使用方。它强调“拥有代码”，而不是通过不可见依赖锁定视觉。

适用场景：

- 管理后台、工作台、设置中心、项目空间、数据列表与表单密集型应用。
- 希望以黑白灰为默认、再按产品品牌替换 `--color-primary` 的应用。
- 希望组件源码可修改、样式可覆盖、同时保持可访问性的 React 项目。

不适用场景：

- 需要强烈品牌插画、拟物材质或高饱和装饰的产品首页。
- 完全依赖预编译组件库、禁止修改样式的项目。
- 需要把多个设计系统类名混在同一组件树中的项目。

资产边界：本目录只保留 token、通用元素、React 组件、图标和预览；不包含业务页面、路由或页面级 CSS。

## 2. 设计原则

1. **中性优先。** 默认界面用黑、白、灰建立层级，彩色只表达状态或由使用方注入。
2. **表面克制。** 卡片、输入框和弹层以 1px 边框与轻阴影区分，不堆叠厚重层次。
3. **变量驱动。** 颜色、圆角、阴影和控件高度全部来自 token；换主题不改组件源码。
4. **组合优于封装。** 组件保持小体积和明确 props，复杂界面由基础组件拼装。
5. **状态完整。** 默认、悬停、焦点、禁用、无效、选中和打开状态都可预测。
6. **可访问性默认开启。** 键盘操作、焦点可见、ARIA 属性和 reduced-motion 不靠使用方补救。

## 3. 色彩系统

### 3.1 语义色

默认采用高对比中性主题。颜色值使用 OKLCH，便于保持感知均匀并支持现代浏览器。

| Token | 浅色 | 深色 | 用途 |
| --- | --- | --- | --- |
| `--color-bg` | `oklch(1 0 0)` | `oklch(0.145 0 0)` | 页面背景 |
| `--color-surface` | `oklch(1 0 0)` | `oklch(0.205 0 0)` | 卡片与弹层表面 |
| `--color-surface-muted` | `oklch(0.98 0 0)` | `oklch(0.2 0 0)` | 弱化区域、代码底 |
| `--color-text` | `oklch(0% 0 0)` | `oklch(0.985 0 0)` | 主文字 |
| `--color-text-secondary` | `oklch(0.205 0 0)` | `oklch(0.708 0 0)` | 次级文字 |
| `--color-text-muted` | `oklch(0.556 0 0)` | `oklch(0.708 0 0)` | 提示与元信息 |
| `--color-border` | `oklch(0.922 0 0)` | `oklch(1 0 0 / 10%)` | 边框与分隔线 |
| `--color-primary` | `oklch(0% 0 0)` | `oklch(0.922 0 0)` | 主按钮与高强调操作 |
| `--color-primary-foreground` | `oklch(0.985 0 0)` | `oklch(0.205 0 0)` | 主色上的文字 |
| `--color-primary-soft` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` | 选中与弱强调背景 |
| `--color-accent` | `oklch(0.205 0 0)` | `oklch(0.371 0 0)` | 次级强调 |
| `--color-ring` | `oklch(0.708 0 0)` | `oklch(0.556 0 0)` | focus ring |
| `--color-destructive` 映射为 `--color-error` | `oklch(0.577 0.245 27.325)` | `oklch(0.704 0.191 22.216)` | 删除、失败与危险操作 |

### 3.2 状态色

| 语义 | 浅色 | 浅色底 | 深色 | 深色底 |
| --- | --- | --- | --- | --- |
| 成功 | `oklch(0.627 0.194 149.214)` | `oklch(0.962 0.044 156.743)` | `oklch(0.792 0.209 151.711)` | `oklch(0.266 0.065 152.934)` |
| 警告 | `oklch(0.666 0.179 58.318)` | `oklch(0.987 0.026 102.212)` | `oklch(0.828 0.189 84.429)` | `oklch(0.286 0.066 53.813)` |
| 错误 | `oklch(0.577 0.245 27.325)` | `oklch(0.971 0.013 17.38)` | `oklch(0.704 0.191 22.216)` | `oklch(0.258 0.092 26.042)` |
| 信息 | `oklch(0.546 0.245 262.881)` | `oklch(0.97 0.014 254.604)` | `oklch(0.707 0.165 254.624)` | `oklch(0.282 0.091 267.935)` |

状态色只用于反馈和分类。默认主操作使用中性黑/白，不把蓝色当作默认主色。

### 3.3 色阶

提供六组 9 阶色板，CSS 变量为 `--sh-<scale>-<1..9>`：

- `gray`：中性灰，默认表面与文字层级的后备色板。
- `blue`：链接、图表与数据可视化。
- `green`：成功、通过、在线。
- `amber`：警告、待处理、超时。
- `red`：错误、失败、危险。
- `violet`：分类、标签和图表辅助色。

色阶适合数据可视化和标签，不替代语义 token 做组件主色。

### 3.4 可选主题变量

使用方可在应用层覆盖以下变量而不修改组件：

- `--color-primary`、`--color-primary-hover`、`--color-primary-foreground`：品牌主色。
- `--color-accent`、`--color-accent-soft`：强调色。
- `--color-ring`：焦点环颜色。
- `--radius-*`：全局圆角尺度。
- `--color-surface`、`--color-surface-muted`、`--color-border`：表面与边界。

覆盖主题时必须同时检查浅色与深色对比度，尤其是主色前景和边框。

## 4. 字体与排版

### 4.1 字体栈

- 无衬线：`Inter`，回退到系统 UI 字体与中文无衬线。
- 等宽：`Geist Mono` 或 `ui-monospace` / `SFMono-Regular` / `Menlo`。
- 不引入额外展示字体；品牌字体由使用方在应用层覆盖 `--font-sans`。

### 4.2 字号阶梯

| Token | 字号 | 典型用途 |
| --- | --- | --- |
| `--text-display` | 48px | 落地页与空状态主视觉标题 |
| `--text-h1` | 36px | 页面标题 |
| `--text-h2` | 30px | 区域标题 |
| `--text-h3` | 24px | 卡片或对话框标题 |
| `--text-h4` | 18px | 小节标题 |
| `--text-body-lg` | 16px | 引导与说明正文 |
| `--text-base` | 14px | 默认正文、输入与按钮 |
| `--text-sm` | 13px | 标签、表头与辅助操作 |
| `--text-caption` | 12px | 元信息与说明 |
| `--text-code` | 13px | 代码、命令与等宽数据 |

### 4.3 排版规则

- 标题使用 600–650 字重和轻微负字距，正文使用 400，标签与按钮使用 500。
- 正文行高 1.55，长说明可使用 1.7；标题行高 1.2–1.3。
- 卡片标题与正文至少相差 4px 字号或 600 字重中的一个层级。
- 表头使用 `--color-text-secondary`，数值列使用等宽数字。
- 小于 12px 的文本只用于极少数图表刻度，不用于主要说明。

## 5. 空间、圆角、阴影

### 5.1 间距刻度

基础单位为 4px：`4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 64`。

- 图标与文字：8px。
- 表单 label 与控件：6px。
- 面板内边距：16–20px。
- 卡片网格间距：12–16px。
- 页面区块间距：32–48px。

### 5.2 圆角

| Token | 值 | 典型用途 |
| --- | --- | --- |
| `--radius-xs` | 6px | 小按钮、标签、菜单项 |
| `--radius-sm` | 8px | 按钮、输入框、Select |
| `--radius-md` | 10px | 面板、下拉、命令菜单 |
| `--radius-lg` | 14px | 弹窗、大卡片、命令面板 |
| `--radius-xl` | 18px | 特殊展示容器 |
| `--radius-full` | 9999px | 开关、进度条、头像 |

shadcn 的圆角比 Geist 略柔和，但不应全部使用 `9999px`；只有开关、头像、进度等天然圆形元素使用 full。

### 5.3 阴影

- `--shadow-sm`：`0 1px 2px rgb(0 0 0 / 0.05)`，默认卡片与选中标签。
- `--shadow-md`：`0 4px 12px rgb(0 0 0 / 0.08)`，菜单与悬浮层。
- `--shadow-lg`：`0 12px 32px rgb(0 0 0 / 0.12)`，对话框与命令面板。
- `--shadow-xl`：`0 24px 64px rgb(0 0 0 / 0.18)`，高优先级弹层。

浅色模式偏轻，深色模式应通过边框和表面明度共同分层；不要用很黑的阴影制造“漂浮”。

## 6. 动效与反馈

### 6.1 动效参数

- 快速 `120ms`：悬停、边框、颜色变化。
- 基础 `180ms`：菜单、Toast、轻量展开。
- 慢速 `260ms`：主题切换与较大区域过渡。
- 缓动：`cubic-bezier(0.32, 0.72, 0, 1)`，适合现代 UI 的快速进入与柔和收尾。

### 6.2 反馈规则

- 主按钮悬停可上移 1px 并加深背景；次按钮悬停使用浅灰背景而非阴影。
- 输入框 focus-visible 使用 `--color-ring` 边框与 3px 半透明光圈。
- 禁用状态使用原生 `disabled` 属性并降低透明度，不建议用样式模拟禁用。
- 弹层打开时焦点进入第一个可操作项；关闭后焦点回到触发按钮。
- 错误状态通过 `aria-invalid`、错误文案与颜色共同表达。
- Toast 使用 `aria-live="polite"`，同一时间不超过 3 条，避免遮挡主操作。

### 6.3 Reduced motion

- `prefers-reduced-motion: reduce` 下取消位移动画与长过渡。
- Spinner 变为静态指示或保留最低可识别旋转，不闪烁。
- 不做自动轮播、视差或持续脉冲动画。
- 平滑滚动必须尊重用户设置。

## 7. 图标

### 7.1 图标资产

- 来源：Lucide 子集，ISC 许可。
- 数量：87 个图标，位于 `icons/svg/`。
- 数据：`icons/icon-nodes.ts`，导出 `ICON_NODES` 与 `IconName`。
- 索引：`icons/manifest.json`，数量与 SVG 一致。
- 许可：`icons/LICENSE-lucide.txt`。

### 7.2 规格

- 24×24 viewBox，默认线宽 1.75。
- 尺寸：`sm` 14px、`md` 17px、`lg` 19px、`xl` 26px，或传数字。
- 颜色继承 `currentColor`。
- 装饰图标 `aria-hidden="true"` 且 `focusable="false"`。
- 语义图标必须传 `label`，图标按钮必须传 `label`、`aria-label` 与 `title`。

### 7.3 使用规则

- 按钮内图标 14–16px，导航 18–19px，空状态 26px。
- 不使用 emoji 代替功能图标；不在同一区域混用填充与线性风格。
- 图标不能单独传达错误或成功；必须配合文本或 ARIA。

## 8. 布局与响应式

### 8.1 页面结构

- 内容最大宽度：默认 1120px，宽屏工作台 1440px。
- 页面边距：移动端 16px，平板 24px，桌面 32px。
- 推荐结构：顶部栏 + 可选侧栏 + 主内容区；卡片作为内容分组，不包裹整页。
- 主内容与侧栏间距 24–32px；移动端侧栏折叠为 Sheet/Drawer。

### 8.2 断点

| 名称 | 范围 | 策略 |
| --- | --- | --- |
| `sm` | 0–639px | 单列，操作换行，弹窗贴底或全宽 |
| `md` | 640–767px | 双列卡片，工具栏精简 |
| `lg` | 768–1023px | 主内容 + 可折叠侧栏 |
| `xl` | 1024–1279px | 标准桌面布局 |
| `2xl` | 1280px+ | 居中限宽，增加左右留白 |

### 8.3 响应式规则

- 表格外层使用 `.sh-table-wrap`，窄屏横向滚动。
- 表单单列化，label 保持在控件上方。
- 弹窗在 ≤520px 时变为底部抽屉式布局。
- 工具栏支持换行或折叠到 Dropdown；主操作始终可见。
- 触控设备上，Chip 与小型按钮不应低于 32px 可点击高度。

## 9. 主题化架构

### 9.1 加载顺序

```html
<link rel="stylesheet" href="tokens/tokens.css" />
<link rel="stylesheet" href="ui/base.css" />
<link rel="stylesheet" href="ui/elements.css" />
```

### 9.2 明暗切换

- 默认浅色定义在 `:root`。
- 深色通过 `.dark` 或 `[data-theme="dark"]` 覆盖语义变量。
- 组件不感知主题，只消费变量。
- 应用可把用户偏好同步到 `localStorage` 和 `data-theme`。

### 9.3 品牌覆盖

最小品牌化只需要覆盖三种 token：

```css
:root {
  --color-primary: oklch(0.55 0.22 264);
  --color-primary-hover: oklch(0.48 0.22 264);
  --color-primary-foreground: oklch(0.99 0 0);
  --color-ring: oklch(0.55 0.22 264);
}
```

同时确保 `.dark` 下有对应值。不要直接修改 `.sh-btn` 等组件规则来换色。

### 9.4 Tailwind 集成

先引入 `tokens/tokens.css`，再引入 `tokens/tailwind.css`。Tailwind 中的 `bg-bg`、`bg-surface`、`text-text`、`text-text-muted`、`border-border`、`ring-ring`、`rounded-md`、`shadow-sm` 均映射到设计 token。

### 9.5 Token 层级

1. 语义色：`--color-*`，组件唯一默认入口。
2. 原语色阶：`--sh-*`，用于图表、分类与扩展。
3. 尺度 token：`--space-*`、`--radius-*`、`--shadow-*`、字体与动效。
4. 组件辅助：`--sh-control-height`、`--sh-focus-ring-width` 等。

## 10. UI 元素速查

### 10.1 按钮与操作

| 元素 | 类名 | 尺寸与状态 |
| --- | --- | --- |
| 主按钮 | `.sh-btn.sh-btn--primary` | 36px 高、8px 圆角 |
| 次按钮 | `.sh-btn.sh-btn--ghost` | 透明底，悬停浅灰 |
| 危险按钮 | `.sh-btn.sh-btn--danger` | 错误色底与白字 |
| 小按钮 | `.sh-btn--sm` | 30px 高、12px 字号 |
| 图标按钮 | `.sh-icon-btn` / `.sh-icon-btn--lg` | 34px / 40px |
| 链接 | `.sh-link` | 强调色下划线 |

### 10.2 标签与筛选

| 元素 | 类名 | 说明 |
| --- | --- | --- |
| 筛选 Chip | `.sh-chip[aria-pressed]` | 选中反色，aria 驱动 |
| 中性标签 | `.sh-tag--neutral` | 默认元信息 |
| 强调标签 | `.sh-tag--accent` | 分类强调 |
| 信息标签 | `.sh-tag--info` | 进行中、提示 |
| 成功标签 | `.sh-tag--success` | 完成、在线 |
| 警告标签 | `.sh-tag--warning` | 待处理 |
| 错误标签 | `.sh-tag--danger` | 失败、阻塞 |

### 10.3 表单

| 元素 | 类名 | 说明 |
| --- | --- | --- |
| 字段壳 | `.sh-field` | label、hint/error、aria-describedby |
| 输入框 | `.sh-input` | 36px 高、8px 圆角 |
| 文本域 | `.sh-textarea` | 最小高度 96px |
| 下拉框 | `.sh-select-wrap > .sh-select` | 原生 select |
| 搜索框 | `.sh-search` | 图标 + 输入 |
| 开关 | `.sh-switch` | role="switch" |
| 复选框 | `.sh-checkbox` | 原生 input + 自绘 |

### 10.4 表面与反馈

| 元素 | 类名 | 说明 |
| --- | --- | --- |
| 面板/卡片 | `.sh-panel` | 14px 圆角、轻阴影 |
| 命令面板 | `.sh-command` | 输入区 + 分组列表 |
| 数据表 | `.sh-table-wrap > .sh-table` | 横向滚动与弱表头 |
| 分隔线 | `.sh-divider` | 水平或垂直 |
| 横幅 | `.sh-banner--info/success/warn/error` | 内联状态 |
| 空状态 | `.sh-empty` | 图标、标题、描述、CTA |
| 进度 | `.sh-progress` | ARIA progressbar |
| 骨架 | `.sh-skel` | 加载占位 |
| Toast | `.sh-toaster` / `.sh-toast` | live region |

## 11. 组件规范

### 11.1 基础组件

| 组件 | 约定 |
| --- | --- |
| `Button` | 默认 `type="button"`；variant/primary、ghost、danger；size/md、sm |
| `IconButton` | 必填 label；同时写 aria-label、data-label、title |
| `Chip` | `pressed` 映射 aria-pressed；选中反色 |
| `Tag` | 6 种 tone，不用于可点击操作 |
| `Dropdown` | 点击外部、Escape 关闭；role="menu"；label 默认“打开菜单” |
| `Tabs` | 左右方向键切换；roving tabindex；aria-selected |
| `Separator` | 输出 role="separator" 与 aria-orientation |

### 11.2 表单与输入

| 组件 | 约定 |
| --- | --- |
| `Field` | label 与 htmlFor 绑定；error 为 role="alert" |
| `Input` / `Textarea` | forwardRef；invalid 映射 aria-invalid |
| `Select` | 原生选择器 + chevron 图标 |
| `Checkbox` | 原生 input 保留键盘行为 |
| `Switch` | button + role="switch" + aria-checked |
| `SearchField` | 内置 sr-only label；受控输入 |

### 11.3 反馈与浮层

| 组件 | 约定 |
| --- | --- |
| `Panel` | 普通 section；不内嵌业务逻辑 |
| `Banner` | error 为 alert，其余为 status |
| `EmptyState` | 图标装饰性隐藏；CTA 可选 |
| `Progress` | 夹紧值并输出 aria-valuenow |
| `Spinner` / `Skeleton` | 状态与占位分离 |
| `Avatar` | 图片或首字母兜底 |
| `Modal` | Portal、Escape、遮罩、焦点循环、焦点恢复 |
| `ConfirmDialog` | 默认焦点在取消按钮；destructive 支持 |
| `Toaster` | 单一 aria-live 容器 |
| `Tooltip` | CSS data-tooltip，触发元素可聚焦 |
| `Table` | 裸表格 + 可滚动 wrapper |
| `CommandMenu` | 搜索区 + 分组列表，role="listbox" / role="option" |

### 11.4 组件扩展

- 只消费语义 token，不新增硬编码颜色。
- 使用 class 组合而非 CSS-in-JS 运行时依赖。
- 交互组件必须同时支持鼠标、键盘和触控。
- 浮层必须 portal 渲染并管理焦点。
- 每个组件导出 props 类型，统一从 `index.ts` 导出。

## 12. 可访问性

### 12.1 键盘与焦点

- 所有控件可用 Tab 到达，焦点环使用 `--color-ring` 且不可删除。
- 菜单 Escape 关闭，Tabs 支持左右键，Modal 捕获 Tab 循环。
- 关闭 Modal / ConfirmDialog 后焦点回到触发元素。
- Tooltip 的触发元素本身必须可聚焦。

### 12.2 语义

- 使用真实 button、a、input、select、textarea。
- 交互状态使用 aria-pressed、aria-selected、aria-checked、aria-expanded、aria-invalid。
- 表单 error 使用 role="alert" 并与控件 aria-describedby 关联。
- Toast 放入 aria-live="polite"，避免阻塞当前朗读。

### 12.3 视觉与对比

- 正文对比度 ≥ 4.5:1，大标题 ≥ 3:1。
- 焦点环与相邻背景 ≥ 3:1。
- 状态不可只靠颜色，必须同时有文字、图标或边框变化。
- 深色模式中检查 `--color-border`（10% 透明白）与 `--color-text-muted` 的实际对比。

### 12.4 动效与缩放

- 尊重 `prefers-reduced-motion`，统一降级时长。
- 200% 浏览器缩放下，表单与表格仍可使用。
- 不使用固定像素高度限制多行文本和错误信息。

## 13. 复用指南

### 13.1 最小接入

```tsx
import './design-system/tokens/tokens.css'
import './design-system/ui/base.css'
import './design-system/ui/elements.css'
import { Button, Field, Input, Panel, Tag } from './design-system/components/react'

export function ProfileForm() {
  return (
    <Panel title="个人资料" meta="仅自己可见">
      <Field label="显示名称" htmlFor="display-name" hint="最多 40 个字符">
        <Input id="display-name" placeholder="输入名称" />
      </Field>
      <div className="sh-panel__cta">
        <Tag tone="info">草稿</Tag>
        <Button>保存</Button>
      </div>
    </Panel>
  )
}
```

### 13.2 品牌化

- 覆盖 `--color-primary*`、`--color-ring` 与必要的 `--radius-*`。
- 保留语义色名称和 class 名称，不在组件中写品牌分支。
- 若需要多品牌主题，在容器上设置 `data-brand` 并为每个品牌定义变量块。

### 13.3 Tailwind 混用

- 布局使用 Tailwind，组件外观使用 `sh-*` 类。
- 不要用 `bg-black` 或 `rounded-[7px]` 覆盖 token 已定义的语义。
- 新增 token 时同步更新 `tokens.css`、`tokens.json` 与 `tailwind.css`。

### 13.4 禁止事项

- 不添加页面级 CSS、路由名、截图证据或业务数据。
- 不把主按钮颜色硬编码为黑色或蓝色。
- 不在一个组件里混用 `.sh-*` 与其它系统前缀。
- 不省略交互组件的键盘与 ARIA 行为。

## 14. 资产索引

| 路径 | 内容 |
| --- | --- |
| `tokens/tokens.css` | 浅/深语义色、6 组色阶、字体、尺度、阴影、动效 |
| `tokens/tokens.json` | 平台无关镜像 |
| `tokens/tailwind.css` | Tailwind v4 主题映射 |
| `ui/base.css` | Reset、字体、焦点、sr-only、reduced-motion |
| `ui/elements.css` | 基础元素 + 命令菜单、表格、键帽、代码、diff、时间线等模式 |
| `ui/preview.html` | 自包含预览、主题切换、浮层交互与图标网格 |
| `components/README.md` | React 组件说明 |
| `components/react/` | 25 个基础组件 + Separator、Table、CommandMenu |
| `icons/svg/` | 87 个 Lucide SVG |
| `icons/icon-nodes.ts` | 类型安全图标数据 |
| `icons/manifest.json` | 图标索引 |
| `icons/LICENSE-lucide.txt` | ISC 许可 |

校验：

```bash
node ../skills/design-asset-distillation/scripts/validate.mjs . --prefix sh --strict
```

验收重点：

- 浅色/深色切换后表面与文字层级清晰。
- 焦点环可见，Tabs、Dropdown、Modal 可键盘操作。
- 预览页无外部资源、无 console error。
- 图标数量与 manifest 一致。
