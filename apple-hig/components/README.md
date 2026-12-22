# Apple HIG React 组件

`react/` 提供 28 个零业务依赖函数组件，统一消费 `.hig-*` 语义类与 `tokens/tokens.css`。组件在 Web 上映射 Apple HIG 的交互模式，不调用任何 Apple 私有平台 API。

## 导入

```tsx
import {
  Button,
  Field,
  Input,
  Modal,
  SegmentedControl,
  Sidebar,
  Tabs,
  Toolbar,
} from './components/react'
```

图标组件依赖 `../icons/icon-nodes`。复制组件到其它项目时，请保持 `components/react` 与 `icons/icon-nodes.ts` 的相对位置。

## 组件清单

### 基础与操作

| 组件 | 主要 props | 说明 |
| --- | --- | --- |
| `Button` | `variant: primary \| secondary \| plain \| destructive`、`size: sm \| md \| lg`、`icon`、`iconAfter`、`block` | 默认 `type="button"`；primary 使用 System Blue |
| `IconButton` | `label`、`icon`、`large` | 圆形 44 / 52px；自动设置 `aria-label` 与 `title` |
| `Chip` | `pressed`、`children` | 胶囊筛选按钮，使用 `aria-pressed` |
| `Avatar` | `src`、`alt`、`fallback`、`size` | 32 / 40 / 56px，无图时显示前两个字符 |
| `Icon` | `name`、`size: sm \| md \| lg \| xl \| number`、`label`、`strokeWidth` | 尺寸 13 / 17 / 20 / 26px；无 label 时为装饰图标 |

### 表单

| 组件 | 主要 props | 说明 |
| --- | --- | --- |
| `Field` | `label`、`htmlFor`、`hint`、`error`、`optional` | 13px semibold 标签 + hint/error 关联 |
| `Input` | `invalid` + 原生 input 属性 | 44px 高、10px 圆角；`invalid` 映射 `aria-invalid` |
| `Textarea` | `invalid` + 原生 textarea 属性 | 支持 ref 透传 |
| `Select` | `invalid` + 原生 select 属性 | 自动渲染 chevron |
| `SearchField` | `value`、`onValueChange`、`label`、`icon` | 受控搜索框；label 通过 `sr-only` 关联 |
| `Checkbox` | 原生 checkbox 属性、`label` | 22px 方形复选框，支持 ref |
| `Switch` | `checked`、`onCheckedChange`、`label` | 51×31px iOS 风格开关，`role="switch"` |

### 导航

| 组件 | 主要 props | 说明 |
| --- | --- | --- |
| `SegmentedControl` | `items`、`value`、`onChange`、`ariaLabel`、`fullWidth` | `role="radiogroup"` 单选；方向键、Home/End 循环 |
| `Sidebar` | `items`、`value`、`onChange`、`ariaLabel`、`title`、`footer` | 248px 分组侧栏；`aria-current="page"` |
| `Toolbar` | `ariaLabel`、`children` | `role="toolbar"`；ArrowLeft/Right、Home/End 移动焦点 |
| `Tabs` | `items`、`value`、`onChange`、`ariaLabel` | 受控 Tabs，roving tabindex，44px 高 |
| `Dropdown` | `trigger`、`items`、`align`、`label` | thick 材质菜单；方向键、Home/End、Escape 与外部点击 |

### 容器与反馈

| 组件 | 主要 props | 说明 |
| --- | --- | --- |
| `Panel` | `title`、`meta`、`quiet` | 12px 圆角卡片；quiet 去除阴影与实底 |
| `Banner` | `tone: info \| success \| warn \| error`、`title`、`onDismiss` | error 为 `role="alert"`，其余为 `role="status"` |
| `Tag` | `tone: neutral \| accent \| success \| warning \| danger \| info` | 22px 高小标签 |
| `Progress` | `value`、`max`、`label`、`showValue`、`indeterminate` | 4px 进度轨道；不确定模式有加载文案 |
| `Skeleton` | `title` + div 属性 | 独立占位时 `aria-hidden` |
| `Spinner` | `size: md \| lg`、`label` | `role="status"`，默认 label「加载中」 |
| `EmptyState` | `icon`、`title`、`description`、`actionLabel`、`onAction` | 单个主要 CTA；图标装饰时隐藏 |
| `Tooltip` | `content`、`placement: left \| bottom` | thick 材质视觉补充，不替代可访问名称 |
| `Toaster` | `toasts` 数组 | `role="status"`、`aria-live="polite"` |

### 浮层

| 组件 | 主要 props | 说明 |
| --- | --- | --- |
| `Modal` | `open`、`title`、`actions`、`wide`、`onClose` | Portal、thick 材质、焦点循环、Escape / 遮罩关闭、焦点恢复 |
| `ConfirmDialog` | `title`、`message`、`confirmLabel`、`cancelLabel`、`destructive`、`onConfirm`、`onCancel` | 300px Alert 风格；初始焦点位于取消；破坏性按钮红色 |

## 组合建议

```tsx
<Panel title="通知">
  <Field label="邮箱" htmlFor="notify-email" hint="仅用于重要更新">
    <Input id="notify-email" type="email" placeholder="name@example.com" />
  </Field>
  <div className="hig-row" style={{ marginTop: 16, justifyContent: 'flex-end' }}>
    <Button variant="plain">取消</Button>
    <Button variant="primary">保存</Button>
  </div>
</Panel>
```

## 可访问性约定

- 图标按钮必须提供 `label`；纯装饰图标不要传 `label`。
- 模态类组件只在 `open` 时访问 `document`，可用于 SSR。
- `SegmentedControl` 使用 `radiogroup`，`Sidebar` 使用 `aria-current`，`Toolbar` 使用 `role="toolbar"`。
- 浮层打开时保存并恢复原焦点；Tab 焦点循环在浮层内。
- 颜色状态必须配合文字或图标；错误字段需要 `aria-invalid` 和错误文案。
- 材质类在 `prefers-reduced-transparency` 下自动回退为实色；动画遵循 `prefers-reduced-motion`。
- 粗指针环境所有关键控件提升到 44px 命中区。

## 验证

```bash
node ../skills/design-asset-distillation/scripts/validate.mjs . --prefix hig --strict
```

组件类型检查可使用项目现有 TypeScript 配置，要求 `jsx: react-jsx` 与 `strict: true`。
