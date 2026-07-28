# 第 8 章：Pi Monorepo 总览

> **版本基线**：2026 年 7 月 28 日，Pi `0.82.1`，仓库 `earendil-works/pi`，npm scope 为 `@earendil-works/*`。
>
> 本章用 **官方事实**、**社区经验**、**本文建议** 区分资料性质。

理解 Pi 最有效的方法，不是先钻进 CLI，而是先看包之间的责任边界。仓库根目录的 workspace 覆盖 `packages/*` 与 `packages/storage/*`；Node.js 要求为 `>= 22.19.0`。

## 四个核心发布包

| 包 | 主要职责 | 不负责 |
| --- | --- | --- |
| `@earendil-works/pi-ai` | Provider、模型目录、认证解析、统一消息与流式协议、Token/成本统计 | Agent Loop、工具执行、Session |
| `@earendil-works/pi-agent-core` | `Agent`、Agent Loop、工具执行、事件、队列、进程内状态；并导出新一代 `AgentHarness` 与 Session 抽象 | Coding CLI 的配置、TUI 与项目资源发现 |
| `@earendil-works/pi-coding-agent` | 可直接运行的 `pi` CLI、`AgentSession`、JSONL Session、模型与配置运行时、资源加载、Extensions、SDK/RPC | 操作系统级沙箱和生产多租户平台 |
| `@earendil-works/pi-tui` | 终端组件、输入、焦点、Overlay、差分渲染、终端图片 | 模型与 Agent 业务逻辑 |

**官方事实**：依赖方向很清楚。`pi-agent-core` 依赖 `pi-ai`；`pi-coding-agent` 同时依赖 `pi-ai`、`pi-agent-core` 和 `pi-tui`；`pi-tui` 不依赖 Agent 包。因此，你可以只使用模型层，也可以替换最外层 UI。

## 支撑包与演进中的实现

### `packages/evals`

该目录用 `vitest-evals` 对 `AgentSession` 做行为评估。每次评估使用隔离的临时项目和 Agent 目录，并通过正常的 `ModelRuntime` 解析认证。它是开发与回归测试设施，不是应用运行时依赖。

### `@earendil-works/pi-storage-sqlite-node`

这是 `pi-agent-core` 新 Session 抽象的 Node SQLite 后端，提供 `node:sqlite` 适配、`SqliteSessionRepo`、迁移和物化视图。

**官方事实**：Pi CLI 在 `0.82.1` 的主路径仍使用 `pi-coding-agent` 中的 `SessionManager` 和 JSONL 文件；安装 SQLite 包不会自动把 CLI Session 改成数据库。

### `AgentHarness`

`pi-agent-core` 已公开导出 `AgentHarness`、异步 `Session`、JSONL/内存 Repo、工具与压缩辅助模块。源码文档同时列出了生命周期、Hook、自动压缩和耐久恢复等尚在推进的工作。

**本文建议**：可以用这些 API 做受控原型，但在产品中应锁定精确版本，并用测试固定行为。不要把“已经导出”误读成“所有生命周期设计已经定型”。

### `@earendil-works/pi-server`

其 README 明确标记为 **Experimental**，并说明 CLI、API 和行为可能修改或移除。当前包依赖 `pi-coding-agent`，包含服务、Supervisor、RPC 子进程和 IPC 代码。

**本文建议**：学习其进程管理思路可以，生产 Agent 后端不要直接依赖其未稳定契约。

## 仓库之外的相邻项目

`earendil-works/pi-chat` 用于 Slack/聊天自动化和工作流，但不属于这个 Monorepo。第三方 Web UI、IDE 前端和 Extension 也不是核心包的一部分，版本与安全性需要分别审查。

## 应该从哪个包开始

| 目标 | 推荐入口 |
| --- | --- |
| 日常在终端写代码 | 安装 `pi-coding-agent` |
| 在 Node.js 应用中嵌入完整体验 | `createAgentSession()` |
| 自己控制循环、工具和 UI | `pi-agent-core` 的 `Agent` |
| 只统一调用多个模型 | `pi-ai` |
| 自建终端程序 | `pi-tui` |
| Rust/Python 控制完整 Pi | `pi --mode rpc`，而不是重写 TypeScript SDK |

**社区经验**：只引入真正需要的层，升级时更容易定位问题。例如只需要统一模型调用时，引入整个 Coding Agent 会额外带来资源发现、Extension、Session 和终端相关依赖。

## 从目录判断功能归属

遇到文档没有解释的新能力时，可以先按源码位置判断：

- `packages/ai/src/providers/` 是 Provider 工厂与模型目录，`src/api/` 是线上协议实现；
- `packages/agent/src/agent-loop.ts` 是循环，`src/harness/` 是较新的 Harness、Session、工具与压缩抽象；
- `packages/coding-agent/src/core/` 是当前 CLI 的业务核心，`src/modes/` 是 Interactive、Print 与 RPC 的外壳；
- `packages/tui/src/components/` 是可复用组件，`src/tui.ts` 管理焦点、Overlay 和重绘。

这套定位法还能帮助判断 Issue 应该提交到哪一层。例如“模型目录缺少某型号”通常属于 `pi-ai`，“Session 恢复后模型不对”更可能属于 `pi-coding-agent`。

阅读实现时还应同时查看同目录测试。README 说明公共用法，测试往往更准确地固定事件顺序、异常分支和跨平台边界；仅凭文件名推断行为，仍可能遗漏重要条件。

## 推荐源码阅读顺序

1. `packages/ai/src/types.ts` 与 `models.ts`；
2. `packages/agent/src/types.ts`、`agent-loop.ts`、`agent.ts`；
3. `packages/coding-agent/src/core/sdk.ts`、`agent-session.ts`、`session-manager.ts`；
4. `packages/tui/src/tui.ts`；
5. 最后再看 Extensions、压缩、RPC 和实验性 Harness。

这个顺序沿依赖方向由内向外，能避免把 Coding Agent 的功能错误归到 `pi-ai` 或 `pi-agent-core`。

## 本章检查清单

- [ ] 能说出四个核心包各自负责和不负责什么。
- [ ] 知道 CLI 默认 Session 仍是 JSONL，而不是 SQLite。
- [ ] 知道 `pi-server` 被官方明确标为 Experimental。
- [ ] 能根据自己的产品目标选择最小入口层。
- [ ] 新代码只使用 `@earendil-works/*` scope。

## 延伸阅读

- [Pi Monorepo README](https://github.com/earendil-works/pi)
- [`pi-ai` README](https://github.com/earendil-works/pi/tree/main/packages/ai)
- [`pi-agent-core` README](https://github.com/earendil-works/pi/tree/main/packages/agent)
- [`pi-coding-agent` README](https://github.com/earendil-works/pi/tree/main/packages/coding-agent)
- [`pi-tui` README](https://github.com/earendil-works/pi/tree/main/packages/tui)
