# 第 37 章：使用 SDK 构建 Node.js Agent

> 版本基线：`@earendil-works/pi-coding-agent` 0.82.1，核实日期：2026-07-28。

Node.js 应用可以直接创建 `AgentSession`，不必启动 CLI 子进程。SDK 与 Pi 内置 TUI、Print 和 RPC 复用同一运行时，因此可获得模型选择、默认工具、资源发现、Session、自动压缩、重试和事件流。

## 可运行的最小项目

准备一个已有 Pi 登录凭据或 Provider 环境变量的目录：

```bash
mkdir pi-sdk-demo
cd pi-sdk-demo
npm init -y
npm install @earendil-works/pi-coding-agent@0.82.1
npm install --save-dev tsx typescript @types/node
```

创建 `agent.ts`：

```typescript
import {
  createAgentSession,
  ModelRuntime,
  SessionManager,
} from "@earendil-works/pi-coding-agent";

const cwd = process.cwd();
const prompt = process.argv.slice(2).join(" ")
  || "概括当前目录的代码结构，不要修改文件。";

// 读取 Pi 的模型目录与现有认证配置。
const modelRuntime = await ModelRuntime.create();

// SessionManager.create 会创建可恢复的 JSONL Session。
const { session } = await createAgentSession({
  cwd,
  modelRuntime,
  sessionManager: SessionManager.create(cwd),
  tools: ["read", "grep", "find", "ls"], // 最小示例保持只读
});

const unsubscribe = session.subscribe((event) => {
  if (
    event.type === "message_update"
    && event.assistantMessageEvent.type === "text_delta"
  ) {
    process.stdout.write(event.assistantMessageEvent.delta);
  }

  if (event.type === "tool_execution_start") {
    process.stderr.write(`\n[tool] ${event.toolName}\n`);
  }

  if (event.type === "extension_error") {
    process.stderr.write(`\n[extension error] ${event.error}\n`);
  }
});

const onSignal = () => void session.abort();
process.once("SIGINT", onSignal);

try {
  await session.prompt(prompt);
  process.stdout.write("\n");
  console.error(`session: ${session.sessionFile ?? "(memory)"}`);
} finally {
  process.off("SIGINT", onSignal);
  unsubscribe();
  session.dispose();
}
```

运行：

```bash
npx tsx agent.ts "检查项目中是否存在未处理的 TODO，只报告结果"
```

这是完整的单次运行程序。若不需要落盘，把 `SessionManager.create(cwd)` 换成 `SessionManager.inMemory(cwd)`；继续最近一次会话可用 `SessionManager.continueRecent(cwd)`，打开指定文件则使用 `SessionManager.open(path)`。

## Session 与事件的正确用法

`session.prompt()` 在整次运行（包括工具循环和适用的重试）结束后 resolve。流式 UI 不应等它结束才显示内容，而应订阅事件：

- `message_update` 的 `text_delta` 用于逐字输出；
- `tool_execution_start/update/end` 用于工具进度；
- `agent_end` 只代表一次底层 run 结束；
- `agent_settled` 才表示自动重试、压缩重试和排队续跑都已收束。

运行中插入新指令：

```typescript
await session.steer("先停止改文件，只完成调查");
await session.followUp("结束后再给出三条改进建议");
```

也可用 `session.prompt(text, { streamingBehavior: "steer" })`。流式期间不指定行为会报错，不能让两次普通 Prompt 并发写同一 Session。

## 模型、工具与资源

`createAgentSession()` 默认使用 `DefaultResourceLoader`，发现全局及项目 Extensions、Skills、Prompt Templates、Themes 和上下文文件。服务端若不希望用户目录中的代码被自动加载，应显式构建受控 `DefaultResourceLoader`，或把 Worker 运行在空的 Agent 目录中，而不是沿用开发机全局配置。

内置工具通过名称选择。查询型 Agent 可仅启用 `read/grep/find/ls`；需要写代码时再加入 `edit/write/bash`。业务工具应通过 Extension Factory 的 `registerTool()` 注册，这样参数 Schema、事件 Hook 和 Renderer 保持一致。不要给业务 Agent 一个万能 Bash 再期望 System Prompt 约束它。

## Web 服务封装

一个常见的服务结构是：

```text
HTTP/WebSocket → Session Registry → AgentSession
                           ├─ Session Repository
                           ├─ Event → SSE/WebSocket
                           └─ Tool → Business API
```

每个活动 Session 必须串行处理 Prompt。Registry 用互斥锁或队列确保同一 Session 只有一个 Turn；客户端断线不应立即销毁任务，应该由任务状态决定是否 abort。事件转换为 SSE 时保留 `sessionId`、`turnId`、序号和事件类型，以便重连补发。

`AgentSession` 只负责当前会话。若产品需要 `/new`、恢复、Fork、Import 并替换活动 Session，应使用 `createAgentSessionRuntime()` 与 `AgentSessionRuntime`。替换后 `runtime.session` 是新对象：旧订阅必须取消并重新订阅；使用 Extension 时也要重新绑定。遗漏这一步会出现“新会话在运行，前端却再也收不到事件”的典型故障。

## 生产注意事项

- 不要在多个请求中共享一个可变 `AgentSession`。
- `dispose()` 负责当前实例清理，但进程级队列和数据库连接仍由宿主管理。
- `cwd`、资源目录、凭据和工具集合应按租户隔离。
- 将 Session 文件视为 Pi 运行记录，不把它替代业务数据库。
- 对 SDK 版本加精确锁，并用事件快照和固定工具调用做升级回归。

## 本章检查清单

- [ ] 最小程序能流式输出，并在 `finally` 中取消订阅和释放 Session。
- [ ] 我已选择内存、新建、继续或指定 Session 的正确模式。
- [ ] 同一 Session 的 Prompt 被串行化。
- [ ] 服务端不会无意加载开发机全局 Extension。
- [ ] 替换 Session 后会重新订阅并重新绑定 Extensions。

## 延伸阅读

- [SDK 文档](https://pi.dev/docs/latest/sdk)
- [SDK 官方示例](https://github.com/earendil-works/pi/tree/main/packages/coding-agent/examples/sdk)
- [Extensions 文档](https://pi.dev/docs/latest/extensions)
- [Session 文档](https://pi.dev/docs/latest/sessions)
