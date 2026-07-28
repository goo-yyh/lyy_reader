# 附录 J：社区插件安装、风险和推荐等级

> 快照日期：2026-07-28；Pi 基线：`0.82.1`。Package 变化很快，表中的版本用于复现本书核验结果，不代表长期推荐。安装前仍需阅读当前源码、发布内容和变更日志。

## 等级说明

| 等级 | 含义 |
|---|---|
| 推荐试用 | 用途明确、当前兼容证据较充分；仍应在隔离配置或测试项目验证 |
| 按需启用 | 能力实用，但权限、外部服务、成本或运行复杂度明显增加 |
| 谨慎评估 | 兼容证据、供应链、许可证、打包方式或审计链存在额外问题 |

任何等级都不是安全背书。Extension 在宿主进程中运行时通常拥有当前用户的文件、进程、网络和环境变量权限。

## 已核验 Package

| 类别 | Package 与固定版本命令 | 主要用途 | 关键风险 | 等级 |
|---|---|---|---|---|
| Web | `pi install npm:pi-web-access@0.14.0` | 搜索、网页/PDF 提取、仓库克隆、视频理解 | 外部搜索服务、Cookie、本地文件与网络访问面较大 | 按需启用 |
| 浏览器 | `pi install npm:pi-agent-browser-native@0.2.72` | 真实浏览器操作、截图、持久 Profile | 可代表用户操作已登录网站；Profile、Cookie、截图敏感 | 按需启用 |
| MCP | `pi install npm:pi-mcp-adapter@2.15.0` | 延迟发现并调用 stdio/HTTP MCP 工具 | MCP Server 可执行本地命令、继承环境并持有业务凭据 | 按需启用 |
| Subagent | `pi install npm:pi-subagents@0.37.1` | 预置角色、链式/并行任务、后台运行 | 增加费用、并发写冲突和落盘状态 | 按需启用 |
| Subagent | `pi install npm:@tintinweb/pi-subagents@0.14.3` | 后台 Agent、Fleet UI、恢复、定时任务、Worktree | 长期后台执行、自动提交、Transcript 与 Memory 扩大风险面 | 按需启用 |
| 代码质量 | `pi install npm:pi-lens@3.8.72` | LSP、lint、format、类型与结构分析 | 启动多种本地程序；autofix 可能写文件；工具面较大 | 按需启用 |
| LSP | `pi install npm:@narumitw/pi-lsp@0.32.0` | 轻量跨语言诊断与 Code Action | 语言服务器扫描 Workspace，Fix 可能写文件；未声明 Pi peer | 推荐试用 |
| 规划审阅 | `pi install npm:@plannotator/pi-extension@0.25.0` | 浏览器中审阅计划、批注和 Diff | Plan Mode 不是沙箱；浏览器 UI 会展示计划或代码内容 | 按需启用 |
| 用户询问 | `pi install npm:@juicesharp/rpiv-ask-user-question@2.1.0` | 结构化问题、选项和确认交互 | 风险相对低；非交互模式不可用，可能与其他 UI 扩展冲突 | 推荐试用 |
| Memory | `pi install npm:pi-hermes-memory@0.9.1` | Markdown/SQLite 记忆、Session 搜索、纠错学习 | 长期索引历史和项目事实；Secret Scanner 不是绝对防线 | 按需启用 |
| 安全/编排 | `pi install npm:pi-landstrip@0.17.43` | 沙箱感知 Bash、权限策略和进程级 Subagent | 不支持的平台可能退化；宿主凭据和已加载插件仍可能越界 | 按需启用 |
| 可观测性 | `pi install npm:@braintrust/pi-extension@0.10.0` | Session、Turn、模型、Tool 和压缩 Trace | Trace 可能含源码、命令、路径和业务数据并上传外部服务 | 按需启用 |

两个 Subagent 实现、`pi-lens` 与 `pi-lsp` 通常分别二选一。先定义需要解决的问题，再增加 Package；不要一次安装整套“推荐组合”后才排查冲突。

## 需要额外谨慎的候选

| Package | 核验结果 | 建议 |
|---|---|---|
| `pi-memory@0.4.0` | 仍只声明旧 `@mariozechner/*` peer | 不作为 Pi 0.82.1 主推荐，等待明确迁移或自行做兼容测试 |
| `context-mode@1.0.169` | 有 Pi Adapter，但未声明 Pi core peer；带 SQLite/postinstall，许可证为 Elastic-2.0 | 只作为高级上下文实验方案 |
| `@hypabolic/pi-hypa@0.1.11` | 已使用新 scope，但安装时创建 shim、选择平台二进制，许可证为 FSL-1.1-ALv2 | 审计安装脚本、二进制来源和许可后再使用 |
| `@gotgenes/pi-permission-system@24.0.0` | 兼容新 scope，属于 Harness 级策略拦截 | 可作轻量权限层，但不能称为 OS 沙箱 |
| `@raindrop-ai/pi-agent@0.1.0` | 可安装且已用新 scope；npm 元数据缺源码仓库，仅有厂商文档 | 审计链较弱，不作为默认可观测性方案 |

## 安装前后的最小流程

```bash
# 1. 在测试项目锁定确切版本
pi install -l npm:@juicesharp/rpiv-ask-user-question@2.1.0

# 2. 核对实际资源与配置
pi list
pi config

# 3. 出现冲突时先从最小配置启动，再逐个恢复
pi --no-extensions --no-skills --no-prompt-templates --no-themes

# 4. 不再需要时按 Package identity 移除
pi remove -l npm:@juicesharp/rpiv-ask-user-question
```

审计至少覆盖：

- npm tarball、`package.json`、lockfile、install/postinstall 脚本；
- Pi core peer 是否为 `@earendil-works/*`，版本范围是否覆盖当前 Pi；
- Extension 注册的工具、命令、事件和 Provider；
- Shell、网络、浏览器、文件、Session、环境变量和凭据访问；
- 是否上传 Prompt、Thinking、源码、Tool Result、Trace 或记忆；
- 无 UI、RPC、Print、分支、压缩、`/reload` 和异常退出时的行为；
- 版本固定、数据迁移、卸载和回滚方案。

## 资料入口

- [Pi Package Catalog](https://pi.dev/packages)
- [Pi Packages 文档](https://pi.dev/docs/latest/packages)
- [第 33 章：社区扩展的评价方法](../06_ecosystem/33_package_evaluation.md)
- [第 34 章：实用社区扩展分类与评测](../06_ecosystem/34_community_packages.md)
