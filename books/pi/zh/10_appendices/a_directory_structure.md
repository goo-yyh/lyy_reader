# 附录 A：Pi 目录结构速查表

> 默认应用名为 `pi`，默认配置目录为 `~/.pi/agent`。Fork 可以通过 `piConfig` 改名，因此不要在 SDK 中到处硬编码这些路径。

## 用户级目录

```text
~/.pi/agent/
├── settings.json          # 全局设置
├── auth.json              # API Key / OAuth，权限通常为 0600
├── models.json            # 自定义 Provider 与模型
├── models-store.json      # 动态模型目录缓存
├── trust.json             # 项目信任决定
├── keybindings.json       # 自定义按键
├── AGENTS.md              # 全局上下文规则
├── SYSTEM.md              # 完全替换默认 System Prompt
├── APPEND_SYSTEM.md       # 追加 System Prompt
├── extensions/            # 全局 Extension
├── skills/                # 全局 Skill
├── prompts/               # 全局 Prompt Template
├── themes/                # 全局 Theme
├── sessions/              # JSONL Session
└── npm/                   # 用户级 npm Package 安装区
```

可用 `PI_CODING_AGENT_DIR` 改写整个配置目录；Session 目录还可由 `sessionDir`、`PI_CODING_AGENT_SESSION_DIR` 或 `--session-dir` 单独指定。

## 项目级目录

```text
project/
├── AGENTS.md
├── CLAUDE.md              # 兼容的上下文文件
├── .agents/
│   └── skills/
└── .pi/
    ├── settings.json
    ├── SYSTEM.md
    ├── APPEND_SYSTEM.md
    ├── extensions/
    ├── skills/
    ├── prompts/
    ├── themes/
    └── npm/
```

项目 `.pi` 资源与 `.agents/skills` 受 Project Trust 控制；`AGENTS.md`、`CLAUDE.md` 默认不受它阻止。

## Pi 上游 Monorepo

```text
packages/
├── ai/                    # 模型、Provider、协议与统一消息
├── agent/                 # Agent Loop、工具与 Harness
├── coding-agent/          # CLI、Session、资源、Extension、SDK/RPC
├── tui/                   # 终端 UI
├── evals/                 # 行为评估
├── storage/sqlite-node/   # 新 SQLite Session Storage
└── server/                # 实验性服务包
```

稳定主线优先学习前四个包；`storage`、`server` 与新 Harness API 在 0.82.1 仍应视为演进中的接口。

## 路径优先级

| 项目 | 优先级（高 → 低） |
|---|---|
| Session 目录 | `--session-dir` → `PI_CODING_AGENT_SESSION_DIR` → `sessionDir` |
| 配置值 | CLI → 项目 `.pi/settings.json` → 全局 `settings.json` → 默认值 |
| 项目规则 | 当前目录 → 逐级父目录 → 全局；实际组合见正文第 20 章 |
| External Editor | `externalEditor` → `$VISUAL` → `$EDITOR` → 平台默认 |

## 延伸阅读

- [Settings](https://pi.dev/docs/latest/settings)
- [Using Pi](https://pi.dev/docs/latest/usage)
- [Session Format](https://pi.dev/docs/latest/session-format)
