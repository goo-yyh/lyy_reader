# 附录 M：官方资料、源码与社区资料索引

> 核实日期：2026-07-28。优先级建议：已安装版本的类型与源码 > 对应版本官方文档 > `main` 文档 > Release Notes > 社区文章。

## 官方入口

- [Pi 首页](https://pi.dev/)
- [最新文档](https://pi.dev/docs/latest)
- [GitHub：earendil-works/pi](https://github.com/earendil-works/pi)
- [Release Notes](https://pi.dev/news/releases)
- [Package Catalog](https://pi.dev/packages)
- [Models Catalog](https://pi.dev/models)

## 日常使用

- [Quickstart](https://pi.dev/docs/latest/quickstart)
- [Using Pi](https://pi.dev/docs/latest/usage)
- [Providers](https://pi.dev/docs/latest/providers)
- [Models](https://pi.dev/docs/latest/models)
- [Settings](https://pi.dev/docs/latest/settings)
- [Keybindings](https://pi.dev/docs/latest/keybindings)
- [Terminal Setup](https://pi.dev/docs/latest/terminal-setup)
- [Windows](https://pi.dev/docs/latest/windows)
- [tmux](https://pi.dev/docs/latest/tmux)

## Session 与上下文

- [Sessions](https://pi.dev/docs/latest/sessions)
- [Session Format](https://pi.dev/docs/latest/session-format)
- [Compaction](https://pi.dev/docs/latest/compaction)
- [Prompt Templates](https://pi.dev/docs/latest/prompt-templates)
- [Skills](https://pi.dev/docs/latest/skills)

## 扩展与编程

- [Extensions](https://pi.dev/docs/latest/extensions)
- [Pi Packages](https://pi.dev/docs/latest/packages)
- [Custom Provider](https://pi.dev/docs/latest/custom-provider)
- [SDK](https://pi.dev/docs/latest/sdk)
- [JSON Mode](https://pi.dev/docs/latest/json)
- [RPC](https://pi.dev/docs/latest/rpc)
- [Themes](https://pi.dev/docs/latest/themes)

## 安全与开发

- [Security](https://pi.dev/docs/latest/security)
- [Containerization](https://pi.dev/docs/latest/containerization)
- [Development](https://pi.dev/docs/latest/development)
- [CONTRIBUTING.md](https://github.com/earendil-works/pi/blob/main/CONTRIBUTING.md)
- [AGENTS.md](https://github.com/earendil-works/pi/blob/main/AGENTS.md)

## 关键源码

| 主题 | 路径 |
|---|---|
| 基础消息 | `packages/ai/src/types.ts` |
| Provider | `packages/ai/src/providers/` |
| 协议流 | `packages/ai/src/api/` |
| Agent Loop | `packages/agent/src/agent-loop.ts` |
| Agent 类 | `packages/agent/src/agent.ts` |
| 新 Harness | `packages/agent/src/harness/` |
| AgentSession | `packages/coding-agent/src/core/agent-session.ts` |
| Session JSONL | `packages/coding-agent/src/core/session-manager.ts` |
| 服务组装 | `packages/coding-agent/src/core/agent-session-services.ts` |
| SDK | `packages/coding-agent/src/core/sdk.ts` |
| 资源发现 | `packages/coding-agent/src/core/resource-loader.ts` |
| System Prompt | `packages/coding-agent/src/core/system-prompt.ts` |
| Compaction | `packages/coding-agent/src/core/compaction/` |
| Extension Types | `packages/coding-agent/src/core/extensions/types.ts` |
| Extension Runner | `packages/coding-agent/src/core/extensions/runner.ts` |
| RPC | `packages/coding-agent/src/modes/rpc/` |
| TUI | `packages/tui/src/` |
| 官方示例 | `packages/coding-agent/examples/extensions/` |
| Evals | `packages/evals/` |
| SQLite Storage | `packages/storage/sqlite-node/` |
| 实验 Server | `packages/server/` |

## 版本迁移

- [Pi Has a New Home](https://pi.dev/news/2026/5/7/pi-has-a-new-home)
- [0.74.0 Release](https://pi.dev/news/releases/0.74.0)

## 社区资料使用原则

1. Package Catalog 用于发现，不代表官方审计。
2. Package 详情页、npm、GitHub 仓库三方交叉核实。
3. 安装命令固定版本或 Commit。
4. 对比其 Peer Dependency 与当前 `@earendil-works/*`。
5. 阅读 Issue、最近提交、安装脚本和网络/凭据访问。
6. 将“作者声明”“源码可见事实”“本文评价”分开。
