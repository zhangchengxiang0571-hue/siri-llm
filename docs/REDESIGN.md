# 苹果智能 · iOS 26 设置面板重构 — 架构盘点与设计 Token

日期：2026-12-18 · 目标仓库：`siri-llm-upstream` @ `bd0c964`
工作源码：同级的 `siri-llm-source`（由原始 source-project 复制，正常 `npm run build` 产出 dist）

## 1. 架构盘点

### 1.1 发行仓库（siri-llm-upstream，只放发布物）
- `dist/SiriLLM.request.js` — Siri 请求拦截（不改）
- `dist/SiriLLM.account.js` — 账号名替换（不改）
- `dist/SiriLLM.panel.js` — Surge 面板脚本（不改）
- `dist/SiriLLM.image.js` — 本地图片服务（不改）
- `dist/SiriLLM.web.js` — 设置面板（本次重新构建）
- `SiriLLM.mobileconfig` — 全屏 Web Clip 配置描述文件（本次更新）
- `Siri.LLM.shadowrocket.sgmodule` — Shadowrocket 模块（本次更新名称与脚本地址）

### 1.2 面板数据流
`web.mjs run()` → `route(url)` → `ENTRY_PATH` 302 → `PANEL_PATH?t=<hex token>` → `renderPanelPage()`（CSP nonce）
→ `glass()` 滚动/主题脚本 → `client(boot)` 渲染 → `fetch("api/<action>")`（POST, credentials: omit, cache: no-store, header X-Siri-Token）
→ `handleApi(action, rawBody)`。

可用接口（ACTION_NAMES，全部保留）：`state`, `save`, `test`, `models`, `draw`, `balance`, `reset`, `clear-stats`。
CSP：`default-src 'none'; style-src 'nonce-…'; img-src data:; script-src 'nonce-…'; connect-src 'self'`（无 external / inline style）。

### 1.3 必须保留的 DOM 钩子 / 表单协议
- 容器：`#app`（主页面）、`#layer`（savebar / toast / mask / sheet / dialog）。
- 读取的文档节点：`link[rel="icon"][media*="light"]`、`link[rel="icon"][media*="dark"]`、`meta[name="ai-icon-{eye,pen,gemini,deepseek}-{light,dark}"]`、`meta[name="ai-icon-user"]`。
- 属性钩子：`aria-current="page"`（tab）、`data-icon`（eye/pen/message/user）、`data-model`（gemini/deepseek/generic…）、`aria-pressed`（segmented）、`aria-expanded`（折叠卡）、`role="switch"` + `aria-checked` + `aria-label`（开关）、`role="dialog"` / `role="alertdialog"`、`data-tab-index`（新滑块索引，0-4）。
- class 契约：`.tab .tab-label .tab-glider .ico`、`.page-title .slot .card .surface .list .icon-list`、`.row .label .value .switch .knob .segmented`、`.savebar .toast .mask .dialog .sheet .tile` 等。
- 表单字段名（全部原样）：`Provider, GrokKey, GrokModel, ClaudeKey, ClaudeModel, OpenAIKey, OpenAIModel, GeminiKey, GeminiModel, DeepSeekKey, DeepSeekModel, RelayURL, RelayKey, RelayModel, RelayFormat, ImageProvider, ImageModel, SystemPrompt, ComposePrompt, VisionPrompt, MaxTokens, Timeout, Policy, AccountText, EnableChat, EnableCompose, EnableVision, EnableAccount, LogLevel`
- 自定义服务商：`CustomIds` + `Custom_<6位id>_{Name, Format, URL, Key, Model, Vision, UserAgent, Headers, Body, TokensField}`
- 事件绑定：input/change（草稿 edit→syncBar）、click/键down（折叠、选择模型、弹层）、window scroll（glass 的 scrolled class）、matchMedia change（theme-color）。
- 状态对象：`ui = {page, open, promptMode, testText, testResult, testBusy, drawText, drawResult, drawBusy, balanceBusy, sheet}`。`draft` 只存改动。
- 未保存栏计数：`1 处未保存的修改` / `N 处未保存的修改`，保存 `save` → 返回 view；放弃 `discard`。
- 页面 id：`overview / models / prompts / features / settings`（不变），标签文字改为 概览 / 模型 / 提示词 / 接管 / 设置。

### 1.4 构建与体积基线
- `npm test`（`node --test "test/*.test.mjs"`）：修改前 631 tests，627 pass / 4 skip / 0 fail；修改后 632 tests，628 pass / 4 skip / 0 fail（新增 1 条图标断言）。
- `npm run build`：esbuild → 5 个 dist 脚本 + 5 个模块配置；用 `SCRIPT_BASE=https://raw.githubusercontent.com/zhangchengxiang0571-hue/siri-llm/main/dist` 产出正式 URL。
- `dist/SiriLLM.web.js`：185,985 → 198,333 bytes（+12,348 B，+6.64%，仍 < 200,000 上限）。
- `dist/SiriLLM.request.js` / `account` / `panel` / `image`：SHA-256 与基线完全一致（未动）。
- `SiriLLM.mobileconfig`：52,357 → 161,901 bytes（内嵌 512×512 PNG 图标 111,579 B，来自用户提供的原图，仅裁边+缩放，不二次设计）。

## 2. 设计 Token（精确值）

### 2.1 内容画布 · iOS 26 Inset Grouped（不透明，禁止毛玻璃）
| Token | 浅色 | 深色 |
|---|---|---|
| --bg | #F2F2F7 | #000000 |
| --card | #FFFFFF | #1C1C1E |
| --tap（按压） | #E5E5EA | #2C2C2E |
| --text | #000000 | #FFFFFF |
| --muted | rgba(60,60,67,0.6) | rgba(235,235,245,0.6) |
| --faint | rgba(60,60,67,0.3) | rgba(235,235,245,0.3) |
| --line | rgba(60,60,67,0.2) | rgba(84,84,88,0.65) |
| --accent（系统蓝） | #007AFF | #0A84FF |
| --good-fill（开关绿） | #34C759 | #30D158 |
| --bad-fill（警示红） | #FF3B30 | #FF453A |

- 卡片圆角 20px，零重阴影；列表单行 min-height 44px；行间 0.5px 分割线：文字行 left 16px / 29×29 图标行 left 58px。
- `-webkit-tap-highlight-color: transparent`，整行 :active 用 --tap；iOS 绿色胶囊 Toggle（51×31、knob 27、translateX 20px）。
- 数字统一 `font-variant-numeric: tabular-nums`；正文 `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "PingFang SC", sans-serif`；大标题 34px/700。

### 2.2 Liquid Glass 浮层（仅顶栏 / 底部 Tab Bar / Modal / Sheet / Toast / Savebar）
| Token | 浅色 | 深色 |
|---|---|---|
| background | rgba(255,255,255,0.64) | rgba(34,34,38,0.66) |
| backdrop-filter | blur(28px) saturate(190%) | blur(28px) saturate(180%) |
| border | 0.5px solid rgba(255,255,255,0.75) | 0.5px solid rgba(255,255,255,0.16) |
| box-shadow | inset 0 1px 0.5px rgba(255,255,255,0.92), inset 0 -0.5px 1px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.08) | inset 0 1px 0.5px rgba(255,255,255,0.22), 0 10px 28px rgba(0,0,0,0.45) |

- 底部悬浮胶囊：左右 16px，bottom calc(10px + env(safe-area-inset-bottom))，border-radius 9999px；选中项用 `.tab-glider` 内胶囊（transition transform .34s cubic-bezier(.22,1,.36,1)，:active scale .93）。
- 顶栏：html.scrolled 时渐显（16→17px 居中标题 + 极简状态胶囊），透明度过渡 .18s；初始隐藏 nav-title 与 pill。
- 底部安全留白：main padding-bottom = tab-h + env + 108px，实测最末卡 bottom 674 < tabTop 772。
- 降透明/提高对比度/强制颜色/减少动态效果均有 @media 适配。

### 2.3 底部 5 个手写 SF Symbols 规格
`viewBox="0 0 24 24" width="22" height="22" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"`；每标签两套（.tab-outline 细线 / .tab-fill 填充高亮），aria-current=page 自动切换：概览→2×2 grid、模型→四叶 sparkles、提示词→text.bubble、接管→switch.2、设置→gearshape。

## 3. 待保留清单（验收勾选）
- [x] 五标签全部读写、测试连接、开关、保存、重置、余额、画图、模型列表
- [x] API 路由、令牌头、CSP、DOM 钩子、字段名
- [x] dist 四脚本未动（hash 一致）
- [x] 无外部资源、无外链字体、全内联 SVG
