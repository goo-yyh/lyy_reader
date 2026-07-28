# 第 2 章：版本基线与资料辨伪

Pi 的旧资料很多，而且旧命名仍会出现在博客、Extension 依赖、Session 分享乃至源码注释中。开始学习前，先建立一条可靠的版本线，比机械替换包名更重要。

## 2026 年的迁移

> **官方事实**：Pi 于 2026 年 5 月 7 日迁入 Earendil Works。`0.73.1` 是旧 npm scope 的最后一个版本，`0.74.0` 是 `@earendil-works` scope 下的第一个版本。仓库从 `badlogic/pi-mono` 迁到 `earendil-works/pi`，但 CLI 命令仍是 `pi`，已有配置与 Session 的默认位置不因此改变。

常见名称对照如下：

| 旧名称 | 当前名称 |
| --- | --- |
| `badlogic/pi-mono` | `earendil-works/pi` |
| `@mariozechner/pi-coding-agent` | `@earendil-works/pi-coding-agent` |
| `@mariozechner/pi-agent-core` | `@earendil-works/pi-agent-core` |
| `@mariozechner/pi-ai` | `@earendil-works/pi-ai` |
| `@mariozechner/pi-tui` | `@earendil-works/pi-tui` |
| `@mariozechner/pi-web-ui` | `@earendil-works/pi-web-ui` |

旧包没有被删除，而是被标记为 deprecated 并指向新包；官方迁移说明还提到，加载器会在一段时间内帮助旧 Extension 解析新位置。这是兼容措施，不应成为新项目继续依赖旧 scope 的理由。

如果全局安装非常旧，官方建议执行 `pi update`。低于 `0.73.1` 的旧安装可能先只能更新到 `0.73.1`，然后需要再次执行更新才能跨到新 scope。全新安装直接使用：

```bash
npm install -g --ignore-scripts @earendil-works/pi-coding-agent
pi --version
```

## 如何判断一篇教程是否过时

先看它是否出现下列信号：

1. 安装命令仍使用 `@mariozechner/pi-coding-agent`。
2. GitHub 链接固定到 `badlogic/pi-mono`，却没有注明历史版本。
3. 示例导入了当前包不再导出的类型，或跳过了 `Models`/Provider 的现行初始化方式。
4. 把官方示例 Extension 描述成默认内置功能。
5. 声称 Project Trust 可以限制 `bash`、文件或网络访问。
6. 只引用包名或函数名，没有给出版本、tag 或 commit。

> **本文建议**：阅读旧文章时不要全局搜索替换 scope。先在当前版本的 `packages/*/README.md` 和导出入口中确认 API，再迁移代码。名称兼容不代表行为兼容。

## 证据优先级

本书采用以下核对顺序：

| 优先级 | 资料 | 适合确认 |
| --- | --- | --- |
| 1 | 当前 tag/commit 的源码与测试 | 类型、事件顺序、默认值、边界条件 |
| 2 | 同版本 `packages/*/README.md` 与仓库 docs | 公共 API、配置与推荐用法 |
| 3 | `pi.dev/docs/latest` | 当前安装、功能说明和入口导航 |
| 4 | 官方新闻与迁移公告 | 组织、命名和版本历史 |
| 5 | Package Catalog、社区仓库与文章 | 使用经验、第三方生态和替代方案 |

`latest` 适合学习当前版本，但不适合为生产系统提供可复现证据。生产项目应锁定 npm 精确版本，并把文档链接补充为对应 Git tag 的 GitHub 链接。例如排查 `0.82.1` 行为时，应比较本地 `package.json`、lockfile 与该版本源码，而不是只看之后更新过的 `latest` 页面。

## 为项目建立版本证据

> **本文建议**：在使用 Pi 的业务仓库中维护一份简短的兼容记录，至少写明 CLI 版本、四个核心包版本、Node.js 版本、关键 Extension 的精确来源，以及验证日期。npm 依赖使用 lockfile；Git Package 固定 tag 或 commit；部署镜像保存构建时的 `pi --version` 输出。

升级时先阅读当前版本到目标版本之间的 Changelog，再在隔离分支依次验证并保存结果：Provider 登录和模型解析、一次无工具回复、一次 Tool Call、Session 恢复、Compaction、Extension 事件、RPC 分帧。不要同时升级 Pi、模型、第三方扩展和业务工具，否则回归后很难确定是哪一层改变。

如果官方文档与已锁定源码冲突，应以运行版本的类型、测试和实际行为为准，并把差异记录下来。文档错误可以反馈上游，但生产系统不能等待 `latest` 页面替你恢复可复现性。

> **社区经验**：Pi 更新快，Extension 最容易在事件类型、导出路径和 Session 生命周期处发生兼容问题。把第三方扩展先放到隔离仓库，用 `pi -e` 临时运行，再决定是否写入全局或项目配置。

## 本章检查清单

- [ ] 知道旧仓库、新仓库和两个 npm scope 的对应关系。
- [ ] 记得 `0.73.1` 与 `0.74.0` 的迁移边界。
- [ ] 新项目只使用 `@earendil-works/*`。
- [ ] 能按源码、同版本文档、latest、社区资料的顺序核实事实。
- [ ] 生产依赖已锁定精确版本，而不是无约束跟随 `latest`。

## 延伸阅读

- [Pi 迁移公告：Pi Has a New Home at Earendil](https://pi.dev/news/2026/5/7/pi-has-a-new-home)
- [Pi 0.82.1 源码仓库](https://github.com/earendil-works/pi)
- [npm：pi-coding-agent](https://www.npmjs.com/package/@earendil-works/pi-coding-agent)
- [Pi 开发说明](https://pi.dev/docs/latest/development)
