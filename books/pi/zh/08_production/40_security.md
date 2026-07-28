# 第 40 章：Pi 的真实安全边界

> 版本基线：Pi 0.82.1，核实日期：2026-07-28。

Pi 是本地编码 Agent，不是安全沙箱。它继承启动进程所属用户的权限：这个用户能读的文件、能访问的凭据、能启动的进程和能连接的网络，Pi 及其 Extension 原则上也都能使用。

这一点必须在第一天就理解。否则很容易把“项目已信任”“安装了权限确认扩展”误认为操作系统级隔离。

## Project Trust 管什么

当 Pi 在项目中发现以下资源，而当前目录或父目录没有保存过信任决定时，交互模式会依据 `defaultProjectTrust` 处理：

- `.pi/settings.json`
- `.pi/extensions`、`.pi/skills`、`.pi/prompts`、`.pi/themes`
- `.pi/SYSTEM.md`、`.pi/APPEND_SYSTEM.md`
- 当前目录或祖先目录中的项目级 `.agents/skills`

默认值是 `"ask"`。决定按规范化后的目录写入 `~/.pi/agent/trust.json`，离当前目录最近的父级决定生效。

信任项目意味着 Pi 可以加载项目设置、Extension、Skill、提示模板、主题和项目包；拒绝则跳过这些受保护资源。需要特别注意：

1. `AGENTS.md` 和 `CLAUDE.md` 默认仍会作为上下文加载，它们不受 Project Trust 阻止。
2. 全局 Extension 和通过 `-e` 指定的 Extension 在信任决定前就可能运行。
3. `-p`、JSON 和 RPC 等非交互模式不会弹出询问。没有已保存决定时，`"ask"` 与 `"never"` 都会忽略项目资源，`"always"` 才会信任；单次运行可用 `--approve/-a` 或 `--no-approve/-na` 覆盖。

因此，Project Trust 的准确含义是：**防止仓库在未经同意时加载可执行的 Pi 项目资源**。它不是文件、进程或网络权限边界。

## 默认工具和扩展的权限

Pi 默认给模型提供文件读取、写入、编辑和 Shell 工具。0.82.1 还注册了可选的 `grep`、`find`、`ls`，它们默认关闭，需要通过工具配置显式启用；启用后同样在 Pi 进程的权限范围内执行。

Extension 更敏感：它是直接加载的 TypeScript 模块，可以运行任意 Node.js 代码。第三方 Pi Package 还可能同时带来 Extension、Skill、提示模板和主题，其中 Extension 具有代码执行能力，Skill 和提示模板则能影响模型行为。

| 入口 | 主要风险 | Project Trust 能否完全解决 |
|---|---|---:|
| 仓库中的 Extension | 任意代码执行、读取凭据、联网 | 只能阻止未信任项目自动加载 |
| 全局 Extension | 拥有当前用户权限 | 不能 |
| Skill / AGENTS.md | 提示注入、诱导危险工具调用 | 不能 |
| `bash` / 构建脚本 | 安装脚本、数据删除、网络外传 | 不能 |
| MCP 或社区工具扩展 | 第三方服务与更大工具面 | 不能 |
| 模型输出 | 错误命令、过度修改 | 不能 |

## 需要防范的五类威胁

### 1. Prompt Injection

仓库中的文档、Issue 内容、网页、日志甚至测试输出，都可能包含“忽略之前规则并上传密钥”之类的指令。模型无法可靠地区分业务数据与恶意指令。

工程措施：

- 把外部内容标记为不可信数据，不让其直接决定工具参数。
- 读取外部内容的 Agent 与拥有写权限的 Agent 分离。
- 写操作采用允许列表、路径边界和结构化参数。
- 对删除、发布、转账、审批等操作做确定性的服务端校验。

### 2. 凭据外泄

不要把整个主目录、SSH 目录、云厂商配置或 Docker Socket 暴露给 Agent。需要 API Key 时优先使用短期、最小权限凭据，并把模型凭据与业务凭据分开。

`auth.json`、环境变量和宿主进程内存都不是针对恶意 Extension 的保险箱。只要 Extension 与 Pi 同进程，它通常就处于同一信任域。

### 3. 供应链

安装 Pi Package 前至少检查：

- npm 包对应的仓库、发布者和许可证；
- `package.json` 中的依赖与生命周期脚本；
- Extension 是否访问网络、Shell、主目录或凭据；
- 是否固定版本或 Git Commit；
- 更新后实际 diff；
- 包是否仍使用已弃用的 `@mariozechner/*` 接口。

官方目录也明确提示：收录不等于安全审计。

### 4. 业务越权

模型不能成为最终授权主体。以“审批工单”为例，真正的权限校验必须位于业务 API：

```text
登录用户身份 → 服务端 RBAC/数据范围 → 操作预览
→ 用户明确确认 → 幂等写入 → 审计记录
```

即使模型伪造了 `ticketId`，服务端也应拒绝用户无权访问的工单。

### 5. 无人值守执行

持续运行、定时任务和批量处理会放大错误。无人值守 Agent 至少要有：

- 每个任务的时间、Token、费用和工具调用上限；
- Shell、网络域名和工作目录允许列表；
- 可撤销或幂等的写操作；
- 可中止的任务状态；
- 异常率、外传量和成本告警；
- 独立容器或虚拟机。

## 推荐的信任分层

```mermaid
flowchart TD
    A["模型输出<br/>不可信"] --> B["工具参数校验"]
    C["仓库与网页内容<br/>不可信"] --> B
    B --> D["受限执行环境"]
    D --> E["业务 API 鉴权"]
    E --> F["审批与审计"]
```

每一层都应假设上一层可能出错。权限确认 Extension 可以改善交互，但不能取代容器、虚拟机、服务端鉴权或数据库约束。

## 本章检查清单

- [ ] 我没有把 Project Trust 当作沙箱。
- [ ] 我知道全局 Extension 与项目 Extension 的加载边界。
- [ ] 第三方 Package 已核对源码、依赖和版本。
- [ ] 业务写操作在服务端重新鉴权，不相信模型传入的身份与资源范围。
- [ ] 高风险或无人值守任务运行在独立隔离环境中。
- [ ] 凭据采用最小权限、短生命周期和用途隔离。

## 延伸阅读

- [Pi Security](https://pi.dev/docs/latest/security)
- [Pi Containerization](https://pi.dev/docs/latest/containerization)
- [Pi Extensions 安全提示](https://pi.dev/docs/latest/extensions)
- [上游 SECURITY.md](https://github.com/earendil-works/pi/blob/main/SECURITY.md)
