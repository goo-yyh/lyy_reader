# 附录 O：手册版本与更新记录

## v1.0.0 — 2026-07-28

首次完整发布。

基线：

- Pi `0.82.1`
- `@earendil-works/pi-ai` `0.82.1`
- `@earendil-works/pi-agent-core` `0.82.1`
- `@earendil-works/pi-coding-agent` `0.82.1`
- `@earendil-works/pi-tui` `0.82.1`
- 上游 `main` 核实提交：`c820aa26fe0907e053e881a957722693fc094c9c`
- 核实日期：2026-07-28

覆盖内容：

- 安装、Provider、模型、TUI、Session 和 Compaction；
- `pi-ai`、`pi-agent-core`、`pi-coding-agent`、`pi-tui`；
- Prompt Template、Skill、Extension、Custom Tool 与 Pi Package；
- 官方示例和社区生态评价方法；
- Node SDK、Rust RPC 与业务后台 Agent；
- Sandbox、生产 Session、可靠性、评估、部署与排障；
- `pi-server`、SQLite Storage 和 AgentHarness 的演进状态。

## 更新策略

Pi 在 0.x 阶段快速变化。后续更新优先检查：

1. `pi.dev/news/releases` 的 Breaking Changes；
2. 四个核心 Package 的 Changelog；
3. `extensions.md` 与导出 TypeScript 类型；
4. Session Format 与 Compaction；
5. SDK/RPC 命令和事件；
6. Provider、Thinking Level 与默认模型；
7. 社区 Package 的最后发布、依赖 Scope 与权限变化。

## 文档标记

- **官方事实**：可由官方文档、当前源码或类型直接验证。
- **社区经验**：来源于第三方 Package、Issue、Discussion 或实践。
- **本文建议**：面向生产工程的设计建议，不代表 Pi 官方承诺。
- **实验性**：官方明确标注，或位于快速演进、缺少稳定承诺的模块。

## 已知更新敏感点

- Extension 事件与 `ExtensionAPI`；
- AgentHarness 与 Storage 抽象；
- `pi-server`；
- Provider Catalog 与 Thinking Level；
- 社区 Package 排名和维护状态；
- 默认模型和协议兼容配置。

阅读线上最新版时，以对应文件顶部的基线日期为准。
