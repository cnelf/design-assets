# Components

`react/` 下是 27 个零业务依赖的 React 组件，直接消费 `../ui/elements.css` 的 `.fl-*` 语义类名。所有样式来自 `tokens/tokens.css` 的语义变量，不包含路由、store 或品牌逻辑。

## 约定

- 2 空格缩进、单引号、无分号。
- 圆角来自 `--radius-*`，颜色来自语义 token，不写死色值。
- 所有可交互元素都有 `:focus-visible` 高对比双环。
- 支持 `prefers-reduced-motion`；粗指针设备自动提升到 44px 触控目标。
- 浮层组件使用 `createPortal` 挂到 `document.body`，处理 Escape、遮罩点击、焦点循环与恢复。

## 核心组件

| 组件 | 类名 | 说明 | 关键 props / 状态 |
| --- | --- | --- | --- |
| `Avatar` | `.fl-avatar`（`--sm` / `--lg`） | 图片或首字母头像 | `src`, `alt`, `fallback`, `size` |
| `Banner` | `.fl-banner` + `--info`/`--success`/`--warn`/`--error` | 内联状态横幅 | `tone`, `title`, `onDismiss`；error 用 `role="alert"` |
| `Button` | `.fl-btn` + `--primary`/`--secondary`/`--subtle`/`--ghost`/`--danger` + `--sm`/`--lg` | 主要与次要操作 | `variant`, `size`, `icon`, `block`, `disabled` |
| `Checkbox` | `.fl-checkbox*` | 原生复选框 + token 样式 | `label` + 原生 input 属性 |
| `Chip` | `.fl-chip` | 筛选 / 切换芯片 | `pressed` → `aria-pressed` |
| `ConfirmDialog` | `.fl-confirm-overlay` / `.fl-confirm*` | 破坏性确认对话框 | `title`, `message`, `destructive`, `onConfirm`, `onCancel` |
| `Dropdown` | `.fl-dropdown*` | 菜单按钮：外部点击、Escape、方向键 | `trigger`, `items`, `align`, `label` |
| `EmptyState` | `.fl-empty*` | 图标 + 标题 + 描述 + CTA | `icon`, `title`, `description`, `actionLabel` |
| `Field` | `.fl-field*` | label + 控件 + hint/error | `label`, `htmlFor`, `hint`, `error`, `optional` |
| `Icon` | `.fl-icon` | 内联 Lucide SVG | `name`（`IconName`）, `size`, `label`, `strokeWidth` |
| `IconButton` | `.fl-icon-btn`（`--lg`） | 纯图标按钮 | `label`（必填）, `icon`, `large` |
| `Input` | `.fl-input` | 单行输入 | 原生 input 属性 + `invalid` |
| `Modal` | `.fl-modal-overlay` / `.fl-modal` / `--wide` | 通用模态框 | `open`, `title`, `actions`, `wide`, `onClose` |
| `Panel` | `.fl-panel*` | 带标题行的内容面板 | `title`, `meta`, `quiet`, `children` |
| `Progress` | `.fl-progress*` | 确定性 / 不确定性进度条 | `value`, `max`, `label`, `indeterminate`, `showValue` |
| `SearchField` | `.fl-search` | 带图标搜索框 | `value`, `onValueChange`, `label`, `icon` |
| `Select` | `.fl-select-wrap` / `.fl-select` | 带箭头的原生选择器 | 原生 select 属性 + `invalid` |
| `Skeleton` | `.fl-skel`（`--title`） | 加载占位 | `title` |
| `Spinner` | `.fl-spinner`（`--lg`） | 加载指示器 | `size`, `label` |
| `Switch` | `.fl-switch` | 开关按钮 | `checked`, `onCheckedChange`, `label` |
| `Tabs` | `.fl-tabs` / `.fl-tab` | 键盘可操作的标签栏 | `items`, `value`, `onChange`, `ariaLabel` |
| `Tag` | `.fl-tag` + `--neutral`/`--accent`/`--success`/`--warning`/`--danger`/`--info` | 状态标签 | `tone` |
| `Textarea` | `.fl-textarea` | 多行输入 | 原生 textarea 属性 + `invalid` |
| `Toaster` | `.fl-toaster` / `.fl-toast` | 右下堆叠 Toast | `toasts: { id, message, tone? }[]` |
| `Tooltip` | `.fl-tooltip`（`--bottom`） | CSS 悬浮提示 | `content`, `placement` |

## 桌面增强组件

| 组件 | 类名 | 说明 | 关键 props / 状态 |
| --- | --- | --- | --- |
| `CommandBar` | `.fl-commandbar*` | 高密度命令条，支持分组、按下态、分隔线 | `items`, `ariaLabel`；`role="toolbar"` |
| `Table` | `.fl-table-wrap` / `.fl-table` | 轻量数据表格，支持 dense、选中、行点击 | `columns`, `rows`, `rowKey`, `dense`, `onRowClick` |

## 用法示例

```tsx
import { Button, Field, Icon, Input, Modal, Toaster } from './components/react'
import { useState } from 'react'

function Example() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Field label="项目名称" htmlFor="project-name" hint="显示在项目列表中">
        <Input id="project-name" placeholder="输入名称" />
      </Field>
      <Button icon={<Icon name="plus" size="sm" />} onClick={() => setOpen(true)}>
        新建
      </Button>
      <Modal open={open} title="新建项目" onClose={() => setOpen(false)}>
        <p>填写项目基础信息后即可继续。</p>
      </Modal>
      <Toaster toasts={[{ id: '1', message: '已保存', tone: 'success' }]} />
    </>
  )
}
```

## 可访问性检查表

- 所有图标按钮必须有 `aria-label`；`IconButton` 同时输出 `data-label` / `title`。
- 切换型按钮用 `aria-pressed`，开关用 `role="switch"` + `aria-checked`。
- Tabs 支持左右方向键、Home、End；Dropdown 支持上下方向键、Escape 与焦点恢复。
- 弹层使用 `role="dialog"` + `aria-modal="true"`，关闭后恢复触发元素焦点。
- 表单错误用 `aria-invalid` + `role="alert"` 提示，并通过 `aria-describedby` 关联。
- 触屏：按钮、输入和标签页达到 44px；输入框小屏字号 16px 防止缩放。
- 动效：`prefers-reduced-motion: reduce` 时关闭旋转、闪动和位移动画。

## 扩展

- 新组件：先在 `ui/elements.css` 添加 `.fl-*` 样式，再在 `components/react/` 写函数组件并导出。
- 新图标：使用 `scripts/fetch_icons.mjs` 重建图标子集，保证 SVG、节点与 manifest 一致。
