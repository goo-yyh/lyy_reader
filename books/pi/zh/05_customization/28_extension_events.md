# 第 28 章：Extensions 事件系统

事件让 Extension 在输入、Agent、模型、工具和 Session 生命周期中观察或介入。处理器按 Extension 加载顺序执行；能修改数据的事件会像中间件一样把前一个结果交给后一个。不要订阅所有事件做重日志，这会增加延迟并可能泄露提示、源码或 Provider payload。

## 一次请求的关键顺序

```text
input
  → before_agent_start
  → agent_start
  → turn_start
  → context
  → before_provider_headers/request
  → message_start/update/end
  → tool_execution_start
  → tool_call
  → tool_execution_update
  → tool_result
  → tool_execution_end
  → turn_end
  → agent_end
  → agent_settled
```

`agent_end` 之后仍可能自动重试、溢出压缩重试或处理 follow-up；只有 `agent_settled` 表示 Pi 不会自动继续。状态通知、桌面提醒和任务完成 webhook 应监听 settled。

## 输入与上下文

`input` 在 Extension Command 检查之后、Skill/Template 展开之前收到原始文本，可返回 `continue`、`transform` 或 `handled`：

```typescript
pi.on("input", async (event) => {
  if (event.text.startsWith("?quick ")) {
    return {
      action: "transform",
      text: `请简短回答：${event.text.slice(7)}`,
    };
  }
  return { action: "continue" };
});
```

`before_agent_start` 可持久注入 custom message，也可链式修改该轮 system prompt。`context` 在每次模型调用前收到消息深拷贝，适合临时裁剪，但不会修改 Session。`before_provider_request` 操作厂商最终 payload，它的改动不会反映在 `ctx.getSystemPrompt()`；除调试或协议兼容，不应随意改写。

## Tool Gate

`tool_call` 在执行前触发，可修改输入或阻止工具：

```typescript
import {
  isToolCallEventType,
  type ExtensionAPI,
} from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
  pi.on("tool_call", async (event, ctx) => {
    if (!isToolCallEventType("bash", event)) return;
    const dangerous = /\b(rm\s+-rf|sudo|chmod\s+777)\b/i
      .test(event.input.command);
    if (!dangerous) return;

    if (!ctx.hasUI) {
      return { block: true, reason: "No UI for approval" };
    }
    const ok = await ctx.ui.confirm(
      "危险命令",
      event.input.command,
    );
    if (!ok) return { block: true, reason: "Rejected by user" };
  });
}
```

`event.input` 可原地修改，后续 handler 和实际 Tool 会看到新值，但 Pi **不会重新执行 Schema 校验**。因此修改者必须自行验证最终结构。默认并行工具模式会先按模型输出顺序逐个 preflight，然后并发执行；同一批 sibling Tool 的 `tool_call` 看不到彼此结果。

`tool_result` 在执行后可链式返回 `content`、`details`、`isError`、`usage` 的部分补丁。嵌套异步请求应使用 `ctx.signal`。Tool 自身要表示失败，应在 `execute` 中 throw；仅返回带 error 字段的对象不会自动设置 `isError`。

## Session 与资源事件

- `project_trust`：仅全局和 CLI Extension 可参与，项目 Extension 此时尚未加载。
- `session_start`：startup、reload、new、resume、fork 后重建内存状态。
- `session_before_switch`/`session_before_fork`：可取消替换。
- `session_before_compact`/`session_before_tree`：可取消或自定义摘要。
- `session_shutdown`：quit、reload、new、resume、fork 前清理资源。
- `resources_discover`：为当前 cwd 动态增加 Skill、Prompt、Theme 路径。

Session 替换会销毁旧 runtime。命令的 `ctx.newSession()`、`ctx.fork()`、`ctx.switchSession()` 应在 `withSession` 回调中只使用新回调参数，不能继续使用捕获的旧 `pi`、旧 `ctx` 或旧 SessionManager。

## 模型与 Provider 事件

`model_select` 和 `thinking_level_select` 适合更新 UI。`before_provider_headers` 可增删请求头，`after_provider_response` 可观察状态码和响应头。Provider payload、Header 可能含凭据、租户标识和源码摘要；禁止直接输出到共享日志。

## 本章检查清单

- [ ] 完成通知监听 `agent_settled` 而非仅 `agent_end`
- [ ] `tool_call` 修改参数后自行重新验证
- [ ] 无 UI 场景的审批默认拒绝
- [ ] 并行 sibling Tool 不依赖彼此即时结果
- [ ] Session 替换后不复用旧 Context
- [ ] Provider 调试日志已脱敏并默认关闭

## 延伸阅读

- [Extensions：Events](https://pi.dev/docs/latest/extensions)
- [Compaction Extension Hooks](https://pi.dev/docs/latest/compaction)
- [Session Format](https://pi.dev/docs/latest/session-format)
- [Permission Gate Example](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/examples/extensions/permission-gate.ts)
