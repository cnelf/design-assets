# Material 3 — 可复用设计系统

以动态色彩角色、柔和形状阶梯、surface container 层级和触感反馈为核心的跨端 Web 设计系统。本目录只保留可跨项目复用的设计资产，不包含具体业务页面、路由或整站样式。

## 快速开始

```html
<link rel="stylesheet" href="tokens/tokens.css" />
<link rel="stylesheet" href="ui/base.css" />
<link rel="stylesheet" href="ui/elements.css" />
```

- 预览：浏览器直接打开 `ui/preview.html`。
- Tailwind v4：先引入 `tokens/tokens.css`，再引入 `tokens/tailwind.css`。
- 其它平台：读取 `tokens/tokens.json`。
- React：从 `components/react` 导入 28 个零业务组件。
- 深色主题：在 `<html>` 或任意祖先添加 `.dark`。
- 触控环境：自动把按钮、输入和导航目标提升到 48px。

## 目录

```text
material3/
├── README.md
├── design.md
├── tokens/        tokens.css / tokens.json / tailwind.css
├── ui/            base.css / elements.css / preview.html
├── components/    README.md + react/
└── icons/         svg/ + icon-nodes.ts + manifest.json + LICENSE-lucide.txt
```

## 核心特征

- 以 `#6750a4` 为基线种子色的完整 Material 3 静态 color roles，支持运行时替换动态色。
- 5 级 surface container、成对的 `on-*` 前景色、3 级状态层与明暗主题。
- 4 / 8 / 12 / 16 / 28 / pill 形状阶梯，40px 默认控件高度与 48px 触控命中区。
- Roboto / 系统无衬线字体栈，完整 Display → Label 字号阶梯；不加载远程字体。
- 28 个 React 组件，包含 `NavigationRail`、`Sheet`、`SegmentedButton` 等 M3 专属模式。
- 107 个 Lucide 图标与完全自包含的交互式预览页。

## 命名约定

- CSS 命名空间：`.m3-*`。
- M3 角色 token：`--m3-*`。
- 通用语义 token：`--color-*`、`--font-*`、`--space-*`、`--radius-*`、`--shadow-*`、`--ds-*`。
- 状态属性：优先使用原生 `disabled`、`aria-pressed`、`aria-checked`、`aria-selected`、`aria-current`、`aria-invalid`。
- 组件只依赖语义 token 与语义类，不依赖具体业务状态或路由。

## 验证

```bash
node ../skills/design-asset-distillation/scripts/validate.mjs . --prefix m3 --strict
```

在浏览器中打开 `ui/preview.html`，确认浅色/深色切换、NavigationRail、SegmentedButton、Tabs、Dropdown、Modal、Sheet 与 107 个图标正常，控制台无报错。

完整设计约束见 [design.md](design.md)，组件 API 见 [components/README.md](components/README.md)。
