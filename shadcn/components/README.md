# shadcn React Components

零业务依赖的 React 函数组件，所有样式通过 `.sh-*` 语义类与 token 完成。组件位于 `react/`，统一从 `react/index.ts` 导出。

## 导入

```tsx
import { Button, Field, Input, Panel, Tag } from './react'

export function Example() {
  return (
    <Panel title="账户设置" meta="示例">
      <Field label="显示名称" htmlFor="display-name">
        <Input id="display-name" placeholder="输入名称" />
      </Field>
      <Tag tone="success">已保存</Tag>
      <Button>保存更改</Button>
    </Panel>
  )
}
```

## 依赖与样式

```html
<link rel="stylesheet" href="../tokens/tokens.css" />
<link rel="stylesheet" href="../ui/base.css" />
<link rel="stylesheet" href="../ui/elements.css" />
```

组件只依赖 `react` 与 `react-dom`。使用 `Modal`、`ConfirmDialog` 时需要客户端渲染环境（`'use client'` 或非 RSC 入口）。

## 组件清单

| 组件 | 语义类 | 说明 |
| --- | --- | --- |
| `Button` | `.sh-btn` | primary / ghost / danger，sm 尺寸 |
| `IconButton` | `.sh-icon-btn` | 必填 label，同时输出 aria-label 与 title |
| `Chip` | `.sh-chip` | 可切换筛选，aria-pressed 驱动状态 |
| `Tag` | `.sh-tag` | neutral / accent / info / success / warning / danger |
| `SearchField` | `.sh-search` | 内置可访问 label 与搜索图标槽 |
| `Panel` | `.sh-panel` | 标题、元信息与内容插槽 |
| `Field` | `.sh-field` | label + hint/error 关联 |
| `Input` / `Textarea` | `.sh-input` / `.sh-textarea` | forwardRef，invalid 映射 aria-invalid |
| `Select` | `.sh-select` | 原生 select + token 化 chevron |
| `Checkbox` / `Switch` | `.sh-checkbox` / `.sh-switch` | 原生与 ARIA 双路径 |
| `Tabs` | `.sh-tabs` | 左右方向键切换，aria-selected |
| `Progress` / `Spinner` / `Skeleton` | `.sh-progress` / `.sh-spinner` / `.sh-skel` | 加载与进度反馈 |
| `Avatar` / `Banner` | `.sh-avatar` / `.sh-banner` | 头像兜底与状态横幅 |
| `EmptyState` | `.sh-empty` | 图标、标题、描述与 CTA |
| `Modal` / `ConfirmDialog` | `.sh-modal` / `.sh-confirm` | Portal、Escape、焦点循环与焦点恢复 |
| `Dropdown` / `Tooltip` / `Toaster` | `.sh-dropdown` / `.sh-tooltip` / `.sh-toaster` | 菜单、悬停提示与 live region 通知 |
| `Icon` | `.sh-icon` | 内联 Lucide 子集，类型安全的 IconName |

## 系统扩展组件

- `Separator`
- `Table`
- `CommandMenu`

## 约定

- 组件不写死业务文案、路由或数据请求；默认文案仅提供可覆盖的无障碍兜底。
- 交互组件必须保留 hover、focus-visible、disabled、aria 状态与 reduced-motion 降级。
- 浮层组件通过 portal 渲染，并支持 Escape 关闭与焦点恢复。
- 新增组件时同步更新 `ui/elements.css`、`react/index.ts` 与本清单。
