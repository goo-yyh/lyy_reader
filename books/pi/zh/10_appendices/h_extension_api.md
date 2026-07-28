# 附录 H：ExtensionAPI 与 ExtensionContext

## `ExtensionAPI`（通常命名为 `pi`）

| 方法/属性 | 用途 |
|---|---|
| `on(event, handler)` | 订阅事件 |
| `registerTool(definition)` | 注册 LLM 工具 |
| `registerCommand(name, options)` | Slash Command |
| `registerShortcut(key, options)` | 快捷键 |
| `registerFlag(name, options)` / `getFlag()` | CLI Flag |
| `registerMessageRenderer()` | 渲染 Custom Message |
| `registerEntryRenderer()` | 渲染不进上下文的 Custom Entry |
| `sendMessage()` | 注入 Custom Message |
| `sendUserMessage()` | 注入用户消息并触发 Turn |
| `appendEntry()` | 持久化 Extension 状态 |
| `setSessionName()` / `getSessionName()` | Session 名称 |
| `setLabel()` | Entry Label |
| `exec()` | 执行外部命令 |
| `getActiveTools()` / `getAllTools()` | 查询工具 |
| `setActiveTools()` | 动态启停工具 |
| `getCommands()` | 查询 Slash Command |
| `setModel()` | 切换模型 |
| `getThinkingLevel()` / `setThinkingLevel()` | Thinking |
| `registerProvider()` / `unregisterProvider()` | 自定义 Provider |
| `events` | Extension 间 EventBus |

动态注册的 Tool 会立即刷新，不必 `/reload`。`setActiveTools()` 可实现延迟工具加载，但传入的名称必须已经注册。

## `ExtensionContext`（通常命名为 `ctx`）

| 字段/方法 | 用途 |
|---|---|
| `cwd` | 当前工作目录 |
| `mode` | `tui/rpc/json/print` |
| `hasUI` | 是否有可用交互 UI |
| `ui` | Dialog、Widget、Header/Footer 等 |
| `model`, `modelRegistry`, `thinkingLevel` | 模型状态 |
| `sessionManager` | 当前 Session Tree |
| `signal` | 当前操作取消信号 |
| `isIdle()` | 是否无 Run/Retry/Compaction/Queue |
| `isProjectTrusted()` | 当前项目是否已信任 |
| `abort()` | 中止当前 Agent |
| `hasPendingMessages()` | 是否有排队消息 |
| `shutdown()` | 关闭 Pi |
| `getContextUsage()` | 上下文用量 |
| `compact()` | 请求压缩 |
| `getSystemPrompt()` | 当前 Pi System Prompt |

## `ExtensionCommandContext` 额外能力

Command Handler 还可用：

| 方法 | 用途 |
|---|---|
| `getSystemPromptOptions()` | 读取组装选项 |
| `waitForIdle()` | 等待空闲 |
| `newSession()` | 新建 Session |
| `fork()` | Fork |
| `navigateTree()` | Tree 导航 |
| `switchSession()` | 切换文件 |
| `reload()` | 重载资源 |

工具执行上下文不能直接调用 `reload()`。常见模式是让工具排队一条 Follow-up，由 Command 作为重载入口。

## `ctx.ui` 常用能力

```text
select / confirm / input / notify / editor
setStatus / setWidget / setHeader / setFooter
setTitle / setWorkingMessage / setWorkingIndicator
setEditorText / getEditorText / pasteToEditor
addAutocompleteProvider / setEditorComponent
custom（复杂组件，TUI）
```

RPC 模式可通过协议承载部分 Dialog；JSON/Print 中 UI 通常为空操作。所有工具必须设计无 UI 的安全回退。

## 最小 Extension

```typescript
import { Type } from "typebox";
import type { ExtensionAPI } from
  "@earendil-works/pi-coding-agent";

export default function example(pi: ExtensionAPI) {
  pi.registerTool({
    name: "hello",
    label: "Hello",
    description: "Return a greeting",
    parameters: Type.Object({ name: Type.String() }),
    async execute(_id, { name }) {
      return {
        content: [{ type: "text", text: `Hello, ${name}!` }],
        details: {}
      };
    }
  });
}
```

完整签名与 Result 结构以当前文档为准。

## 延伸阅读

- [Extensions](https://pi.dev/docs/latest/extensions)
- [Extension Types 源码](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/src/core/extensions/types.ts)
