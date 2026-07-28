# 第 23 章：高级上下文工程

上下文工程的目标不是“让模型看到所有东西”，而是让每次调用获得完成当前动作所需的最小、可靠、可追溯信息。Pi 已提供 System Prompt、上下文文件、Skill、Session、压缩和 Extension `context` 事件，但如何分层仍由你决定。

## 五层信息模型

建议按稳定性组织：

| 层 | 放什么 | 载入方式 |
|---|---|---|
| System | Agent 身份、极稳定行为 | SYSTEM/APPEND_SYSTEM |
| Project | 命令、边界、代码规范 | AGENTS.md |
| Capability | 特定任务的流程与参考 | Skill 按需读取 |
| Session | 当前目标、对话和工具结果 | JSONL 活动分支 |
| External memory | 用户偏好、业务数据、RAG | 自定义工具/Extension |

把 API 手册和整个数据库 schema 塞进 System Prompt 会增加每轮成本，也会破坏 Provider 前缀缓存。更好的做法是在 AGENTS.md 中说明“何时读哪份文档”，将详细资料放入 Skill `references/`，或通过检索工具按问题返回小片段。

## Progressive Disclosure

Skill 启动时只把 name、description 和路径索引加入系统提示；模型匹配任务后再用 `read` 加载完整 `SKILL.md`。这要求 description 写清“做什么、何时用”，而不是泛泛的“辅助开发”。重要任务可显式输入 `/skill:name`，避免模型没有主动加载。

工具同样应返回足够但有限的信息。Pi 内置工具按 50KB 或 2000 行截断；自定义工具也应使用 `truncateHead`/`truncateTail`，告知完整结果保存位置。数据库工具优先返回结构化聚合和分页游标，不要一次返回十万行。

## 保持缓存稳定

支持 prompt cache 的 Provider 通常要求长前缀稳定。以下变化可能让缓存失效：

- 每轮重写 System Prompt；
- 动态启停带 `promptSnippet`/`promptGuidelines` 的工具；
- 将时间、随机数、完整检索结果放到提示前部；
- 无必要地切换 Provider 或模型。

稳定规则留在前缀，易变数据作为靠后的 user/custom message 或工具结果。Extension 若实现懒加载工具，尽量依赖工具自身 description，而不要频繁改变系统提示中的活动工具说明。

## 用 Extension 精确裁剪

`context` 事件在每次 LLM 调用前收到消息深拷贝，可以非破坏性过滤：

```typescript
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
  pi.on("context", async (event) => {
    const messages = event.messages.filter((message) => {
      if (message.role !== "custom") return true;
      return message.customType !== "expired-rag-context";
    });
    return { messages };
  });
}
```

这不会改写 Session，只改变本次请求。过滤 toolResult 时必须保留 tool call/result 协议完整性；粗暴删除一半工具链可能使 Provider 拒绝请求。长期应通过分页、截断和压缩解决，而不是每轮运行复杂过滤器。

## RAG、记忆与 Session 的边界

Session 适合记录“这次任务发生了什么”，不适合作为跨用户知识库。长期记忆应单独存储，并至少包含 tenant/user、来源、时间、置信度和删除策略。调用前先按身份授权，再检索少量内容，以 custom message 或工具结果注入。不要让模型直接决定任意用户记忆的读写范围。

业务 RAG 也应遵循：

1. 查询先经过租户与权限过滤；
2. 返回文档 ID、来源和片段，而非只返回模型生成结论；
3. 控制 top-k、单片段长度和总 Token；
4. 对过期数据设置有效期；
5. 写记忆时区分用户明确事实、模型推断和临时 Session 状态。

## 模型差异与验证

不同模型的上下文窗口、工具可靠性、thinking 表达和缓存规则不同。配置 `models.json` 时准确填写 `contextWindow`，并为长任务设置可承受的 `reserveTokens`。更换模型后应验证它能否理解当前压缩摘要、是否支持所有工具 Schema、图像输入和目标 thinking level。

衡量上下文策略不只看“有没有溢出”，还应记录每 Turn 输入 Token、cacheRead/cacheWrite、压缩次数、工具成功率以及压缩前后任务回归结果。将关键任务做成 Golden Session 或固定测试，才能发现提示精简是否损失了正确性。

## 本章检查清单

- [ ] 稳定规则、按需能力、会话历史和长期记忆已分层
- [ ] Skill description 足以触发渐进加载
- [ ] 工具结果有分页/截断并保留来源
- [ ] 动态上下文不会频繁破坏缓存前缀
- [ ] RAG 和记忆查询先做用户/租户授权
- [ ] `context` 过滤保持工具消息协议完整

## 延伸阅读

- [Skills](https://pi.dev/docs/latest/skills)
- [Compaction](https://pi.dev/docs/latest/compaction)
- [Extensions：context event](https://pi.dev/docs/latest/extensions)
- [Custom Tools：Output Truncation](https://pi.dev/docs/latest/extensions)
