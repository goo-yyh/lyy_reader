# 附录 K：Pi 与业务系统责任矩阵

| 能力 | Pi 提供 | 业务系统仍需负责 |
|---|---:|---|
| 多 Provider/模型协议 | 是 | 选型、预算、合规与降级策略 |
| 流式模型事件 | 是 | SSE/WebSocket 网关与客户端恢复 |
| Agent Loop | 是 | 任务状态机与业务成功标准 |
| 工具 Schema/调用 | 是 | 业务鉴权、幂等、事务 |
| Steering/Follow-up | 是 | 多用户并发与消息权限 |
| 本地 JSONL Session | 是 | 生产数据库、租户隔离、锁 |
| Tree/Fork/Clone | 是 | 产品级权限、保留与导出 |
| Compaction | 是 | 业务状态持久化与摘要评估 |
| System Prompt/Context | 是 | 内容治理、版本和注入防护 |
| Skills/Extensions | 是 | 源码审计、供应链和兼容测试 |
| TUI/Print/JSON/RPC/SDK | 是 | Web/移动 UI、网关与 SLA |
| Token/Cost Usage | 是 | 租户账单、预算和告警 |
| 自动瞬时错误重试 | 是 | 写工具重试安全与补偿 |
| Project Trust | 是 | 操作系统 Sandbox |
| 用户、租户、RBAC | 否 | 是 |
| 人工审批与确认 Token | 否 | 是 |
| 分布式队列与恢复 | 否 | 是 |
| 审计、限流、配额 | 否 | 是 |
| 灾备与隐私删除 | 否 | 是 |

## 一句话边界

Pi 是可扩展的 Agent Harness；它能决定“如何与模型和工具循环协作”，但不会替你完成“谁有权对哪条业务数据做什么，以及失败后如何保证一致”。

## 延伸阅读

- [Pi 首页](https://pi.dev/)
- [Security](https://pi.dev/docs/latest/security)
- [SDK](https://pi.dev/docs/latest/sdk)
