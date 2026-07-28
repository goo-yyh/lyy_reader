# 第 42 章：生产 Session 与长期记忆

Pi 默认的 JSONL Session 很适合个人本地编码：透明、可复制、能形成分支树，也便于调试。但“本地 Session 文件好用”不等于“它就是多用户生产数据库”。

## 先区分四种状态

| 状态 | 用途 | 生命周期 | 推荐存储 |
|---|---|---|---|
| 模型上下文 | 当前一次模型调用真正看到的消息 | 一次调用 | 内存 |
| Agent 运行状态 | 当前模型、工具、队列、流式状态 | 一次进程/任务 | 内存 + 检查点 |
| Session 历史 | 用户消息、回复、工具调用、分支、压缩 | 多次会话 | JSONL 或业务数据库 |
| 长期记忆 | 用户偏好、稳定事实、跨 Session 项目知识 | 长期 | 独立 Memory Store |

Compaction Summary 只是为模型节约上下文的有损摘要，不应该被当成原始审计记录；长期记忆也不应该直接混进每次 System Prompt。

## 官方实现目前处于两个阶段

### 成熟路径：`SessionManager` + JSONL

`pi-coding-agent` 把 Session 记录在：

```text
~/.pi/agent/sessions/--<working-directory>--/<timestamp>_<uuid>.jsonl
```

每条记录以 `id`、`parentId` 形成树，当前格式是 v3。旧 v1/v2 文件加载时会迁移。它保存消息、模型变化、Thinking Level、Compaction、Branch Summary、标签和 Extension Entry。

这条路径是 Pi CLI 当前最成熟、最容易检查的存储方式。

### 演进路径：AgentHarness + SQLite Storage

0.82.1 源码中已经出现：

- `@earendil-works/pi-agent-core` 的 `AgentHarness` 与新的 Session 抽象；
- `@earendil-works/pi-storage-sqlite-node`；
- `SqliteSessionRepo`、`SqliteSessionStorage`、迁移和物化视图；
- 实验性的 `@earendil-works/pi-server`。

SQLite 包的说明仍非常简短，`pi-server` README 明确标注 Experimental，API、CLI 和行为都可能改变。因此可以用来学习方向或做受控原型，但不应把它当作长期稳定的云服务契约。

## 生产数据库建议

下面是本文建议，不是 Pi 官方 Schema。核心原则是保留不可变事件，同时给当前 Session 状态建立可查询投影。

```sql
CREATE TABLE agent_sessions (
  id              uuid PRIMARY KEY,
  tenant_id       uuid NOT NULL,
  user_id         uuid NOT NULL,
  title           text,
  status          text NOT NULL,
  active_entry_id uuid,
  version         bigint NOT NULL DEFAULT 0,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE agent_entries (
  id          uuid PRIMARY KEY,
  session_id  uuid NOT NULL REFERENCES agent_sessions(id),
  parent_id   uuid,
  kind        text NOT NULL,
  payload     jsonb NOT NULL,
  sequence_no bigint NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now(),
  UNIQUE (session_id, sequence_no)
);

CREATE TABLE tool_executions (
  id              uuid PRIMARY KEY,
  session_id      uuid NOT NULL REFERENCES agent_sessions(id),
  tool_call_id    text NOT NULL,
  tool_name       text NOT NULL,
  arguments       jsonb NOT NULL,
  result          jsonb,
  status          text NOT NULL,
  idempotency_key text,
  actor_user_id   uuid NOT NULL,
  started_at      timestamptz NOT NULL,
  finished_at     timestamptz,
  UNIQUE (session_id, tool_call_id)
);
```

不要只存“最终聊天文本”。工具参数、结果、模型与 Provider、Usage、停止原因、压缩边界、人工确认和业务审计都需要独立字段或结构化 Payload。

## 并发与一致性

同一个 Session 被两个请求同时推进，会产生竞态。常见选择：

### 单写者

按 `session_id` 把任务路由到同一个 Worker，每个 Session 同时只运行一个 Turn。它最容易推理，也适合流式 Agent。

### 乐观锁

更新 Session 时带上读取到的版本：

```sql
UPDATE agent_sessions
SET active_entry_id = $1,
    version = version + 1,
    updated_at = now()
WHERE id = $2 AND version = $3;
```

影响行数为 0 说明发生冲突，应重新读取，而不是静默覆盖。

### 分布式锁

Redis 锁可减少并发，但必须有租约、所有者令牌和超时；数据库约束与幂等仍然是最后防线。不要把“拿到 Redis 锁”等同于事务已经安全。

## Session 恢复

恢复点至少应记录：

- 当前活动叶子和 Session Version；
- 已持久化的用户消息；
- 已完成、运行中和待执行的 Tool Call；
- Model/Provider/Thinking 配置；
- Compaction Summary 及其覆盖范围；
- 等待人工确认的动作；
- 任务取消原因。

恢复时绝不能盲目重放非幂等工具。先查询 `tool_call_id` 或 `idempotency_key` 的执行状态，再决定返回已有结果、继续轮询还是人工介入。

## 长期记忆的独立设计

推荐把长期记忆分为三类：

1. **用户明确声明**：语言、技术栈、输出偏好。可让用户查看和删除。
2. **项目事实**：架构决策、模块关系、稳定术语。应带来源和 Commit。
3. **推断信息**：从行为推测的偏好。置信度低，必须允许纠正和过期。

Memory 记录至少包含：

```text
tenant_id / subject_id / type / content
source / confidence / valid_from / expires_at
created_by / consent / deleted_at
```

检索时先按租户、用户和权限过滤，再做关键词或向量召回，最后把少量相关记忆注入上下文。不要把整个 Memory 表塞进 System Prompt。

## 隐私与保留

- Session、工具日志和长期记忆设置不同保留期。
- 图片、附件和 Tool Result 可能包含个人或商业敏感数据。
- 删除用户数据时要覆盖主库、对象存储、搜索索引、向量库和备份生命周期。
- 导出与分享功能默认应为私有，上传前展示将被包含的内容。
- 审计日志应防篡改，但也不能无限保留所有敏感正文。

## 本章检查清单

- [ ] 原始 Session、当前模型上下文与长期记忆被明确分开。
- [ ] 生产存储保留 Tool Call、Usage、确认和分支，而不只是聊天文本。
- [ ] 同一 Session 有单写者、乐观锁或等价并发策略。
- [ ] 非幂等工具在恢复前会检查执行记录。
- [ ] SQLite/Server 新包被标记为实验性依赖。
- [ ] 用户可以查看、更正、导出和删除长期记忆。

## 延伸阅读

- [Pi Sessions](https://pi.dev/docs/latest/sessions)
- [Session File Format](https://pi.dev/docs/latest/session-format)
- [Compaction](https://pi.dev/docs/latest/compaction)
- [`pi-storage-sqlite-node` 源码](https://github.com/earendil-works/pi/tree/main/packages/storage/sqlite-node)
- [`pi-server` 实验包](https://github.com/earendil-works/pi/tree/main/packages/server)
