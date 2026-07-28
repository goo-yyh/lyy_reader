# 第 30 章：Extension UI 与状态持久化

Extension UI 分为对话框、持久状态区和完整 TUI 组件。使用前必须判断运行模式：TUI 与 RPC 的 `ctx.hasUI` 为 true；JSON 和 Print 为 false。RPC 只支持协议可表达的对话框与通知，终端专属 `custom()` 返回 `undefined`。

## 对话框与状态区

```typescript
const env = await ctx.ui.select("选择环境", ["dev", "staging"]);
const ok = await ctx.ui.confirm(
  "确认部署",
  `部署到 ${env}？`,
  { timeout: 10_000 },
);
const note = await ctx.ui.input("备注", "可选");
const body = await ctx.ui.editor("编辑内容", "初始文本");

ctx.ui.notify("完成", "info"); // info | warning | error
ctx.ui.setStatus("deploy", "staging");
ctx.ui.setWidget("deploy", ["等待确认", `目标：${env}`]);
ctx.ui.setTitle("pi - deploy");
```

超时后 `select`/`input` 返回 `undefined`，`confirm` 返回 `false`。清理状态时传 `undefined`：

```typescript
ctx.ui.setStatus("deploy", undefined);
ctx.ui.setWidget("deploy", undefined);
```

`setFooter` 会完全替换内置 Footer，应保留模型、Token、成本等用户仍需要的信息；多个 UI Extension 叠加时，后设置者可能覆盖前者。

## 自定义 TUI

只有 `ctx.mode === "tui"` 时才使用：

```typescript
import { matchesKey, Text } from "@earendil-works/pi-tui";

if (ctx.mode !== "tui") {
  ctx.ui.notify("该命令只支持 TUI", "error");
  return;
}

const accepted = await ctx.ui.custom<boolean>(
  (_tui, _theme, _keybindings, done) => {
    const view = new Text("Enter 确认，Esc 取消", 1, 1);
    return {
      render: (width: number) => view.render(width),
      invalidate: () => view.invalidate(),
      handleInput: (data: string) => {
        if (matchesKey(data, "enter")) done(true);
        if (matchesKey(data, "escape")) done(false);
      },
    };
  },
);
```

浮层可传 `{ overlay: true }`，但仍属实验功能。自定义 Editor 应继承 `CustomEditor` 并将未处理按键交给 `super.handleInput()`，否则 Escape 中止、模型切换等应用级快捷键会失效。

## 两类持久内容

`pi.sendMessage()` 创建 custom message，会显示并参与模型上下文；`pi.appendEntry()` 创建 custom entry，只持久化到 Session，不发给模型。两者不要混用：

```typescript
pi.sendMessage({
  customType: "policy",
  content: "本轮只能执行只读操作",
  display: true,
});

pi.appendEntry("deploy-audit", {
  environment: "staging",
  approved: true,
});
```

可分别用 `registerMessageRenderer` 和 `registerEntryRenderer` 自定义 TUI。Renderer 只影响显示，不改变发送给模型的数据。

## 分支正确的状态恢复

对于由 Tool 改变的状态，官方推荐把完整状态快照写入 toolResult `details`，然后只扫描当前分支恢复：

```typescript
type State = { items: string[] };
let state: State = { items: [] };

function restore(ctx: ExtensionContext) {
  state = { items: [] };
  for (const entry of ctx.sessionManager.getBranch()) {
    if (entry.type !== "message") continue;
    const message = entry.message;
    if (
      message.role === "toolResult" &&
      message.toolName === "my_state_tool"
    ) {
      state = message.details as State;
    }
  }
}

pi.on("session_start", async (_event, ctx) => restore(ctx));
pi.on("session_tree", async (_event, ctx) => restore(ctx));
```

每次 Tool 返回 `{ details: structuredClone(state) }`。这样 `/tree` 回到旧节点时，状态自然恢复到该分支当时的快照。只把状态放模块级变量会在 reload/resume 后丢失；写单独全局 JSON 文件又无法随 Session 分支回滚。

连接、watcher 等不可序列化资源不应写入 details。它们在 `session_start` 按持久配置重建，在 `session_shutdown` 幂等关闭。Session new/resume/fork/reload 后旧 ctx 已失效，不得在延迟回调中继续使用。

## 本章检查清单

- [ ] 对话框使用前检查 `ctx.hasUI`
- [ ] TUI 自定义组件检查 `ctx.mode === "tui"`
- [ ] custom message 与 custom entry 按是否进入上下文区分
- [ ] Tool 状态写入 details，并从当前 branch 恢复
- [ ] 同时监听 session_start 与 session_tree
- [ ] 不可序列化资源在 session_shutdown 正确清理

## 延伸阅读

- [Extensions：Custom UI](https://pi.dev/docs/latest/extensions)
- [TUI Components](https://pi.dev/docs/latest/tui)
- [RPC Extension UI Protocol](https://pi.dev/docs/latest/rpc)
- [Todo State Example](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/examples/extensions/todo.ts)
