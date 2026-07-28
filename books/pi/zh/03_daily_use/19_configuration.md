# 第 19 章：目录、配置与优先级

Pi 把个人配置放在 `~/.pi/agent/`，把可随仓库共享的配置放在项目根目录 `.pi/`。全局设置对所有项目生效；受信任项目的设置覆盖全局设置，嵌套对象采用深层合并，而不是整块替换。

## 目录速览

```text
~/.pi/agent/
├── settings.json       # 全局设置
├── auth.json           # API Key 与 OAuth
├── models.json         # 自定义 Provider/模型
├── models-store.json   # 动态模型目录缓存
├── trust.json          # 项目信任决定
├── keybindings.json    # TUI 快捷键
├── AGENTS.md           # 全局项目指令
├── SYSTEM.md
├── APPEND_SYSTEM.md
├── extensions/
├── skills/
├── prompts/
├── themes/
└── sessions/

<project>/.pi/
├── settings.json
├── SYSTEM.md
├── APPEND_SYSTEM.md
├── extensions/
├── skills/
├── prompts/
└── themes/
```

项目还可在 `.agents/skills/` 放跨 Harness Skill。凭据和全局信任记录永远不要放进项目 `.pi/`。

## 设置合并

```json
// ~/.pi/agent/settings.json
{
  "theme": "dark",
  "defaultProvider": "openai",
  "compaction": {
    "enabled": true,
    "reserveTokens": 16384
  }
}
```

```json
// <project>/.pi/settings.json
{
  "compaction": {
    "reserveTokens": 8192
  },
  "enabledModels": ["openai/gpt-5.6-sol"]
}
```

最终 `compaction.enabled` 仍为 `true`，只有 `reserveTokens` 被项目改为 `8192`。项目路径中的资源配置相对 `.pi/` 解析；全局资源路径相对 `~/.pi/agent/` 解析，也支持绝对路径和 `~`。

## 资源配置

除约定目录外，可以显式声明：

```json
{
  "extensions": ["extensions/*.ts", "!extensions/legacy.ts"],
  "skills": ["skills", "../shared-skills"],
  "prompts": ["prompts"],
  "themes": ["themes"],
  "packages": [
    "npm:@org/pi-team-kit@1.2.0",
    {
      "source": "git:github.com/org/pi-tools@v2",
      "skills": ["review"],
      "extensions": []
    }
  ]
}
```

数组支持 glob 和 `!pattern` 排除；`+path` 强制包含精确路径，`-path` 强制排除。Package 同时出现在全局和项目时，通常项目条目胜出。资源名称冲突会产生诊断信息；不要依赖偶然加载顺序，团队应保证 Extension 工具名、Skill 名、模板命令和 Theme 名唯一。

CLI 可以临时构造最小环境：

```bash
pi --no-extensions -e ./audit.ts \
  --no-skills --skill ./skills/rust-review \
  --no-prompt-templates \
  --tools read,grep,find,ls
```

显式 `-e`、`--skill` 等路径在对应 `--no-*` 下仍会加载，适合二分排障。

## Project Trust

交互启动时，如果项目含 `.pi` 动态资源、设置或项目 `.agents/skills`，Pi 会询问信任。信任后才会加载项目设置、安装缺失 Package、执行项目 Extension。`AGENTS.md`/`CLAUDE.md` 是例外：除非使用 `--no-context-files`，它们不因拒绝信任而停止加载。

非交互的 Print、JSON、RPC 不弹窗；没有已保存决定时遵循全局 `defaultProjectTrust`。默认 `"ask"` 在无 UI 场景会忽略项目动态资源。CI 应明确选择：

```bash
pi --no-approve -p "只用全局资源审查"
pi --approve -p "使用已审计的仓库配置"
```

`--approve` 只影响本次运行；`/trust` 写入 `~/.pi/agent/trust.json`，当前进程不会自动重载，应重启。

## 常见优先级

- 凭据：`--api-key` > `auth.json` > 环境变量 > 自定义 Provider key。
- Session 目录：`--session-dir` > `PI_CODING_AGENT_SESSION_DIR` > `settings.json` 的 `sessionDir` > 默认目录。
- 项目设置覆盖全局设置；项目设置只有在受信任时生效。
- CLI `--tools`、`--exclude-tools`、`--no-*` 用于本次运行的显式裁剪。

配置修改后运行 `/reload` 可重载资源与上下文；模型 `models.json` 在打开 `/model` 时重载。涉及项目信任变化则应重启 Pi。

## 本章检查清单

- [ ] 全局偏好与项目共享配置分开存放
- [ ] `auth.json`、`trust.json` 未进入 Git
- [ ] 清楚项目设置仅在受信任时加载
- [ ] CI 明确使用 `--approve` 或 `--no-approve`
- [ ] 能用 `--no-*` 加显式路径做最小化排障
- [ ] 没有依赖资源名称冲突的加载顺序

## 延伸阅读

- [Settings](https://pi.dev/docs/latest/settings)
- [Using Pi：Context Files 与 Project Trust](https://pi.dev/docs/latest/usage)
- [Environment Variables](https://pi.dev/docs/latest/environment-variables)
- [Pi Packages](https://pi.dev/docs/latest/packages)
