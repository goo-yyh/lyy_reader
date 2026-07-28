# 第 21 章：JSONL 树状 Session

Pi 会自动保存对话，以便恢复、分支和审计。默认目录是 `~/.pi/agent/sessions/`，按工作目录编码后分组，每个 Session 是一个 JSONL 文件。JSONL 的每一行都是独立 JSON 对象，适合追加写入；它不是“消息数组”，而是一棵由 `id` 和 `parentId` 连接的树。

## 日常管理

```bash
pi -c                         # 继续当前项目最近会话
pi -r                         # 打开历史会话选择器
pi --session <path-or-id>     # 按路径或部分 UUID 打开
pi --fork <path-or-id>        # 从已有会话建立新文件
pi --no-session               # 临时会话，不落盘
pi --name "修复登录重试"      # 启动时命名
```

在 TUI 中用 `/session` 查看文件、Session ID、消息数、Token 和成本；用 `/name` 命名后，`/resume` 会优先显示名称。选择器支持搜索，`Ctrl+P` 显示路径，`Ctrl+S` 切换排序，`Ctrl+N` 只看命名 Session，`Ctrl+R` 重命名，`Ctrl+D` 删除并确认。系统有 `trash` 命令时 Pi 会优先移入废纸篓。

## 文件结构

第一行是 header，不参与树：

```json
{"type":"session","version":3,"id":"uuid","timestamp":"2026-07-28T01:00:00.000Z","cwd":"/work/app"}
```

后续条目包含 8 位十六进制 `id`、父节点 `parentId` 和 ISO 时间：

```json
{"type":"message","id":"a1b2c3d4","parentId":null,"timestamp":"2026-07-28T01:00:01.000Z","message":{"role":"user","content":"检查登录模块","timestamp":1785200401000}}
{"type":"model_change","id":"b2c3d4e5","parentId":"a1b2c3d4","timestamp":"2026-07-28T01:00:02.000Z","provider":"openai","modelId":"gpt-5.6-sol"}
```

主要条目类型包括：

- `message`：user、assistant、toolResult、bashExecution 等消息；
- `model_change`、`thinking_level_change`：记录当时模型状态；
- `compaction`、`branch_summary`：压缩或离开分支时的摘要；
- `custom`：Extension 状态，不进入模型上下文；
- `custom_message`：Extension 消息，会进入模型上下文；
- `label`、`session_info`：标签和显示名。

Session v1 是旧线性格式，v2 引入树，v3 将旧 `hookMessage` 角色重命名为 `custom`；加载旧 Session 时会自动迁移到 v3。

## `/tree`、`/fork` 与 `/clone`

`/tree` 在同一个 JSONL 文件内移动活动叶子。选择 user/custom message 时，Pi 把叶子移到该消息的父节点，并把原文字放回编辑器，修改后提交即产生新分支；选择 assistant、tool 或 compaction 等条目，则停在该节点并用空编辑器继续。

| 命令 | 结果 | 适合场景 |
|---|---|---|
| `/tree` | 同一文件内新分支 | 对比方案并保留完整关系 |
| `/fork` | 从早期 user message 创建新文件 | 把新方向独立归档 |
| `/clone` | 复制当前活动分支为新文件 | 在当前成果上做隔离实验 |

从 `/tree` 离开一条已有分支时，可以让 Pi 对被放弃路径生成 branch summary，并挂到新位置，以保留关键决定而不重放整条旧路径。标签可在树中用 `Shift+L` 设置，适合标记“修改前”“测试通过”等检查点。

## 解析 Session

分析 Session 时必须按行解析，不要把它当单个 JSON：

```typescript
import { readFileSync } from "node:fs";

const lines = readFileSync("session.jsonl", "utf8")
  .trim()
  .split("\n");

for (const line of lines) {
  const entry = JSON.parse(line);
  if (entry.type === "message") {
    console.log(entry.id, entry.parentId, entry.message.role);
  }
}
```

完整上下文不是“文件最后 N 行”。`SessionManager.buildContextEntries()` 会从当前叶子向根遍历，并应用最近一次压缩；`buildSessionContext()` 再提取消息、当前模型和 thinking level。自行做导出、统计或迁移时应复用 SDK，而不是重新猜测树和压缩语义。

Session 可能包含源码、命令输出、thinking、凭据片段和成本数据。`/share` 会上传私有 GitHub Gist，分享前仍应审查；私有 Gist 不是企业级数据隔离方案。

## 本章检查清单

- [ ] 理解 JSONL 文件与活动模型上下文不是同一概念
- [ ] 能用名称和标签管理长期任务
- [ ] 能区分 `/tree`、`/fork`、`/clone`
- [ ] 解析时按 `parentId` 还原活动分支
- [ ] 导出或分享前检查敏感信息
- [ ] 生产多用户存储不会直接共享本地 Session 目录

## 延伸阅读

- [Sessions](https://pi.dev/docs/latest/sessions)
- [Session File Format](https://pi.dev/docs/latest/session-format)
- [Compaction](https://pi.dev/docs/latest/compaction)
- [SDK：Session Management](https://pi.dev/docs/latest/sdk)
