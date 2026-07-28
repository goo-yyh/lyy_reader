# 第 35 章：选择哪一层作为 Agent 底座

> 版本基线：Pi 0.82.1，核实日期：2026-07-28。

Pi 不是只有一个“全家桶入口”。从模型协议到终端界面共有多层可复用能力。选得太低，会重复实现 Session、压缩和扩展；选得太高，又可能被本地 CLI 的存储与生命周期限制。正确方法是先确定你需要控制的边界。

## 五种集成方式

| 入口 | 已复用能力 | 你需要实现 | 适合场景 |
|---|---|---|---|
| `pi-ai` | Provider、模型类型、流式协议、Usage | Agent Loop、工具、Session、压缩、UI | 自研运行时，只缺多模型适配 |
| `pi-agent-core` | 上述能力 + Agent Loop、工具循环、事件、队列 | 持久化、资源加载、业务生命周期 | 高度定制的 Agent 服务 |
| `pi-coding-agent` SDK | Session、工具、压缩、Skills、Extensions、资源发现 | 应用 API、用户隔离、业务存储 | Node.js 内嵌 Agent |
| `pi --mode rpc` | 完整 Coding Agent 进程与 JSONL 控制面 | 子进程监管、协议客户端、业务网关 | Rust/Python/Java 集成 |
| `pi-tui` | 终端组件、渲染和输入 | Agent 逻辑及应用状态 | 自建终端产品 |

JSON Event 模式适合“执行一次并消费事件”的自动化；它不是双向控制协议。需要运行中 steer、abort、切模型或切 Session 时，应使用 RPC。

## 决策流程

```mermaid
flowchart TD
    A["是否运行在 Node.js 进程？"] -->|否| B["需要完整 Pi 行为？"]
    B -->|是| C["RPC 子进程"]
    B -->|否| D["按语言重写运行时或独立服务"]
    A -->|是| E["需要 Pi Session、Skills、Extensions？"]
    E -->|是| F["pi-coding-agent SDK"]
    E -->|否| G["需要现成 Agent Loop？"]
    G -->|是| H["pi-agent-core"]
    G -->|否| I["pi-ai"]
```

### 只用 `pi-ai`

当你的核心资产是自研状态机、工作流或数据库模型，只希望统一 Anthropic、OpenAI、Google 等模型调用时，选这一层。你能完全掌控消息转换和重试，但也必须自己处理工具结果回灌、连续 Tool Call、取消、成本统计聚合和 Provider 差异。

### 使用 `pi-agent-core`

它适合“对话 + 工具循环”已经足够，但 Session 要完全落在业务数据库的系统。你提供模型、System Prompt、消息和工具，订阅事件并持久化。它的 `AgentState` 是进程内状态，不等于生产 Session Repository；崩溃恢复、并发锁和消息幂等仍归宿主系统。

### 使用完整 SDK

Node.js 服务若希望直接复用 Pi 的默认工具、ResourceLoader、自动压缩、Settings 与本地 Session，SDK 通常成本最低。它与 Agent 同进程，没有 JSON 序列化开销，也可传入自定义工具和 Extension Factory。

代价是安全域相同：Extension 可以访问 Node 进程的环境与权限。多用户服务不能让不同租户共享全局资源目录、可变 `cwd` 或凭据；应为每个租户构建明确的资源加载器和执行环境。

### 使用 RPC

RPC 最适合你的 Rust 后端：Rust 保持用户、RBAC、数据库与 HTTP/SSE；Node/Pi 子进程只负责 Agent。stdin/stdout 使用严格 JSONL，语言边界稳定，Pi 升级也更容易回滚。

RPC 的代价是进程监管：要关联请求 ID、持续读取事件、处理 stderr、防止管道阻塞、终止进程，并在 Session 替换后更新映射。它也不会自动把多个 API 实例变成分布式 Agent 平台。

## 针对不同产品的建议

| 产品 | 推荐起点 | 原因 |
|---|---|---|
| 个人本地编码助手 | Pi CLI + Package | 不必新建服务 |
| Node 桌面或 Web Agent | `pi-coding-agent` SDK | 同进程控制最直接 |
| Rust 后台辅助 Agent | Rust API + Pi RPC Sidecar | 业务与模型运行时职责清晰 |
| 多租户 SaaS | `pi-agent-core` 服务或受控 RPC Worker | 便于自建存储、队列和隔离 |
| 只做模型网关 | `pi-ai` | 避免引入 Coding Agent 假设 |
| 自定义终端产品 | SDK/agent-core + `pi-tui` | 复用渲染而不受默认 CLI 限制 |

不要因为“未来可能需要”就从最低层重写。先用 SDK/RPC 验证工具设计与交互，再根据真实瓶颈下沉；Provider、Agent Loop、Session 和 UI 同时自研，会把产品验证变成基础设施工程。

## 版本与升级策略

Pi 仍快速演进。生产环境应锁定 `@earendil-works/*` 的同一版本族或固定 CLI 版本，记录 RPC/Session 兼容测试。RPC 通常比直接依赖内部 TypeScript 类型的耦合小，但协议也需要契约测试。升级时用固定 Prompt 回放：比较事件顺序、Tool Schema、压缩结果和失败行为，而不只检查能否启动。

## 本章检查清单

- [ ] 我已区分模型抽象、Agent Loop、完整 Harness 和 UI。
- [ ] 非 Node 后端优先评估 RPC，而不是强行调用 TypeScript。
- [ ] Session 持久化与进程内 AgentState 没有混为一谈。
- [ ] 多租户系统不会共享可写 cwd、凭据和全局 Extension。
- [ ] Pi 与 Package 版本已固定，并有升级契约测试。

## 延伸阅读

- [Pi Monorepo](https://github.com/earendil-works/pi)
- [SDK 文档](https://pi.dev/docs/latest/sdk)
- [RPC 文档](https://pi.dev/docs/latest/rpc)
- [JSON 模式](https://pi.dev/docs/latest/json)
