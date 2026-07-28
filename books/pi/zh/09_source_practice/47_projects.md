# 第 47 章：八个递进实战项目

最有效的学习方式不是一次读完所有 API，而是让每个项目只引入一层新复杂度。下面八个项目可以组成一条从个人工具到业务 Agent 的完整路线。

## 项目 1：可恢复的个人 Pi 环境

目标：

- 完成安装与 `/login`；
- 只启用 2—4 个常用模型；
- 建立全局 `settings.json`；
- 掌握 `/new`、`/resume`、`/tree`、`/compact`；
- 在 Git 仓库中完成一次只读审查和一次小修改。

验收：

```text
能找到 Session 文件；
能切换分支而不丢原路线；
能解释本次 Token、缓存和费用；
能用 git diff 恢复修改。
```

## 项目 2：给现有项目建立上下文规则

为一个 Rust + React 项目编写：

```text
AGENTS.md
.pi/settings.json
.pi/APPEND_SYSTEM.md（仅在确实需要时）
```

AGENTS.md 应包含目录职责、常用命令、测试边界和禁止事项，而不是复制整份需求文档。

验收：

- 在子目录启动 Pi，规则仍按预期加载；
- `/reload` 能看到资源变化；
- 未信任项目时明确知道哪些资源会被跳过；
- Prompt Cache 的稳定前缀没有被每轮动态内容破坏。

## 项目 3：Prompt Template 与 Skill

实现两个资源：

1. `/review-rust <path>` Prompt Template：请求审查某个 Rust 模块。
2. `axum-review` Skill：含 `SKILL.md`、检查清单和一个辅助脚本。

验收：

- Template 能正确展开参数；
- Skill 描述足以让模型在相关任务中发现它；
- 详细参考按需加载，不全塞进初始上下文；
- 脚本参数与失败行为有说明。

## 项目 4：带确认界面的业务 Extension

实现 `approve_ticket` 工具，但第一版只调用 Mock API：

```text
查询待处理工单 → 展示选择列表
→ 展示精确变更 → confirm()
→ 调用 Mock Approve → 显示结果
```

Extension 同时注册 `/tickets` 命令，使用 `ctx.ui.select()` 和 `ctx.ui.confirm()`。

验收：

- Print/JSON 模式下不会因为缺少交互 UI 而误执行；
- Tool 参数使用 TypeBox；
- 用户取消会产生清晰结果；
- Reload 后状态不会错误复用。

## 项目 5：上下文压缩或 Memory

选择一个：

- 自定义 Compaction，在 Summary 中强制保留“已修改文件、未完成任务、测试结果”；
- 实现只读 Memory Extension，根据项目 ID 注入少量稳定事实。

验收：

- 压缩前后能用固定 Case 比较信息保留；
- 不把 Secret 写入 Summary 或 Memory；
- 分支切换时能区分 Branch Summary；
- Memory 有来源与过期时间。

## 项目 6：Pi Package

把项目 3 与项目 4 打包：

```text
package.json
extensions/
skills/
prompts/
themes/（可选）
README.md
```

使用本地路径测试，再用 Git Commit 固定安装，最后才考虑 npm 发布。

验收：

- `pi install`、`pi list`、`pi config`、`pi remove` 流程正常；
- 项目级与全局安装均测试；
- README 写明权限和网络访问；
- Package 未依赖弃用的 npm Scope。

## 项目 7：Node Agent Service

使用 SDK 创建一个只读研究 Agent：

- `SessionManager.inMemory()` 起步；
- 自定义 `search_docs` 工具；
- HTTP SSE 输出 Agent Event；
- AbortSignal 关联客户端断开；
- 每次任务记录 Usage；
- 用 Faux Provider 做测试。

验收：

- 两个 Session 不会串消息；
- 客户端中断后模型与工具都能取消；
- Tool Result 有大小上限；
- 服务退出会 `dispose()`。

## 项目 8：Rust RPC 业务 Agent

最终项目使用 Rust 启动 `pi --mode rpc`：

```mermaid
flowchart LR
    A["React 管理台"] --> B["Axum API"]
    B --> C["Pi RPC"]
    C --> D["业务工具"]
    D --> E["Axum 内部 API"]
    E --> F["PostgreSQL"]
```

实现两个任务：

1. “查询近一个月销售额并分析”——只读、返回结构化图表数据。
2. “审批待处理工单”——RBAC、预览、确认、幂等、事务与审计齐全。

验收：

- JSONL 不因分包或多字节中文而解析失败；
- stderr 持续消费；
- 一 Session 同时只有一个写 Turn；
- 子进程崩溃后能恢复到确定状态；
- 重复 Tool Call 不会重复审批；
- 有至少 20 条行为评估 Case。

## 推荐节奏

| 周期 | 项目 | 重点 |
|---|---|---|
| 第 1 周 | 1—2 | 日常使用、上下文与 Session |
| 第 2 周 | 3—4 | Skill、Extension、工具安全 |
| 第 3 周 | 5—6 | 压缩、状态与分发 |
| 第 4—5 周 | 7 | SDK、事件和测试 |
| 第 6—8 周 | 8 | Rust 集成、生产一致性 |

宁可完成一个有测试、能解释边界的小项目，也不要一次安装十几个 Package 后无法定位行为来源。

## 本章检查清单

- [ ] 每个项目都有可观察的验收标准。
- [ ] 先完成只读工具，再实现写工具。
- [ ] Package 在发布前经过本地路径和固定 Commit 测试。
- [ ] SDK/RPC 服务实现取消、隔离与 Usage 记录。
- [ ] 最终业务 Agent 的权限与事务位于服务端。

## 延伸阅读

- [Pi Quickstart](https://pi.dev/docs/latest/quickstart)
- [Skills](https://pi.dev/docs/latest/skills)
- [Extensions](https://pi.dev/docs/latest/extensions)
- [SDK](https://pi.dev/docs/latest/sdk)
- [RPC](https://pi.dev/docs/latest/rpc)
