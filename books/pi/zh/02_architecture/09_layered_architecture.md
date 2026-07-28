# 第 9 章：整体分层架构

> **版本基线**：Pi `0.82.1`。下文描述的是当前公开包和 CLI 主路径，不把规划中的耐久 Harness 当作已完成事实。

Pi 的核心价值不在某一个类，而在于各层可以被单独替换。最常见的调用关系如下：

```mermaid
flowchart TD
    Host["TUI / SDK Host / RPC Client"] --> Coding["pi-coding-agent"]
    Coding --> Core["pi-agent-core"]
    Core --> AI["pi-ai"]
    AI --> Provider["LLM Provider"]
    Coding -. "终端组件" .-> TUI["pi-tui"]
```

## 每层的责任

| 层 | 接收 | 产出 | 典型替换点 |
| --- | --- | --- | --- |
| `pi-ai` | `Model`、`Context`、流选项 | `AssistantMessageEventStream` | 自定义 Provider、认证存储 |
| `pi-agent-core` | Prompt、工具、Agent 状态 | Agent/Turn/Tool 事件 | 自定义工具、上下文变换、消息类型 |
| `pi-coding-agent` | CLI/SDK 请求、项目资源、设置 | 可恢复 Session 与四种运行模式 | 自定义 `ResourceLoader`、Extension、Session |
| `pi-tui` | Component 与原始终端输入 | ANSI 输出 | 自定义组件、Overlay、Terminal 实现 |

**官方事实**：`pi-ai` 的 `Context` 只包含 System Prompt、模型消息和工具 Schema；真正执行工具的是 `pi-agent-core`。而 Session 持久化、自动压缩、项目资源与重试主要由 `pi-coding-agent` 的 `AgentSession` 补齐。

## 控制流与数据流

这两个概念容易混在一起：

- **数据流**：用户消息、Thinking、文本、Tool Call、Tool Result、Usage。
- **控制流**：是否继续下一轮、并行还是顺序执行工具、何时注入 Steering、是否重试或压缩、如何中止。

`pi-ai` 负责把不同厂商的数据转成统一事件；`pi-agent-core` 根据事件推进控制流；`pi-coding-agent` 再把控制流与磁盘、配置、Extension 和 UI 联系起来。

## 一次请求的完整生命周期

```mermaid
sequenceDiagram
    participant U as User
    participant S as AgentSession
    participant A as Agent
    participant M as Model
    participant T as Tool
    U->>S: prompt(text)
    S->>S: 展开模板与扩展，组装资源
    S->>A: prompt(message)
    A->>M: streamSimple(context)
    M-->>A: text / thinking / toolCall
    A->>T: 校验参数并执行
    T-->>A: toolResult
    A->>M: 下一 Turn
    A-->>S: 生命周期事件
    S-->>U: TUI / JSON / RPC / SDK 事件
```

实际步骤是：

1. `AgentSession.prompt()` 处理输入事件、Prompt Template 和 Extension 命令。
2. 当前工具、AGENTS.md、Skills 与追加提示词被组装为 System Prompt。
3. `Agent` 创建一次运行快照，发出 `agent_start`、`turn_start` 等事件。
4. 每次模型调用前，`transformContext()` 先处理 `AgentMessage[]`，`convertToLlm()` 再转换为模型能理解的 `Message[]`。
5. `Models.streamSimple()` 解析认证并委托给模型所属 Provider。
6. 模型流事件更新部分 Assistant Message；完整 Tool Call 出现后才进入参数校验和执行。
7. Tool Result 进入对话；若还需模型总结结果，开始下一 Turn。
8. `AgentSession` 订阅事件，把消息和状态追加到 Session，并处理自动压缩、溢出恢复、重试与 Extension 事件。

## 事件为什么是架构主干

UI 不应轮询“现在输出了多少字”。它订阅 `message_update` 渲染文本增量，订阅 `tool_execution_update` 展示进度，订阅 `agent_settled` 决定何时恢复输入。

**官方事实**：`Agent.subscribe()` 的监听器按注册顺序被等待，连 `agent_end` 监听器也属于本次运行的结算过程；低层 `agentLoop()` 返回的事件流则偏观察用途，不会为了消费者的异步处理建立相同屏障。需要可靠持久化边界时，优先使用 `Agent` 或 `AgentSession`。

## 配置快照与运行中修改

模型请求开始后，不能让一次 UI 点击直接改写正在发送的 Payload。当前 `Agent` 会从状态创建 Context 快照；较新的 `AgentHarness` 更明确地区分“最新 Harness 配置”和“当前 Turn 快照”，运行中设置的新模型、工具或提示词只影响后续安全点。

**本文建议**：自己的外层服务也遵循相同原则。把一次 Turn 使用的模型、工具版本和权限快照记入 Trace；用户中途切换设置时，从下一 Turn 生效，而不是修改已经开始的模型请求或工具批次。

## 四种外部形态共享同一核心

- Interactive Mode：`AgentSession` 外面套 `pi-tui`。
- Print Mode：等待最终回复并输出文本。
- JSON Mode：把 Session 事件逐行写成 JSON。
- RPC Mode：stdin/stdout 上的 LF 分隔 JSONL，供 Rust、Python 等进程控制。
- SDK：与 Pi 同进程，直接订阅对象事件。

其中前四项是 CLI 运行形态，SDK 是嵌入方式。它们不是五套 Agent Loop。

## 对前端与 Rust 开发者的映射

前端可以把 Pi 事件映射为自己的状态机：消息增量进入消息 Store，Tool 事件进入执行面板，Session 事件更新导航树。不要把 ANSI TUI 输出转发给浏览器。

Rust 后端通常启动 `pi --mode rpc`，严格按 `\n` 拆 JSONL，把响应 ID 与命令关联，再把 Agent 事件转成 SSE/WebSocket。认证、业务权限、幂等和审计仍应由 Rust 服务掌控。

**本文建议**：把模型层、Agent 层、业务授权层分开。即使模型决定调用“审批工单”工具，业务服务也必须再次验证用户身份和数据权限。

**社区经验**：遇到问题时沿层排查最省时间——Provider Payload 错误看 `pi-ai`，工具循环看 `pi-agent-core`，恢复/压缩看 `AgentSession`，显示错位才看 `pi-tui`。

## 本章检查清单

- [ ] 能区分模型数据流与 Agent 控制流。
- [ ] 知道工具 Schema 在 `pi-ai`，工具执行在 `pi-agent-core`。
- [ ] 能描述一次 Tool Call 如何形成下一 Turn。
- [ ] 知道 TUI、JSON、RPC 和 SDK 共享核心 Session/Agent。
- [ ] 业务写工具仍有独立授权与审计层。

## 延伸阅读

- [Agent Core README：Event Flow](https://github.com/earendil-works/pi/tree/main/packages/agent)
- [Coding Agent SDK](https://pi.dev/docs/latest/sdk)
- [JSON Event Mode](https://pi.dev/docs/latest/json)
- [RPC Protocol](https://pi.dev/docs/latest/rpc)
