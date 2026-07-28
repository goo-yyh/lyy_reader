# 第 32 章：官方 Extension 示例导读

> 版本基线：Pi 0.82.1；源码核实日期：2026-07-28。

Pi 仓库在 `packages/coding-agent/examples/extensions/` 中提供了七十余个文件与示例目录。它们的价值不是“复制后立即获得生产功能”，而是展示 Extension API 的最小实现方式。官方 README 也把它们称为 examples：没有统一版本发布、兼容承诺或安全审计。

## 如何运行与阅读

从 Pi 仓库根目录临时加载单文件示例：

```bash
pi -e packages/coding-agent/examples/extensions/permission-gate.ts
```

目录型示例通常带自己的 `package.json`，先在该目录安装依赖，再加载目录入口。不要直接把整套 examples 复制到全局目录；一次只启用一个示例，观察它注册了哪些工具、事件、命令和 UI。

推荐按“事件拦截 → 工具 → 状态 → 运行时替换”的顺序阅读：

| 示例 | 核心机制 | 能学到什么 | 不能误解成什么 |
|---|---|---|---|
| `permission-gate.ts` | `tool_call` + `ctx.ui.select()` | 在 Bash 前询问；无 UI 时默认拒绝 | 完整命令解析器或系统沙箱 |
| `protected-paths.ts` | 拦截 `write`、`edit` | 根据工具参数阻止写入 | 防符号链接、路径穿越的安全边界 |
| `todo.ts` | 自定义工具、Renderer、Session 重建 | 把状态写进 Tool Result `details`，切分支后重放 | 独立任务数据库 |
| `dynamic-tools.ts` | 运行时注册工具 | 延迟暴露工具和 Prompt 片段 | 自动解决所有工具上下文成本 |
| `git-checkpoint.ts` | Turn 事件 + `git stash create` | 将会话节点与代码检查点关联 | 持久、无冲突的版本恢复系统 |
| `custom-compaction.ts` | `session_before_compact` | 换模型、替换摘要策略、保留 usage | 无损压缩 |
| `plan-mode/` | 命令、工具切换、状态 | 实现只读规划体验 | OS 级只读环境 |
| `subagent/` | 启动独立 Pi 进程 | 单个、并行、链式子任务和独立上下文 | 权限隔离或分布式调度器 |
| `sandbox/` | 覆盖 Bash Operations | 用 sandbox-runtime 限制 Bash 文件与网络访问 | 隔离 Extension 本身及全部内置工具 |
| `gondolin/` | 工具操作转发至 Micro-VM | 将执行面移出宿主机 | 零配置、跨平台生产沙箱 |
| `ssh.ts` | 替换工具 Operations | 在远端执行 read/edit/bash 等工具 | SSH 主机的租户隔离 |
| `custom-provider-*` | `registerProvider()` | 自定义认证、模型与流式协议 | Provider 兼容性自动成立 |

## 三个值得精读的模式

### 1. “先拦截，再决定”

`permission-gate.ts` 监听 `tool_call`，只对 `bash` 检查 `rm -rf`、`sudo`、`chmod/chown 777` 等正则；危险时由 UI 询问，无 UI 则阻止。这很好地演示了 fail closed，却也暴露了局限：Shell 可通过变量、脚本、别名或间接命令绕过字符串规则。生产实现应解析结构化操作，或让命令进入受限容器，而不是不断追加正则。

`protected-paths.ts` 同理。示例只用字符串 `includes()` 检查 `.env`、`.git/` 和 `node_modules/`；生产版本还需规范化绝对路径、解析符号链接，并验证目标仍在允许的工作区中。

### 2. “状态跟随会话树”

`todo.ts` 不只在内存中维护数组，而是把待办快照放入工具结果的 `details`，在 `session_start` 等事件中扫描当前分支重建状态。这使 `/fork`、`/tree` 和 Session 恢复拥有可解释结果。

这是一条重要设计原则：影响后续行为的 Extension 状态，应能从 Session Entry 重放；只保存在模块全局变量中的状态会在 `/reload`、进程退出或切换分支后消失。真正的大数据仍应存数据库，Session 中保存版本号、外部记录 ID 和不可变摘要。

### 3. “替换执行面，而非只改提示词”

`plan-mode/` 通过切换工具和注入说明提供规划模式，适合改善工作流，但恶意 Extension 仍可直接运行 Node 代码。`sandbox/` 更进一步，用 `@anthropic-ai/sandbox-runtime` 包装 Bash；然而示例明确只覆盖 AI Bash 与用户 Bash，Pi 的其他文件工具和 Extension 回调仍在宿主进程中。

`gondolin/` 和 `ssh.ts` 展示了更强的 Operations 抽象：把工具的实际读写和命令执行交给 Micro-VM 或远端机器。生产系统应沿这个方向建立统一执行边界，并配合短期凭据、网络允许列表和审计。

## Subagent 示例的真实成本

官方 `subagent/` 会为子任务启动独立 `pi` 进程，以 JSON 模式读取结果；支持单任务、最多八项的并行请求和链式传递，示例并发上限为四。它实现了上下文隔离，但默认仍继承宿主用户权限和可用凭据。并行还会放大模型费用、Provider 限流与文件写冲突。

因此实际采用时至少增加：

- 每个子任务的超时、Token、费用和输出上限；
- 只读侦察与写入任务分离；
- 对共享文件使用 worktree、锁或明确的所有权；
- 子进程退出码、stderr 和中断传播；
- 禁止把完整敏感上下文无差别传给子 Agent。

## 从示例走向自己的 Package

复制示例后先删掉无关能力，再补齐参数 Schema、取消信号、无 UI 行为、错误提示、状态重建和测试。固定 Pi 版本进行回归测试，最后才整理为 Pi Package。示例中的硬编码模型、路径、并发数和安全规则都应成为显式配置。

## 本章检查清单

- [ ] 我把官方 examples 当作 API 教材，而不是已审计产品。
- [ ] 我能区分交互确认、工具权限和操作系统沙箱。
- [ ] Extension 状态可以从 Session 或外部存储恢复。
- [ ] Subagent 有并发、费用、权限和文件冲突边界。
- [ ] 复制示例后补了取消、错误、无 UI 和路径规范化处理。

## 延伸阅读

- [官方 Extension 示例目录](https://github.com/earendil-works/pi/tree/main/packages/coding-agent/examples/extensions)
- [Extensions 文档](https://pi.dev/docs/latest/extensions)
- [安全边界](https://pi.dev/docs/latest/security)
- [容器与隔离](https://pi.dev/docs/latest/containerization)
