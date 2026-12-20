# Sitor — 暖纸墨色设计系统

一套可直接复用的暖纸墨色设计系统：**Tokens + CSS Elements + React Components + Icons**。不依赖任何具体产品、品牌或路由。

## 快速开始

```html
<link rel="stylesheet" href="tokens/tokens.css" />
<link rel="stylesheet" href="ui/base.css" />
<link rel="stylesheet" href="ui/elements.css" />
```

- 看效果：浏览器打开 `ui/preview.html`。
- 接入 Tailwind v4：引入 `tokens/tailwind.css` 的 `@theme inline` 映射。
- 其它平台：读取 `tokens/tokens.json`。
- React 项目：从 `components/react` 导入，组件只依赖语义 CSS 类。

## 目录

```
sitor/
├── README.md                    本文件
├── design.md                    通用设计语言（原则 / 色彩 / 字体 / 布局 / 组件 / 复用）
├── tokens/
│   ├── tokens.css               CSS 变量：明暗语义色、阅读主题、划线色、间距圆角阴影
│   ├── tokens.json              平台无关 token 数据
│   └── tailwind.css             Tailwind v4 @theme 映射
├── ui/
│   ├── base.css                 Reset / 基础排版 / 焦点 / 无障碍辅助
│   ├── elements.css             全部元素与组件样式（.ds-* 命名空间）
│   └── preview.html             设计系统预览（含 120 图标）
├── components/
│   ├── README.md                组件目录与 props
│   └── react/                   25 个零业务依赖 React 组件 + index.ts
└── icons/
    ├── svg/                     120 个 Lucide 图标 SVG
    ├── icon-nodes.ts            Icon 组件使用的节点数据 + IconName 类型
    ├── manifest.json            图标清单（名称 + 标签）
    └── LICENSE-lucide.txt       ISC 许可
```

## 主题机制

| 主题层 | 切换方式 | 变量前缀 |
| --- | --- | --- |
| 应用浅/深色 | `<html class="dark">` | `--color-*` / `--ds-*` / `--paper-*` |
| 阅读器 7 主题 | `data-reader-theme="paper\|cream\|linen\|moss\|slate\|night\|black"` | `--sr-*` |
| 划线色板 | 固定常量 | `--hl-*`（yellow/green/blue/pink） |

## 组件清单

`Avatar` `Banner` `Button` `Checkbox` `Chip` `ConfirmDialog` `Dropdown` `EmptyState` `Field` `Icon` `IconButton` `Input` `Modal` `Panel` `Progress` `SearchField` `Select` `Skeleton` `Spinner` `Switch` `Tabs` `Tag` `Textarea` `Toaster` `Tooltip`

## 图标

120 个 Lucide 常用图标，`stroke-width` 1.75，按 `sm(14) / md(17) / lg(19) / xl(26)` 或任意像素尺寸渲染。

```tsx
import { Icon, IconButton } from './components/react'

<Icon name="book-open" size="lg" />
<IconButton label="搜索" icon={<Icon name="search" />} />
```

## 来源

- 设计 token 与元素层在暖纸、墨色、书卷气方向上的长期沉淀。
- 图标来自 [Lucide](https://lucide.dev)（ISC），许可文件见 `icons/LICENSE-lucide.txt`。
