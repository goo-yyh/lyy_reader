# 第 18 章：四种运行方式与 SDK

Pi 0.82.1 同一套 AgentSession 可以通过 TUI、Print、JSON、RPC 四种进程模式运行；Node.js 应用还可直接使用 SDK。选择标准不是“哪个更高级”，而是谁负责交互、进程和 Session 生命周期。

| 方式 | 适合场景 | 输出/控制 |
|---|---|---|
| TUI | 人在终端中协作 | 完整终端 UI |
| Print | 一次性脚本、CI 小任务 | 最终文本后退出 |
| JSON | 只消费事件流 | stdout JSONL，输入仍是启动提示 |
| RPC | IDE、Rust/其他语言集成 | stdin 命令 + stdout 响应和事件 |
| SDK | Node/TypeScript 服务 | 同进程 API 与事件订阅 |

## TUI 与 Print

直接运行 `pi` 进入 TUI。Print 用 `-p`：

```bash
pi -p "总结这个仓库"
cat build.log | pi -p "定位最先出现的根因"
pi --tools read,grep,find,ls -p "只读审查安全问题"
```

Print 会处理提示后退出，`ctx.mode` 为 `"print"`，Extension 仍会运行，但 `ctx.hasUI` 为 `false`，不能等待确认框。因此带审批的 Extension 必须在无 UI 时默认拒绝敏感操作，而不是自动放行。

## JSON Event Stream

```bash
pi --mode json "列出 src 下的模块" 2>/dev/null \
  | jq -c 'select(.type == "message_end")'
```

stdout 每行一个 JSON 对象。首行为 Session header，随后是 `agent_start`、`turn_start`、`message_update`、`tool_execution_*`、`compaction_*`、`agent_end` 等事件。JSON 模式适合日志采集和单向事件消费，但它不是双向控制协议；需要运行中 steer、abort、切换 Session 时应使用 RPC。

## RPC

```bash
pi --mode rpc --provider openai --model gpt-5.6-sol
```

RPC 使用严格 JSONL：stdin 一行一个命令，stdout 同时输出 `type: "response"` 的命令响应和异步事件。应用必须使用 `id` 关联请求：

```json
{"id":"req-1","type":"prompt","message":"检查 Cargo.toml"}
{"id":"req-2","type":"get_state"}
```

Agent 正在运行时，新的 prompt 必须给出：

```json
{"id":"req-3","type":"prompt","message":"先不要改文件","streamingBehavior":"steer"}
{"id":"req-4","type":"follow_up","message":"完成后总结风险"}
{"id":"req-5","type":"abort"}
```

协议只以 LF（`\n`）分帧；可接受输入行末的 CRLF，但客户端应按 `\n` 切分并移除尾部 `\r`。Node 的通用 `readline` 还会把 Unicode U+2028/U+2029 当换行，不符合该协议。Rust 可对字节缓冲区查找 `b'\n'`，再逐条 `serde_json::from_slice`。

RPC 的 `ctx.hasUI` 为 `true`，Extension 的 `select`、`confirm`、`input` 等会通过 Extension UI 协议发给客户端；客户端必须回送响应。终端专属的 `custom()` 在 RPC 中返回 `undefined`。如果客户端没实现 UI 协议，敏感确认流程会卡住或取消。

## Node.js SDK

同为 TypeScript 时无需管理子进程：

```bash
npm install @earendil-works/pi-coding-agent@0.82.1
```

```typescript
import {
  createAgentSession,
  ModelRuntime,
  SessionManager,
} from "@earendil-works/pi-coding-agent";

const modelRuntime = await ModelRuntime.create();
const { session } = await createAgentSession({
  modelRuntime,
  sessionManager: SessionManager.inMemory(),
  tools: ["read", "grep", "find", "ls"],
});

const unsubscribe = session.subscribe((event) => {
  if (
    event.type === "message_update" &&
    event.assistantMessageEvent.type === "text_delta"
  ) {
    process.stdout.write(event.assistantMessageEvent.delta);
  }
});

await session.prompt("只读分析当前项目");
unsubscribe();
session.dispose();
```

需要 `/new`、resume、fork 或 import 这类“替换活动 Session”的能力时，使用 `AgentSessionRuntime`。替换后 `runtime.session` 会变，旧订阅绑定在旧对象上，必须重新订阅和重新绑定 Extension。

## 如何选择

Rust 后端集成优先考虑“Rust 管业务与权限、Node/Pi 作为 RPC sidecar”；这样可以保留 Pi 的 Session、压缩和 Extension，同时让 Rust 管理用户、审计与任务队列。单纯批处理选 Print；采集完整轨迹选 JSON；Node 服务选 SDK。不要通过解析 TUI 文本实现自动化。

## 本章检查清单

- [ ] 能根据是否需要双向控制选择 JSON 或 RPC
- [ ] RPC 客户端严格按 LF 解析并使用请求 `id`
- [ ] 无 UI 模式下的敏感操作默认拒绝
- [ ] SDK Session 替换后重新订阅事件
- [ ] 自动化流程没有解析 TUI 的 ANSI 文本

## 延伸阅读

- [JSON Event Stream](https://pi.dev/docs/latest/json)
- [RPC Mode](https://pi.dev/docs/latest/rpc)
- [SDK](https://pi.dev/docs/latest/sdk)
- [Using Pi：Modes](https://pi.dev/docs/latest/usage)
