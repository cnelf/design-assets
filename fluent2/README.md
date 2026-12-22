# Fluent 2 — 可复用设计系统

精密、克制、桌面级高密度软件界面。本目录只保留可跨项目复用的设计资产，不包含具体页面、路由或业务代码。

## 快速开始

```html
<link rel="stylesheet" href="tokens/tokens.css" />
<link rel="stylesheet" href="ui/base.css" />
<link rel="stylesheet" href="ui/elements.css" />
```

- 预览：浏览器直接打开 `ui/preview.html`。
- Tailwind v4：先引入 `tokens/tokens.css`，再引入 `tokens/tailwind.css`。
- 其它平台：读取 `tokens/tokens.json`。
- React：从 `components/react` 导入 27 个零业务组件。
- 深色主题：在 `<html>` 或任意祖先添加 `.dark`。
- 紧凑密度：添加 `data-density="compact"`；宽松密度使用 `data-density="spacious"`。

## 目录

```text
fluent2/
├── README.md
├── design.md
├── tokens/        tokens.css / tokens.json / tailwind.css
├── ui/            base.css / elements.css / preview.html
├── components/    README.md + react/
└── icons/         svg/ + icon-nodes.ts + manifest.json + LICENSE-lucide.txt
```

## 核心特征

- 14px 基准正文、4px 控件圆角、32px 默认控件高度，支持紧凑与宽松密度。
- 品牌蓝 `#0f6cbd` + 中性灰阶梯；亮色和暗色均使用同一组语义 token。
- 两级阴影保持边缘清晰，浮层使用 4 / 8 / 16 / 64 档 elevation。
- 2px 高对比焦点环、键盘驱动 Tabs / Dropdown / Modal、44px 触控降级。
- 27 个 React 组件、107 个 Lucide 图标、1 个自包含预览页。

## 约定

- CSS 命名空间：`.fl-*`。
- 语义 token：`--color-*`、`--font-*`、`--space-*`、`--radius-*`、`--shadow-*`、`--ds-*`。
- 组件只依赖语义 token 与语义类，不依赖具体业务状态或路由。
- 设计规范见 [design.md](design.md)，组件说明见 [components/README.md](components/README.md)。

## 验证

```bash
node ../skills/design-asset-distillation/scripts/validate.mjs . --prefix fl --strict
```

在浏览器中打开 `ui/preview.html`，确认浅色/深色切换、弹窗、Tabs、Tooltip、图标网格和响应式布局正常，且控制台无报错。
