# 第 3 章：三条推荐学习路线

Pi 的入口很多：CLI、底层包、SDK、RPC、Skill、Extension、Package。最常见的低效方式是从第一天就通读所有类型，或者还没跑过一个真实任务就开始设计多 Agent 平台。更稳妥的顺序是先建立可观察的使用经验，再逐层下钻。

## 路线一：把 Pi 当作日常编程工具

适合希望在终端里读代码、修改项目和运行测试的开发者。

| 阶段 | 重点章节 | 最小成果 |
| --- | --- | --- |
| 入门 | 15—20 | 安装登录；选模型；完成一次只读审查和一次受控修改 |
| 会话 | 21—23 | 恢复、分支、压缩 Session；理解模型上下文不等于完整历史 |
| 定制 | 24—26 | 写一份项目 `AGENTS.md`、一个 Prompt Template、一个 Skill |
| 安全 | 40—41 | 在不可信项目中使用容器或 VM，而不是依赖“信任项目” |

第一个任务建议使用只读工具集：

```bash
pi --tools read,grep,find,ls -p \
  "说明这个仓库的入口、模块边界和测试命令，不要修改文件"
```

检查回答与源码是否一致，再让 Pi 修改一个小文件并运行测试。这样能同时观察提示、工具调用、差异和验证，而不是用一句“帮我重构整个项目”测试运气。

## 路线二：开发 Pi 的定制能力

适合会 TypeScript、希望把个人流程固化为可复用能力的读者。推荐顺序是：

1. Prompt Template：只是复用一段提示词时，选择最轻的机制。
2. Skill：需要按需加载说明、脚本和参考资料，但不需要注册新运行时代码。
3. Extension：需要新工具、事件拦截、确认界面、状态或 TUI 组件。
4. Pi Package：需要通过 npm/Git 分发多个 Extension、Skill、Prompt 或 Theme。
5. Custom Provider：只有模型接口、认证或流式协议超出 `models.json` 能力时再做。

一个可运行的最小命令 Extension 如下：

```typescript
// ~/.pi/agent/extensions/hello.ts
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
  pi.registerCommand("hello", {
    description: "显示一条问候",
    handler: async (_args, ctx) => {
      ctx.ui.notify("Hello from Pi!", "info");
    },
  });
}
```

重启 Pi 或执行 `/reload`，再输入 `/hello`。这段代码只展示 API 形状；真实扩展还要处理无 UI 模式、取消信号、错误和状态恢复。

## 路线三：以 Pi 为底座构建业务 Agent

对于你的 Rust 后端，优先比较两种架构：

```mermaid
flowchart TD
    A["React 前端"] --> B["Rust 业务 API"]
    B --> C{"Pi 接入方式"}
    C -->|同进程能力最完整| D["Node Agent Service + SDK"]
    C -->|Rust 直接控制子进程| E["pi --mode rpc"]
    D --> F["PostgreSQL / 队列 / 审计"]
    E --> F
```

- **Node Sidecar + SDK**：类型和生命周期控制最好，适合深度定制；Rust 继续负责身份、权限与核心事务。
- **Rust + RPC 子进程**：语言边界清晰，不需要在 Rust 重写 Agent Loop；代价是进程管理、严格 LF 分帧、并发模型和崩溃恢复要自行处理。

先完成第 8—14 章理解内部边界，再读第 35—39 章做接入；随后用第 40—45 章补齐安全和生产化。不要一开始就做多租户。先实现一个查询型工具，再实现“预览—明确确认—幂等写入—审计”的写操作工具。

## 用成果而不是阅读量验收

完成一条路线，不以“看完了多少章”为标准。日常使用路线至少要能从压缩后的 Session 找回原始历史；定制路线要有一个能热重载、能处理中断且有测试的 Extension；业务路线要能在模型重复调用、进程中断和用户无权限三种情况下得到可解释、可审计的结果。

可以建立一个小型回归仓库，保存固定 Prompt、示例文件、期望工具调用和禁止发生的副作用。每次升级 Pi 或更换模型时重复运行。模型输出难以逐字固定，但“是否调用了允许的工具、是否越权写入、是否留下审计记录”可以确定性检查。

> **本文建议**：你的第一个业务原型可采用 Rust API + 单独 Node Pi Sidecar。等工具契约、Session 策略和并发量稳定后，再决定是否换成一用户一 RPC 进程、进程池或独立 Worker。

> **社区经验**：自定义流程越多，越需要把 Extension 与业务 API 的契约做成版本化 Schema，并为工具调用留下结构化日志；仅保存聊天文本很难重放失败。

## 本章检查清单

- [ ] 已选择一条主路线，并知道另外两条何时需要。
- [ ] 日常使用从只读、小任务开始。
- [ ] 能按 Template、Skill、Extension、Package、Provider 选择最小机制。
- [ ] 理解 Node SDK 与 Rust RPC 的主要取舍。
- [ ] 业务写操作计划包含确认、幂等、事务与审计。

## 延伸阅读

- [Pi 使用指南](https://pi.dev/docs/latest/usage)
- [Pi Extensions](https://pi.dev/docs/latest/extensions)
- [Pi Skills](https://pi.dev/docs/latest/skills)
- [Pi SDK](https://pi.dev/docs/latest/sdk)
- [Pi RPC Mode](https://pi.dev/docs/latest/rpc)
