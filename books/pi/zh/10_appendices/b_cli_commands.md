# 附录 B：CLI 参数与 Slash Commands

## 调用形式

```bash
pi [options] [@files...] [messages...]
```

## 运行模式

| 参数 | 含义 |
|---|---|
| 无 | 交互 TUI |
| `-p`, `--print` | 输出最终回答并退出 |
| `--mode json` | stdout 输出 JSON Event Stream |
| `--mode rpc` | stdin/stdout JSONL RPC |
| `--export <in> [out]` | 导出 Session |

## 模型参数

| 参数 | 含义 |
|---|---|
| `--provider <name>` | 指定 Provider |
| `--model <pattern>` | 模型 ID/模式；可用 `provider/id` 和 `:<thinking>` |
| `--api-key <key>` | 本次运行覆盖 Key |
| `--thinking <level>` | `off/minimal/low/medium/high/xhigh/max` |
| `--models <patterns>` | Ctrl+P 循环范围 |
| `--list-models [search]` | 列出可用模型 |

## Session 参数

| 参数 | 含义 |
|---|---|
| `-c`, `--continue` | 继续最近 Session |
| `-r`, `--resume` | 打开 Session 选择器 |
| `--session <path\|id>` | 打开指定文件或部分 ID |
| `--session-id <id>` | 使用精确的项目 Session ID；不存在时创建 |
| `--fork <path\|id>` | 从指定 Session Fork |
| `--session-dir <dir>` | 改写 Session 目录 |
| `--no-session` | 临时会话，不保存 |
| `-n`, `--name <name>` | 初始 Session 名称 |

## 工具参数

| 参数 | 含义 |
|---|---|
| `-t`, `--tools <list>` | 工具允许列表 |
| `-xt`, `--exclude-tools <list>` | 工具拒绝列表 |
| `-nbt`, `--no-builtin-tools` | 关闭内置工具，保留 Extension/SDK 工具 |
| `-nt`, `--no-tools` | 关闭所有工具 |

内置工具名：`read`、`bash`、`edit`、`write`、`grep`、`find`、`ls`。

## 资源参数

| 参数 | 含义 |
|---|---|
| `-e`, `--extension <source>` | 显式加载 Extension，可重复 |
| `-ne`, `--no-extensions` | 禁止自动发现 Extension |
| `--skill <path>` / `-ns`, `--no-skills` | 显式 Skill / 禁止发现 |
| `--prompt-template <path>` / `-np`, `--no-prompt-templates` | 提示模板 |
| `--theme <path>` / `--no-themes` | 主题 |
| `-nc`, `--no-context-files` | 不发现 AGENTS/CLAUDE |

显式资源与 `--no-*` 可组合：

```bash
pi -ne -e ./one-extension.ts
```

## 其他参数

| 参数 | 含义 |
|---|---|
| `--system-prompt <text>` | 替换基础 System Prompt |
| `--append-system-prompt <text>` | 追加内容 |
| `--verbose` | 展开启动信息 |
| `--offline` | 禁用启动期网络操作，等同 `PI_OFFLINE=1` |
| `-a`, `--approve` | 本次信任项目资源 |
| `-na`, `--no-approve` | 本次忽略项目资源 |
| `-h`, `--help` | 帮助 |
| `-v`, `--version` | 版本 |

## Package 命令

```bash
pi install <source> [-l]
pi remove <source> [-l]
pi uninstall <source> [-l]
pi update [source|self|pi]
pi update --all
pi update --extensions
pi update --models
pi update --self
pi update --self --force
pi update --extension <source>
pi list
pi config
```

`-l` 表示项目级。`pi update` 不会弹出 Project Trust；项目 Package 命令可显式传 `--approve`/`--no-approve`。

## 认证导出命令

```bash
pi auth print-api-key --provider openai --model gpt-5.5
pi auth print-bearer-token \
  --provider openai-codex \
  --model gpt-5.5 \
  --min-expiry 10m
```

第一条解析并输出 API Key；第二条刷新后输出 OAuth Bearer Token，`--min-expiry` 只适用于 Bearer Token。它们用于把 Pi 已配置的凭据交给受信任的外部客户端，输出属于敏感信息，不要写入日志或 Shell 历史。

## 内置 Slash Commands

| 命令 | 用途 |
|---|---|
| `/login`, `/logout` | 凭据 |
| `/llama` | llama.cpp Router 模型 |
| `/model` | 切换模型 |
| `/scoped-models` | 设置模型循环范围 |
| `/settings` | 常用设置 |
| `/resume`, `/new` | 恢复/新建 Session |
| `/name <name>`, `/session` | 命名/查看信息 |
| `/tree`, `/fork`, `/clone` | 分支与复制 |
| `/trust` | 保存项目信任决定，重启后生效 |
| `/compact [prompt]` | 手动压缩 |
| `/copy` | 复制上一条回复 |
| `/export [file]`, `/import <file>` | 导出/导入 |
| `/share` | 私有 Gist 分享 |
| `/reload` | 重载资源 |
| `/hotkeys`, `/changelog`, `/quit` | 快捷键、版本、退出 |

Extension、Skill 和 Prompt Template 会增加额外命令：`/skill:name` 与 `/templatename`。

## 延伸阅读

- [Using Pi](https://pi.dev/docs/latest/usage)
- [RPC](https://pi.dev/docs/latest/rpc)
- [JSON Mode](https://pi.dev/docs/latest/json)
