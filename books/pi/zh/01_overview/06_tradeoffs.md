# 第 6 章：Pi 的优点、缺点与适用边界

Pi 的核心价值不是“比所有 Coding Agent 功能更多”，而是让开发者以较小代价控制 Harness。相同设计也会带来责任转移：越能自由改，越需要自己决定兼容性、安全和生产架构。

## 主要优点

### 1. 分层清楚，可以按需采用

`pi-ai → pi-agent-core → pi-coding-agent → pi-tui` 的依赖方向让你能停在合适层级。只做模型网关不必带入 TUI；Node 应用可直接使用 SDK；Rust 服务可通过 RPC 复用完整 Harness。各核心包以 MIT 许可证发布，源码、测试和消息类型都可检查。

### 2. 定制深度超过“修改提示词”

Extension 不仅能注册工具，还能监听或拦截生命周期事件、增加命令与快捷键、注入上下文、自定义压缩、维护 Session Entry，并扩展终端 UI。Skill 与 Prompt Template 则提供更轻量的渐进加载，避免每个需求都写运行时代码。

### 3. 本地工作流完整且可观察

树状 JSONL Session 保存完整历史，模型当前上下文即使经过有损压缩，原记录仍可用于导航。流式事件、工具进度、Token、缓存和成本信息让调试比“只拿最终文本”更直观。Print、JSON 与 RPC 也便于接入 Shell、CI 或其他语言。

### 4. 多 Provider 与跨模型切换

`pi-ai` 把不同 Provider 的文本、Thinking、工具调用、停止原因和 Usage 映射为统一类型。你仍需处理厂商差异，但无需为每个模型从头实现流式解析和工具消息。

## 主要代价

| 代价 | 实际影响 | 缓解方式 |
| --- | --- | --- |
| TypeScript/Node 中心 | 深度扩展最自然的语言是 TypeScript；Rust 无法直接链接 TS SDK | Node sidecar 或严格实现 RPC 客户端 |
| 默认权限边界弱 | Pi 继承启动用户的文件、进程、网络与凭据权限 | 容器、VM、micro-VM、最小挂载与短期凭据 |
| 核心刻意精简 | MCP、Sub-agent、Plan、Todo 等要自行选择实现 | 先验证需求，再审查 Extension/Package |
| 版本迭代快 | 0.x API、事件或第三方包可能变化 | 锁版本、契约测试、隔离试用、灰度升级 |
| 压缩有损 | 长会话中的细节可能被摘要遗漏或误写 | 保存完整 Session，重要状态进入结构化存储 |
| Provider 抽象不可能完全统一 | Thinking、缓存、工具 Schema、错误与速率限制仍有厂商语义 | 建立多模型兼容测试与降级策略 |
| 扩展共享同一宿主 | 工具名、命令、事件、UI、状态和系统权限可能冲突 | 少装、锁版、审源、分组启用 |

> **官方事实**：Project Trust 只控制项目级设置与资源是否加载；它不会限制模型调用已启用工具，也不会使不可信提示、代码或输出变安全。

## 什么时候适合选择 Pi

- 你希望拥有一个可深入改造的本地终端 Coding Agent。
- 现成工具的固定 Plan、权限或 Sub-agent 流程不符合你的习惯。
- 你需要在多个 Provider 间切换，且希望统一工具与事件层。
- 你要快速实现 Node Agent 原型，或通过 RPC 给 Rust/Python 提供 Agent 能力。
- 你愿意自己负责生产平台、安全隔离和扩展治理。

## 什么时候不应优先选 Pi

- 你只需要开箱即用、由厂商维护的完整 IDE/桌面/云体验，不打算定制底层。
- 团队要求内置企业治理、集中策略和厂商 SLA，而不愿自行搭建。
- 项目必须是纯 Rust 单进程，不能接受 Node sidecar，也不愿重写/维护 RPC 进程层。
- 你误以为安装一个 Permission Extension 就能安全运行任意不可信仓库。
- 业务主要是确定性工作流，普通代码和队列即可解决，根本不需要模型自主选择工具。

> **本文建议**：用“两周验证”而不是功能表做选型。选一个真实仓库、一个查询型业务工具和一个需要确认的写工具，记录成功率、人工介入、Token 成本、恢复能力和隔离成本，再决定是否投入平台化。

> **社区经验**：Pi 最舒服的使用方式通常不是堆满功能，而是保留小核心，为当前团队写少量可测试的 Extension 和 Skill。第三方包可提供灵感，但生产依赖要像普通供应链代码一样审计。

## 本章检查清单

- [ ] 能说明 Pi 的可定制性为何同时增加工程责任。
- [ ] 已评估 Node sidecar 对 Rust 架构的影响。
- [ ] 已为版本、Provider 与 Extension 建立锁定和测试策略。
- [ ] 知道压缩摘要不能替代业务事实存储。
- [ ] 能列出至少两个“不该使用 Pi”的场景。

## 延伸阅读

- [Pi Security](https://pi.dev/docs/latest/security)
- [Pi Compaction](https://pi.dev/docs/latest/compaction)
- [Pi Custom Providers](https://pi.dev/docs/latest/custom-provider)
- [Pi Packages](https://pi.dev/docs/latest/packages)
- [Pi MIT License](https://github.com/earendil-works/pi/blob/main/LICENSE)
