# 第 43 章：可靠性与业务一致性

Agent 系统的失败面比普通 HTTP 接口更大：模型会超时、流式连接会中断、工具可能成功但结果丢失、进程可能在用户确认后崩溃。可靠性设计的目标不是“永不失败”，而是让每一种失败都有可识别的状态和安全的恢复路径。

## Pi 自带的重试边界

Pi 0.82.1 有两层相关设置：

| 设置 | 默认值 | 含义 |
|---|---:|---|
| `retry.enabled` | `true` | 开启 Agent 级瞬时错误重试 |
| `retry.maxRetries` | `3` | Agent 级最大重试次数 |
| `retry.baseDelayMs` | `2000` | 指数退避基数：2s、4s、8s |
| `retry.provider.timeoutMs` | SDK 默认 | 单个 Provider 请求超时 |
| `retry.provider.maxRetries` | `0` | Provider/SDK 层重试次数 |
| `retry.provider.maxRetryDelayMs` | `60000` | 服务端要求的最大等待时间 |

```json
{
  "retry": {
    "enabled": true,
    "maxRetries": 3,
    "baseDelayMs": 2000,
    "provider": {
      "timeoutMs": 300000,
      "maxRetries": 0,
      "maxRetryDelayMs": 60000
    }
  }
}
```

官方建议没有明确需求时保持 Provider 层 `maxRetries: 0`，否则 SDK 可能在内部长时间处理额度耗尽，Pi 无法及时决定降级或向用户报告。

Agent 级重试主要处理 Overload、Rate Limit 和服务端瞬时错误。Context Overflow 不走普通重试：Pi 会尝试压缩后恢复一次。它不会让一个已经成功的业务写工具自动变得安全。

## 先建立失败分类

| 失败 | 能否自动重试 | 恢复前必须检查 |
|---|---:|---|
| 建连前超时 | 通常可以 | 请求是否真的未到 Provider |
| 模型流中断 | 可以重新生成，但答案可能变化 | 已保存的部分消息 |
| 只读工具失败 | 通常可以 | 上游限流和缓存 |
| 写工具返回超时 | 不可直接重放 | 服务端幂等记录和最终状态 |
| Agent 进程崩溃 | 视当前阶段而定 | Session Checkpoint、Tool Execution |
| 人工确认等待超时 | 不应执行 | 确认令牌是否仍有效 |
| Context Overflow | 先压缩 | 摘要是否保留关键业务状态 |

## 工具超时、取消与状态

每个工具应支持 `AbortSignal` 或等价取消机制，并区分：

```text
queued → running → succeeded
                 ↘ failed
                 ↘ cancelling → cancelled
                 ↘ unknown
```

`unknown` 很重要：客户端超时不代表服务器没有成功。处于该状态的写操作只能通过查询业务 API 或幂等记录来判断，不能让模型猜测。

Pi SDK 可以通过 `session.abort()` 中止当前运行，但业务工具仍要正确响应取消。某些外部系统无法取消，这时应返回“已提交，等待最终状态”，后台轮询结果，而不是宣称操作已取消。

## 幂等写操作

以审批工单为例，客户端生成一次性幂等键：

```http
POST /api/tickets/8b7.../approve
Idempotency-Key: ses_123:tool_456
Authorization: Bearer <short-lived-token>
```

数据库同时写业务状态与幂等记录：

```sql
BEGIN;

INSERT INTO idempotency_records (
  tenant_id, operation, idempotency_key, status
) VALUES ($1, 'approve_ticket', $2, 'running')
ON CONFLICT (tenant_id, operation, idempotency_key) DO NOTHING;

-- 只有首次请求继续执行；重复请求返回已有结果。
UPDATE tickets
SET status = 'approved', approved_by = $3, approved_at = now()
WHERE id = $4
  AND tenant_id = $1
  AND status = 'pending';

UPDATE idempotency_records
SET status = 'succeeded', response = $5
WHERE tenant_id = $1
  AND operation = 'approve_ticket'
  AND idempotency_key = $2;

COMMIT;
```

模型生成的 Tool Call ID 可以参与幂等键，但不要只依赖自然语言参数的哈希。

## Outbox：解决“数据库成功，消息没发”

审批成功后可能还要发送邮件、RabbitMQ 事件或更新搜索索引。业务事务内只写 Outbox：

```sql
INSERT INTO outbox_events (
  aggregate_type, aggregate_id, event_type, payload
) VALUES (
  'ticket', $1, 'ticket.approved', $2
);
```

独立 Worker 读取未发布事件，发送成功后标记。消费者也要按 `event_id` 去重。这样 Agent 不必同时承担数据库提交和消息投递的分布式一致性。

## Redis 与 RabbitMQ 怎么选

- Redis Queue 适合已有 Redis、延迟较低、任务语义较简单的系统。
- RabbitMQ 适合明确的 Ack、路由、重试、死信和多个消费者。
- PostgreSQL `FOR UPDATE SKIP LOCKED` 适合规模不大且希望减少基础设施的任务队列。

无论选择什么，队列解决的是调度与传递，不会自动解决工具幂等、数据库事务或 Session 并发。

## 长任务状态机

超过一次 HTTP 生命周期的任务不要只留在 Pi 进程内：

```mermaid
stateDiagram-v2
    [*] --> queued
    queued --> running
    running --> waiting_confirmation
    waiting_confirmation --> running: 用户确认
    waiting_confirmation --> expired: 超时
    running --> retry_wait: 瞬时错误
    retry_wait --> queued
    running --> succeeded
    running --> failed
    running --> cancelled
```

状态、尝试次数、下一次执行时间、所属 Session 和最后错误都写入数据库。Worker 崩溃后由租约超时回收任务。

## Human-in-the-loop

确认应绑定以下信息，而不是一句模糊的“确定吗”：

- 登录用户与租户；
- 工具名称和动作；
- 资源 ID、当前版本、关键字段；
- 预期变更；
- 过期时间；
- 单次确认 Token。

资源在确认期间发生变化时，应重新展示预览。确认一次“审批工单 A”不能授权 Agent 改成审批工单 B。

## 模型降级

模型故障时可以切换 Provider，但要先判断：

- 工具 Schema 是否兼容；
- Thinking、图片和上下文长度是否满足；
- 数据地域与合规是否允许；
- Prompt Cache 和成本是否会突变；
- 正在执行的 Turn 是否应该重放。

最安全的切换单位是“新的 Turn 或新的任务尝试”，而不是在未知状态的工具循环中途静默换模型。

## 本章检查清单

- [ ] 区分了 Provider 重试、Agent 重试与业务工具重试。
- [ ] 写工具超时后会查询最终状态，不会直接重放。
- [ ] 每个高风险动作都有幂等键、事务和审计。
- [ ] 跨系统副作用通过 Outbox 或等价模式传播。
- [ ] 长任务状态与租约持久化，不依赖单个 Pi 进程存活。
- [ ] 人工确认绑定具体动作、资源版本和有效期。

## 延伸阅读

- [Pi Settings：Retry](https://pi.dev/docs/latest/settings)
- [Pi SDK](https://pi.dev/docs/latest/sdk)
- [Pi AgentSession 源码](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/src/core/agent-session.ts)
