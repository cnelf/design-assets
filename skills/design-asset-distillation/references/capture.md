# Capture — 采集源材料

目标：拿到足以还原设计语言的**原始证据**。采集不是把网站存下来，而是留下“可以推导设计规则”的最小证据集。优先用 REA；无 REA 时用 Playwright/CDP。

## 1. URL 采集（生产站点）

### 1.1 REA launch（公开页）

用 `scripts/rea_capture.mjs <url> --mode launch --out /tmp/<site>-re/evidence/<name>.json`，或直接写 scenario 调：

```bash
npx -y rea-agents@latest capture-browser-scenario scenario.json \
  --detail summary --evidence_output evidence.json
```

scenario 至少抓 `at_end: ["url","dom","accessibility","screenshot","storage"]` 与 `events: ["console","page-errors"]`。公开页、暗色、移动端各跑一次。

### 1.2 REA connect（登录态）

1. 启动独立 Chrome profile：
   `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --remote-debugging-port=9222 --user-data-dir=/tmp/<site>-login-profile https://<site>/login`
2. 用户在该窗口手动登录。
3. `curl -s http://127.0.0.1:9222/json/list` 找 `type="page"` 的 `id`。
4. scenario 用 `browser: { mode:"connect", cdp_endpoint:"http://127.0.0.1:9222", target_id }`，并设 `environment.service_workers: "allow"`。
5. 逐路由 `goto` + `wait_for_timeout` + `capture`；证据存 `/tmp/<site>-re/`，**登录态只存临时目录，不进仓库。**

### 1.3 静态 CSS/JS

1. 抓首页与关键页 HTML。
2. 从 `<link rel="stylesheet">` 与 JS bundle 的 `miniCssF` / chunk 映射拿到全部 CSS chunk URL。
3. 下载到 `/tmp/<site>-re/all-css/`，不要写进资产目录。

### 1.4 运行时证据

从 REA/Playwright 证据里取：`document.styleSheets` 的 `:root` / `.dark` 自定义属性；关键组件 computed style；明暗与移动端截图；console/page-error；storage 与 API 页面结构（只用于理解，不复制值）。

### 1.5 截图矩阵

至少：浅色桌面、深色桌面、移动端；每个核心页面一张。截图是证据不是资产，放临时目录或 archive。

## 2. 现有代码采集

收集：`tokens.ts` / `tokens.css` / `variables.css`、`tailwind.config.*`、`theme.*`、全局样式、组件目录下的 `.css/.scss`、图标引用（lucide / heroicons / 自定义 svg）。先画“设计层 → 文件”映射表。

## 3. 截图 / Figma 采集

取色：背景 / surface / text / accent / border 各 1–2 个；量字号、间距（4/8/12/16/24/32/48）、圆角（8/12/16/18）。识别组件清单：按钮、输入、卡片、导航、弹窗、toast、tabs。

## 4. 采集清单（做完勾掉）

- [ ] 主色 / 强调色 / 语义色（明暗各一套，含 soft 变体）
- [ ] 背景 / surface / text / border 层级
- [ ] 字体栈（sans / serif / mono / 中文衬线）
- [ ] 字号层级与行高
- [ ] 间距 / 圆角 / 阴影刻度
- [ ] 动效缓动与时长
- [ ] 组件样式：按钮（主/次/危险/小）、输入、chip、tag、面板、modal、toast、tabs、progress
- [ ] 图标库与线宽
- [ ] 阅读 / 内容主题（若有）
- [ ] 暗色重映射规则
- [ ] 截图与 REA 证据落盘路径
