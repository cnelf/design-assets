# Atlassian — 可复用设计系统

协作工作台 · 中性表面 · 紧凑控件与清晰状态。一套可直接复用的 **Tokens + CSS Elements + React Components + Icons** 设计资产；不包含源站页面、业务路由或页面级 CSS。

## 快速开始

```html
<link rel="stylesheet" href="tokens/tokens.css" />
<link rel="stylesheet" href="ui/base.css" />
<link rel="stylesheet" href="ui/elements.css" />
```

- 预览：浏览器打开 `ui/preview.html`，可切换浅色 / 深色。
- Tailwind v4：先引入 `tokens/tokens.css`，再引入 `tokens/tailwind.css`。
- 其它平台：读取 `tokens/tokens.json`。
- React：从 `components/react` 导入组件与 props 类型。
- 图标：使用 `icons/icon-nodes.ts` 或 `icons/svg/`。

## 目录

```text
atlassian/
├── README.md
├── design.md
├── tokens/
│   ├── tokens.css
│   ├── tokens.json
│   └── tailwind.css
├── ui/
│   ├── base.css
│   ├── elements.css
│   └── preview.html
├── components/
│   ├── README.md
│   └── react/                31 个组件 + index.ts
└── icons/                    107 个 Lucide SVG + 节点 + 清单 + 许可
```

## 命名空间与主题

| 项目 | 约定 |
| --- | --- |
| CSS 类前缀 | `.at-*` |
| 组件测量变量 | `--at-*` |
| 语义 token | `--color-*` / `--font-*` / `--space-*` / `--radius-*` / `--shadow-*` |
| 主题切换 | `<html class="dark">` 或 `[data-theme="dark"]` |
| 图标线宽 | 默认 1.75，尺寸 14 / 16 / 20 / 24 |

## 组件清单

Avatar、Banner、Button、Checkbox、Chip、ConfirmDialog、Dropdown、EmptyState、Field、Icon、IconButton、Input、Modal、Panel、Progress、SearchField、Select、Skeleton、Spinner、Switch、Tabs、Tag、Textarea、Toaster、Tooltip、Accordion、Breadcrumb、CommandMenu、Pagination、SegmentedControl、Table。

详见 [components/README.md](components/README.md) 与 [design.md](design.md)。

## 来源与许可

- 设计规范与基础 token 依据：公开设计 token 包与官方文档，版本 1.0.0，采集日期 2026-12-20。
- 图标来自 [Lucide](https://lucide.dev)，ISC 许可；许可见 `icons/LICENSE-lucide.txt`。
- 组件与 CSS 为本资产包的可复用实现，可在项目中按需复制、裁剪和覆盖 token。
