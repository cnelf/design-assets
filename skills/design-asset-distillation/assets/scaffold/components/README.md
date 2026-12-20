# Components

`react/` 下是零业务依赖的 React 组件，直接消费 `ui/elements.css` 的 `.{{PREFIX}}-*` 语义类。

## 约定

- 2 空格缩进、单引号、无分号。
- 颜色、圆角、间距只用 token，不写死色值。
- 交互元素提供 hover / focus-visible / disabled 状态。
- 浮层组件处理 Escape、遮罩点击、焦点循环与焦点恢复。
- 所有图标按钮提供 `aria-label`。

## 组件清单

| 组件 | 类名 | 说明 | 关键 props |
| --- | --- | --- | --- |
| Button | `.{{PREFIX}}-btn` | 主要操作按钮 | `variant`, `size`, `disabled` |
| Input | `.{{PREFIX}}-input` | 单行输入 | 原生 input 属性 + `invalid` |
| Panel | `.{{PREFIX}}-panel` | 内容面板 | `title`, `children` |
| Tag | `.{{PREFIX}}-tag` | 状态标签 | `tone` |

## 扩展

先在 `ui/elements.css` 增加 `.{{PREFIX}}-*` 样式，再在 `components/react/` 实现组件并更新本表。
