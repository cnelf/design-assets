# Atlassian Components

Atlassian 的 React 组件库：零业务依赖、可访问、只消费语义 class 与 CSS token。

## 使用

```tsx
import { Button, Field, Input, Tag } from './react'

export function Example() {
  return (
    <>
      <Field label="名称" htmlFor="name" hint="显示在列表中">
        <Input id="name" placeholder="输入名称" />
      </Field>
      <Tag tone="info">草稿</Tag>
      <Button variant="primary">保存</Button>
    </>
  )
}
```

## 组件清单（31）

| 组件 | Props | 要点 |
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

## 约定

- CSS 命名空间：`.at-*`；所有颜色与尺寸从 token 派生。
- 组件只接收 props 和语义 class，不依赖路由、全局 store 或具体业务字段。
- 交互组件支持键盘与可见焦点；浮层组件使用 `createPortal`。
- 图标由 `icons/icon-nodes.ts` 提供类型安全的 `IconName`。
- 主题切换由外层 `.dark` 或 `data-theme="dark"` 控制，组件无需感知。
- 组件代码使用 2 空格、单引号、无分号。
