# 第 33 章：社区 Package 的评价方法

> 适用基线：Pi 0.82.1；核实日期：2026-07-28。

[Pi Package Catalog](https://pi.dev/packages) 是发现入口，不是安全商店。目录会展示 npm 信息、README、月下载量和更新日期，同时明确提醒 Package 能执行代码、影响 Agent 行为，安装前应审查源码。下载量高只能说明曝光或依赖关系，不能证明兼容、正确或安全。

## 证据优先级

对一个候选包至少做四方交叉检查：

1. **Pi Catalog**：确认准确安装 spec、资源类型和公开说明；
2. **npm Registry**：确认当前版本、发布日期、发布者、许可证、`pi` manifest、依赖和脚本；
3. **源码仓库**：确认 npm 链接到真实仓库，查看 Release、Commit、Issue、测试与实现；
4. **隔离实测**：在 Pi 0.82.1、无敏感凭据和可丢弃项目中运行典型流程。

README 是作者声明，源代码与实际 tarball 才是实现证据。GitHub 活跃但 npm 很久未发版，或 npm 新版本找不到对应 Tag，都应视为供应链异常信号。

## 六个评价维度

| 维度 | 应检查的证据 | 常见警报 |
|---|---|---|
| 身份与来源 | npm owner、repository、Tag、License | 仓库缺失、名称仿冒、Tag 对不上 |
| 兼容性 | `peerDependencies`、新 scope、最低 Pi/Node、CI | 仍依赖 `@mariozechner/*`、只写 `"*"` 且无测试 |
| 功能边界 | 注册的工具、事件、命令、资源 | README 说“只读”，源码却注册 Bash/写工具 |
| 权限与数据 | 文件、网络、进程、Cookie、凭据、遥测 | 默认上传 Session、执行 `latest`、读取整个主目录 |
| 运维质量 | 取消、超时、错误、状态恢复、卸载 | 后台进程不清理、Compaction/Fork 后状态丢失 |
| 维护与许可 | Release、Issue、测试、许可证 | 只看最近更新时间；忽略限制性许可证 |

兼容新 npm scope 是必要证据但不是充分条件。`peerDependencies: "*"` 只能说明允许安装，不能证明作者已测试 0.82.1；没有 peer 声明时，应检查发布 tarball 的 import，并把结论标为“源码兼容，缺少 semver 保证”。

## 可复现的审查流程

先固定候选版本，读取元数据：

```bash
npm view pi-web-access@0.14.0 \
  version time repository peerDependencies dependencies scripts license
npm view pi-web-access@0.14.0 pi
npm pack pi-web-access@0.14.0 --dry-run
```

随后下载 tarball，在临时目录检查：

- `package.json` 的 `pi.extensions/skills/prompts/themes`；
- `preinstall/install/postinstall` 与原生二进制；
- `child_process`、Shell、网络请求和动态 `npx`；
- `homedir()`、`.ssh`、云凭据、浏览器 Profile、Pi Session；
- 遥测端点、默认开启状态和脱敏；
- Tool Schema、路径规范化、AbortSignal、超时与输出上限。

锁定版本后再隔离试运行：

```bash
pi --no-extensions -e npm:pi-web-access@0.14.0
```

`-e` 适合试单个 Extension；一个 Package 若还包含 Skill、Prompt 或 Theme，应在独立的 Agent 目录/容器中正式安装，检查 `pi config` 和资源清单。测试账号只给最小权限，工作区使用副本，网络采用允许列表。

## 风险分级，而不是总分

不要把“功能 9 分、安全 3 分”平均成 6 分。先按执行面设准入条件：

| 级别 | 典型能力 | 最低措施 |
|---|---|---|
| A：纯展示/交互 | Theme、Renderer、问卷 | 检查 Prompt 注入与 UI 冲突 |
| B：本地只读 | LSP、搜索、Session 索引 | 限定路径、检查隐私与子进程 |
| C：文件/网络写入 | 格式化、Web、MCP、浏览器 | 独立账号、允许列表、操作确认 |
| D：后台/沙箱/多 Agent | 定时任务、子进程、权限代理 | OS 隔离、预算、审计、故障恢复 |

若某包无法满足该级最低措施，就应“暂缓”，而不是用其他优点抵消。Permission Extension 只能作为策略层；只有可验证的 OS 机制才算隔离边界。

## 处理重叠与组合

每一种职责优先只装一个实现：

- `pi-subagents` 与 `@tintinweb/pi-subagents` 二选一；
- `pi-lens` 与轻量 LSP Extension 按需要二选一；
- Todo、Ask User、Plan Mode 可能重复注册命令和 UI；
- Memory 与上下文压缩包可能同时改写 Session/Compaction。

从空配置开始逐个安装，每加一个都跑固定任务；冲突时以二分法禁用。记录 Package 版本、Pi 版本、Node 版本、配置和准入结论，不能依赖“我机器上似乎能用”。

## 升级与退出

生产设置使用 `npm:包名@精确版本` 或 Git Commit。固定版本不会被普通扩展更新自动漂移；升级前比较 tarball、依赖、权限和迁移说明。保留上一版本与配置备份，并验证卸载后是否遗留后台进程、数据库、凭据或 Hook。

建议每月或每次 Pi 升级时复核：仓库是否归档、最新版本、peer 范围、安全公告、遥测策略、许可证和已知 Issue。结论必须写“核实日期”，避免永久推荐。

## 本章检查清单

- [ ] Catalog、npm、仓库和隔离实测已交叉验证。
- [ ] 安装 spec 固定到精确版本。
- [ ] 已审查 manifest、生命周期脚本、网络、文件、进程和遥测。
- [ ] 新 scope/peer 范围与 Pi 0.82.1 的兼容证据明确。
- [ ] 同类 Extension 只选择一个，并做组合回归。
- [ ] 有升级、回滚、卸载和定期复核记录。

## 延伸阅读

- [Pi Package Catalog](https://pi.dev/packages)
- [Pi Packages 文档](https://pi.dev/docs/latest/packages)
- [Extensions 安全提示](https://pi.dev/docs/latest/extensions)
- [Pi 安全边界](https://pi.dev/docs/latest/security)
