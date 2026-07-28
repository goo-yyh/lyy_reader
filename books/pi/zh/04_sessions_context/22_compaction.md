# 第 22 章：上下文压缩与分支摘要

Session JSONL 会永久保留历史，但模型每次只能接收有限上下文。Pi 的 compaction 将较旧消息概括为结构化摘要，同时保留最近消息；branch summarization 则在 `/tree` 切换路径时概括被离开的分支。二者都会产生新的 Session 条目，而不是改写或删除旧记录。

## 自动触发

自动压缩条件是：

```text
contextTokens > contextWindow - reserveTokens
```

默认预留 `16384` Token 给下一次模型输出，并尽量保留最近 `20000` Token：

```json
{
  "compaction": {
    "enabled": true,
    "reserveTokens": 16384,
    "keepRecentTokens": 20000
  },
  "branchSummary": {
    "reserveTokens": 16384,
    "skipPrompt": false
  }
}
```

配置可放全局或项目 `settings.json`。`reserveTokens` 太小会让模型没有足够输出空间；`keepRecentTokens` 太大则可能没有空间生成摘要。还可手动执行：

```text
/compact
/compact 重点保留数据库 schema、已修改文件和未解决的测试失败
```

关闭 `"enabled": false` 只停用自动压缩，手动 `/compact` 仍可使用。

## 压缩过程

Pi 从新到旧估算 Token，寻找保留边界，通常只在完整 turn 边界切分。一个 turn 从 user message 开始，包含后续 assistant、工具调用和工具结果，直到下一条 user message。合法切点是 user、assistant、bashExecution 或 custom message，绝不会从孤立 toolResult 开始，以免工具结果失去对应 tool call。

当单个超长 turn 已超过 `keepRecentTokens` 时，Pi 会在 assistant message 处切开，分别总结旧历史和该 turn 的前半段，再合并。最终写入：

```json
{
  "type": "compaction",
  "id": "f6a7b8c9",
  "parentId": "previous",
  "timestamp": "2026-07-28T02:00:00.000Z",
  "summary": "## Goal\n...",
  "firstKeptEntryId": "c3d4e5f6",
  "tokensBefore": 98214
}
```

在 0.82.1 源码中，重建模型上下文时采用“compaction summary + 从 `firstKeptEntryId` 开始的保留条目 + 压缩后新增条目”。旧消息仍在 JSONL 中，只是不再发送给模型。重复压缩会把上一份摘要作为上下文继续累积，并重新覆盖此前幸存但如今过旧的消息。

摘要采用 Goal、Constraints & Preferences、Progress、Key Decisions、Next Steps、Critical Context 等固定结构，并累计记录 read/modified files。为控制摘要请求体，工具结果序列化时单项截断到 2000 字符；因此完整日志中的细节可能不会进入摘要。

## 分支摘要

`/tree` 从旧叶子跳到另一节点时，Pi 找到两条路径的最近公共祖先，只概括旧分支中祖先之后的内容。摘要以 `branch_summary` 条目挂在新导航位置，并带 `fromId` 指向离开的叶子。它的目标是传递“旧路线学到了什么”，不是释放当前上下文窗口。

若项目频繁试验方案，可以开启摘要；若旧分支完全无关或含误导结论，选择不摘要。`branchSummary.skipPrompt: true` 会跳过询问，默认不生成摘要，不等于自动摘要。

## 有损性与恢复

压缩是有损操作，常见损失包括精确错误文本、未写入文件的临时方案、工具输出中被截断的行和模型误总结的决定。稳妥做法：

1. 把稳定事实写入仓库文档、测试和代码，而不是只留在对话；
2. 压缩前用 `/compact` 自定义关注点；
3. 压缩后让 Agent 复述当前目标、已改文件和下一步；
4. 发现遗漏时从原 JSONL、Git diff 或 `/tree` 找回，再作为新消息补入；
5. 不把摘要当审计日志，审计应读取完整 Session 和业务日志。

Extension 可在 `session_before_compact` 取消或提供自定义摘要，在 `session_before_tree` 定制分支摘要。自定义实现必须保留正确 `firstKeptEntryId` 和 `tokensBefore`，并把嵌套模型调用的 usage 写回，才能保持成本统计正确。

## 本章检查清单

- [ ] 理解自动压缩公式和两个默认 Token 参数
- [ ] 知道旧记录未删除，只是不再进入模型上下文
- [ ] 能为手动压缩提供聚焦指令
- [ ] 不依赖摘要保存精确日志和业务审计
- [ ] 理解 branch summary 与 compaction 的目的不同
- [ ] 自定义压缩保留边界与 usage 信息

## 延伸阅读

- [Compaction & Branch Summarization](https://pi.dev/docs/latest/compaction)
- [Session File Format](https://pi.dev/docs/latest/session-format)
- [Settings：Compaction](https://pi.dev/docs/latest/settings)
- [Extensions：session_before_compact](https://pi.dev/docs/latest/extensions)
