# 第 7 章：与其他方案的比较

“Coding Agent 产品”和“Agent 开发框架”解决的问题不同。Pi 恰好横跨两边：`pi` CLI 是可直接使用的 Coding Agent Harness，底层包和 SDK 又能嵌入应用。选型时应先确定你要的是成品体验、可修改 Harness，还是业务 Agent 编排框架。

## 与终端 Coding Agent 比较

| 方案 | 主要定位 | 相比 Pi 的典型差异 |
| --- | --- | --- |
| Pi | 最小、可自扩展的终端 Coding Harness；同时提供分层包、SDK 与 RPC | TypeScript Extension 深度高；默认不内置 MCP、Sub-agent、Plan 与权限弹窗 |
| Claude Code | Anthropic 的 Agentic Coding 产品，覆盖终端、IDE、桌面与 Web | 官方提供权限模式、MCP、Hooks、Skills、Subagents/Agent Teams 等整套产品能力；更开箱即用，工作流由产品定义得更多 |
| Codex CLI | OpenAI 的开源本地 Coding Agent，核心用 Rust 实现，并与 IDE、桌面和云端 Codex 生态衔接 | 强调沙箱与审批策略，适合 OpenAI/Codex 工作流；扩展与底层嵌入模型不同于 Pi 的 TS Harness |
| OpenCode | 开源 Coding Agent，提供终端、桌面和 IDE 入口 | 内置权限配置、Primary Agent/Subagent、MCP 与插件体系；适合希望直接采用这些约定的用户 |

> **官方事实**：Claude Code 当前文档明确覆盖 MCP、Skills、Hooks 和多 Agent；Codex CLI 仓库采用 Apache-2.0，提供本地 Agent；OpenCode 文档提供 Permission、Agents/Subagents、Tools/MCP 与 Plugins。表格描述的是 2026-07-28 的公开能力，不保证以后不变化。

对个人终端使用，决策重点不是“谁会编辑文件”，而是：

- 是否接受产品默认的权限和规划方式；
- 是否需要自由替换事件、压缩、工具和 UI；
- 是否依赖某个厂商的订阅、模型或云端协同；
- 是否需要把同一个 Harness 嵌入自己的程序；
- 团队是否愿意维护扩展和沙箱。

如果你只追求稳定成品体验，Claude Code、Codex 或 OpenCode 可能更省时间；如果你把 Harness 本身当作要设计的产品，Pi 的分层与 Extension 更直接。

## 与 Agent 开发框架比较

| 方案 | 抽象重点 | 更适合 |
| --- | --- | --- |
| Pi SDK / `pi-agent-core` | 模型—工具循环、流式事件、Coding Session 与可定制 Harness | 代码 Agent、自定义终端/桌面界面、Node sidecar、非 Node RPC |
| OpenAI Agents SDK | Agent、Tools、Handoffs、Guardrails、Sessions、Tracing 与 Human-in-the-loop | 面向 OpenAI 生态的业务 Agent 与多 Agent 编排 |
| Vercel AI SDK | TypeScript AI 应用的 Provider 抽象、流式数据、工具和前端 UI 集成 | Next.js/React 等 Web AI 产品，不要求现成 Coding Harness |
| LangGraph | 图/状态驱动、持久化与 durable execution 的低层编排 Runtime | 长流程、显式状态机、可恢复和 Human-in-the-loop 工作流 |
| Mastra | TypeScript 的 Agents、Workflows、RAG、Memory、Evals 与 Observability | 希望一套应用框架覆盖业务 Agent 生命周期的团队 |

这些框架不是 Pi 的简单替代品。例如，用 Vercel AI SDK 做聊天 UI 很自然，但它不会自动给你 Pi 的本地树状 Session 与终端资源系统；用 LangGraph 表达审批状态机更明确，但你要自己组合 coding tools 和 UI。反过来，Pi 能快速提供 Coding Harness，却不会自动拥有 LangGraph 式业务状态图或 Agents SDK 的完整编排约定。

## 一张选择决策图

```mermaid
flowchart TD
    A{"主要目标"} -->|直接写代码| B{"是否要深改 Harness"}
    A -->|构建业务 Agent| C{"流程是否显式、长久运行"}
    B -->|是| D["Pi"]
    B -->|否| E["Claude Code / Codex / OpenCode"]
    C -->|是| F["LangGraph / Mastra / Agents SDK"]
    C -->|否，偏 Coding Agent| G["Pi SDK 或 RPC"]
```

## 针对 Rust + React 后台的判断

你的后台辅助 Agent 同时包含两类任务：

- “查询最近一个月销售额”适合模型选择只读工具，再将结构化数据交给 React 图表。
- “审批工单”本质上是有严格状态转移的业务流程，模型只能协助选择与解释，权限、确认、事务和审计必须由 Rust 服务控制。

因此并不一定要二选一。可以用 Pi 负责对话、工具选择和 Session；Rust 负责确定性业务状态机；复杂、长时间的跨系统工作流再考虑 LangGraph、Mastra 或自建队列编排。不要为了统一技术栈，把数据库一致性塞进 Agent Loop。

> **本文建议**：先以 Pi RPC/SDK 做一个垂直原型，同时保留工具 API 与 Harness 无关。若以后更换 Claude Code SDK、OpenAI Agents SDK 或其他编排层，业务权限和事务代码无需重写。

> **社区经验**：对模型驱动系统，真正昂贵的迁移通常不是换模型，而是工具契约、Session 格式和业务状态与某个 Harness 过度耦合。把工具请求/响应 Schema、身份上下文和审计事件独立版本化，可以显著降低锁定。

## 本章检查清单

- [ ] 已先区分成品 Coding Agent 与 Agent 开发框架。
- [ ] 能解释 Pi 相对 Claude Code、Codex 与 OpenCode 的核心差异。
- [ ] 能解释 Pi 与 Agents SDK、Vercel AI SDK、LangGraph、Mastra关注点不同。
- [ ] Rust 业务事务不会由模型自由决定。
- [ ] 工具契约已设计为可脱离某个 Harness 单独测试。

## 延伸阅读

- [Claude Code Overview](https://code.claude.com/docs/en/overview)
- [OpenAI Codex CLI](https://github.com/openai/codex)
- [OpenCode Documentation](https://opencode.ai/docs/)
- [OpenAI Agents SDK for TypeScript](https://openai.github.io/openai-agents-js/)
- [Vercel AI SDK](https://ai-sdk.dev/docs/introduction)
- [LangGraph Overview](https://docs.langchain.com/oss/javascript/langgraph/overview)
- [Mastra Documentation](https://mastra.ai/docs)
