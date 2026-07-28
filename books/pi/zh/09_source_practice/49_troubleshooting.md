# 第 49 章：常见问题与排障

排查 Pi 最有效的方法是建立最小环境，然后逐层恢复模型、项目资源和 Extension。不要一开始同时重装 Node、删除 Session、修改 Provider 和升级所有 Package。

## 最小诊断命令

```bash
pi --version
node --version
pi --list-models
pi -ne --no-session -p "只回复 ok"
```

`-ne` 等价于 `--no-extensions`，会禁用自动发现，但显式 `-e` 仍可加载。`--no-session` 排除持久化状态影响。

## 安装或升级失败

当前 npm 包：

```bash
npm install -g --ignore-scripts \
  @earendil-works/pi-coding-agent
```

常见检查：

```bash
which pi
pi --version
npm list -g --depth=0 | grep pi
```

Pi 0.82.1 要求 Node.js 22.19+。如果 Shell 仍命中旧二进制，检查 PATH、npm Prefix、Bun 安装目录和命令缓存。

从旧版迁移时，`@mariozechner/*` 已被 `@earendil-works/*` 取代。0.74.0 是新 Scope 首个版本。不要在一个项目中无意混用两套类型，社区 Extension 也要核对依赖。

## 登录成功但没有模型

```bash
pi --list-models
pi update --models
```

排查顺序：

1. Provider 是否已通过 `/login` 或环境变量认证；
2. `models.json` 是否有语法/Schema 错误；
3. 自定义 Provider 是否配置 `baseUrl` 和 `api`；
4. 模型是否支持工具调用；
5. 模型目录缓存是否刷新。

自定义模型即使能从 `models.json` 加载，没有认证时也不会在 `/model` 和 `--list-models` 中变为可用。Ollama 等无 Key 服务仍可能需要一个占位认证，使 Pi 认为 Provider 已配置；以当前 [Models 文档](https://pi.dev/docs/latest/models) 为准。

## OAuth 或 API Key 不生效

- 确认启动 Pi 的 Shell 真的继承了环境变量。
- 不要在错误的系统用户、容器或远程主机中查找 `auth.json`。
- 企业代理环境检查 `HTTP_PROXY`、`HTTPS_PROXY`、自定义 CA 和 Provider 域名。
- 容器中若不挂载 Agent 目录，每次启动都可能是全新认证环境。
- 分享诊断时不要输出完整 Key 或 OAuth Token。

## Extension 无法加载

先单独启动：

```bash
pi -ne -e /absolute/path/to/extension.ts
```

然后检查：

- TypeScript 模块是否能被 Jiti 加载；
- 依赖是否安装在 Extension 可解析的位置；
- Factory 是否抛错；
- 注册名称是否与其他 Extension 冲突；
- 项目是否未被信任；
- 是否仍导入旧 Scope API；
- 非交互模式下是否错误依赖 `ctx.ui`。

从 0.80.0 起，启动失败信息会提示使用 `pi -ne`。恢复时逐个加回 Extension，而不是同时全部启用。

## `/reload` 后状态丢失

Extension 模块会重新加载，内存变量不能被视为持久状态。需要跨 Reload、Fork 或恢复的状态，应：

- 写入自定义 Session Entry；
- 从当前 Session 分支重建；
- 或放在明确的外部存储中。

同时考虑 `/tree` 改变 Active Branch 后，旧分支上的状态是否还应该生效。

## 多个 Extension 冲突

典型冲突：

- 相同 Slash Command；
- 相同工具名；
- 多个权限 Handler 改写同一 Tool Call；
- Header/Footer/Editor 互相替换；
- Compaction Handler 竞争；
- 一个 Extension 修改参数，另一个仍按旧 Schema 假设。

二分法：

```text
全部禁用 → 启用一半 → 复现？
→ 保留出问题的一半 → 再减半
```

最终用 `-ne -e A -e B` 建立最小组合。

## Session 损坏或无法恢复

先复制 JSONL 备份，不要直接在唯一文件上修复。检查：

- 每行是否是完整 JSON；
- Header 和 Version；
- Entry `id` 是否唯一；
- `parentId` 是否引用存在的 Entry；
- Tool Call 与 Tool Result 是否配对；
- 自定义 Extension Entry 是否仍可解析。

可用 `/export` 或单独脚本解析。不要因为当前上下文有问题就删除整个历史；完整 Session 与模型当前 Context 是两回事。

## Compaction 后遗漏信息

立即：

1. 停止高风险工具执行；
2. 查看原始 Session，找回未压缩消息；
3. 用 `/compact <focus>` 明确保留事项，或回到压缩前分支；
4. 把稳定项目事实移到 AGENTS.md/文档，而不是依赖长对话；
5. 缩短 Tool Result，避免噪声挤占上下文。

业务确认状态不能只存在于摘要中，应持久化在数据库。

## RPC JSONL 解析错误

Rust 客户端最常见问题：

- 把一次 `read()` 当成一条消息；
- 按 `}` 分割 JSON；
- 忽略 `\n` 前的缓冲区；
- stdout 混入自己的日志；
- 没有持续读取 stderr；
- Command Response 与异步 Event 混淆；
- 多个写任务同时向 stdin 写半行。

正确模式是：单独写任务串行写入 `JSON + "\n"`；读取任务持续积累字节，按 LF 取完整行，再做 UTF-8 和 JSON 解析。

## Rust 子进程阻塞

- stdout 和 stderr 都要并发消费；
- stdin 只由一个 Task 写；
- 设置请求与空闲超时；
- 客户端断开时发送 Abort，再设置退出宽限期；
- 记录子进程退出码与最后一批 Event；
- 不要在 Tokio 异步任务中使用阻塞 `std::process` 管道。

## TUI 快捷键或显示异常

### tmux

tmux 3.5+ 推荐：

```tmux
set -g extended-keys on
set -g extended-keys-format csi-u
```

修改后完全重启 tmux。

### Windows

Pi 需要 Bash。优先安装 Git for Windows；也可在 `settings.json` 指定 `shellPath`。Windows Terminal 需确保 Shift+Enter 等组合键被正确转发。

### 中文输入与光标

先在现代终端（iTerm2、Kitty、WezTerm、Ghostty、Windows Terminal）中直连运行，排除 IDE 集成终端与旧 tmux。WSL/IME 光标问题可按官方终端文档尝试 `PI_HARDWARE_CURSOR=1`。

## 建议收集的诊断包

在不泄露 Secret 的前提下收集：

```text
Pi / Node / OS / Terminal / tmux 版本
启动命令（Key 脱敏）
模型 Provider 与 ID
是否启用 Project Trust
Extension 精确版本
最小复现 Session
stderr 与错误栈
预期行为和实际行为
```

如果要提交上游 Issue，先阅读当前 `CONTRIBUTING.md`，保持简短、具体、可复现。

## 本章检查清单

- [ ] 已用 `pi -ne --no-session` 建立最小复现。
- [ ] 没有在日志中暴露 Key、Token 或完整敏感 Prompt。
- [ ] 已分清模型、Extension、Session、终端和 RPC 哪一层失败。
- [ ] JSONL 客户端严格按 LF 分帧并并发消费 stderr。
- [ ] 修复前保留了原始 Session 与配置备份。

## 延伸阅读

- [Using Pi / CLI Reference](https://pi.dev/docs/latest/usage)
- [Providers](https://pi.dev/docs/latest/providers)
- [Models](https://pi.dev/docs/latest/models)
- [RPC](https://pi.dev/docs/latest/rpc)
- [Windows](https://pi.dev/docs/latest/windows)
- [tmux](https://pi.dev/docs/latest/tmux)
- [Terminal Setup](https://pi.dev/docs/latest/terminal-setup)
