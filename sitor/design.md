# Sitor 设计语言规范（暖纸 · 墨色）

> 版本 3.0.0 · 2026-12-20
> 一颗可移植的“暖纸墨色”设计系统：token、CSS 元素、React 组件与 Lucide 图标子集。适用于阅读器、学习空间、笔记、内容工具类 Web 应用；可直接作为 React / Vue / 原生项目的起点。

---

## 1. 设计定位

**关键词：暖纸、墨色、书卷气、松弛专注、克制的工具感。**

界面做成“书桌”而不是“控制台”：

- **背景是纸**：暖灰米白 `#f5f5f0`，卡片纯白，边框用暖灰而非冷灰；暗色偏暖黑 `#0c0a09` / `#1c1917`，不是纯黑蓝。
- **强调色是墨与旧金**：主按钮用墨色 `#44403c`，强调色暖棕金 `#d4a574`，只出现在进度、标记、选中态等小面积处。
- **阅读面是一张可以调光的纸**：7 套阅读主题全部保留纸张/织物质感，没有高饱和背景。
- **字体有书卷气**：正文用 Inter + 中文无衬线；引文、中文展示标题用宋体栈；拉丁数字与衬线装饰用 Instrument Serif。
- **交互轻**：hover 只上浮 1–2px、背景色块或阴影轻微变化；统一缓动 `cubic-bezier(0.16, 1, 0.3, 1)`，尊重 `prefers-reduced-motion`。
- **密度舒适**：14px 基础字号、8px 基准间距、12/16/18px 圆角，触屏目标 40–46px。

---

## 2. 设计原则

1. **纸与墨优先**：优先用背景/表面/文字/边框四个层级组织信息，强调色是点睛而不是主色。
2. **内容大于装饰**：正文与内容是主角，工具按钮退到次级位置或 hover 才出现。
3. **温和的状态反馈**：错误用柔和红，成功用绿，进度用暖金；弹窗标题说明后果，按钮文案动词化。
4. **可读性优先于密度**：阅读正文默认 18px / 1.75，长文不加装饰。
5. **可访问性是默认值**：可见焦点、语义化 aria、键盘完整操作、reduced-motion 降级、触屏安全区。

---

## 3. 色彩系统

### 3.1 语义色（浅色 / 深色）

| Token | Light | Dark | 用途 |
| --- | --- | --- | --- |
| `--color-bg` | `#f5f5f0` | `#0c0a09` | 页面背景 |
| `--color-surface` | `#ffffff` | `#1c1917` | 卡片、面板、输入框表面 |
| `--color-text` | `#1c1917` | `#f5f5f4` | 主文字 |
| `--color-text-secondary` | `#57534e` | `#a8a29e` | 次要文字、说明 |
| `--color-text-muted` | `#a8a29e` | `#78716c` | 占位、弱提示、禁用边缘 |
| `--color-border` | `#e7e5e4` | `#292524` | 默认描边 |
| `--color-border-hover` | `#d6d3d1` | `#44403c` | hover 描边 |
| `--color-primary` | `#44403c` | `#d6d3d1` | 主按钮 / 选中 chip 底色 |
| `--color-primary-hover` | `#292524` | `#e7e5e4` | 主按钮 hover |
| `--color-primary-soft` | `#ecebe7` | `#d6d3d11f` | 图标底、弱表面、骨架 |
| `--color-accent` | `#d4a574` | `#e0b88a` | 进度、选中、装饰点、焦点 |
| `--color-accent-hover` | `#b8906a` | `#e0b88a` | 强调 hover |
| `--color-accent-soft` | `#fdf6ee` | `#d4a57426` | 选中背景、引用底 |
| `--color-accent-foreground` | `#2c2118` | `#2c2118` | 强调底上的文字 |
| `--color-success` / `-soft` | `#10b981` / `#ecfdf5` | `#34d399` / `#34d3991f` | 成功 |
| `--color-error` / `-hover` / `-soft` | `#ef4444` / `#dc2626` / `#fef2f2` | `#f87171` / `#ef4444` / `#f871711f` | 错误、破坏性操作 |
| `--color-fresh` / `-strong` / `-soft` | `#b3462a` / `#8a3420` / `#fbece4` | `#d06f52` / `#e89e83` / `#d06f5224` | “新 / 待处理”标签 |
| `--color-updated` / `-strong` / `-soft` | `#4a7c6f` / `#3a6359` / `#e8f5f0` | `#6baf9e` / `#8fd0c0` / `#6baf9e24` | “已完成 / 已更新”标签 |
| `--color-code-bg` | `#1e1e2e` | `#1e1e2e` | 代码块 |
| `--color-reasoning` | `#a8a29e` | `#78716c` | 推理 / 次要内容 |
| `--color-reader-bg` / `-sunken` / `-code` / `-raised` | `#fbf8f1` / `#f3efe6` / `#f8f5ee` / `#faf8f3` | `#141210` / `#171513` / `#11100e` / `#191714` | 应用内阅读 / 内容面 |
| `--color-gradient-start` → `end` | `#44403c` → `#78716c` | `#d6d3d1` → `#a8a29e` | 渐变文本 / 装饰 |

层级 token：
- `--shadow-sm: 0 1px 4px #0000000a`
- `--shadow-md: 0 2px 12px #00000014`
- `--shadow-lg: 0 8px 24px #0000001f`
- 深色：`#0000004d` / `#0006` / `#00000080`

### 3.2 辅助色

| Token | Light | Dark | 用途 |
| --- | --- | --- | --- |
| `--ds-accent-ink` | `#8a5f34` | `#e0b88a` | 链接、accent 标签文字 |
| `--ds-mastered-ink` | `#3f6e62` | `#8fd0c0` | “已完成”文字 |
| `--ds-text-muted` | `#706a64` | `#a39c95` | 辅助文字（比全局 muted 更深） |
| `--ds-board` | `#fbfaf6` | `#161311` | 看板 / 画布底色 |
| `--ds-board-dot` | `#e4e1da` | `#2a2522` | 点阵格 |
| `--ds-rail-width` | `90px` | — | 桌面侧 rail 宽度（内部 item 70px） |
| `--ds-font-display` | 宋体栈 | 同左 | 中文展示标题 |
| `--ds-font-num` | `var(--font-serif)` | 同左 | 页码、百分比等衬线数字 |
| `--ds-ease` | `cubic-bezier(0.16, 1, 0.3, 1)` | 同左 | 统一缓动 |

封面 / 头像调色板（6 组，按 `.ds-cover--0..5` 顺序；浅色 / 深色）：

| # | Light bg / ink | Dark bg / ink |
| --- | --- | --- |
| 0 | `#efe4d6` / `#8a5f34` | `#3a2e22` / `#e0b88a` |
| 1 | `#e3ece8` / `#3a6359` | `#22332e` / `#8fd0c0` |
| 2 | `#e6e4ec` / `#4f4a66` | `#2c2a36` / `#c3bedc` |
| 3 | `#f0e2dc` / `#8a3420` | `#3a2620` / `#e89e83` |
| 4 | `#e4e8ee` / `#3e4a5c` | `#252c36` / `#aebbd0` |
| 5 | `#ece9df` / `#5c5536` | `#333022` / `#d6cc9a` |

### 3.3 纸张 token

| Token | Light | Dark |
| --- | --- | --- |
| `--paper-top` | `#fffdf9` | `#2b2825` |
| `--paper-bottom` | `#f9f4ec` | `#25221f` |
| `--paper-edge` | `#785a3c17` | `#ffecd612` |
| `--paper-ink-soft` | `#785a3c12` | `#ffecd60d` |
| `--paper-shadow` | `0 1px 2px #5c40240d, 0 4px 14px -6px #7856321a` | `0 1px 2px #00000047, 0 4px 14px -6px #00000052` |

使用方式：卡片背景 `linear-gradient(180deg, var(--paper-top), var(--paper-bottom))`，描边 `1px solid var(--paper-edge)`，圆角 18px。

### 3.4 阅读器 7 主题

| 主题 | 明暗 | background | surface | border | text | text-muted | accent | accent-soft | selection |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| paper | 浅 | `#F5F5F0` | `#EFEFE9` | `#E0DFD8` | `#332F2B` | `#716B66` | `#A98462` | `rgba(169,132,98,.16)` | `rgba(169,132,98,.26)` |
| cream | 浅 | `#F3EADA` | `#EDE2CE` | `#DFD1B8` | `#3B332A` | `#716251` | `#A9793F` | `rgba(169,121,63,.14)` | `rgba(169,121,63,.24)` |
| linen | 浅 | `#F2F1EE` | `#EAE9E5` | `#DAD8D3` | `#2E2D2B` | `#6B6965` | `#8C7A62` | `rgba(140,122,98,.15)` | `rgba(140,122,98,.24)` |
| moss | 浅 | `#E3EDE3` | `#DCE7DC` | `#C6D6C6` | `#2F3A30` | `#5A675B` | `#5F7F5F` | `rgba(95,127,95,.15)` | `rgba(95,127,95,.24)` |
| slate | 深 | `#2B2E33` | `#33373D` | `#434850` | `#DCE0E6` | `#98A0AB` | `#C9B18A` | `rgba(201,177,138,.16)` | `rgba(201,177,138,.26)` |
| night | 深 | `#1C1917` | `#232020` | `#332E2B` | `#E7E5E4` | `#A8A29E` | `#E0B88A` | `rgba(224,184,138,.16)` | `rgba(224,184,138,.28)` |
| black | 深 | `#000000` | `#0D0D0D` | `#242424` | `#D6D3D1` | `#8A8480` | `#E0B88A` | `rgba(224,184,138,.14)` | `rgba(224,184,138,.24)` |

- 每个主题带 `--sr-shadow`（浅色 `rgba(28,25,23,.12–.14)`；深色 `0 8px 24px rgba(0,0,0,.4–.7)`）。
- 深色判定：`slate`、`night`、`black`。`data-reader-theme` 加在任意祖先上即可整体切换。

### 3.5 划线色板

| 颜色 | 色板（marker fill） | line/wavy ink | marker opacity | 中文标签 |
| --- | --- | --- | --- | --- |
| yellow | `#d4a574` | `rgba(169,132,98,.85)` | `.38` | 暖棕 |
| green | `#7a9e7e` | `rgba(96,132,100,.82)` | `.34` | 绿 |
| blue | `#7a92b2` | `rgba(94,120,156,.82)` | `.34` | 蓝 |
| pink | `#c48894` | `rgba(172,108,122,.82)` | `.34` | 粉 |

- 样式：`line`（实线 1.8）、`wavy`（波浪 2.4）、`marker`（马克笔底）。
- 混合模式 `mix-blend-mode: multiply`；marker 圆角 2px。

### 3.6 用色规则

- 一屏内 `--color-accent` 面积应 ≤ 5%；大面积色块交给 surface / bg / 半透明 accent-soft。
- 主按钮用 `primary`（墨色）而不是 accent；accent 只用于点缀、进度、选中环、强调标签文字。
- 深色模式不是简单反色：accent 提亮到 `#e0b88a`，soft 色全部转成 14–26% 透明色。
- 阅读面只通过 `--sr-*` 变量驱动，组件不要直接使用 `--color-*`，否则切主题会漏改。

---

## 4. 字体与排版

### 4.1 字体家族

```css
--font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
  "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
--font-serif: "Instrument Serif", Georgia, "Times New Roman", serif;
--font-serif-cjk: "Songti SC", "STSong", "Noto Serif SC", "Source Han Serif SC", Georgia, serif;
--font-display: var(--font-serif);
--font-mono: "SF Mono", "JetBrains Mono", "Fira Code", monospace;
--ds-font-display: "Songti SC", "STSong", "Noto Serif SC", "Source Han Serif SC", Georgia, serif;
--ds-font-num: var(--font-serif);
```

- 正文与控件：`font-sans`，基础 14px / 1.5。
- 拉丁衬线 / 数字装饰：`font-serif`。
- 中文书卷内容（引文、中文标题）：`font-serif-cjk` 或 `ds-font-display`。
- 页面展示标题（`.ds-page-title`）：`ds-font-display`，30px / 1.25，移动端 24px。
- 数字对齐：进度百分比、页码、计数使用 `font-variant-numeric: tabular-nums`。

### 4.2 字号层级

| 角色 | 字号 / 行高 | 字重 | 备注 |
| --- | --- | --- | --- |
| 页面展示标题 | 30px / 1.25 `ds-font-display` | 600 | `.ds-page-title` |
| 卡片 / 面板标题 | 15–16px | 600 | 单行省略 |
| 复习问题 / 引文 | 16.5px / 1.7 宋体栈 | 500 | `text-wrap: balance` |
| 正文 / 按钮 | 14px | 400–500 | |
| 次要正文 | 13px / 1.6 | 400 | 说明、筛选、导航标签 |
| 元信息 | 12–12.5px / 1.5 | 400 | 作者、日期 |
| 微型信息 | 11–11.5px | 400–500 | 百分比、页码、kbd |

### 4.3 阅读排版

| 设置 | 默认 | 可选档位 |
| --- | --- | --- |
| font size | 18（≤600px 降为 16） | 14..26 |
| line height | 1.75（≤600px 1.8） | 1.4..2.1 |
| page padding X | 32 | 12..150 |
| max width | 680 | — |
| 首行缩进 | 2em | — |
| 字体 | 宋体 | 宋体 / 黑体 / 楷体 |
| 布局 | 单栏、分页 | 单栏 / 双栏 / 滚动 |

---

## 5. 空间、圆角、阴影

| 类别 | Tokens |
| --- | --- |
| 间距 | `--space-1: 4px`、`2: 8px`、`3: 12px`、`4: 16px`、`6: 24px`、`8: 32px`、`12: 48px` |
| 圆角 | `--radius-sm: 8px`、`md: 12px`、`lg: 16px`、`xl: 18px`、`full: 50%` |
| 阴影 | `sm` 卡片默认，`md` hover / 浮层，`lg` 弹窗 / Toast |

经验值：
- 页面内边距桌面 32px，移动端 24px；内容最大宽 1120–1180px。
- 卡片内边距 12px（紧凑）到 18–22px（面板）。
- 输入与按钮高度：30px（icon）/32px（sm）/36px（search）/40px（btn、input）/44–46px（触屏）。

---

## 6. 动效与反馈

- 缓动：`--ds-ease: cubic-bezier(0.16, 1, 0.3, 1)`；hover 用 `ease-out`。
- 时长：微交互 0.15s；面板 0.18–0.28s；入场 0.2–0.3s；shimmer 1.4s。
- 典型反馈：
  - 卡片 hover：`translateY(-2px)` + border-hover + shadow-md。
  - 按钮 hover：`translateY(-1px)` + shadow-md 或背景变化。
  - 弹窗：遮罩 fade 0.15s + 内容 `scale(0.97) → 1`。
  - 进度条：`width` 0.3s 缓动。
  - 骨架：1.4s 横向 shimmer。
- `prefers-reduced-motion: reduce`：关闭循环动画，过渡降到 0.01ms，hover 位移取消。

---

## 7. 图标

图标子集来自 Lucide（ISC），存放在 `icons/`：120 个常用线性图标，`stroke-width` 默认 `1.75`。

- React 用法：`<Icon name="book-open" size="lg" />`，尺寸 `sm=14 / md=17 / lg=19 / xl=26` 或任意数字。
- 静态用法：直接引用 `icons/svg/<name>.svg`，或从 `icons/icon-nodes.ts` 取节点数据。
- 图标按钮必须同时有 `aria-label` 和 `title`（或 `data-label` tooltip）。
- 装饰性图标 `aria-hidden="true"`（`<Icon>` 无 `label` 时自动处理）。
- 导航图标 18px；卡片内小操作 13–14px；空状态 26px。

---

## 8. 布局与响应式

### 8.1 应用外壳

```
┌──────┬──────────────────────────────┐
│ rail │  main（滚动）                 │
│ 90px │  max-width 1120–1180          │
└──────┴──────────────────────────────┘
```

- 桌面：`grid-template-columns: 90px minmax(0,1fr)`，100dvh；rail 右侧 1px 边框，背景为 surface 45% + bg 混合；rail 内 item 宽 70px。
- ≤768px：rail 变底部 tab（高度自适应内容 + `env(safe-area-inset-bottom)`）。
- 两栏：`minmax(0,1fr) auto`，右栏 300px sticky top 32px；≤1100px 变单列。

### 8.2 断点汇总

| 断点 | 变化 |
| --- | --- |
| `≤1100px` | 两栏变单列；侧栏取消 sticky |
| `≤768px` | 外壳底 tab；面板底部 sheet；选择工具条贴底 |
| `≤600px` | 阅读字号 / 行距降级 |

---

## 9. 主题化架构

双层主题，互不耦合：

1. **应用主题（明 / 暗）**：`<html class="dark">` 切换。组件只用 `--color-*` / `--ds-*` / `--paper-*`。
2. **阅读器主题（7 套）**：在容器上设置 `data-reader-theme="paper|cream|linen|moss|slate|night|black"`，阅读器内只用 `--sr-*`、`--hl-*`、字体 token。
3. **扩展新主题**：在 `tokens.css` 增加 `[data-reader-theme="name"]` 块（9 个 `--sr-*` 值），在 `tokens.json` 的 `readerThemes` 登记。
4. 读取持久化偏好时做范围校验并容错（存储异常 / 损坏 JSON 回退默认）。

---

## 10. UI 元素速查

| 元素 | 类名 | 关键规格 |
| --- | --- | --- |
| 主按钮 | `.ds-btn.ds-btn--primary` | 40px 高，12px 圆角，primary 底 / bg 字 |
| 次按钮 | `.ds-btn.ds-btn--ghost` | surface 底，border-hover 描边 |
| 危险按钮 | `.ds-btn.ds-btn--danger` | error 底白字 |
| 小按钮 | `.ds-btn--sm` | 32px 高，10px 圆角，13px |
| 图标按钮 | `.ds-icon-btn` / `--lg` | 30/40px 方形，9/12px 圆角 |
| 筛选胶囊 | `.ds-chip` | 30px（触屏 36px），999px 圆角，`aria-pressed` |
| 状态标签 | `.ds-tag` + tone | 22px 高，8px 圆角，12px 字 |
| 搜索框 | `.ds-search` | 36px 高，12px 圆角，focus-within 变边框 |
| 面板 | `.ds-panel` | 22px 内边距，16px 圆角，1px border |
| 骨架 | `.ds-skel` / `--title` | 14px 高，shimmer 1.4s |
| 空状态 | `.ds-empty*` | 52px 图标底，17px 标题，13px 正文，主按钮 CTA |
| 模态框 | `.ds-modal-overlay` / `.ds-modal` / `--wide` | 440/680px 宽，18px 圆角，移动端底部 sheet |
| 确认弹窗 | `.ds-confirm-overlay` / `.ds-confirm*` | 360px 宽，24px 内边距，16px 圆角 |
| Toast | `.ds-toaster` / `.ds-toast` | 底部居中，primary 底 bg 字，12px 圆角 |
| 表单字段 | `.ds-field` / `.ds-input` / `.ds-textarea` / `.ds-select` | 40px 控件，12px 圆角，focus accent 边框 + 3px accent-soft 光晕 |
| 复选框 | `.ds-checkbox*` | 18px 方框，选中 primary 底 |
| 开关 | `.ds-switch` | 40×24px，`aria-checked` 驱动 |
| 标签页 | `.ds-tabs` / `.ds-tab` | 38px 高，`aria-selected` 底部 2px accent 指示条 |
| 进度条 | `.ds-progress` | 6px 轨道，tabular-nums 百分比 |
| 头像 | `.ds-avatar` / `--sm` / `--lg` | 32/24/44px 圆形，首字母 fallback |
| 横幅 | `.ds-banner` + `--info` / `--success` / `--warn` / `--error` | error 用 `role="alert"` |
| 加载中 | `.ds-spinner` / `--lg` | 16/24px 旋转环，reduced-motion 静态 |
| 悬浮提示 | `.ds-tooltip`（`--bottom`） | CSS `data-tooltip`，hover/focus-visible 显示 |
| 下拉菜单 | `.ds-dropdown` / `__menu` / `__item` / `__separator` | 12px 圆角，shadow-lg，危险项 `--danger` |
| 图标 | `.ds-icon` | 内联 SVG，`stroke-width` 1.75，尺寸由 `size` prop 控制 |

---

## 11. 组件规范

- **BEM 变体**：块 `component`，元素 `component__part`，修饰 `component--state`。
- **状态用属性优先**：`aria-pressed`、`aria-expanded`、`aria-current`、`aria-selected`、`aria-checked`、`aria-invalid` 驱动样式。
- **React 原子**：`components/react/` 只吃 props + 语义类，不引入业务 store。
- **浮层**：`createPortal` 挂到 `document.body`，遮罩点击关闭、Escape 关闭、Tab 焦点循环、卸载恢复焦点。
- **表单**：`Field` 负责 label + hint + error 关联；`Input` / `Textarea` / `Select` 负责控件，`invalid` 映射到 `aria-invalid`。

---

## 12. 可访问性

- 焦点：所有可交互元素 `:focus-visible` 可见（accent，offset 2px）。
- 键盘：Modal / ConfirmDialog Escape 关闭、Tab 循环；Tabs 左右方向键切换。
- 语义：弹窗 `role="dialog" aria-modal="true" aria-labelledby`；Toast `role="status" aria-live="polite"`；导航 `aria-current="page"`；切换按钮 `aria-pressed`。
- 触屏：可点区域 ≥ 40px（多数 44–46px）；尊重 `env(safe-area-inset-*)`；移动端输入框 16px 防缩放。
- 对比度：正文 `--color-text` 对 bg ≥ 12:1；次要文字对 surface ≥ 4.5:1；accent 仅用于装饰 / 大元素或配合 ink 色文字。
- 动效：完整 `prefers-reduced-motion` 降级。

---

## 13. 复用指南

### 13.1 最小接入

```html
<link rel="stylesheet" href="tokens/tokens.css" />
<link rel="stylesheet" href="ui/base.css" />
<link rel="stylesheet" href="ui/elements.css" />
```

```html
<html class="dark">             <!-- 可选：应用暗色 -->
  <body>
    <main class="ds-page">…</main>
    <div data-reader-theme="night">…</div>
  </body>
</html>
```

打开 `ui/preview.html` 可直接查看全部 token、控件、组件与图标效果。

### 13.2 React 组件

```tsx
import { Button, Field, Input, Icon, Modal, Toaster } from './components/react'

<Field label="书名" htmlFor="title">
  <Input id="title" placeholder="输入书名" />
</Field>
<Button variant="primary" icon={<Icon name="plus" size="sm" />}>新建</Button>
```

### 13.3 Tailwind 项目

复制 `tokens/tokens.css` 到工程中，再引入 `tokens/tailwind.css` 的 `@theme inline` 映射，即可使用 `bg-bg`、`text-text-secondary`、`border-border`、`bg-accent-soft`、`font-serif`、`rounded-lg`、`shadow-md` 等类名。

### 13.4 改造建议

- 换品牌色：只改 `tokens.css` 中 `--color-accent*` 与 `--ds-accent-ink`，避免在组件里写死颜色。
- 换产品性格：调整 `--font-display` / `--font-serif` 与 `--radius-*`，其余结构无需动。
- 新阅读主题：复制一个 `[data-reader-theme]` 块改 9 个变量即可。
- 新图标：把 Lucide SVG 放进 `icons/svg/`，在 `icons/icon-nodes.ts` 添加节点，再更新 `IconName`。

---

## 14. 资产索引

| 路径 | 内容 |
| --- | --- |
| `tokens/tokens.css` | 全部 CSS 变量（明/暗、7 阅读主题、纸张、划线色、字体/间距/圆角/阴影、封面调色） |
| `tokens/tokens.json` | 平台无关 JSON |
| `tokens/tailwind.css` | Tailwind v4 `@theme inline` 映射 |
| `ui/base.css` | Reset、基础排版、焦点与 reduced-motion |
| `ui/elements.css` | 按钮、chip、tag、面板、搜索、骨架、表单、开关、tabs、进度、头像、banner、spinner、tooltip、dropdown、modal、empty、toast、confirm、icon 样式 |
| `ui/preview.html` | 设计系统预览（tokens / 元素 / 表单 / 浮层 / 阅读排版 / 120 图标） |
| `components/react/` | 25 个零业务 React 组件 + 导出 |
| `components/README.md` | 组件目录与 props 说明 |
| `icons/svg/` | 120 个 Lucide 图标 SVG |
| `icons/icon-nodes.ts` | 图标节点数据与 `IconName` 类型 |
| `icons/manifest.json` | 图标清单（名称 + 标签） |
| `icons/LICENSE-lucide.txt` | 图标许可（ISC） |
