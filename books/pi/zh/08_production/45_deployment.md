# 第 45 章：部署架构

Pi 可以从个人终端工具逐步演进为业务 Agent，但不同阶段应选择不同部署形态。不要因为仓库里存在实验性的 `pi-server` 就跳过身份、队列、持久化、Sandbox 和审计设计。

## 五种常见形态

| 形态 | 适用阶段 | 优点 | 主要问题 |
|---|---|---|---|
| 本地 Pi CLI | 个人开发 | 最简单、功能完整 | 无多用户服务边界 |
| 单机 Node SDK 服务 | 原型、内部工具 | 同进程 API 最直接 | Node 进程同时承担业务与 Agent |
| Rust API + Node Sidecar | Rust 主栈业务 | 业务治理与 Pi 生态解耦 | 需要维护进程协议 |
| Agent Worker 池 | 长任务、多人使用 | 可扩缩、可恢复 | Session 路由与队列更复杂 |
| 每任务 Sandbox / K8s | 不可信代码与生产规模 | 隔离清晰 | 成本和调度复杂度最高 |

## 推荐给 Rust 后端的架构

```mermaid
flowchart TD
    U["Web / 管理后台"] --> R["Rust API<br/>认证、RBAC、SSE"]
    R --> P["PostgreSQL<br/>Session、任务、审计"]
    R --> Q["RabbitMQ / Redis Queue"]
    Q --> W["Agent Worker"]
    W --> S["Pi RPC 子进程<br/>或 Node SDK Sidecar"]
    S --> X["Sandbox 工具执行"]
    S --> T["受限业务 Tool API"]
    T --> R
```

职责建议：

- Rust API：用户、租户、RBAC、业务事务、幂等、审计、SSE/WebSocket。
- Pi Sidecar：模型接入、Agent Loop、Extension、Skills、上下文与事件。
- Worker：任务租约、恢复、超时、扩缩。
- Sandbox：代码、Shell、浏览器与不可信文件执行。

Rust 不需要重新实现全部 Pi 协议。可以启动 `pi --mode rpc`，逐行收发 JSONL；如果需要同进程 Extension API、动态资源和更细粒度控制，则用 Node SDK 建 Sidecar，再通过 Unix Socket、HTTP 或 gRPC 与 Rust 通信。

## 单机原型

最小原型可以是：

```text
Rust API ──spawn──> pi --mode rpc
          stdin/stdout JSONL
```

务必：

- `stdout` 只按 LF 切分协议，不用“读到一个 `}`”判断 JSON 完整；
- 独立读取 `stderr`，防止管道填满导致子进程阻塞；
- 请求 ID 与 Response 关联，Event 单独广播；
- 子进程退出时将任务标为可恢复失败；
- 每个 Session 串行写入；
- 设置最大运行时长和空闲回收。

一用户一进程隔离直观，但资源开销大；所有用户共享一个进程则 Extension 状态和故障半径更大。常见折中是“Worker 进程池 + Session 亲和”，空闲后持久化并释放。

## Worker 池与 Session Affinity

如果 Session 的活动状态只在内存里，同一 Session 的后续请求必须路由到同一 Worker。更稳妥的做法是：

1. 数据库保存权威 Session/Event。
2. 队列按 `session_id` 分区或加单写者租约。
3. Worker 获取任务后恢复所需上下文。
4. Turn 结束立即写检查点。
5. 长时间空闲后释放内存。

不要依赖负载均衡器 Cookie 作为唯一一致性机制；Worker 崩溃时仍需数据库恢复。

## Docker Compose 示例

下面是部署边界示意，不是可直接上线的完整配置：

```yaml
services:
  api:
    image: your-rust-api:${APP_VERSION}
    environment:
      DATABASE_URL: ${DATABASE_URL}
      QUEUE_URL: amqp://rabbitmq
    depends_on: [postgres, rabbitmq]

  agent-worker:
    image: your-pi-worker:${PI_WORKER_VERSION}
    environment:
      QUEUE_URL: amqp://rabbitmq
      PI_AGENT_DIR: /var/lib/pi-agent
    volumes:
      - pi-agent-state:/var/lib/pi-agent
    depends_on: [rabbitmq]

  postgres:
    image: postgres:18
    volumes:
      - pg-data:/var/lib/postgresql/data

  rabbitmq:
    image: rabbitmq:4-management

volumes:
  pg-data:
  pi-agent-state:
```

生产环境不要把模型 Key 写进镜像或 Compose 文件。通过 Secret Manager、短期身份或推理网关注入。

## 健康检查与优雅退出

### Liveness

只判断进程是否卡死。不要因为某个 Provider 临时不可用就持续重启所有 Worker。

### Readiness

至少检查：

- 数据库与队列连接；
- Pi/Sidecar 版本与协议握手；
- 必要 Extension 加载结果；
- Sandbox 调度能力；
- 当前 Worker 是否正在排空。

### 优雅退出

1. 停止获取新任务。
2. 通知正在流式连接的客户端。
3. 给当前 Tool/Turn 一个有限完成窗口。
4. 超时则触发 Abort。
5. 持久化任务与 Session 状态。
6. 释放租约，再退出进程。

## K8s 和每任务 Sandbox

规模增大后可以把 API、调度器和 Agent Worker 分开。高风险任务使用 Job 或隔离 Runtime：

- Pod 使用非 root、只读根文件系统；
- 工作区使用一次性 Volume；
- NetworkPolicy 默认拒绝；
- 每个任务独立 ServiceAccount；
- CPU、内存、Ephemeral Storage 和 Deadline 有上限；
- 工具结果通过对象存储或数据库回传；
- 不把宿主 Docker Socket 挂入 Pod。

## 版本固定、灰度与回滚

Pi 仍处于 0.x 快速演进期，应同时固定：

- `@earendil-works/*` 精确版本；
- Pi Package 与 Extension 的版本或 Commit；
- 默认模型 ID 和 Provider 协议；
- System Prompt、Skill 与工具 Schema 版本；
- Sandbox 镜像 Digest。

升级顺序：

```text
离线类型检查 → 单元测试 → Golden Session
→ 行为评估 → 影子流量 → 小比例租户 → 全量
```

数据库迁移要向后兼容旧 Worker。回滚不仅是换回镜像，还要确认 Session 格式、Extension Entry 和 Tool Result 是否仍能被旧版本读取。

## `pi-server` 应该怎么用

0.82.1 的 `@earendil-works/pi-server` 明确标注 Experimental。它可以帮助你理解 Supervisor、RPC Process、Storage 与服务化方向，也可用于受控实验；在官方宣布稳定前，不应把它作为无法替换的生产接口。生产架构应让业务 API 依赖自己的契约，而不是直接向前端暴露实验包协议。

## 本章检查清单

- [ ] 已根据阶段选择 CLI、SDK、RPC 或 Worker 池，而不是一开始就上复杂集群。
- [ ] Rust 负责业务安全与一致性，Pi 负责 Agent Harness 能力。
- [ ] 同一 Session 有明确的单写者或亲和策略。
- [ ] Worker 可优雅排空，崩溃后能恢复。
- [ ] Pi、Extension、模型、Prompt 和镜像全部固定版本。
- [ ] `pi-server` 被视为实验组件，不是稳定生产契约。

## 延伸阅读

- [Pi RPC](https://pi.dev/docs/latest/rpc)
- [Pi SDK](https://pi.dev/docs/latest/sdk)
- [Pi Containerization](https://pi.dev/docs/latest/containerization)
- [`pi-server` 源码](https://github.com/earendil-works/pi/tree/main/packages/server)
