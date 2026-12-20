# Component Catalog — 组件清单与实现要点

每个组件：`.tsx`（只吃 props + 语义类） + `.ds-*` 样式。零业务依赖。

## 必做（约 20 个）

| 组件 | 类名 | 要点 |
| --- | --- | --- |
| Button | `.ds-btn` + primary/ghost/danger + sm | 40px 高，hover 上浮 1px，focus-visible 2px accent |
| IconButton | `.ds-icon-btn` | `aria-label` 必填，`data-label`/`title` 同时给；30/40px |
| Chip | `.ds-chip` | `aria-pressed` 驱动选中反色 |
| Tag | `.ds-tag` + tone | 22px 高，8px 圆角 |
| SearchField | `.ds-search` | 内嵌 `<label class="sr-only">`，focus-within 变边框 |
| Panel | `.ds-panel` | 标题行 + 内容 + CTA 槽 |
| Field | `.ds-field` | label + 控件 + hint/error；错误 `role="alert"`，`aria-describedby` 关联 |
| Input | `.ds-input` | `forwardRef`，`invalid` → `aria-invalid` |
| Textarea | `.ds-textarea` | 同上 |
| Select | `.ds-select` + `.ds-select-wrap` | 原生 select + 自绘 chevron |
| Checkbox | `.ds-checkbox` | 原生 input 隐藏 + `.ds-checkbox__box` 自绘 |
| Switch | `.ds-switch` | `role="switch"` + `aria-checked` |
| Tabs | `.ds-tabs` / `.ds-tab` | 左右方向键移动、`aria-selected` |
| Progress | `.ds-progress` | `role="progressbar"` + 数值 |
| Avatar | `.ds-avatar` | 图片 + 首字母兜底 |
| Banner | `.ds-banner` + tone | error 用 `role="alert"` |
| Spinner | `.ds-spinner` | `role="status"`，reduced-motion 静态 |
| Skeleton | `.ds-skel` | `aria-hidden`，1.4s shimmer |
| EmptyState | `.ds-empty` | 图标底 + 标题 + 描述 + CTA |
| Modal | `.ds-modal` | portal、Escape、遮罩点击、Tab 焦点循环、恢复焦点 |
| ConfirmDialog | `.ds-confirm` | 同 Modal，360px 紧凑型 |
| Dropdown | `.ds-dropdown` | 点击外部/Escape 关闭，`role="menu"` |
| Toaster | `.ds-toaster` / `.ds-toast` | `role="status" aria-live="polite"` |
| Tooltip | `.ds-tooltip` | CSS `data-tooltip`，hover/focus-visible |
| Icon | `.ds-icon` | 内联 SVG，`size` 走像素或 sm/md/lg/xl，`label` 缺省时 `aria-hidden` |

## 写法约定
- 2 空格缩进、单引号、无分号。
- 颜色只用 token，禁止写死色值（白字在 error 底上可例外）。
- 每个交互组件都有 hover / focus-visible / disabled 状态。
- 浮层组件 `createPortal` 到 `document.body`。
- 导出集中在 `index.ts`，同时导出 props 类型。
- 图标组件从 `icon-nodes.ts` 取节点，`type IconName = keyof typeof ICON_NODES` 保证类型安全。

## 可选（按源站需要）
Accordion、Breadcrumb、Pagination、Stepper、DatePicker、Popover、Drawer、Table、CommandMenu、SegmentedControl。
