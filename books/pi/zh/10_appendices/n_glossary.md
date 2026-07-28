# 附录 N：术语表

| 术语 | 本书中的含义 |
|---|---|
| Agent | 能基于模型输出选择并执行工具、继续推理的运行实体 |
| Agent Harness | 组装模型、工具、上下文、Session、事件和 UI 的宿主 |
| Agent Loop | 模型输出 Tool Call、执行工具、回填结果、继续模型调用的循环 |
| Agent Run | 从一次用户请求开始，直到无更多工具/队列消息的完整运行 |
| Turn | 一次 Assistant 推进及其工具执行边界；具体事件以 API 为准 |
| Model Call | 对 Provider 的一次模型请求 |
| Provider | 模型与认证、目录、Endpoint 的逻辑提供方 |
| API Protocol | `anthropic-messages`、`openai-responses` 等线协议适配 |
| Context | 某次模型调用实际收到的 System Prompt、Message 与 Tool |
| Context File | `AGENTS.md` / `CLAUDE.md` 等项目规则 |
| System Prompt | 定义基础行为、工具与规则的系统级指令 |
| Prompt Cache | Provider 对稳定 Prompt 前缀的缓存 |
| Compaction | 将旧上下文总结为有损 Summary 并保留近期内容 |
| Branch Summary | Tree 导航离开旧分支时生成的摘要 |
| Session | 可恢复的对话、模型变化、工具和分支历史 |
| Session Entry | JSONL Session 中带类型的一条记录 |
| Active Leaf | 当前 Session Tree 的活动位置 |
| Steering | 当前 Assistant Turn 工具执行结束后送入的消息 |
| Follow-up | Agent 完成全部当前工作后送入的消息 |
| Tool | 模型可选择调用的结构化能力 |
| Tool Call | 模型给出的工具名、ID 和参数 |
| Tool Result | 工具执行后回填模型的结构化结果 |
| Extension | 直接执行的 TypeScript 扩展，可增加工具、事件和 UI |
| Skill | 按需加载的专业工作流包，可含脚本、参考和资产 |
| Prompt Template | 可复用、可带参数的 Prompt 文本 |
| Pi Package | 通过 npm/Git 分发 Extension、Skill、Template、Theme 的容器 |
| Custom Provider | Extension 注册的新认证、模型目录或流协议 |
| Project Trust | 是否加载项目级 Pi 资源的输入保护，不是 Sandbox |
| Sandbox | 由容器、VM 或策略系统提供的真实权限边界 |
| SDK Mode | Node 进程内嵌 Pi 能力 |
| RPC Mode | 通过 stdin/stdout JSONL 控制 Pi 子进程 |
| JSON Mode | stdout 只输出 Agent Event 的非交互模式 |
| TUI | Pi 的交互式终端界面 |
| Idempotency | 同一业务请求重复执行仍只产生一次效果 |
| Outbox | 在业务事务内记录待发布事件，再由 Worker 可靠发送 |
| Session Affinity | 同一 Session 被路由到同一 Worker |
| Golden Session | 用于升级回归的人工确认代表性会话 |
| Faux Provider | 测试用的确定性假模型 Provider |
