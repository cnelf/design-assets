# Extraction — 拆层与归一化

## 1. 四层拆解

| 层 | 内容 | 去向 |
| --- | --- | --- |
| L1 语义 token | 颜色、字号、间距、圆角、阴影、动效 | `tokens/tokens.css` `:root` + `.dark` |
| L2 领域 token | 阅读主题、划线色、纸张材质、封面调色 | `tokens/tokens.css` 领域块 + `tokens.json` 分节 |
| L3 通用元素 | 按钮、输入、表单、chip、tag、面板、模态、下拉、toast、空状态、进度、头像、banner、spinner | `ui/elements.css`，全部 `.ds-*` |
| L4 业务模块 | 书架、聊天、计费、营销页、课程、白板等 | **不进设计系统**；归档或删除 |

**判断规则**：一个 class 能脱离原站业务名存在吗？能 → 抽象成 L3；不能 → L4。`bookshelf-empty` 是 L3（空状态），`bookshelf-card` 是 L4（业务卡片）。

## 2. 命名归一化

### CSS 类
- 选前缀：`ds-`（design system）；同目录多系统时前缀必须不同。
- 业务类 → 语义类：`bookshelf-empty` → `ds-empty`、`confirm-modal` → `ds-confirm`、`toaster` → `ds-toaster`、`ls-btn` → `ds-btn`。
- 状态用属性：`aria-pressed`、`aria-selected`、`aria-checked`、`aria-invalid` 驱动样式，少造 `--active` 类。

### Token
- 原站前缀 → 通用前缀：`--ls-*` → `--ds-*`。
- 语义色保留 `--color-*`。
- 阅读主题保留 `--sr-*`（reader），纸张材质保留 `--paper-*`，划线保留 `--hl-*`。
- 业务模块 token（`--wb-*`、`--billing-*`、`--screen-*`）不进通用 tokens。

### 品牌名
设计系统目录里不能出现原站品牌（大小写都不行）：README 标题、`design.md` 标题、`manifest.json` 的 `name`、`tokens.json` 的 `$meta.name/source`、预览页 `<title>`/`<h1>` 全部换成系统名。`icons/LICENSE-lucide.txt` 等第三方许可文件除外。

## 3. 深色模式规则
- 不是简单反色：accent 提亮（如 `#d4a574` → `#e0b88a`）。
- `*-soft` 从固定浅色变透明色（`#fdf6ee` → `#d4a57426`）。
- shadow 加深。
- `color-scheme: dark`。

## 4. 阅读 / 主题系统（如适用）
- 每个主题 9 个变量：background / surface / border / text / text-muted / accent / accent-soft / selection / shadow。
- 深色主题加 `color-scheme: dark`。
- 宿主容器 `data-reader-theme="name"` 驱动，不在组件里写死色值。

## 5. 提取产物核对
- 每个 token 在 `tokens.css` 有定义、在 `tokens.json` 有镜像（或明确不镜像）。
- 每个 `.ds-*` 类在 `elements.css` 有定义、在 `components/react/` 有对应组件（或明确是工具类）。
- 原始业务 CSS 若保留，必须放 `archive/` 且 README 写明"不进入复用路径"。
