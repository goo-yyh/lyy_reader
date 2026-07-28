# 第 12 章：`pi-coding-agent` 完整 Harness

`@earendil-works/pi-coding-agent` 把模型层和 Agent Loop 组装成可日常使用的 Coding Agent。它既提供 `pi` CLI，也导出 SDK；交互、Print、JSON 和 RPC 模式共享同一套 `AgentSession`。

## CLI 启动链

```mermaid
flowchart TD
    CLI["解析参数、stdin 与文件"] --> Trust["解析项目 Trust"]
    Trust --> Services["创建 cwd 绑定服务"]
    Services --> Session["创建 AgentSession"]
    Session --> Mode{"选择运行模式"}
    Mode --> Interactive["Interactive"]
    Mode --> Print["Print / JSON"]
    Mode --> RPC["RPC"]
```

启动阶段不仅是 `new Agent()`：它还处理 Session 选择、模型和认证、全局/项目设置、项目可信度、资源发现、Extension Provider 注册、首条消息与输出保护。

## 核心组件

| 组件 | 责任 |
| --- | --- |
| `AgentSession` | Prompt 生命周期、事件持久化、模型/Thinking、工具注册、压缩、重试、Bash、树导航 |
| `ModelRuntime` | 组合内置/配置/Extension Provider，认证、模型目录与运行时 API Key |
| `ResourceLoader` | Extensions、Skills、Prompts、Themes、AGENTS.md、SYSTEM/APPEND_SYSTEM |
| `SettingsManager` | 合并全局与项目设置，处理迁移、写入队列与 Project Trust |
| `SessionManager` | JSONL v3、树结构、分支、标签、上下文投影 |
| `AgentSessionRuntime` | 在 new/resume/fork/import 时替换整套 cwd 绑定运行时 |

**官方事实**：CLI `0.82.1` 的主实现仍是 `AgentSession + SessionManager`。`pi-agent-core` 中新的 `AgentHarness` 是另一条正在演进的抽象，不能用其规划文档推断当前 CLI 行为。

## SDK 最小示例

先通过 `pi /login` 或环境变量配置至少一个 Provider：

```typescript
// coding-agent-demo.ts
import {
  createAgentSession,
  ModelRuntime,
  SessionManager,
} from "@earendil-works/pi-coding-agent";

const modelRuntime = await ModelRuntime.create();
const { session } = await createAgentSession({
  modelRuntime,
  sessionManager: SessionManager.inMemory(),
});

try {
  session.subscribe((event) => {
    if (event.type === "message_update" &&
        event.assistantMessageEvent.type === "text_delta") {
      process.stdout.write(event.assistantMessageEvent.delta);
    }
  });

  await session.prompt("列出当前目录，并简要说明项目结构。");
} finally {
  session.dispose();
}
```

```bash
npm install @earendil-works/pi-coding-agent
npx tsx coding-agent-demo.ts
```

`createAgentSession()` 默认创建 `DefaultResourceLoader`，所以 SDK 也会发现当前目录和全局目录中的资源。需要纯净测试时，应显式提供内存 Session、受控设置和资源加载选项。

## 它不只是 CLI 包装器

`AgentSession` 会把 Core Agent 事件转成更高层事件，并在消息完成时更新 Session；它还协调 Context Overflow 后的压缩与重试、Provider 的瞬时失败重试、Extension 前后置事件、独立 Bash 执行和 Usage 汇总。换句话说，直接把 `Agent` 放进终端，只能得到循环，得不到 Coding Agent 的完整恢复与资源语义。

`ModelRuntime` 也不是简单的模型数组：它会把内置 Provider、`models.json` 覆盖和 Extension Provider 组合到 `Models` 集合，并维护“全部模型”“已配置 Provider”“当前可用模型”等快照。读取快照与显式网络刷新分开，避免模型选择器每次打开都等待远端目录。

因此，嵌入 SDK 时应保留这些管理对象的边界，不要把所有配置、资源和认证逻辑重新塞回一个全局单例。

## System Prompt 如何形成

默认 Prompt 会根据当前启用工具加入工具说明与指导，再依次加入：

1. 自定义或默认基础 Prompt；
2. `APPEND_SYSTEM.md`/参数追加内容；
3. AGENTS.md/CLAUDE.md 项目上下文；
4. Skills 列表（仅在 `read` 工具可用时）；
5. 当前工作目录。

`.pi/SYSTEM.md` 或 SDK 的 Custom Prompt 会替换默认基础内容，但项目上下文和 Skills 仍可追加。System Prompt 不是启动时永远不变：工具、资源或 Extension 更新可能影响后续 Turn 的组装结果。

## 工具、Extension 与资源

默认激活 `read`、`bash`、`edit`、`write` 四个工具；包中还提供 `grep`、`find`、`ls` 的工厂与 CLI Allowlist。`--tools`、`--exclude-tools`、SDK Custom Tools 和 Extension Tools 最终汇入同一注册表。

`ResourceLoader.reload()` 会重新加载 Extensions、Skills、Prompts、Themes 与 Context Files。Extension 可以监听 Provider、Turn、Tool、Session 和输入事件，也可以扩展 UI。项目资源只有在 Project Trust 允许后才会执行或加载；Trust 不是操作系统沙箱。

## Session 替换是整套 Runtime 替换

`AgentSessionRuntime` 用于 `/new`、resume、fork、clone 和 import。因为新 Session 可能来自不同 cwd，设置、资源和 Extension 都必须按目标目录重建。

**官方事实**：

- 替换后 `runtime.session` 指向新对象；
- 旧 `AgentSession` 的订阅不会自动转移；
- Host 必须重新订阅，并在使用 Extension UI 时重新绑定；
- 切换前会执行 Session Shutdown，旧 Session 随后失效。

这对 WebSocket 服务尤其重要：不要在连接建立时永久捕获 `const session = runtime.session`，而应在替换后更新引用。

## 四种模式的差异

| 模式 | 输出 | 适用场景 |
| --- | --- | --- |
| Interactive | TUI 组件 | 人工编码 |
| Print | 最终文本 | Shell/CI 一次性任务 |
| JSON | 所有事件 JSONL | 日志管道与简单集成 |
| RPC | 命令响应 + 事件 JSONL | Rust/Python 长生命周期控制 |
| SDK | 对象与 TypeScript 事件 | Node/Bun 应用内嵌 |

**本文建议**：Node 服务优先 SDK；Rust 后端优先 RPC；只需一次性输出才用 Print。不要解析 TUI ANSI 文本来做系统集成。

**社区经验**：嵌入完整 Coding Agent 后，升级风险常集中在 Extension 事件、Session 替换和资源优先级。为这些边界保留集成测试，比只测试最终回复文本更有效。

## 本章检查清单

- [ ] 能说出 `AgentSession`、`ModelRuntime`、`ResourceLoader` 和 `SessionManager` 的职责。
- [ ] 知道当前 CLI 主路径不是新的 `AgentHarness`。
- [ ] Session 替换后会更新引用并重新订阅。
- [ ] 能为 Node、Rust 和 CI 选择正确运行模式。
- [ ] Project Trust 不被当作运行时权限沙箱。

## 延伸阅读

- [Coding Agent README](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/README.md)
- [SDK 文档](https://pi.dev/docs/latest/sdk)
- [ResourceLoader 源码](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/src/core/resource-loader.ts)
- [AgentSession 源码](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/src/core/agent-session.ts)
