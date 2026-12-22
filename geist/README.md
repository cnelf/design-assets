# Geist — 可复用设计系统

黑白高对比、几何无衬线、单像素描边与克制的开发者工具感。本目录只保留可跨项目复用的设计资产，不包含页面级 CSS、路由、截图或业务实现。

## 快速开始

```html
<link rel="stylesheet" href="tokens/tokens.css" />
<link rel="stylesheet" href="ui/base.css" />
<link rel="stylesheet" href="ui/elements.css" />
```

- 预览：用浏览器打开 `ui/preview.html`。
- Tailwind v4：引入 `tokens/tailwind.css`。
- 其它平台：读取 `tokens/tokens.json`。
- React：从 `components/react` 导入组件。

## 目录

```text
geist/
├── README.md
├── design.md
├── tokens/        tokens.css / tokens.json / tailwind.css
├── ui/            base.css / elements.css / preview.html
├── components/    README.md + react/
└── icons/         svg/ + icon-nodes.ts + manifest.json + LICENSE-lucide.txt
```

## 命名空间

- CSS 类：`.ge-*`
- 原语 token：`--ge-*`
- 语义 token：`--color-*`
- 主题切换：`html.dark` 或 `html[data-theme="dark"]`

## 资产说明

- **Tokens**：浅色默认、深色覆盖、6 组色阶、排版、间距、圆角、阴影与动效。
- **CSS elements**：25 类基础元素与可选扩展模式，包含 hover / focus-visible / disabled / invalid / reduced-motion。
- **React components**：25 个基础组件 + 3 个系统扩展组件，零业务依赖。
- **Icons**：Lucide 图标子集，含 SVG、`icon-nodes.ts`、manifest 与许可文件。
- **来源**：公开设计系统 token 体系与组件规范，归一化为可独立复用的 CSS / React 资产。

## 校验

```bash
node ../skills/design-asset-distillation/scripts/validate.mjs . --prefix ge --strict
```
