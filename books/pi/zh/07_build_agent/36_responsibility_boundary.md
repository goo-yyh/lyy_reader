# 第 36 章：Pi 提供什么，你还要实现什么

> 版本基线：Pi 0.82.1，核实日期：2026-07-28。

Pi 能把“调用模型并让模型使用工具”这部分做得很完整，但它不是用户中心、审批平台或分布式任务系统。工程上最危险的误判，是看到本地 Session、权限示例和重试机制后，认为生产能力已经齐备。

## 责任边界矩阵

| 能力 | Pi 0.82.1 | 业务系统仍需负责 |
|---|---|---|
| 模型接入 | 多 Provider、模型选择、流式消息、Thinking、Usage | 企业模型网关、预算、区域合规和供应商 SLA |
| Agent Loop | Tool Call 循环、Steering、Follow-up、Abort、事件 | 业务状态机、任务截止时间、跨进程恢复 |
| 工具 | Schema、执行、进度、结果、Extension Hook | RBAC、数据范围、幂等、事务、补偿 |
| Session | 本地 JSONL、树、Fork、恢复、导出 | 多租户数据库、并发版本、保留与删除策略 |
| 上下文 | System Prompt、Skills、资源发现、自动压缩 | RAG、长期记忆治理、敏感信息过滤、质量评估 |
| 扩展 | Extension、Prompt、Theme、Pi Package | 来源审计、允许列表、兼容测试、发布审批 |
| 交互 | TUI、Print、JSON、RPC、SDK | Web/移动端、身份会话、可访问性和通知 |
| 安全 | Project Trust、可实现权限/沙箱扩展 | OS 隔离、密钥隔离、服务端授权、审计 |
| 可靠性 | Provider 自动重试、取消、压缩重试 | 队列、租约、死信、灾备、SLO 与告警 |
| 成本 | 单次 Usage/Cost 信息 | 用户/租户配额、账单、限流和异常检测 |

## 一条生产请求应经过哪些层

```mermaid
flowchart TD
    A["已认证用户请求"] --> B["业务 API：RBAC 与限流"]
    B --> C["Session Repository：锁与版本"]
    C --> D["Pi Runtime：推理与工具选择"]
    D --> E["Tool Gateway：参数校验与策略"]
    E --> F["业务服务：事务、幂等、审计"]
    F --> G["事件流与结果持久化"]
```

Pi Runtime 不应直接获得浏览器传来的 `userId` 并据此授权。可信身份由 API 层从登录会话解析，通过进程内上下文或受签名的短期凭据传给 Tool Gateway；模型只能提出“要操作哪个对象、执行什么动作”。

## Session：本地可用不等于多租户可用

Pi 的 JSONL Session 非常适合个人工具：追加写、保留完整历史、支持树状分支。但 Web 服务还需要：

- `tenant_id + session_id` 的唯一归属；
- 乐观锁版本或单 Session 租约，避免两个 Turn 同时写；
- Message、Tool Call、Tool Result 和压缩摘要的事务边界；
- Worker 崩溃后的 running → interrupted 转换；
- 数据保留、导出、匿名化和删除；
- 对象存储中的附件权限。

可以把 Pi JSONL 作为调试快照，但数据库应是业务事实来源。若由多个 RPC Worker 打开同一 Session 文件，不能假设文件追加天然解决并发。

## 工具：模型负责意图，服务端负责裁决

查询工具也要验证数据范围；写工具还必须具备：

1. 服务端从 Principal 重新做 RBAC/ABAC；
2. 对金额、状态、资源 ID 等执行确定性校验；
3. 高风险动作先生成预览，再由用户明确确认；
4. 客户端生成 Idempotency Key，重复请求返回同一结果；
5. 数据更新与审计日志位于同一数据库事务；
6. 外部副作用使用 Outbox 异步投递和补偿。

不要把“System Prompt 中写了必须确认”当作控制。模型可能遗漏，也可能受提示注入影响；确认状态必须由宿主 UI 和后端校验。

## 进程、队列与恢复

短对话可以请求内同步执行；超过 HTTP 超时时间的任务应进入队列。Worker 获取带过期时间的租约，定期 heartbeat，保存每次模型调用和工具完成点。崩溃后只能重试已知幂等步骤，不能简单重放整段对话并再次执行写工具。

三种常见拓扑：

- 一用户一进程：隔离直观，但空闲资源多；
- 一活动 Session 一进程：生命周期清晰，适合 RPC；
- Worker 池：资源利用率高，但必须做 Session Affinity、锁和干净重置。

无论哪种，Pi 的自动重试只解决部分模型瞬时错误，不等于业务任务重试。支付、审批、发信等副作用应由业务层记录状态。

## 密钥、审计与可观测性

模型 API Key、业务 API Credential 和用户 OAuth Token 应分开。Worker 只拿当前任务所需的短期权限；日志与模型上下文不得记录原始密钥。

审计日志至少包含：租户、用户、Session/Turn、模型、工具名、规范化参数摘要、资源、权限决策、确认人、幂等键、结果、时间和 Trace ID。模型思考内容不应被当作合规证据；真正证据是确定性的授权与事务记录。

## 最小生产定义

当系统具备身份、授权、Session 锁、写操作确认、幂等事务、审计、隔离、限流、超时、可恢复任务和告警后，Pi 才从“Agent Demo 底座”进入“可运营业务能力”。这些并非 Pi 的缺陷，而是 Harness 与业务平台的合理分工。

## 本章检查清单

- [ ] 身份来自宿主认证，不由模型参数决定。
- [ ] 每个写工具都在服务端重新鉴权并支持幂等。
- [ ] 用户确认是可验证状态，不只是 Prompt 约定。
- [ ] Session 有租户归属、并发锁和恢复策略。
- [ ] 模型重试与业务副作用重试被分别设计。
- [ ] 密钥分域，关键决策有不可抵赖的审计记录。

## 延伸阅读

- [Agent Core 文档与源码](https://github.com/earendil-works/pi/tree/main/packages/agent)
- [Session 文档](https://pi.dev/docs/latest/sessions)
- [RPC 文档](https://pi.dev/docs/latest/rpc)
- [安全说明](https://pi.dev/docs/latest/security)
