# 第 34 章：实用社区 Package 分类与核验

> 已核实日期：2026-07-28；运行基线：Pi 0.82.1。下列项目在 Pi Catalog 与 npm 均可找到，仓库可访问且未归档。**收录表示当前可核实，不表示官方背书或安全审计。**

不要一次安装整张表。先按问题选择一个包，依照上一章审查并在隔离环境试用。以下版本均精确锁定：

```bash
pi install npm:pi-web-access@0.14.0
pi install npm:pi-agent-browser-native@0.2.72
pi install npm:pi-mcp-adapter@2.15.0
pi install npm:pi-subagents@0.37.1
pi install npm:pi-lens@3.8.72
pi install npm:@narumitw/pi-lsp@0.32.0
pi install npm:@plannotator/pi-extension@0.25.0
pi install npm:@juicesharp/rpiv-ask-user-question@2.1.0
pi install npm:pi-hermes-memory@0.9.1
pi install npm:pi-landstrip@0.17.43
pi install npm:@braintrust/pi-extension@0.10.0
```

## 当前核验结果

| Package | 用途与活跃度 | 0.82.1 兼容证据 | 主要风险与选择建议 |
|---|---|---|---|
| [`pi-web-access`](https://github.com/nicobailon/pi-web-access) | Web 搜索、网页/PDF、GitHub、视频提取；0.14.0 于 7 月 25 日发布 | 三个 Pi peer 均为新 `@earendil-works/*` scope | 会访问第三方 Provider、Cookie、本地文件并可 Clone；只启用必要来源 |
| [`pi-agent-browser-native`](https://github.com/fitchmultz/pi-agent-browser-native) | 把 agent-browser 暴露为原生工具；0.2.72 于 7 月 23 日发布 | 新 scope peer；README 要求 Pi ≥0.80.6 | 可操作已登录网站、Profile、Cookie 与表单；使用独立浏览器账号和写操作确认 |
| [`pi-mcp-adapter`](https://github.com/nicobailon/pi-mcp-adapter) | 一个代理工具按需发现 MCP，Server 默认懒启动；2.15.0 | peer 已迁移新 scope | MCP Server 可启动命令和读取凭据；懒加载只省上下文，不是安全措施 |
| [`pi-subagents`](https://github.com/nicobailon/pi-subagents) | 预置角色、并行、链式和后台子任务；0.37.1 于 7 月 27 日发布 | `pi-ai >=0.80.0`，其余为新 scope | 放大费用、并发和写冲突；限制角色、并发、工具、上下文与输出 |
| [`pi-lens`](https://github.com/apmantza/pi-lens) | LSP、lint、format、type-check、结构分析一体化；3.8.72 | `pi-coding-agent` peer 为新 scope | 会启动多种本地程序，autofix 可改文件；工具面大，适合需要综合反馈时 |
| [`@narumitw/pi-lsp`](https://github.com/narumiruna/pi-extensions/tree/main/extensions/pi-lsp) | 轻量、语言无关的诊断与 Fix；0.32.0 | 当前源码 import 新 scope，但 npm 未声明 Pi peer | 兼容保证弱于上项；语言服务器会扫描 Workspace，Fix 会写文件 |
| [`@plannotator/pi-extension`](https://github.com/backnotprop/plannotator) | 浏览器计划批注、批准/拒绝和 Diff Review；0.25.0 | `pi-coding-agent >=0.74.0` | Plan Mode 不是沙箱，规划期 Bash/其他 Extension 仍可能可用；浏览器会显示计划和 Diff |
| [`@juicesharp/rpiv-ask-user-question`](https://github.com/juicesharp/rpiv-mono/tree/main/packages/rpiv-ask-user-question) | 结构化问卷，避免模型猜测；2.1.0 | Pi/TUI peer 为新 scope | 本身风险较低；无交互模式不暴露工具，多个问答扩展可能冲突 |
| [`pi-hermes-memory`](https://github.com/chandra447/pi-hermes-memory) | Markdown + SQLite FTS5 长期记忆、Session 搜索和 Secret Scanner；0.9.1 | 新 scope，Coding Agent ≥0.74 | 会长期索引会话、偏好和项目事实；Scanner 不能保证不泄密，需保留/删除策略 |
| [`pi-landstrip`](https://github.com/landstrip/landstrip) | 沙箱化 Bash、权限和进程级 Subagent；0.17.43 于 7 月 28 日发布 | 明确要求 Pi ≥0.82.0、Node ≥22.19 | 平台/配置影响隔离强度；凭据仍可能进入 Worker，Windows 强隔离需额外设置 |
| [`@braintrust/pi-extension`](https://github.com/braintrustdata/braintrust-pi-extension) | 记录 Session、Turn、模型、工具、压缩 Trace；0.10.0 | 新 scope peer；项目声明测试近五个稳定 minor | Trace 可能含源码、路径、命令和业务数据；先配置数据策略与脱敏 |

每个包还可从对应的 [Pi Catalog](https://pi.dev/packages) 与 npm 页面复核版本、安装命令和 tarball。表中的发布日期来自 npm Registry 的 `time.modified`/版本时间，不能单独代表质量。

## 必须二选一的类别

Subagent 另一项已核实选择是 [`@tintinweb/pi-subagents@0.14.3`](https://github.com/tintinweb/pi-subagents)：偏 Claude Code 风格后台 Fleet、中途 steer、恢复、定时任务、Memory 与 worktree；三个 Pi peer 均为 `>=0.80.0`。它与 `pi-subagents` 不应同时安装。前者适合重交互和长期后台任务，后者适合开箱即用角色与链式工作流；两者的 denylist 都不等于沙箱。

代码反馈也应二选一：只需 rust-analyzer、gopls 等标准诊断时先试 `@narumitw/pi-lsp`；希望同时整合 lint、formatter、AST 和结构分析时才用 `pi-lens`。

## 条件采用与暂缓项

- [`context-mode@1.0.169`](https://github.com/mksglu/context-mode) 有正式 Pi Adapter、Skills 和 Catalog 条目，但未声明 Pi peer；还包含 SQLite、postinstall、Node ≥22.5 与 Elastic-2.0 许可。可作为高级上下文实验，不进入默认组合。
- [`@gotgenes/pi-permission-system@24.0.0`](https://github.com/gotgenes/pi-packages/tree/main/packages/pi-permission-system) 已适配新 scope、要求 Pi ≥0.79，适合作为交互策略层；它不是 OS 沙箱，不能替代 Landstrip/容器。
- `pi-memory@0.4.0` 在核实时仍只声明旧 `@mariozechner/*` peer，因此不应宣称兼容 Pi 0.82.1。
- `@raindrop-ai/pi-agent@0.1.0` 已使用新 peer，但 npm 元数据没有源码仓库且仅首个版本；可安装不等于拥有完整审计链，当前优先评估 Braintrust。

## 推荐从最小组合开始

一般开发可从“一个 Web + 一个代码反馈 + 一个问答工具”开始，例如：

```text
pi-web-access
+ @narumitw/pi-lsp（或 pi-lens）
+ @juicesharp/rpiv-ask-user-question
```

只有任务确实需要时再加入 MCP、浏览器、Subagent、Memory、沙箱或外部可观测性。安全敏感项目先建立容器/OS 隔离，再增加工具；不能先堆满 Package，再依赖 Permission Prompt 补救。

## 本章检查清单

- [ ] 我只安装解决当前问题的 Package，并固定精确版本。
- [ ] Subagent 与 LSP 的重叠实现已二选一。
- [ ] 浏览器、MCP、Memory 和 Trace 的数据范围已审查。
- [ ] Permission/Plan Mode 没有被当作 OS 沙箱。
- [ ] 对无 peer、旧 scope、原生二进制和限制性许可证做了额外判断。
- [ ] 推荐结论记录了 2026-07-28 的核实日期，后续会复核。

## 延伸阅读

- [Pi Package Catalog](https://pi.dev/packages)
- [Pi Packages 文档](https://pi.dev/docs/latest/packages)
- [npm Registry](https://www.npmjs.com/)
- [Pi Security](https://pi.dev/docs/latest/security)
