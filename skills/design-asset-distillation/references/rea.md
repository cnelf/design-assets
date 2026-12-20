# REA — 浏览器采集与证据

REA（Reverse Engineer Anything）用于对网页做可验证捕获：URL、DOM、accessibility tree、截图、storage、console/page-error 等。它在 Skill 里是优先的网页采集路径；Playwright/CDP 是降级方案。

## 命令

```bash
npx -y rea-agents@latest capture-browser-scenario <scenario.json> \
  --detail summary \
  --evidence_output <evidence.json>
```

也可把 scenario JSON 通过 `-` 从 stdin 传入；`--detail complete` 可省略 evidence 文件（仅适合小结果）。

## Scenario 最小结构

```json
{
  "browser": { "mode": "launch", "executable_path": "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "headless": true },
  "environment": {
    "viewport": { "width": 1440, "height": 900, "device_scale_factor": 1 },
    "locale": "zh-CN",
    "timezone": "Asia/Shanghai",
    "color_scheme": "light",
    "reduced_motion": "no-preference",
    "service_workers": "allow"
  },
  "start_url": { "url": "https://example.com/" },
  "actions": [
    { "step_id": "goto", "action": "goto", "destination": { "url": "https://example.com/" }, "wait_until": "load" },
    { "step_id": "settle", "action": "wait_for_timeout", "duration_ms": 4000 }
  ],
  "capture": {
    "at_end": ["url", "dom", "accessibility", "screenshot", "storage"],
    "events": ["console", "page-errors"],
    "limits": { "max_events": 300 }
  },
  "command_timeout_ms": 60000
}
```

## 两种模式

### launch（公开页）

- `browser.mode = "launch"`；提供本机浏览器绝对路径 `executable_path`；`headless` 默认 true。
- 适合公开站点、匿名可访问页面、暗色/移动端矩阵。
- 可设置 `environment.color_scheme: "dark"` 抓深色，`viewport` 改移动端尺寸。

### connect（登录态）

1. 启动独立 Chrome profile：

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --remote-debugging-port=9222 \
  --user-data-dir=/tmp/<site>-login-profile \
  --no-first-run --no-default-browser-check \
  "https://example.com/login"
```

2. 让用户在该窗口内手动登录；不要索取或保存账号密码。
3. 取得目标标签页：

```bash
curl -s http://127.0.0.1:9222/json/list \
  | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{for(const t of JSON.parse(s)) if(t.type==='page') console.log(t.id, t.url, '|', t.title)})"
```

4. scenario 的 `browser` 改为：

```json
{ "mode": "connect", "cdp_endpoint": "http://127.0.0.1:9222", "target_id": "<page id>" }
```

5. 路由采集时每条路由复用同一 target：`actions` 用 `goto` 到目标 URL，等页面稳定后抓取。若站点注册了 Service Worker，`environment.service_workers` 必须为 `"allow"`。

6. 登录态 profile 和所有证据只放 `/tmp` 或 archive；不得复制 cookie/storage 进设计系统目录。

## capture 字段

- `at_end` 可选项：`screenshot`、`dom`、`accessibility`、`url`、`history`、`storage`。
- `events` 可选项：`console`、`page-errors`、`network`、`websockets`、`frames`、`workers`、`popups`、`downloads`。
- `network` 默认不保留 body/header；需要时显式打开，并注意体积与敏感性。
- `limits.max_events` 建议 300–1000；大页面设 `command_timeout_ms: 60000`。
- `service_workers: "allow"` 应对注册了 SW 的登录站点。

## 证据结构

Evidence JSON 顶层包含：`evidence_format`、`artifacts`、`captures`、`environments`、`records`、`scenarios`、`unknowns`。`records[].normalized_result` 里有 `browser`、`completeness`、`events` 以及 captures（URL/DOM/a11y/screenshot/storage）。读取时先看 `completeness.missing_sections` 与 `events.dropped`，再抽取所需字段。

## 排障

- **attach/CDP 失败**：确认 Chrome 带 `--remote-debugging-port=9222` 启动，`/json/version` 可达。
- **target 找不到**：`/json/list` 里只选 `type === "page"` 且 URL 属于目标站点的条目。
- **页面空白/请求挂起**：把 `service_workers` 从 `block` 改为 `allow`。
- **证据过大**：用 `--detail summary --evidence_output`；只保留需要的 `at_end` 项与 `events`。
- **没有 `rea` 全局命令**：使用 `npx -y rea-agents@latest ...`；或在环境已有 REA MCP 时调用对应 `capture-browser-scenario` 工具。

## 降级

REA 不可用时用 Playwright/CDP 完成同等采集：

- 公开页：`chromium.launch()` + `page.goto()` + `page.content()` + `page.accessibility.snapshot()` + `page.screenshot()` + `page.evaluate()` 读写 storage、监听 console/pageerror。
- 登录态：`chromium.connectOverCDP('http://127.0.0.1:9222')`，复用人工登录的 context/page，逐路由抓取。
- 产物仍需保存到临时 evidence 目录，不进设计系统主路径。
