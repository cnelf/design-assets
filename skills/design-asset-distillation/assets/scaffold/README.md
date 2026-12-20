# {{TITLE}} — 可复用设计系统

{{STYLE}}。本目录只保留可跨项目复用的设计资产，不包含原站页面、路由或业务代码。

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
{{NAME}}/
├── README.md
├── design.md
├── tokens/        tokens.css / tokens.json / tailwind.css
├── ui/            base.css / elements.css / preview.html
├── components/    README.md + react/
└── icons/         svg/ + icon-nodes.ts + manifest.json + LICENSE-lucide.txt
```

## 约定

- CSS 命名空间：`.{{PREFIX}}-*`；语义 token：`--color-*` 与 `--ds-*`。
- 组件只依赖语义 token 与语义类，不依赖具体业务状态或路由。
- 设计规范见 [design.md](design.md)，组件说明见 [components/README.md](components/README.md)。
