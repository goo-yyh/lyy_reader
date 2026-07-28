# 第 20 章：项目说明与 System Prompt

Pi 的最终系统提示不是单个文件，而是由基础提示、追加提示、项目上下文、Skill 索引、工具说明和当前工作目录组合而成。日常项目规范优先写 `AGENTS.md`；只有确实要改变 Agent 身份和基础行为时才替换 `SYSTEM.md`。

## AGENTS.md 的加载规则

Pi 依次加载：

1. `~/.pi/agent/AGENTS.md`；
2. 从文件系统父级到当前工作目录的各层上下文文件。

每个目录按 `AGENTS.md`、`AGENTS.MD`、`CLAUDE.md`、`CLAUDE.MD` 顺序选择第一个存在的文件。因此同一目录同时放 `AGENTS.md` 和 `CLAUDE.md` 时，不会把二者都拼接。上下文按“全局 → 外层目录 → 当前目录”排列，后面的规则更具体，但模型层面没有强制覆盖语义，冲突规则应主动写清楚。

适合 Rust/前端项目的最小示例：

```markdown
# Project Instructions

## Commands
- Rust 改动后运行 `cargo fmt --check` 和 `cargo test`.
- 前端改动后运行 `pnpm lint` 与相关测试.

## Boundaries
- 不修改生产密钥和 `.env`.
- 不执行生产 migration.
- 写操作前先检查现有未提交改动.

## Style
- Rust 错误使用项目现有 `thiserror` 模式.
- React 组件保持 TypeScript strict，不使用无理由的 `any`.
```

规则应可执行、可验证，并写真实命令。不要把整份架构文档复制进来；大段参考资料可放普通文档，让 Agent 按需 `read`。

## SYSTEM.md 与 APPEND_SYSTEM.md

`SYSTEM.md` 完全替换 Pi 默认 coding assistant 提示：

- 项目：`.pi/SYSTEM.md`，仅在项目受信任后加载；
- 全局：`~/.pi/agent/SYSTEM.md`；
- 项目文件存在且受信任时优先于全局文件。

`APPEND_SYSTEM.md` 保留默认提示并追加内容，路径与优先级相同。两者的用途不同：需要保留 Pi 对内置工具和文档的默认指导时，优先 APPEND；做专用评审 Agent 或完全自定义 Harness 时才用 SYSTEM。

CLI 可传文本，也可传一个存在的文件路径：

```bash
pi --system-prompt ./prompts/reviewer.md
pi --append-system-prompt "只进行只读审查"
pi --append-system-prompt ./prompts/security.md
```

`--system-prompt` 优先于自动发现的 SYSTEM 文件。只要提供了 CLI `--append-system-prompt`，这些 CLI 来源会按出现顺序合并，而不是再自动叠加 APPEND_SYSTEM 文件。若需要二者内容，应显式传入。

## 最终组装顺序

不论使用默认提示还是自定义 SYSTEM，Pi 都会在后面加入：

1. append system prompt；
2. `<project_context>` 中的上下文文件；
3. 可用 Skill 的名称、描述和路径索引（仅当 `read` 工具可用）；
4. `Current working directory`。

默认提示还会根据活动工具生成 `Available tools` 和 Guidelines。Extension 注册工具时，`promptSnippet` 和 `promptGuidelines` 会进入这里；动态启停工具因此可能改变系统提示并影响 Provider 的前缀缓存。

CLI 的 `--system-prompt` 不会阻止 AGENTS.md 和 Skill 索引追加。若要完全去除项目上下文：

```bash
pi --system-prompt "You are a read-only reviewer." \
  --no-context-files --no-skills \
  --tools read,grep,find,ls
```

## 动态修改与调试

Extension 可在 `before_agent_start` 返回 `systemPrompt`，只修改当前 Agent run；多个处理器按加载顺序链式接收前一个结果。`ctx.getSystemPrompt()` 能看到截至当前处理器的 Pi 系统提示，但看不到后续 `context` 消息修改或 `before_provider_request` 对最终 Provider payload 的改写。

提示词排障顺序应是：先用最小工具和 `--no-*` 禁用资源，再逐个恢复 AGENTS、Skill、Extension。不要把“权限限制”只写进 System Prompt；真正的写保护还需工具拦截或操作系统沙箱。

## 本章检查清单

- [ ] 项目约定写在 AGENTS.md，而非全部塞进 SYSTEM.md
- [ ] 同一目录没有互相冲突的 AGENTS.md 与 CLAUDE.md
- [ ] 知道 SYSTEM 是替换、APPEND_SYSTEM 是追加
- [ ] 理解自定义 SYSTEM 后上下文文件与 Skill 仍会追加
- [ ] 安全边界由工具/沙箱实现，而非只依赖提示词
- [ ] 修改资源后使用 `/reload`，信任变化后重启

## 延伸阅读

- [Using Pi：Context Files](https://pi.dev/docs/latest/usage)
- [Settings](https://pi.dev/docs/latest/settings)
- [Skills](https://pi.dev/docs/latest/skills)
- [Extensions：before_agent_start](https://pi.dev/docs/latest/extensions)
