# Apple HIG — 可复用 Web 设计系统

基于 Apple Human Interface Guidelines 整理的 Web 参考映射：系统字体层级、System Colors、四级 label、材质与 Liquid Glass 降级、44px 触控目标、Sidebar / Toolbar / Segmented Control。本目录只保留可跨项目复用资产，不包含 Apple 私有字体、平台 API、业务页面或站点 CSS。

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
- 深色外观：在 `<html>` 或任意祖先添加 `.dark`。
- 触控设备：粗指针环境自动将控件命中区提升到 44px。
- 材质降级：系统设置 `prefers-reduced-transparency: reduce` 时自动回退到实色表面。

## 目录

```text
apple-hig/
├── README.md
├── design.md
├── tokens/        tokens.css / tokens.json / tailwind.css
├── ui/            base.css / elements.css / preview.html
├── components/    README.md + react/
└── icons/         svg/ + icon-nodes.ts + manifest.json + LICENSE-lucide.txt
```

## 核心特征

- iOS 与 macOS 两套字号层级，使用本地 SF Pro / 系统字体回退栈，不嵌入字体。
- System Colors、四级 label、fill / separator 与明暗外观的完整 Web token 映射。
- 四档材质（ultraThin / thin / regular / thick）与两档 Liquid Glass 降级方案。
- 44px 常规控件、32 / 52px 尺寸变体，28 / 32 / 44 / 52 / 64px 控制高度 token。
- 28 个 React 组件，包含 `Sidebar`、`Toolbar`、`SegmentedControl`。
- 107 个 Lucide 线性图标与完全自包含的交互式预览页。

## 命名约定

- CSS 命名空间：`.hig-*`。
- HIG 语义 token：`--hig-*`。
- 通用语义 token：`--color-*`、`--font-*`、`--space-*`、`--radius-*`、`--shadow-*`、`--ds-*`。
- 状态属性：优先使用原生 `disabled`、`aria-pressed`、`aria-checked`、`aria-selected`、`aria-current`、`aria-invalid`。
- 材质仅用于导航、工具栏与控制层，不用于长内容区。

## 验证

```bash
node ../skills/design-asset-distillation/scripts/validate.mjs . --prefix hig --strict
```

在浏览器中打开 `ui/preview.html`，确认浅色/深色切换、Sidebar、Toolbar、SegmentedControl、Tabs、Dropdown、Modal、Confirm 与 107 个图标正常，控制台无报错。

完整设计规范见 [design.md](design.md)，组件 API 见 [components/README.md](components/README.md)。
