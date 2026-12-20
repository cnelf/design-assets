# Components

`react/` 下是 25 个零业务依赖的 React 组件，直接消费 `../ui/elements.css` 的 `.ds-*` 语义类名。不引入任何业务 store、路由或品牌逻辑；所有样式来自 `tokens/tokens.css` 的语义变量。

## 约定

- 2 空格缩进、单引号、无分号。
- 圆角来自 `--radius-*`，颜色来自语义 token，不写死色值。
- 所有可交互元素都有 `:focus-visible` 轮廓（2px `--color-accent`）。
- 支持 `prefers-reduced-motion`；触屏目标高度 ≥ 40–46px。
- 浮层组件使用 `createPortal` 挂到 `document.body`，处理 Escape、遮罩点击、焦点循环与恢复。

## 组件清单

| 组件 | 类名 | 说明 | 关键 props / 状态 |
| --- | --- | --- | --- |
| `Avatar` | `.ds-avatar`（`--sm` / `--lg`） | 头像 / 首字母占位 | `src`, `alt`, `fallback`, `size` |
| `Banner` | `.ds-banner` + `--info`/`--success`/`--warn`/`--error` | 内联状态横幅 | `tone`, `title`, `onDismiss`；error 用 `role="alert"` |
| `Button` | `.ds-btn` + `--primary`/`--ghost`/`--danger` + `--sm` | 主 / 次 / 危险操作 | `variant`, `size`, `icon`, `disabled` |
| `Checkbox` | `.ds-checkbox*` | 原生复选框 + token 样式 | `label`, 原生 input 属性 |
| `Chip` | `.ds-chip` | 分段筛选胶囊 | `pressed` → `aria-pressed` |
| `ConfirmDialog` | `.ds-confirm-overlay` / `.ds-confirm*` | 破坏性确认弹窗 | `title`, `message`, `confirmLabel`, `cancelLabel`, `destructive`, `onConfirm`, `onCancel` |
| `Dropdown` | `.ds-dropdown*` | 点击外部 / Escape 关闭菜单 | `trigger`, `items`, `align`, `label` |
| `EmptyState` | `.ds-empty*` | 图标 + 标题 + 描述 + CTA | `icon`, `title`, `description`, `actionLabel`, `onAction` |
| `Field` | `.ds-field*` | 表单字段外壳：label + 控件 + 提示/错误 | `label`, `htmlFor`, `hint`, `error`, `optional` |
| `Icon` | `.ds-icon` | 内联 Lucide SVG | `name`（`IconName`）, `size`, `label`, `strokeWidth` |
| `IconButton` | `.ds-icon-btn`（`--lg`） | 纯图标按钮 | `label`（必填）, `icon`, `large` |
| `Input` | `.ds-input` | 单行输入 | 原生 input 属性 + `invalid` |
| `Modal` | `.ds-modal-overlay` / `.ds-modal` / `--wide` | 通用模态框 | `open`, `title`, `actions`, `wide`, `onClose` |
| `Panel` | `.ds-panel` + `__title` / `__cta` | 带标题行的内容面板 | `title`, `meta`, `children` |
| `Progress` | `.ds-progress*` | 线性进度条 | `value`, `max`, `label`, `showValue` |
| `SearchField` | `.ds-search` | 带图标搜索框 | `value`, `onValueChange`, `label`, `icon` |
| `Select` | `.ds-select-wrap` / `.ds-select` | 带箭头的原生选择器 | 原生 select 属性 + `invalid` |
| `Skeleton` | `.ds-skel`（`--title`） | 加载占位 | `title` |
| `Spinner` | `.ds-spinner`（`--lg`） | 加载指示器 | `size`, `label` |
| `Switch` | `.ds-switch` | 开关按钮 | `checked`, `onCheckedChange`, `label` |
| `Tabs` | `.ds-tabs` / `.ds-tab` | 标签页导航条 | `items`, `value`, `onChange`, `ariaLabel` |
| `Tag` | `.ds-tag` + `--fresh`/`--accent`/`--mastered`/`--plain` | 状态标签 | `tone` |
| `Textarea` | `.ds-textarea` | 多行输入 | 原生 textarea 属性 + `invalid` |
| `Toaster` | `.ds-toaster` / `.ds-toast` | 底部堆叠 Toast | `toasts: { id, message }[]` |
| `Tooltip` | `.ds-tooltip`（`--bottom`） | CSS 悬浮提示 | `content`, `placement` |

## 用法示例

```tsx
import { Button, Field, Input, Icon, Modal, Toaster } from './components/react'
import { useState } from 'react'

function Example() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Field label="书名" htmlFor="title" hint="显示在卡片上">
        <Input id="title" placeholder="输入书名" />
      </Field>
      <Button icon={<Icon name="plus" size="sm" />} onClick={() => setOpen(true)}>
        新建
      </Button>
      <Modal open={open} title="新建条目" onClose={() => setOpen(false)}>
        <p className="ds-modal__body">弹窗正文。</p>
      </Modal>
      <Toaster toasts={[{ id: '1', message: '已保存' }]} />
    </>
  )
}
```

## 可访问性检查表

- 所有图标按钮必须有 `aria-label`；`IconButton` 同时输出 `data-label` / `title`。
- 切换型按钮用 `aria-pressed`，开关用 `role="switch"` + `aria-checked`，当前导航用 `aria-current="page"`。
- 弹层：`role="dialog"` + `aria-modal="true"` + `aria-labelledby`，关闭后恢复触发元素焦点。
- 表单错误用 `aria-invalid` + `role="alert"` 提示。
- 触屏：chip 36px、按钮 44–46px、移动端输入框字号 16px 防 iOS 缩放。
- 动效：`prefers-reduced-motion: reduce` 时动画降级为 fade 或直接禁用。

## 扩展

- 新组件：先在 `ui/elements.css` 添加 `.ds-*` 样式，再在 `components/react/` 写只吃 props 的函数组件，并在此表登记。
- 新图标：把 Lucide SVG 放进 `icons/svg/`，在 `icons/icon-nodes.ts` 添加节点，再更新 `icons/manifest.json`。
