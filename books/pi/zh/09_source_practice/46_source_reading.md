# 第 46 章：推荐源码阅读顺序

Pi 的 Monorepo 不算庞大，但如果从 CLI 入口一路追到 Provider，很容易在 UI、配置和事件代码间来回跳。更有效的方式是先建立四层心智模型，再沿“一次请求”阅读。

## 准备源码

```bash
git clone https://github.com/earendil-works/pi.git
cd pi
npm install --ignore-scripts
npm run build
./pi-test.sh
```

0.82.1 要求 Node.js 22.19+。`pi-test.sh` 可以从任意目录调用，并保留调用者的当前工作目录。

先只做阅读时，不必配置真实 API Key。测试和 `faux` Provider 足以观察大量控制流。

## 第一站：统一消息与模型

先读：

```text
packages/ai/src/types.ts
packages/ai/src/models.ts
packages/ai/src/model-catalog.ts
packages/ai/src/providers/*
packages/ai/src/api/*
packages/ai/src/utils/event-stream.ts
```

需要回答：

1. `Model` 中如何表示 Provider、API 协议、上下文窗口和成本？
2. `UserMessage`、`AssistantMessage`、`ToolResultMessage` 的区别是什么？
3. Text、Thinking、Image、ToolCall 如何统一？
4. Provider 原始流如何转换成 Pi Stream Event？
5. Usage 与 Prompt Cache 如何归一化？

最小实验：使用一个内置模型定义和 `faux` Provider，打印每个 Stream Event，观察 `start → text_delta/toolcall_delta → done`。

## 第二站：Agent Loop

继续读：

```text
packages/agent/src/types.ts
packages/agent/src/agent-loop.ts
packages/agent/src/agent.ts
packages/agent/src/harness/*
```

`agent-loop.ts` 最能回答“Agent 为什么会连续调用工具”。推荐在这些位置设断点：

- 上下文转换为 LLM Message；
- 发起模型流；
- 收到完整 Tool Call；
- 参数校验；
- `tool.execute()`；
- Tool Result 追加；
- 判断是否进入下一轮。

画出一次运行的控制流：

```mermaid
sequenceDiagram
    participant U as User
    participant A as Agent Loop
    participant M as Model
    participant T as Tool
    U->>A: prompt
    A->>M: context + tools
    M-->>A: toolCall
    A->>T: validated args
    T-->>A: toolResult
    A->>M: updated context
    M-->>A: final answer
```

重点区分：

- 一次 Model Call；
- 一次 Turn；
- 包含多个 Tool Call 的完整 Agent Run；
- Steering 与 Follow-up 如何进入队列。

`packages/agent/src/harness/` 是 0.82.1 正在发展的更高层 Harness 抽象。阅读时把它和成熟的 `pi-coding-agent/AgentSession` 对照，不要假设二者已经完全收敛。

## 第三站：Coding Agent 的服务组装

推荐顺序：

```text
packages/coding-agent/src/main.ts
packages/coding-agent/src/cli/args.ts
packages/coding-agent/src/core/agent-session-services.ts
packages/coding-agent/src/core/sdk.ts
packages/coding-agent/src/core/agent-session-runtime.ts
packages/coding-agent/src/core/agent-session.ts
```

在 0.82.1 中，服务创建与 Session 创建已经分层：

- `createAgentSessionServices()` 组装与目录、认证、模型、设置相关的服务；
- `createAgentSessionFromServices()` 针对具体 Session 解析模型、工具和资源；
- `AgentSession` 协调持久化、Extension、自动压缩、自动重试和事件。

最小实验：

1. 使用 `SettingsManager.inMemory()`；
2. 使用 `SessionManager.inMemory(cwd)`；
3. 禁用工具；
4. 订阅事件；
5. 调用 `session.prompt()`；
6. 打印 `getSessionStats()`；
7. `dispose()`。

## 第四站：Session 树

阅读：

```text
packages/coding-agent/src/core/session-manager.ts
packages/coding-agent/src/core/messages.ts
packages/coding-agent/docs/session-format.md
```

不要只看 `messages` 数组，还要追踪：

- JSONL Entry 如何生成 ID 和 Parent ID；
- Active Leaf 如何改变；
- `/tree` 为什么能在同一文件内分支；
- v1/v2 如何迁移到 v3；
- Extension Entry 如何保存；
- 从 Session Entry 如何构造当前 Model Context。

实验：创建两轮对话，移动 Leaf 后再提交一条消息，直接打开 JSONL 观察树。

## 第五站：资源与 System Prompt

```text
packages/coding-agent/src/core/resource-loader.ts
packages/coding-agent/src/core/system-prompt.ts
packages/coding-agent/src/core/skills.ts
packages/coding-agent/src/core/prompt-templates.ts
packages/coding-agent/src/core/settings-manager.ts
packages/coding-agent/src/core/project-trust.ts
```

列出最终上下文的来源和优先级：默认 System Prompt、替换/追加文件、AGENTS/CLAUDE、Skill 描述、动态资源、Tool Prompt Snippet。然后使用 `/reload` 前后比较已加载资源。

## 第六站：Compaction

```text
packages/coding-agent/src/core/compaction/compaction.ts
packages/coding-agent/src/core/compaction/branch-summarization.ts
packages/coding-agent/src/core/compaction/utils.ts
```

要回答：

- Threshold 与 Overflow 的触发路径有何不同？
- 切分点为什么不能落在不完整 Tool Call 中间？
- Summary 如何记录文件读写？
- Branch Summary 与 Compaction Summary 的角色为何不同？
- Extension 能在哪些事件中替换行为？

## 第七站：Extension

```text
packages/coding-agent/src/core/extensions/types.ts
packages/coding-agent/src/core/extensions/loader.ts
packages/coding-agent/src/core/extensions/runner.ts
packages/coding-agent/examples/extensions/hello.ts
packages/coding-agent/examples/extensions/permission-gate.ts
packages/coding-agent/examples/extensions/custom-compaction.ts
```

先看 `hello.ts` 建立最小模型，再看 `runner.ts` 理解多个 Handler 的执行与结果组合。最后研究权限、状态和自定义压缩示例。

## 第八站：CLI 模式与 RPC

```text
packages/coding-agent/src/modes/print-mode.ts
packages/coding-agent/src/modes/rpc/jsonl.ts
packages/coding-agent/src/modes/rpc/rpc-mode.ts
packages/coding-agent/src/modes/rpc/rpc-types.ts
packages/coding-agent/docs/json.md
packages/coding-agent/docs/rpc.md
```

在 Rust 集成中，`rpc-types.ts` 比博客片段更值得信任。观察 Command、Response 与异步 Agent Event 如何共用 stdout，以及 ID 如何关联。

## 第九站：TUI

最后再读：

```text
packages/tui/src/tui.ts
packages/tui/src/terminal.ts
packages/tui/src/editor-component.ts
packages/tui/src/components/*
packages/coding-agent/src/modes/interactive/interactive-mode.ts
```

先理解 Component 的 `render(width)` 与失效机制，再研究差分渲染、Overlay、输入协议和交互模式。这样不会把业务状态和显示状态混为一谈。

## 第十站：演进模块

完成稳定主线后再看：

```text
packages/storage/sqlite-node/
packages/server/
packages/evals/
```

它们分别展示新的 Session Storage、实验服务化和行为评估方向。阅读价值很高，但成熟度和兼容承诺不同于四个核心包。

## 调试技巧

- 隐藏命令 `/debug` 会把渲染后的 TUI 行与最近发送给模型的消息写入 `~/.pi/agent/pi-debug.log`。
- TUI 可在 tmux 中固定尺寸运行，再用 `capture-pane` 检查。
- 不要用真实付费 Provider 做所有单步调试，优先 Faux Provider。
- 每次只追踪一条事件链，并把 Session JSONL 与控制台 Event 对照。

## 本章检查清单

- [ ] 能从 `pi-ai` 消息追到 Agent Loop 和 Tool Result。
- [ ] 能解释 `AgentState`、`AgentSession` 与 Session JSONL 的边界。
- [ ] 能找到 System Prompt、Compaction、Extension 与 RPC 的真实入口。
- [ ] 已亲手制造一个 Session 分支并检查 JSONL。
- [ ] 知道哪些目录是稳定核心，哪些属于演进或实验模块。

## 延伸阅读

- [Pi GitHub 仓库](https://github.com/earendil-works/pi)
- [Development](https://pi.dev/docs/latest/development)
- [SDK](https://pi.dev/docs/latest/sdk)
- [Session Format](https://pi.dev/docs/latest/session-format)
