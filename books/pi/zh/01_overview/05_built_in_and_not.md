# 第 5 章：Pi 内置了什么，没有内置什么

评估 Pi 是否能作为 Agent 底座，不能只问“有没有 Session”或“支不支持工具”。更准确的问题是：它提供到哪一层、默认实现适合什么范围、哪些责任仍属于你的业务系统。

## Pi 已提供的能力

| 能力 | Pi `0.82.1` 的边界 |
| --- | --- |
| 模型接入 | `pi-ai` 统一多 Provider 的模型、消息、工具、流式事件、Thinking、Usage 与 Cost；也支持兼容 API 和自定义 Provider |
| Agent Loop | `pi-agent-core` 处理模型调用、工具参数校验与执行、Tool Result 回注、事件、队列、取消和运行状态 |
| 编程工具 | coding agent 默认启用 `read`、`write`、`edit`、`bash`；另有可选内置 `grep`、`find`、`ls` |
| 本地 Session | JSONL 自动保存、恢复、树内分支、fork、clone、标签、导入导出和分享 |
| 上下文控制 | System Prompt、`AGENTS.md`/`CLAUDE.md`、Skill、动态扩展注入、自动/手动压缩与分支摘要 |
| 定制系统 | TypeScript Extensions、Agent Skills、Prompt Templates、Themes、Pi Packages |
| 程序化入口 | SDK、Print、JSON Event Stream、RPC；适配 Node 与非 Node 集成 |
| 使用反馈 | 流式 UI、工具进度、Token/缓存/成本、模型与上下文占用显示 |

这些能力是可组合的。例如，你可以只使用 `pi-ai` 发起带工具定义的模型请求，但工具执行循环要自己写；使用 `pi-agent-core` 后有循环，却仍没有 coding agent 的资源发现与 JSONL Session；使用完整 SDK 才得到更接近 CLI 的 Harness。

## Pi 刻意不默认提供的工作流

> **官方事实**：Pi 的 Philosophy 明确列出六项非默认功能。

| 不默认提供 | 官方给出的方向 | 需要注意 |
| --- | --- | --- |
| MCP | 使用带 README 的 CLI/Skill，或安装、开发 MCP Extension | Extension 能接 MCP，不代表核心内置 MCP |
| Sub-agents | 用 tmux 启动 Pi，或自行开发/安装 Extension | 并发、合并与资源隔离由实现决定 |
| Permission Popups | 使用容器，或按环境开发确认流程 | 确认 UI 不是 OS 沙箱 |
| Plan Mode | 把计划写入文件，或通过 Extension/Package 添加 | 官方示例不等于默认模式 |
| 内置 Todo | 使用 `TODO.md`，或自行扩展 | 任务状态是否可靠取决于持久化实现 |
| Background Bash | 使用 tmux | 外部进程生命周期仍需管理 |

这不是“永远不能做”，而是 Pi 不选择唯一实现。官方仓库的 Extension 示例里能看到 Plan Mode、Subagent、Permission Gate、Sandbox 等做法，它们是学习材料和定制起点，不能自动视为经生产验证的安全产品。

## 业务平台仍然缺什么

Pi 的本地 Session 不等于你的 SaaS Session Repository；模型能调用 `approve_ticket` 也不等于它有权审批。典型生产系统仍需实现：

- 登录、组织、租户、RBAC 与行级数据权限；
- 写操作的明确确认、幂等、事务、补偿和审计；
- PostgreSQL 等生产存储、并发版本和数据保留策略；
- 后台队列、Worker、超时、重试、取消与崩溃恢复；
- 密钥隔离、网络策略、容器/VM 沙箱；
- 限流、配额、计费、Trace、指标、告警与评估；
- 业务前端、审批预览和管理员能力。

```mermaid
flowchart LR
    A["Pi：推理与工具循环"] --> B["业务工具适配层"]
    B --> C["身份 / 权限 / 事务"]
    C --> D["数据库与审计"]
```

判断一项能力“Pi 是否已经有”时，至少问四遍：是否只是 `pi-ai` 的数据类型，是否已经进入 Agent Loop，是否由当前 CLI 持久化，是否满足生产业务要求。例如 Tool Schema、工具执行、JSONL 记录和可审计审批分别属于四个不同层次，不能因为都叫“工具调用”就合并评价。

> **本文建议**：工具实现应接收由服务端解析出的可信用户上下文，不要让模型提交 `userId` 来决定身份。查询工具返回最少必要字段；写工具先返回预览，再由应用层确认后执行。

> **社区经验**：为 Pi 添加“权限 Extension”可以改善交互，但它通常运行在与 Pi 相同的用户权限下。对不可信代码或无人值守任务，真正边界应在进程外。

## 本章检查清单

- [ ] 能区分 `pi-ai`、Agent Loop、完整 Harness 三个能力层级。
- [ ] 知道默认启用的四个工具与全部可选内置工具不是一回事。
- [ ] 能列出 Pi 明确不默认提供的六项工作流。
- [ ] 不把官方 Extension 示例误写成默认内置功能。
- [ ] 业务写操作的权限、事务和审计由业务系统负责。

## 延伸阅读

- [pi-coding-agent README：Philosophy](https://github.com/earendil-works/pi/tree/main/packages/coding-agent#philosophy)
- [Pi Extensions](https://pi.dev/docs/latest/extensions)
- [Pi Security](https://pi.dev/docs/latest/security)
- [Pi Containerization](https://pi.dev/docs/latest/containerization)
