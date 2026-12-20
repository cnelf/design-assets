# Design Assets

多个独立设计系统的存放目录。每个设计系统自成体系，互不依赖；根目录只做索引与元工具。

## 目录

| 目录 | 名称 | 风格 | 状态 |
| --- | --- | --- | --- |
| `sitor/` | Sitor | 暖纸、墨色、书卷气、松弛专注 | 可用 |
| `skills/design-asset-distillation/` | Design Asset Distillation | 设计系统采集、拆解、组件/图标沉淀与校验 Skill | 可用 |

## 新增一个设计系统

在 `design-assets/` 下新建一个以风格或品牌命名的目录，沿用同一套内部结构：

```
<name>/
├── design.md        设计语言规范（定位、原则、色彩、排版、布局、组件、复用）
├── README.md        快速开始与目录说明
├── tokens/          tokens.css / tokens.json / tailwind.css
├── ui/              base.css / elements.css / preview.html
├── components/      README.md + react/
└── icons/           svg/ + icon-nodes.ts + manifest.json + 许可
```

约定：

- 每个设计系统自带命名空间 CSS 前缀（默认 `ds-`，可用 `--prefix` 改），避免跨系统混用时冲突。
- 不引用其它设计系统的文件；需要复用时复制并改造。
- 预览页 `ui/preview.html` 自包含，能直接浏览器打开。
- 用 `skills/design-asset-distillation/` 的脚本完成采集、拆解与校验。
