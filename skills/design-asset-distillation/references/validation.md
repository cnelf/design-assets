# Validation — 校验清单

## 自动检查（`scripts/validate.mjs <system-dir> [--prefix ds] [--source-name <source>] [--strict]`）
1. 结构：`README.md`、`design.md`、`tokens/{tokens.css,tokens.json,tailwind.css}`、`ui/{base.css,elements.css,preview.html}`、`components/{README.md,react/index.ts}`、`icons/{manifest.json,icon-nodes.ts,LICENSE-lucide.txt}` 存在。
2. JSON：所有 `.json` 可解析。
3. CSS：所有 `.css` 花括号配平。
4. HTML：`<svg` 与 `</svg>` 数量相等。
5. 品牌残留：传入 `--source-name` 且原站名不等于系统目录名时，设计系统目录（.md/.html/.json/.css/.ts/.tsx）出现该原站名 → 报错。
6. 命名残留：出现 `ls-*`（当命名空间是 `ds-`）、`bookshelf-*`、`landing-*` 等业务前缀 → 警告。
7. 组件导出：`components/react/index.ts` 的每个导出对应一个 `.tsx`。
8. 图标一致：`manifest.json` 的每个图标名在 `icons/svg/` 有同名 `.svg`，在 `icon-nodes.ts` 有同名 key；manifest 的 `count` 与列表长度一致。
9. 预览自包含：`preview.html` 不出现外部 `script`/`link`/`img` 或远程 `@import`。

## 预览页（Playwright）
- `file://` 直接打开，0 console error / 0 pageerror。
- 点击主题切换后 `data-reader-theme` 变化、背景色变化。
- 弹窗打开/关闭、Escape 关闭正常。
- 图标网格数量与 manifest 一致。
- 深色切换后 body 背景变化。

## 组件（如果环境有 tsc）
- 用项目里的 `tsc` 做 `--noEmit --strict --jsx react-jsx`，typeRoots 指向可用 `@types/react`。
- 常见错：props 与原生 HTMLAttributes 的 `title` 冲突 → `Omit<..., 'title'>`；`JSX.IntrinsicElements` 需 import type。

## 交付前最后一眼
- 顶层目录只有 6 项（README / design.md / tokens / ui / components / icons）。
- `design.md` ≥ 250 行、14 节齐全。
- `elements.css` 里没有 `.ls-*` / 业务类。
- `preview.html` 无外部 CDN 依赖。
- 根 `design-assets/README.md` 已登记新系统。
