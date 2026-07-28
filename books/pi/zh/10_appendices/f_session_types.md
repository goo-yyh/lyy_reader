# 附录 F：Session Entry 与 Message 类型

## Message

| Role | 来源 | 是否进入模型上下文 |
|---|---|---:|
| `user` | 用户输入 | 是 |
| `assistant` | 模型输出，含 Text/Thinking/ToolCall | 是 |
| `toolResult` | 工具结果 | 是 |
| `bashExecution` | 用户 `!` / `!!` | 视 `excludeFromContext` |
| `custom` | Extension 注入消息 | 是 |
| `branchSummary` | 离开分支的摘要 | 是 |
| `compactionSummary` | 旧上下文摘要 | 是 |

常见 Content Block：

```typescript
type Content =
  | { type: "text"; text: string }
  | { type: "image"; data: string; mimeType: string }
  | { type: "thinking"; thinking: string }
  | {
      type: "toolCall";
      id: string;
      name: string;
      arguments: Record<string, unknown>;
    };
```

## JSONL Entry

除 Header 外都有：

```typescript
interface SessionEntryBase {
  type: string;
  id: string;
  parentId: string | null;
  timestamp: string;
}
```

| `type` | 用途 | 参与上下文 |
|---|---|---:|
| `session` | 第一行 Header、版本、ID、cwd | 否 |
| `message` | 保存 AgentMessage | 取决于 Message |
| `model_change` | 模型切换 | 用于恢复状态 |
| `thinking_level_change` | Thinking 切换 | 用于恢复状态 |
| `compaction` | 摘要、Token、保留尾部 | 是 |
| `branch_summary` | 离开分支摘要 | 是 |
| `custom` | Extension 持久状态 | 否 |
| `custom_message` | Extension 注入上下文 | 是 |
| `label` | Bookmark | 否 |
| `session_info` | Session 名称 | 否 |

## 版本

- v1：线性历史，加载时迁移；
- v2：`id/parentId` 树；
- v3：Extension `hookMessage` Role 改为 `custom`。

## Compaction 兼容字段

较新 Harness 生成的 Compaction 可带 `retainedTail`，作为自包含 Checkpoint；旧格式使用 `firstKeptEntryId` 指向保留区间。解析器需要同时兼容。

## Tree 恢复算法

1. 从 Active Leaf 沿 `parentId` 回到根。
2. 找到路径上生效的 Compaction。
3. 将 Summary 转成 `compactionSummary`。
4. 使用 `retainedTail`，或旧格式的 `firstKeptEntryId` 范围。
5. 添加 Compaction 后的新 Entry。
6. 从完整路径恢复 Model 和 Thinking。
7. 忽略不参与上下文的 `custom`、`label` 等 Entry。

## 延伸阅读

- [Session File Format](https://pi.dev/docs/latest/session-format)
- [Sessions](https://pi.dev/docs/latest/sessions)
