# 第 39 章：业务后台辅助 Agent 实战

本章以“帮我审批一下待处理工单”为例。目标不是让模型拥有一个万能 `approve_ticket`，而是把自然语言意图放进可验证的业务流程：查询、选择、预览、明确确认、幂等执行、事务与审计。

## 工具边界

登录用户身份由宿主 API 从 Cookie/JWT 解析为 `Principal`，不能让模型传 `userId`。向 Pi 暴露三个窄工具：

| 工具 | 输入 | 返回 | 是否写入 |
|---|---|---|---:|
| `list_pending_tickets` | 过滤条件、分页 | 当前用户有权查看的摘要 | 否 |
| `preview_ticket_approval` | `ticketId`、decision、comment | 展示内容、风险、短期 `intentId`、资源版本 | 只创建意图 |
| `execute_ticket_approval` | `intentId`、`idempotencyKey` | 最终状态和审计 ID | 是 |

`preview` 生成的 Approval Intent 必须绑定 `tenantId + actorId + ticketId + decision + ticketVersion`，设置短过期时间，并保存规范化参数摘要。这样用户确认的是具体操作，不是模糊的“允许审批”。

## 完整时序

```mermaid
sequenceDiagram
    actor U as 用户
    participant A as Pi Agent
    participant G as Tool Gateway
    participant B as 业务服务
    participant D as PostgreSQL
    U->>A: 帮我审批待处理工单
    A->>G: list_pending_tickets
    G->>B: Principal + 查询条件
    B->>D: RBAC/数据范围查询
    D-->>A: 可见工单摘要
    A->>G: preview_ticket_approval
    G->>B: 再校验权限并生成 Intent
    B-->>U: 具体工单、决定、影响
    U->>G: 明确确认
    G->>B: intentId + idempotencyKey
    B->>D: 锁、鉴权、更新、审计、Outbox
    D-->>A: 结果 + auditId
    A-->>U: 已完成或确定性失败
```

如果返回多张工单，Agent 应展示编号、标题、提交人、金额/风险和等待时间，让用户选定；不能根据列表顺序擅自审批。若用户说“全部批准”，系统仍需检查批量权限、数量和风险阈值，必要时拆成可审查批次。

## 二次确认必须在宿主层

Extension 可以在 `execute_ticket_approval` 的 `execute()` 中调用：

```typescript
const confirmed = ctx.hasUI
  ? await ctx.ui.confirm("确认审批", previewText)
  : false;

if (!confirmed) {
  return {
    content: [{ type: "text", text: "用户未确认，未执行审批。" }],
    details: { cancelled: true },
  };
}
```

RPC 前端需把 `extension_ui_request` 原样展示给用户，再以相同 ID 返回 `extension_ui_response`。不过，UI 确认仍不是最终授权：Gateway 应把确认结果换成一次性、短期的 confirmation proof；业务服务只接受与 Intent、用户和资源摘要匹配的 proof。Headless 环境默认拒绝，不能自动选择“同意”。

## Rust 服务端的事务骨架

执行端的伪代码应保持以下顺序：

```rust
async fn approve(
    principal: Principal,
    cmd: ApproveCommand,
    pool: &PgPool,
) -> Result<ApprovalResult, AppError> {
    let mut tx = pool.begin().await?;

    // 先声明幂等键；唯一约束：
    // (tenant_id, actor_id, operation, idempotency_key)
    let claim = claim_idempotency(&mut tx, &principal, &cmd).await?;
    if let Some(previous) = claim.completed_result {
        tx.commit().await?;
        return Ok(previous);
    }

    let intent = lock_intent(&mut tx, cmd.intent_id).await?;
    ensure_intent_matches(&principal, &cmd, &intent)?;
    ensure_not_expired_or_consumed(&intent)?;
    verify_confirmation_proof(&cmd.confirmation_proof, &intent)?;

    let ticket = lock_ticket(&mut tx, intent.ticket_id).await?;
    policy::require_can_approve(&principal, &ticket)?;
    ensure!(ticket.status == Pending);
    ensure!(ticket.version == intent.ticket_version);

    let result = update_ticket_with_version(&mut tx, &ticket, &intent).await?;
    consume_intent(&mut tx, intent.id).await?;
    let audit_id = insert_audit_log(
        &mut tx, &principal, &intent, &ticket, &result
    ).await?;
    insert_outbox_if_needed(&mut tx, "ticket.approved", &result).await?;
    complete_idempotency(&mut tx, &claim, &result, audit_id).await?;

    tx.commit().await?;
    Ok(result.with_audit_id(audit_id))
}
```

工单使用 `SELECT ... FOR UPDATE` 或带 `version` 的条件更新，防止预览后被其他人修改。权限在查询时校验一次、写入时再校验一次；角色撤销、组织变化或工单转派都应让旧 Intent 失效。

幂等表先占位再执行，重复请求若已完成就返回原结果；同一 Key 不得用于不同 Intent。工单更新、Intent 消费、审计、幂等完成和 Outbox 必须位于同一事务。邮件/消息通知不在事务中直接发送，由 Worker 消费 Outbox；这样事务回滚不会发出错误通知。

## 审计与错误返回

审计记录至少包含 actor/tenant、Session/Turn、Intent、工单前后状态、决策、评论、参数摘要、权限策略版本、确认时间、幂等键、Trace ID 和结果。不要只保存模型生成的自然语言。

工具错误应结构化区分：

- `FORBIDDEN`：当前用户无权审批；
- `STALE_PREVIEW`：资源版本已变化，需要重新预览确认；
- `ALREADY_PROCESSED`：已被处理，返回当前状态；
- `CONFIRMATION_REQUIRED/EXPIRED`：确认缺失或过期；
- `RETRYABLE`：数据库瞬时故障，允许使用同一幂等键重试。

Agent 只能把这些结果解释给用户，不能在 `FORBIDDEN` 后换 ID 继续尝试。

## 查询型案例：最近一个月销售额

查询工具接收时间范围、币种和分组维度，后端按 Principal 限制门店/区域，返回结构化 `totals + series + comparison + dataFreshness`。模型负责解释趋势，不负责自行拼 SQL。若要画图，前端直接使用 `series`，避免从模型文本反解析数字；“变化原因”应明确区分数据证据和模型推测。

## 本章检查清单

- [ ] 用户身份来自认证上下文，工具参数没有可伪造的 userId。
- [ ] 预览绑定用户、动作、资源版本和过期时间。
- [ ] 写操作需要宿主 UI 的明确确认，无 UI 时默认拒绝。
- [ ] 执行时再次做 RBAC/数据范围校验。
- [ ] 幂等、业务更新、审计和 Outbox 在同一事务。
- [ ] 查询结果结构化，并区分事实与 Agent 推断。

## 延伸阅读

- [Pi 自定义工具](https://pi.dev/docs/latest/extensions#custom-tools)
- [Extension UI 与 RPC](https://pi.dev/docs/latest/rpc)
- [安全边界](https://pi.dev/docs/latest/security)
- [Agent Core 源码](https://github.com/earendil-works/pi/tree/main/packages/agent)
