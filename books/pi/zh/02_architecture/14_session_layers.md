# 第 14 章：Pi 的多层 Session 概念

Pi 源码中的 “Session” 并不只指一种对象。若把模型上下文、进程内 Agent 状态和磁盘历史混为一谈，就会误判恢复、压缩和并发能力。

## 三个现行层次

| 层 | 代表类型 | 保存什么 | 是否自动持久化 |
| --- | --- | --- | --- |
| 模型请求上下文 | `pi-ai Context` | System Prompt、标准消息、工具 Schema | 否 |
| Agent 运行状态 | `AgentState` | 当前模型、Thinking、工具、消息、流式部分消息、待执行工具 | 否 |
| Coding Agent Session | `SessionManager` | JSONL Header、树状 Entry、模型/Thinking 变化、压缩、标签等 | 是，可选内存模式 |

### 1. `pi-ai Context`

这是某一次 Provider 请求真正看到的数据。它可以 JSON 序列化，也能在 Provider 之间传递，但没有分支指针、配置文件、Extension 状态或磁盘路径。`Context.messages` 也可能是压缩和过滤后的投影，并不等于全部历史。

### 2. `AgentState`

`Agent` 在进程内持有完整运行状态。模型流到达时，`streamingMessage` 不断变化；工具执行期间 `pendingToolCalls` 变化；运行结束后标准消息留在 `messages` 中。进程退出后这些数据不会自行恢复。

### 3. `SessionManager`

`pi-coding-agent` 的当前 CLI 使用 JSONL v3。首行是 Session Header，之后的 Entry 都有 `id`、`parentId` 和时间戳，通过父指针形成树。主要 Entry 包括：

- `message`、`model_change`、`thinking_level_change`；
- `compaction`、`branch_summary`；
- Extension 使用的 `custom` 与 `custom_message`；
- `label`、`session_info`。

`custom` 用于恢复 Extension 自身状态，默认不进入模型上下文；`custom_message` 会参与上下文，并可选择是否在 TUI 显示。

JSONL 采用追加式 Entry，而不是不断覆盖一份巨大 JSON。建立新分支时只移动活动 Leaf，后续 Entry 指向新的父节点；旧分支仍可追溯。模型、Thinking、标签与 Session Name 也通过追加变化记录表达，便于恢复“当时的状态”，而不只是读取最后一个聊天文本。

这并不意味着 JSONL 天然支持多进程并发。当前本地 CLI 按单写者使用文件；业务服务若让多个 Worker 同时推进同一会话，仍需 Session 路由、锁或乐观版本控制。

## 从磁盘到模型的投影

```mermaid
flowchart TD
    Log["JSONL 全部 Entry"] --> Branch["当前 Leaf 的祖先路径"]
    Branch --> Compact["应用最新 Compaction 边界"]
    Compact --> State["AgentState.messages"]
    State --> Transform["transformContext + convertToLlm"]
    Transform --> Context["pi-ai Context"]
```

**官方事实**：压缩不会删除 JSONL 中的旧消息。`buildSessionContext()` 沿当前 Leaf 回溯，并用最新 Compaction Summary 加保留尾部构建模型上下文；完整历史仍可供 `/tree` 导航。

模型和 Thinking Level 也从当前分支上的变化 Entry 与 Assistant Message 推导。因此切换到旧分支时，恢复的不只是消息，还可能是当时的模型状态。

## 一个纯内存树示例

```typescript
// session-tree-demo.ts
import { SessionManager } from "@earendil-works/pi-coding-agent";

const session = SessionManager.inMemory(process.cwd());
session.appendModelChange("anthropic", "claude-sonnet-4-6");
session.appendThinkingLevelChange("medium");

const root = session.appendMessage({
  role: "user",
  content: "设计一个 API",
  timestamp: Date.now(),
});

session.appendMessage({
  role: "user",
  content: "方案 A：REST",
  timestamp: Date.now(),
});

session.branch(root);
session.appendMessage({
  role: "user",
  content: "方案 B：RPC",
  timestamp: Date.now(),
});

console.log(session.buildSessionContext());
console.log(session.getTree());
```

```bash
npm install @earendil-works/pi-coding-agent
npx tsx session-tree-demo.ts
```

活动 Leaf 位于“方案 B”，但“方案 A”没有被删除，它仍是同一棵树中的另一分支。

## 新一代 `Session` 抽象

`pi-agent-core` 还导出异步 `Session` 与 `SessionStorage`/`SessionRepo` 抽象，提供内存和 JSONL 实现；`@earendil-works/pi-storage-sqlite-node` 提供 SQLite 后端。它增加了 `active_tools_change`、可组合 Context Transform 和自定义 Entry Projector 等能力，供新的 `AgentHarness` 使用。

**官方事实**：这是已经存在的公开代码，但 Coding Agent CLI `0.82.1` 仍有自己同步的 `SessionManager`。两套类型名字相近，导入时必须确认来自 `pi-agent-core` 还是 `pi-coding-agent`。

## 容易误解的 `sessionId`

`Agent.sessionId` 会传给支持 Session Cache/Affinity 的 Provider，帮助 Prompt Cache 或请求路由。它不是 Session Repository，也不会因为设置了 ID 就自动保存消息。

同样，RPC 中的 Pi Session ID 是 Harness 会话标识；业务系统仍需保存 tenant、user、权限、任务状态和审计关系。

## 如何选择存储

- 本地个人 Coding Agent：直接使用现行 JSONL `SessionManager`。
- Node 单机原型：可使用内存或 JSONL；评估新 Harness 时再选择其 Repo。
- 单机 SQLite 原型：使用独立 SQLite 包，但不要假设 CLI 会自动接入。
- 多租户生产系统：设计自己的 PostgreSQL/事件存储和单写者策略，或实现受控适配层。
- Rust + RPC：Rust 数据库保存业务元数据，把 Pi Session ID/文件视为 Agent 运行引用。

**本文建议**：审计记录永远以原始 Entry 和 Tool 执行记录为准，不以有损 Compaction Summary 为准。

**社区经验**：排查“模型忘了内容”时先分别检查 JSONL 是否仍有原文、活动 Leaf 是否正确、最新 Compaction 选择了什么、最终 `Context` 是否又被 Extension 过滤。四层任何一层都可能造成表象相同的问题。

## 本章检查清单

- [ ] 能区分 `Context`、`AgentState` 与 `SessionManager`。
- [ ] 知道 JSONL 全历史和模型当前上下文不是同一份数据。
- [ ] 知道分支由 `id/parentId` 与活动 Leaf 决定。
- [ ] 不把 Provider `sessionId` 当成持久化存储。
- [ ] 能区分 Coding Agent `SessionManager` 与 Agent Core 新 `Session`。

## 延伸阅读

- [Sessions](https://pi.dev/docs/latest/sessions)
- [Session File Format](https://pi.dev/docs/latest/session-format)
- [Compaction](https://pi.dev/docs/latest/compaction)
- [Coding Agent SessionManager 源码](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/src/core/session-manager.ts)
- [Agent Core Session 源码](https://github.com/earendil-works/pi/blob/main/packages/agent/src/harness/session/session.ts)
