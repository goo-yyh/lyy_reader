# 第 11 章：`pi-agent-core` Agent 运行时

`@earendil-works/pi-agent-core` 在模型流上增加状态、工具执行和 Agent Loop。它提供低层 `agentLoop()`，也提供更适合应用使用的状态化 `Agent`。

## 核心对象

| 对象 | 作用 |
| --- | --- |
| `AgentMessage` | 标准 LLM 消息加应用自定义消息的联合类型 |
| `AgentState` | System Prompt、模型、Thinking、工具、消息和流式状态 |
| `AgentTool` | 在 `Tool` Schema 上增加标签、执行函数、进度与执行模式 |
| `Agent` | 管理状态、队列、Abort、订阅者和一次完整运行 |
| `agentLoop()` | 从新 Prompt 开始的低层事件流 |
| `agentLoopContinue()` | 不添加 Prompt，从现有 user/toolResult 继续 |

模型只能理解 `user`、`assistant` 和 `toolResult`。因此每次模型请求前有两道边界：

```text
AgentMessage[]
  → transformContext()   // 裁剪、压缩、注入外部上下文
  → convertToLlm()       // 过滤 UI 消息，转成标准 Message[]
  → pi-ai Context
```

两者的契约都要求返回安全结果，不应抛错中断正常事件序列。

## 离线可运行的工具循环

下面使用 `pi-ai` 的 Faux Provider，无需 API Key：

```typescript
// agent-core-demo.ts
import { Agent, type AgentTool } from "@earendil-works/pi-agent-core";
import {
  createModels,
  fauxAssistantMessage,
  fauxProvider,
  fauxText,
  fauxToolCall,
  Type,
} from "@earendil-works/pi-ai";

const faux = fauxProvider();
const models = createModels();
models.setProvider(faux.provider);

const echoTool: AgentTool = {
  name: "echo",
  label: "Echo",
  description: "Return the supplied text",
  parameters: Type.Object({ text: Type.String() }),
  execute: async (_id, args) => ({
    content: [{ type: "text", text: args.text }],
    details: {},
  }),
};

faux.setResponses([
  fauxAssistantMessage(fauxToolCall("echo", { text: "hello" }), {
    stopReason: "toolUse",
  }),
  fauxAssistantMessage(fauxText("工具返回了 hello。")),
]);

const agent = new Agent({
  initialState: {
    model: faux.getModel(),
    systemPrompt: "回答工具执行结果。",
    tools: [echoTool],
  },
  streamFn: models.streamSimple.bind(models),
});

agent.subscribe((event) => {
  if (event.type === "message_update" &&
      event.assistantMessageEvent.type === "text_delta") {
    process.stdout.write(event.assistantMessageEvent.delta);
  }
});

await agent.prompt("调用 echo，然后说明结果。");
```

```bash
npm install @earendil-works/pi-agent-core @earendil-works/pi-ai
npx tsx agent-core-demo.ts
```

## Turn 与完整 Run

在 Pi 中，一个 Turn 是一次 Assistant Message，加上它请求的整批工具及 Tool Result。只要存在 Tool Call，循环通常会再发起一个 Turn，让模型读取结果并继续。一次 `prompt()` 可能包含多个 Turn，最后才发出 `agent_end`。

典型事件顺序：

1. `agent_start`；
2. `turn_start`；
3. user 的 `message_start/end`；
4. assistant 的 `message_start/update/end`；
5. `tool_execution_start/update/end`；
6. toolResult 的 `message_start/end`；
7. `turn_end`；
8. 继续下一 Turn，最终 `agent_end`。

## 工具执行语义

默认 `toolExecution` 为 `parallel`：参数预检仍按源码顺序进行，允许的工具并发执行，完成事件按实际完成顺序出现，但最终 Tool Result 消息按 Assistant 中的调用顺序写回。若批次中任意工具声明 `executionMode: "sequential"`，整批改为顺序执行。

`beforeToolCall` 在参数校验后执行，可以阻止调用；`afterToolCall` 在执行后、最终事件前修改内容、Details、Usage、错误标志或 `terminate`。工具失败应抛出 Error，Agent 会把它转成 `isError: true` 的 Tool Result。

**官方事实**：只有当一批中每个最终 Tool Result 都设置 `terminate: true`，循环才跳过自动后续模型调用；混合批次仍继续。

## `Agent` 与较新的 `AgentHarness`

`pi-agent-core` 在 `0.82.1` 已不只是纯 Agent Loop。包的公共入口还导出 `AgentHarness`、异步 `Session`、JSONL/内存 Repo 与 Storage、压缩辅助函数，以及通过 `ExecutionEnv` 执行的 read/write/edit/bash 工具。

两者的定位不同：

| 抽象 | 适合场景 | 状态责任 |
| --- | --- | --- |
| `Agent` | 自己管理存储与资源的轻量应用 | 进程内状态与一次运行 |
| `AgentHarness` | 需要 Session、资源、运行配置和结构操作协调的原型 | Session 写入、Turn 快照、操作阶段与队列安全点 |

**官方事实**：Harness 源码实现了 Session 持久化、运行配置、资源解析和操作锁等能力；其设计文档仍列有自动压缩决策、完整 Hook 机制、生命周期重入和耐久恢复等未完成项。SQLite 的 Node 适配也位于独立的 `@earendil-works/pi-storage-sqlite-node`，不在 Agent Core 默认依赖中。

**本文建议**：需要当前 Pi CLI 的成熟行为时仍使用 `AgentSession`；评估新架构时可以直接测试 `AgentHarness`，但要针对所锁定版本编写生命周期测试，不要仅按设计文档实现 Host。

## Steering、Follow-up 与取消

- `steer()`：当前 Turn 的工具结束后，在下一次模型调用前注入。
- `followUp()`：Agent 原本准备结束时才注入。
- 两个队列均支持 `one-at-a-time` 和 `all`。
- `abort()` 向模型与工具传递 AbortSignal；`waitForIdle()` 等待运行及异步订阅者结算。

Steering 不是“立即杀掉正在执行的工具”。如果要阻止危险工具，必须在工具自己的 Abort、超时、权限和幂等设计中处理。

## 状态与持久化边界

`AgentState.messages` 是进程内对话记录，`streamingMessage` 是部分回复，`pendingToolCalls` 是当前执行集合。赋值给 `tools` 或 `messages` 时会复制顶层数组，但返回数组本身仍可被修改。

**官方事实**：`Agent` 不自动写磁盘。`sessionId` 主要转发给支持缓存亲和的 Provider，也不等于一个持久化 Session。Coding Agent 的 `AgentSession` 才会把事件落到 JSONL。

**本文建议**：业务应用若只用 `Agent`，应自行在 `message_end` 或更高层安全点持久化；不要保存每个 `text_delta` 作为正式消息。

**社区经验**：写工具时先将查询类工具做成并行安全，将写操作明确标记顺序执行，并让业务后端提供幂等键，比依赖 Prompt 告诉模型“不要重复调用”可靠。

## 本章检查清单

- [ ] 能区分一次 Turn 与一次完整 Agent Run。
- [ ] 理解 `transformContext()` 和 `convertToLlm()` 的先后顺序。
- [ ] 工具参数经过 Schema 校验，失败通过抛错表达。
- [ ] 知道 Parallel 模式的完成顺序与消息顺序不同。
- [ ] 不把 `AgentState` 或 Provider `sessionId` 当成持久化 Session。

## 延伸阅读

- [`pi-agent-core` README](https://github.com/earendil-works/pi/blob/main/packages/agent/README.md)
- [AgentHarness 生命周期说明](https://github.com/earendil-works/pi/blob/main/packages/agent/docs/agent-harness.md)
- [Agent Loop 源码](https://github.com/earendil-works/pi/blob/main/packages/agent/src/agent-loop.ts)
- [Agent 公共类型](https://github.com/earendil-works/pi/blob/main/packages/agent/src/types.ts)
- [Faux Provider](https://github.com/earendil-works/pi/blob/main/packages/ai/src/providers/faux.ts)
