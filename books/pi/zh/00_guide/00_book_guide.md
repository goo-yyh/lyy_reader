# Pi Agent 完整学习与工程实践手册

![Pi Agent Harness 完整学习与工程实践手册封面](../../images/pi_agent_harness_cover.png)

本书面向希望系统使用 Pi、为 Pi 开发定制能力，或把 Pi 作为 Agent 底座的读者。内容沿两条主线展开：

- **使用主线**：安装 Pi → 配置模型 → 日常交互 → Session 与上下文 → Skills 与 Extensions。
- **开发主线**：理解分层实现 → 使用 SDK/RPC → 开发 Package → 构建业务 Agent → 安全生产化。

## 版本与阅读约定

- 版本基线：Pi `0.82.1`，源码基线为 `earendil-works/pi` 在 2026 年 7 月 28 日的主线实现。
- 当前包名：`@earendil-works/pi-ai`、`@earendil-works/pi-agent-core`、`@earendil-works/pi-coding-agent`、`@earendil-works/pi-tui`。
- 文中的命令和 API 以新仓库、新 npm scope 为准；旧资料映射见[附录 L](../10_appendices/l_migration_mapping.md)。
- Pi 仍在快速演进。生产项目应锁定确切版本、Package 版本和 Git commit，再按变更日志升级。
- “官方事实”来自官方文档或源码；“社区方案”需要自行复核兼容性和权限；“本文建议”是工程取舍，不代表 Pi 的强制规则。

## 推荐阅读路线

| 目标 | 建议路线 |
|---|---|
| 先把 Pi 用起来 | 第 1–7、15–23、40–41、49 章 |
| 开发 Skill、Extension 或 Package | 第 8–14、24–34、46、48 章 |
| 构建自己的 Agent 产品 | 第 8–14、21–23、35–45、47、49 章 |
| Rust 或其他非 Node.js 后端集成 | 第 18、35–39、43–45 章 |
| 做安全评估与生产部署 | 第 6、33、36、40–45 章 |

## 全书目录

### 第零篇：手册导读与版本说明

1. [这本手册解决什么问题](01_manual_scope.md)
2. [版本基线与资料辨伪](02_version_baseline.md)
3. [三条推荐学习路线](03_learning_paths.md)

### 第一篇：认识 Pi 与技术选型

4. [Pi 到底是什么](../01_overview/04_what_is_pi.md)
5. [Pi 内置了什么，没有内置什么](../01_overview/05_built_in_and_not.md)
6. [Pi 的优点、缺点与适用边界](../01_overview/06_tradeoffs.md)
7. [与其他方案的比较](../01_overview/07_comparison.md)

### 第二篇：Pi 的整体架构与底层实现

8. [Pi Monorepo 总览](../02_architecture/08_monorepo.md)
9. [整体分层架构](../02_architecture/09_layered_architecture.md)
10. [`pi-ai` 模型抽象层](../02_architecture/10_pi_ai.md)
11. [`pi-agent-core` Agent 运行时](../02_architecture/11_agent_core.md)
12. [`pi-coding-agent` 完整 Harness](../02_architecture/12_coding_agent.md)
13. [`pi-tui` 终端界面实现](../02_architecture/13_tui.md)
14. [Pi 的多层 Session 概念](../02_architecture/14_session_layers.md)

### 第三篇：安装、配置与日常使用

15. [安装与第一次运行](../03_daily_use/15_installation.md)
16. [模型与 Provider 配置](../03_daily_use/16_models_providers.md)
17. [交互式 TUI 使用](../03_daily_use/17_interactive_tui.md)
18. [四种运行方式与 SDK](../03_daily_use/18_run_modes.md)
19. [目录、配置与优先级](../03_daily_use/19_configuration.md)
20. [项目说明与 System Prompt](../03_daily_use/20_system_prompt.md)

### 第四篇：Session 与上下文工程

21. [JSONL 树状 Session](../04_sessions_context/21_session_tree.md)
22. [上下文压缩与分支摘要](../04_sessions_context/22_compaction.md)
23. [高级上下文工程](../04_sessions_context/23_context_engineering.md)

### 第五篇：Pi 定制体系与插件开发

24. [选择正确的定制机制](../05_customization/24_customization_matrix.md)
25. [Prompt Templates、Themes 与 Keybindings](../05_customization/25_templates_themes_keybindings.md)
26. [Skills 开发](../05_customization/26_skills.md)
27. [Extensions 基础开发](../05_customization/27_extensions_basics.md)
28. [Extensions 事件系统](../05_customization/28_extension_events.md)
29. [自定义工具与业务工具](../05_customization/29_custom_tools.md)
30. [Extension UI 与状态持久化](../05_customization/30_extension_ui_state.md)
31. [Pi Package 开发与发布](../05_customization/31_packages.md)

### 第六篇：官方示例与社区插件生态

32. [官方 Extension 示例导读](../06_ecosystem/32_official_examples.md)
33. [社区 Package 的评价方法](../06_ecosystem/33_package_evaluation.md)
34. [实用社区 Package 分类与核验](../06_ecosystem/34_community_packages.md)

### 第七篇：使用 Pi 构建自己的 Agent

35. [选择哪一层作为 Agent 底座](../07_build_agent/35_choose_layer.md)
36. [Pi 提供什么，你还要实现什么](../07_build_agent/36_responsibility_boundary.md)
37. [使用 SDK 构建 Node.js Agent](../07_build_agent/37_node_sdk.md)
38. [通过 RPC 与 Rust 集成](../07_build_agent/38_rust_rpc.md)
39. [业务后台辅助 Agent 实战](../07_build_agent/39_business_agent.md)

### 第八篇：安全、生产化与部署

40. [Pi 的真实安全边界](../08_production/40_security.md)
41. [Sandbox 与执行环境](../08_production/41_sandbox.md)
42. [生产 Session 与长期记忆](../08_production/42_session_memory.md)
43. [可靠性与业务一致性](../08_production/43_reliability.md)
44. [可观测性、评估与成本](../08_production/44_observability_evals.md)
45. [部署架构](../08_production/45_deployment.md)

### 第九篇：源码学习、实战路线与排障

46. [推荐源码阅读顺序](../09_source_practice/46_source_reading.md)
47. [八个递进实战项目](../09_source_practice/47_projects.md)
48. [开发 Pi 本身](../09_source_practice/48_contributing.md)
49. [常见问题与排障](../09_source_practice/49_troubleshooting.md)

## 附录

- [附录 A：Pi 目录结构速查表](../10_appendices/a_directory_structure.md)
- [附录 B：CLI 参数与 Slash Commands](../10_appendices/b_cli_commands.md)
- [附录 C：`settings.json` 配置项](../10_appendices/c_settings_reference.md)
- [附录 D：环境变量与 Provider 凭据](../10_appendices/d_environment_credentials.md)
- [附录 E：模型、Thinking 与 API Protocol](../10_appendices/e_models_thinking_protocols.md)
- [附录 F：Session Entry 与 Message 类型](../10_appendices/f_session_types.md)
- [附录 G：Agent、Tool 与 Extension 事件](../10_appendices/g_extension_events.md)
- [附录 H：ExtensionAPI 与 ExtensionContext](../10_appendices/h_extension_api.md)
- [附录 I：Skills、Extensions 与 Packages 对照](../10_appendices/i_customization_matrix.md)
- [附录 J：社区插件安装、风险和推荐等级](../10_appendices/j_community_packages.md)
- [附录 K：Pi 与业务系统责任矩阵](../10_appendices/k_responsibility_matrix.md)
- [附录 L：旧名称与迁移表](../10_appendices/l_migration_mapping.md)
- [附录 M：官方资料、源码与社区资料索引](../10_appendices/m_sources_index.md)
- [附录 N：术语表](../10_appendices/n_glossary.md)
- [附录 O：手册版本与更新记录](../10_appendices/o_handbook_changelog.md)

## 实践方式

每章先建立概念和边界，再给出命令、代码或决策表，最后用检查清单自测。涉及写文件、执行 Shell、浏览器、网络请求、业务审批和第三方 Package 时，应先在测试仓库或隔离环境验证；System Prompt 和“权限确认”界面都不能替代真正的操作系统隔离与业务授权。

从零开始时，请先阅读[第 1 章](01_manual_scope.md)；已经在使用 Pi、只想解决具体问题时，可直接从上面的目录进入对应章节。
