# 第 27 章：Extensions 基础开发

Extension 是由 Pi 通过 jiti 直接加载的 TypeScript 模块，无需先编译。它可以注册 Tool、Slash Command、快捷键和 CLI Flag，也能订阅事件、修改上下文和构建 TUI。代价是 Extension 以当前用户权限执行任意 Node.js 代码，因此只应加载已审查来源。

## 位置与结构

自动发现位置：

```text
~/.pi/agent/extensions/*.ts
~/.pi/agent/extensions/*/index.ts
.pi/extensions/*.ts
.pi/extensions/*/index.ts
```

项目 Extension 需信任。单文件适合小功能，多文件目录以 `index.ts` 为入口；需要第三方依赖时在 Extension 目录放 `package.json` 并安装依赖。可直接导入：

- `@earendil-works/pi-coding-agent`：Extension 类型和核心 API；
- `typebox`：Tool 参数 Schema；
- `@earendil-works/pi-ai`：`StringEnum` 等模型工具；
- `@earendil-works/pi-tui`：自定义终端组件。

## 第一个 Extension

创建 `~/.pi/agent/extensions/project-info.ts`：

```typescript
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { Type } from "typebox";

export default function (pi: ExtensionAPI) {
  pi.on("session_start", async (_event, ctx) => {
    ctx.ui.setStatus("project-info", `cwd: ${ctx.cwd}`);
  });

  pi.registerTool({
    name: "project_identity",
    label: "Project Identity",
    description: "Return the current project working directory.",
    parameters: Type.Object({}),
    async execute(_id, _params, _signal, _update, ctx) {
      return {
        content: [{ type: "text", text: ctx.cwd }],
        details: { cwd: ctx.cwd },
      };
    },
  });

  pi.registerCommand("where", {
    description: "Show current project directory",
    handler: async (_args, ctx) => {
      ctx.ui.notify(ctx.cwd, "info");
    },
  });

  pi.on("session_shutdown", async () => {
    // 在此关闭本 Session 打开的 watcher/socket/子进程
  });
}
```

先临时测试：

```bash
pi --no-extensions -e ./project-info.ts
```

放入自动发现目录后，修改文件并执行 `/reload`。`pi -e` 适合临时加载，但自动发现位置才是稳定热重载工作流。

## 异步 Factory 与资源生命周期

默认导出可为 `async function`。Pi 会等待它完成，然后才继续 `session_start`、`resources_discover` 和 Provider 注册，适合一次性读取远程模型目录。但不要在 Factory 中启动永久 timer、watcher 或 socket，因为某些调用只加载资源、根本不会启动 Session。

正确方式是在 `session_start` 或实际命令/Tool 首次使用时建立资源，并在幂等的 `session_shutdown` 中关闭。Session new/resume/fork 与 `/reload` 都会销毁旧 Extension runtime，再创建新实例；内存状态不能假定持续存在。

## 命令、快捷键与 Flag

```typescript
pi.registerShortcut("ctrl+shift+p", {
  description: "Show project status",
  handler: async (ctx) => ctx.ui.notify(ctx.cwd, "info"),
});

pi.registerFlag("audit-only", {
  description: "Disable mutating workflow",
  type: "boolean",
  default: false,
});

const auditOnly = pi.getFlag("audit-only");
```

命令 handler 获得扩展版 `ExtensionCommandContext`，可安全等待 idle、替换 Session 和 reload；普通事件与 Tool Context 不提供这些会导致死锁的 Session 替换方法。

## 开发注意事项

- Extension 抛出的普通事件错误会记录，Agent 通常继续；`tool_call` 处理器异常按 fail-safe 阻止工具。
- 用 `ctx.signal` 传给 fetch、子模型或命令，以支持 Escape 中止。
- 项目路径用 `ctx.cwd`，构造 `.pi` 路径时导入 `CONFIG_DIR_NAME`，不要硬编码以兼容 rebrand。
- UI 代码检查 `ctx.mode`/`ctx.hasUI`，不能假设一定运行在 TUI。
- 每个 Tool、Command、状态 key 使用稳定且唯一的命名空间。

## 本章检查清单

- [ ] Extension 放在正确位置并通过最小环境测试
- [ ] 长期资源在 session_start 创建、session_shutdown 清理
- [ ] fetch/命令正确接收 AbortSignal
- [ ] 没有把项目动态配置用于未受信任目录
- [ ] UI 能处理 RPC、JSON、Print 模式差异
- [ ] 第三方 Extension 源码和依赖已审计

## 延伸阅读

- [Extensions](https://pi.dev/docs/latest/extensions)
- [Extension Examples](https://github.com/earendil-works/pi/tree/main/packages/coding-agent/examples/extensions)
- [TUI Components](https://pi.dev/docs/latest/tui)
- [Security](https://pi.dev/docs/latest/security)
