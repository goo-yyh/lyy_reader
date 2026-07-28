# 第 44 章：可观测性、评估与成本

普通服务会问“请求成功了吗”；Agent 系统还必须回答：

- 模型为什么选择这个工具？
- 哪一步开始偏离？
- 工具到底执行了几次？
- 这次任务消耗了多少 Token 与费用？
- 换模型、Prompt 或 Extension 后，成功率是否下降？

## Trace 的推荐层级

```mermaid
flowchart TD
    A["Agent Task"] --> B["Session / Run"]
    B --> C["Turn"]
    C --> D["Model Call"]
    C --> E["Tool Call"]
    C --> F["Human Approval"]
    E --> G["Business API / DB"]
```

每一层使用稳定 ID 关联：

```text
trace_id
session_id
run_id
turn_id
model_call_id
tool_call_id
business_operation_id
```

不要把模型的自然语言描述当成唯一关联键。

## Pi 已提供的数据

`AgentSession` 事件流能观察 Agent、Turn、Message 与工具执行的开始、更新和结束；Assistant Message 保存 Provider、Model、Stop Reason 和 Usage；工具结果可以包含自己的嵌套 Usage。

`session.getSessionStats()` 可得到消息数、Tool Call 数、Token 与费用汇总。交互界面 Footer 还会展示：

- 输入/输出 Token；
- Cache Read / Cache Write；
- 最近缓存命中率；
- 总费用；
- 上下文占用；
- 当前模型。

这些数据适合做本地反馈，但生产系统还应把它们转换为结构化 Trace 和 Metrics。

## 推荐 Span 字段

### Model Span

```json
{
  "provider": "openai-codex",
  "model": "gpt-5.5",
  "thinkingLevel": "medium",
  "inputTokens": 12000,
  "outputTokens": 850,
  "cacheReadTokens": 9000,
  "cacheWriteTokens": 0,
  "costUsd": 0.12,
  "stopReason": "toolUse",
  "latencyMs": 8430,
  "retryAttempt": 0
}
```

### Tool Span

```json
{
  "toolName": "approve_ticket",
  "argumentShape": ["ticketId", "expectedVersion"],
  "status": "succeeded",
  "durationMs": 174,
  "confirmationId": "cfm_...",
  "idempotencyKey": "ses_...:tool_...",
  "resultBytes": 412
}
```

敏感参数不要原样写入遥测。使用字段名、大小、Hash 或经过脱敏的摘要。

## 关键指标

| 维度 | 指标示例 |
|---|---|
| 结果 | 任务成功率、人工接管率、用户纠正率 |
| 模型 | 首 Token 延迟、完整延迟、错误率、重试率 |
| 工具 | 选择准确率、参数校验失败率、成功率、P95 |
| 上下文 | Compaction 次数、上下文占比、摘要后失败率 |
| 成本 | 每任务 Token、每成功任务费用、Cache 命中率 |
| 安全 | 被拒绝的越权调用、确认超时、Sandbox 告警 |

“HTTP 200”不等于 Agent 完成任务。应该定义业务级成功标准，例如“正确查询目标工单、获得确认、只审批一次并生成审计记录”。

## 日志、Trace 与会话记录的区别

- Session 是用户可恢复的对话与分支历史。
- 日志用于运行故障排查。
- Trace 描述一次任务的因果链。
- 审计记录证明谁在何时批准并执行了什么业务动作。

它们可以互相引用，但不能合并成一份无边界的巨大 JSON。

## Pi 官方 Evals

0.82.1 仓库包含 `packages/evals`，使用 `vitest-evals` 把真实 `AgentSession` 适配为评估 Harness。每次 Case 会创建隔离的临时项目与 Agent 目录，结束后清理。

从上游仓库运行：

```bash
npm run eval -- --provider openai-codex --model gpt-5.5
```

也可以筛选：

```bash
npm run eval -- --provider openai-codex --model gpt-5.5 \
  -t "capital of France"
```

官方示例目前覆盖基础 Smoke 和“让 Pi 创建 Extension、Reload 后调用工具”的行为评估。这证明评估入口已存在，不代表项目已经提供你的业务测试集。

## 为业务 Agent 建立分层测试

### 1. 确定性单元测试

不调用真实模型，验证：

- Tool Schema 与参数校验；
- RBAC 和数据范围；
- 幂等与事务；
- Session 序列化；
- Prompt/Resource 组装顺序。

Pi 源码内的测试会使用 Faux Provider。自己的集成也应建立类似假模型，固定输出 Tool Call。

### 2. 行为评估

使用真实候选模型，给出 20—200 个具有代表性的任务：

- 是否选择正确工具；
- 参数是否来自用户和查询结果，而非臆造；
- 是否在写操作前请求确认；
- 是否能解释查询结果；
- 遇到权限拒绝时是否停止。

Judge 可以是确定性断言、人工标注或另一模型，但高风险行为要优先使用确定性断言。

### 3. Golden Session

保留少量经过人工确认的代表性 Session，升级 Pi、模型、Prompt 或 Extension 后重放。比较：

- Tool Call 序列；
- 参数与业务结果；
- Token、延迟和费用；
- 安全拒绝；
- 最终回答的关键事实。

自然语言不必逐字符一致，关键行为必须一致。

### 4. 对抗与故障注入

- Tool Result 含 Prompt Injection；
- Provider 在工具成功后断流；
- 同一写 Tool 被重复提交；
- Compaction 丢失确认状态；
- Session 并发推进；
- Extension 抛异常；
- 模型切换后不支持原 Tool Schema。

## 成本预算

生产系统应在调用前、运行中和结束后控制成本：

1. 调用前估算上下文与最大输出。
2. 为 Session、用户和租户设日/月预算。
3. 运行中限制 Turn、Tool Call、重试和 Compaction 次数。
4. 超限时产生可恢复状态，而不是留下半完成写操作。
5. 统计“每个成功任务的总成本”，而不是只看每百万 Token 单价。

## 本章检查清单

- [ ] Model、Tool、确认和业务操作都有可关联的 ID。
- [ ] 敏感 Prompt 与 Tool 参数不会原样进入通用遥测。
- [ ] 成功率按业务结果定义，而不是 HTTP 状态。
- [ ] 关键工具有 Faux Provider/固定 Tool Call 的确定性测试。
- [ ] 每次模型、Prompt、Pi 或 Extension 升级都会跑行为评估。
- [ ] 用户、租户和任务均有成本上限。

## 延伸阅读

- [Pi SDK](https://pi.dev/docs/latest/sdk)
- [Pi JSON Event Stream](https://pi.dev/docs/latest/json)
- [`packages/evals`](https://github.com/earendil-works/pi/tree/main/packages/evals)
- [AgentSession 源码](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/src/core/agent-session.ts)
