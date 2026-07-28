# 附录 G：Agent、Tool 与 Extension 事件

> 事件签名以 0.82.1 为基线。Extension 是快速演进接口，升级后应重新对照 `extensions.md` 与导出的类型。

## Startup / Resource

| 事件 | 时机 | 可返回 |
|---|---|---|
| `project_trust` | 项目信任解析 | yes/no/undecided |
| `resources_discover` | 发现资源 | 增补/调整资源 |

## Session

| 事件 | 时机 |
|---|---|
| `session_start` | Session 已启动 |
| `session_info_changed` | 名称等元数据变化 |
| `session_before_switch` | 切换前，可阻止/处理 |
| `session_before_fork` | Fork 前 |
| `session_before_compact` | 压缩前，可定制 |
| `session_compact` | 压缩后 |
| `session_before_tree` | Tree 导航前 |
| `session_tree` | Tree 导航后 |
| `session_shutdown` | Session 关闭 |

## Agent / Turn / Message

| 事件 | 说明 |
|---|---|
| `before_agent_start` | 可调整最终 System Prompt / Context |
| `agent_start` | Agent Run 开始 |
| `agent_end` | Run 产生结束结果 |
| `agent_settled` | 重试、压缩等后续也已完成 |
| `turn_start`, `turn_end` | 单 Turn |
| `message_start/update/end` | 流式消息生命周期 |
| `context` | 模型请求前的上下文转换 |

## Provider

| 事件 | 说明 |
|---|---|
| `before_provider_headers` | Provider Header 发出前 |
| `before_provider_request` | Provider Payload 发出前 |
| `after_provider_response` | 收到响应后 |

Payload Hook 看到的是 Provider 序列化层，不等同于 `ctx.getSystemPrompt()` 返回的 Pi System Prompt 字符串。

## Model / Tool / Input

| 事件 | 说明 |
|---|---|
| `model_select` | set/cycle/restore |
| `thinking_level_select` | Thinking 变化 |
| `tool_call` | 工具执行前，可阻止或改参数 |
| `tool_result` | 工具执行后，可改结果 |
| `tool_execution_start/update/end` | 执行生命周期和进度 |
| `user_bash` | 用户 `!` 命令 |
| `input` | interactive/rpc/extension 输入 |

并行工具模式中，同一 Assistant Message 的多个 Tool Call 会先顺序 Preflight，再并发执行；`tool_call` 不保证能看到同级工具的 Result。

## `pi-agent-core` Event 大类

底层 Agent Event 通常覆盖：

```text
agent_start / agent_end
turn_start / turn_end
message_start / message_update / message_end
tool_execution_start / update / end
```

`pi-coding-agent` 在其上增加 Session、资源、Provider、TUI 和持久化相关事件。

## 使用准则

- 需要阻止工具：`tool_call`。
- 需要审计实际结果：`tool_result` 或 `tool_execution_end`。
- 需要动态上下文：`before_agent_start` / `context`。
- 需要跨重启状态：`appendEntry()`，不能只监听 Event。
- Handler 内异步操作使用 `ctx.signal`。
- TUI 专属逻辑检查 `ctx.mode === "tui"`。

## 延伸阅读

- [Extensions / Events](https://pi.dev/docs/latest/extensions)
- [Agent Core README](https://github.com/earendil-works/pi/tree/main/packages/agent)
