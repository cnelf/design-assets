# Material 3 React 组件

`react/` 提供 28 个零业务依赖函数组件，统一消费 `.m3-*` 语义类与 `tokens/tokens.css`。所有交互组件默认保留键盘操作、ARIA 语义、focus-visible 和禁用状态。

## 导入

```tsx
import {
  Button,
  Chip,
  Field,
  Input,
  NavigationRail,
  SegmentedButton,
  Sheet,
  Tabs,
  Toaster,
} from './components/react'
```

图标组件依赖 `../icons/icon-nodes`。复制组件到其它项目时，请保持 `components/react` 与 `icons/icon-nodes.ts` 的相对位置。

## 组件清单

### 基础与操作

| 组件 | 主要 props | 说明 |
| --- | --- | --- |
| `Button` | `variant: filled \| tonal \| outlined \| text \| elevated \| danger`、`size: sm \| md \| lg`、`icon`、`iconAfter`、`block` | 默认 `type="button"`；filled 用于唯一主操作 |
| `IconButton` | `label`、`icon`、`large` | 自动设置 `aria-label` 与 `title`，必须提供可读 label |
| `Chip` | `pressed`、`children` | 筛选芯片，使用 `aria-pressed` 表达切换 |
| `Avatar` | `src`、`alt`、`fallback`、`size` | 无图时使用前两个字符作为可读 fallback |
| `Icon` | `name`、`size: sm \| md \| lg \| xl \| number`、`label`、`strokeWidth` | 不传 label 时视为装饰图标 |

### 表单

| 组件 | 主要 props | 说明 |
| --- | --- | --- |
| `Field` | `label`、`htmlFor`、`hint`、`error`、`optional` | 组织标签、说明与错误提示，不重复渲染输入控件 |
| `Input` | `invalid` + 原生 input 属性 | `invalid` 映射到 `aria-invalid` |
| `Textarea` | `invalid` + 原生 textarea 属性 | 支持 ref 透传 |
| `Select` | `invalid` + 原生 select 属性 | 自动渲染 chevron，保持原生命令与键盘行为 |
| `SearchField` | `value`、`onValueChange`、`label`、`icon` | 受控搜索框，label 通过 `sr-only` 关联 |
| `Checkbox` | 原生 checkbox 属性、`label` | 支持 ref 与 indeterminate 视觉预留 |
| `Switch` | `checked`、`onCheckedChange`、`label` | `role="switch"` 与 `aria-checked` 同步 |

### 导航

| 组件 | 主要 props | 说明 |
| --- | --- | --- |
| `Tabs` | `items`、`value`、`onChange`、`ariaLabel` | 受控 Tabs；支持 ArrowLeft/Right、Home/End 与 roving tabindex |
| `NavigationRail` | `items`、`value`、`onChange`、`ariaLabel`、`header`、`footer` | 80px 折叠导航栏；当前项使用 `aria-current="page"` |
| `SegmentedButton` | `items`、`value`、`onChange`、`ariaLabel`、`fullWidth` | `role="radiogroup"` 单选分段；方向键循环并移动焦点 |
| `Dropdown` | `trigger`、`items`、`align`、`label` | 菜单支持方向键、Home/End、Escape 与外部点击关闭 |

### 容器与反馈

| 组件 | 主要 props | 说明 |
| --- | --- | --- |
| `Panel` | `title`、`meta`、`quiet` | Surface container 面板，可切换安静描边变体 |
| `Banner` | `tone: info \| success \| warn \| error`、`title`、`onDismiss` | error 使用 `role="alert"`，其余使用 `role="status"` |
| `Tag` | `tone: neutral \| accent \| success \| warning \| danger \| info` | 紧凑状态标签，避免只靠颜色表达状态 |
| `Progress` | `value`、`max`、`label`、`showValue`、`indeterminate` | 4px 进度轨道；不确定模式提供加载文案 |
| `Skeleton` | `title` + div 属性 | 仅作为占位，不承载真实文本 |
| `Spinner` | `size: md \| lg`、`label` | `role="status"` 并带有默认可读标签 |
| `EmptyState` | `icon`、`title`、`description`、`actionLabel`、`onAction` | 保持单个主 CTA，不堆叠操作 |
| `Tooltip` | `content`、`placement: left \| bottom` | 仅作视觉补充，不替代可读名称 |
| `Toaster` | `toasts` 数组 | 使用 `role="status"` 与 `aria-live="polite"` |

### 浮层

| 组件 | 主要 props | 说明 |
| --- | --- | --- |
| `Modal` | `open`、`title`、`actions`、`wide`、`onClose` | Portal 渲染、焦点循环、Escape 与遮罩关闭、焦点恢复 |
| `ConfirmDialog` | `title`、`message`、`confirmLabel`、`cancelLabel`、`destructive`、`onConfirm`、`onCancel` | 初始焦点位于取消按钮；破坏性操作使用 error 色 |
| `Sheet` | `open`、`title`、`actions`、`side: bottom \| right`、`onClose` | Bottom / Right 两种抽屉，移动端自动全宽 |

## 组合建议

```tsx
<Panel title="通知" meta="刚刚更新">
  <Field label="接收地址" htmlFor="notify-email" hint="仅用于系统通知">
    <Input id="notify-email" type="email" placeholder="name@example.com" />
  </Field>
  <div className="m3-row" style={{ marginTop: 16 }}>
    <Button variant="filled">保存</Button>
    <Button variant="text">取消</Button>
  </div>
</Panel>
```

## 可访问性约定

- 图标按钮必须提供 `label`；纯装饰图标不要传 `label`。
- 模态类组件只能在 `open` 时访问 `document`，可用于 SSR。
- `Tabs`、`SegmentedButton`、`NavigationRail`、`Dropdown` 均为受控组件，由父级保存当前值。
- 浮层打开时记录并恢复原焦点；Tab 焦点循环在浮层内。
- 颜色状态必须配合文本或图标；`invalid`/`error` 需要可见错误文案。
- 所有动画都遵循 `prefers-reduced-motion`，粗指针环境自动提升触控目标。

## 验证

```bash
node ../skills/design-asset-distillation/scripts/validate.mjs . --prefix m3 --strict
```

组件类型检查可使用项目现有 TypeScript 配置，要求 `jsx: react-jsx` 与 `strict: true`。
