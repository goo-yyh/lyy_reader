# 第 15 章：安装与第一次运行

本书于 2026 年 7 月 28 日以 Pi `0.82.1` 为版本基线；该版本发布于 2026 年 7 月 25 日。Pi 的命令行包是 `@earendil-works/pi-coding-agent`，要求 Node.js `>= 22.19.0`。旧文章中的 `@mariozechner/pi-coding-agent` 已不是本书使用的包名。

## 安装前检查

```bash
node --version
npm --version
git --version
```

推荐先安装 Node.js 22 的当前维护版本，再安装 Pi。生产环境或团队项目应锁定版本，避免扩展 API 在升级后发生变化：

```bash
npm install -g --ignore-scripts @earendil-works/pi-coding-agent@0.82.1
pi --version
```

`--ignore-scripts` 会禁止依赖生命周期脚本。Pi 的普通 npm 安装不依赖安装脚本，因此这是更稳妥的默认做法。也可以用 pnpm、Yarn 或 Bun 全局安装，但团队最好统一包管理器。

## 平台准备

macOS 和 Linux 可直接使用系统 shell。Windows 版 Pi 需要 Bash，并依次查找：

1. `~/.pi/agent/settings.json` 中的 `shellPath`；
2. `C:\Program Files\Git\bin\bash.exe`；
3. `PATH` 中的 `bash.exe`，例如 Cygwin、MSYS2 或 WSL。

通常安装 Git for Windows 即可。若路径不同：

```json
{
  "shellPath": "C:\\cygwin64\\bin\\bash.exe"
}
```

Pi 使用 Kitty 键盘协议识别组合键。iTerm2、Kitty 通常开箱即用；tmux 3.5 及以上建议加入：

```tmux
set -g extended-keys on
set -g extended-keys-format csi-u
```

然后完整重启 tmux。若 `Shift+Enter` 总是直接提交，先排查终端组合键转发，而不是修改 Pi 提示词。

## 认证与首次启动

进入一个已经由 Git 管理的练习项目：

```bash
cd /path/to/project
git status
pi
```

在交互界面输入 `/login`。Pi 0.82.1 内置的订阅登录包括 ChatGPT Plus/Pro（Codex）、Claude Pro/Max 和 GitHub Copilot，也可保存 API Key。以环境变量临时提供密钥：

```bash
export ANTHROPIC_API_KEY='sk-ant-...'
pi
```

`/login` 保存的凭据位于 `~/.pi/agent/auth.json`，文件创建权限为 `0600`。不要把它复制进项目或提交到 Git。认证解析顺序是：`--api-key`、`auth.json`、环境变量、`models.json` 中的自定义 Provider 密钥。

首次任务应从只读理解开始：

```text
请总结这个仓库的目录结构，并告诉我如何运行检查；暂时不要修改文件。
```

确认结果后再让 Pi 修改一个小目标，并用 Git 检查：

```bash
git diff --stat
git diff
```

Pi 默认提供 `read`、`write`、`edit`、`bash` 四个工具，能以当前用户权限修改文件、执行命令。它没有默认操作系统沙箱，也不会自动替你创建回滚点。重要项目应先提交当前状态，或在容器、临时分支中运行。

## 升级、回滚与卸载

```bash
pi update --self
npm install -g --ignore-scripts @earendil-works/pi-coding-agent@0.82.1
npm uninstall -g @earendil-works/pi-coding-agent
```

卸载 CLI 不会删除 `~/.pi/agent/` 中的设置、凭据、Session 和已安装 Package。需要清理数据时应逐项备份、核对后再删除，不要对整个目录做盲目递归删除。

## 本章检查清单

- [ ] `node --version` 不低于 `22.19.0`
- [ ] `pi --version` 显示预期版本
- [ ] 已完成 `/login` 或配置 API Key
- [ ] 首次任务在 Git 仓库或隔离环境中执行
- [ ] 理解 Pi 默认工具可直接修改本机文件
- [ ] Windows/tmux 的组合键已正确转发

## 延伸阅读

- [Pi Quickstart](https://pi.dev/docs/latest/quickstart)
- [Providers](https://pi.dev/docs/latest/providers)
- [Terminal Setup](https://pi.dev/docs/latest/terminal-setup)
- [Security](https://pi.dev/docs/latest/security)
