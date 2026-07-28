# 第 4 章：Pi 到底是什么

Pi 官方把它称为 **minimal terminal coding harness**。这里最容易误解的不是 “terminal”，而是 “harness”：它不是单一模型，也不仅是一个聊天窗口，而是一套把模型、提示、工具、状态、事件和用户界面组织成可运行 Agent 的外壳。

## 先把几个概念分开

| 概念 | 主要职责 | Pi 中的对应物 |
| --- | --- | --- |
| 大语言模型（LLM） | 根据上下文生成文本、推理块或工具调用 | Anthropic、OpenAI、Google 等 Provider 后的 Model |
| Agent Loop | 反复调用模型、执行工具、把结果送回模型，直到任务结束 | `pi-agent-core` |
| Agent Runtime | 管理运行状态、消息队列、事件、取消和工具生命周期 | `Agent`、`AgentState`、事件流 |
| Harness | 把 Runtime 与 Session、资源、配置、UI、CLI 组合成可使用产品 | `pi-coding-agent` |
| Agent 平台 | 用户、租户、权限、队列、审计、计费、部署和运维 | Pi 默认不提供，需要业务系统实现 |

普通聊天客户端通常只做“输入—模型—输出”。Coding Agent 还要读取文件、修改代码、运行命令并观察结果。Harness 决定模型看见什么、有哪些工具、何时压缩上下文、如何持久化和展示过程，因此它会显著影响同一个模型的实际表现。

```mermaid
sequenceDiagram
    participant U as 开发者
    participant H as Pi Harness
    participant M as 模型
    participant T as 工具
    U->>H: 修复测试失败
    H->>M: System Prompt + 上下文 + 工具
    M-->>H: 调用 read/bash
    H->>T: 校验参数并执行
    T-->>H: 文件或命令结果
    H->>M: Tool Result
    M-->>H: 修改或最终回答
    H-->>U: 流式展示并保存 Session
```

## “最小”不等于“简单”

> **官方事实**：Pi 的 coding agent 默认提供 `read`、`write`、`edit`、`bash` 四个工具，支持多 Provider、树状 Session、自动压缩、Extensions、Skills、Prompt Templates、Themes、Pi Packages，以及 Interactive、Print、JSON、RPC 和 SDK 等运行入口。

所谓最小，指核心不替所有人规定工作流。Pi 明确不把 MCP、Sub-agents、Plan Mode、权限弹窗、Todo 和后台 Bash 作为默认产品机制；这些可以通过 Extension、外部 CLI、tmux 或隔离环境实现。换句话说，Pi 不是功能少，而是把“稳定原语”与“有争议的工作流选择”分开。

这一理念可以概括为：

1. 核心提供模型调用、工具循环、事件和状态等原语。
2. coding harness 提供可直接工作的默认组合。
3. 个性化工作流放入可热重载的 TypeScript Extension 或按需 Skill。
4. 安全隔离交给容器、VM、micro-VM 或受策略控制的沙箱，而不是制造不完整的进程内边界。

## Pi 可以在哪一层被使用

- 只运行 `pi`：把它当作可深度定制的终端编程助手。
- 导入 `@earendil-works/pi-ai`：只复用多 Provider、统一消息与流式协议。
- 导入 `@earendil-works/pi-agent-core`：复用 Agent Loop，自行构造工具与应用状态。
- 使用 `@earendil-works/pi-coding-agent` SDK：复用 Session、资源、压缩和完整 Harness。
- 启动 `pi --mode rpc`：让 Rust、Python 或其他进程通过 stdin/stdout JSONL 控制 Pi。
- 使用 `@earendil-works/pi-tui`：构建自己的终端界面。

## “自扩展”真正改变的是什么

Pi 的 Extension 在 Harness 进程内执行，因此它可以改变的不只是模型能力，还包括控制面：注册或替换工具、拦截事件、改变上下文、追加 Session Entry、显示确认界面，甚至注册 Provider。Skill 则主要通过按需说明和配套资源影响模型行为。两者应分开治理：前者是拥有宿主权限的代码依赖，后者也是可能诱导模型执行命令的内容依赖。

这种自扩展能力适合把团队约定固化进工具，但不能把模型的不确定性消除。Extension 可以强制阻止受保护路径，却不能仅靠一句 System Prompt 保证模型永不访问它；同理，业务权限必须在工具执行端验证，而不是只写进 Skill。

> **本文建议**：如果目标是后台辅助 Agent，不要从 fork Pi CLI 开始。先用 SDK 或 RPC 保留上游升级路径，把用户、权限和数据库事务放在业务服务中；只有确实需要改变核心语义时，才修改底层包。

> **社区经验**：对个人工作流而言，少量高质量工具与清晰的 `AGENTS.md` 往往比一次安装很多 Extension 更稳定。扩展越多，命令、工具名、事件处理和状态持久化越容易冲突。

## 本章检查清单

- [ ] 能解释模型、Agent Loop、Runtime、Harness 与平台的区别。
- [ ] 知道 Pi 的“最小”指不强制工作流，而不是只能聊天。
- [ ] 能说出 CLI、四层包、SDK 与 RPC 的使用边界。
- [ ] 不把 Pi 默认能力等同于完整生产 Agent 平台。
- [ ] 理解 Harness 会改变同一模型的实际工作效果。

## 延伸阅读

- [Pi 官方首页](https://pi.dev/)
- [Pi 文档概览](https://pi.dev/docs/latest)
- [pi-coding-agent README](https://github.com/earendil-works/pi/tree/main/packages/coding-agent)
- [Pi SDK](https://pi.dev/docs/latest/sdk)
