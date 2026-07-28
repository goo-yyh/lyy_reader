# 第 25 章：Prompt Templates、Themes 与 Keybindings

这三类资源都不需要编写 Extension：模板复用提示，Theme 控制 TUI 色彩，Keybindings 改变按键映射。它们适合把高频个人操作固化下来，同时保持实现透明。

## Prompt Template

全局模板放在 `~/.pi/agent/prompts/*.md`，受信任项目模板放在 `.pi/prompts/*.md`。文件名就是 Slash Command：

```markdown
---
description: 审查指定模块的代码与测试
argument-hint: "<path> [focus]"
---
审查 `$1`。

重点：${2:-正确性、错误处理和测试缺口}。
先读取代码和相关测试，不要修改文件。最后按严重程度列出发现。
```

保存为 `review-module.md` 后使用：

```text
/review-module src/auth 安全边界
```

参数支持 `$1`、`$2`、`$@`/`$ARGUMENTS`、`${1:-default}`、`${@:N}` 和 `${@:N:L}`。发现规则对 `prompts/` 不递归；子目录需要在 settings 或 Package manifest 中显式加入。模板只是展开 user prompt，不会获得新的工具或权限。

## Theme

Theme 位于 `~/.pi/agent/themes/*.json` 或项目 `.pi/themes/*.json`，项目 Theme 需信任。`/settings` 选择，或：

```json
{
  "theme": "my-theme"
}
```

自定义 Theme 必须有唯一且不含 `/` 的 `name`，并定义全部 51 个必需 color token；`thinkingMax` 是唯一可省略并回退到 `thinkingXhigh` 的 thinking token。以下是结构片段，不是完整 Theme：

```json
{
  "$schema": "https://raw.githubusercontent.com/earendil-works/pi/main/packages/coding-agent/src/modes/interactive/theme/theme-schema.json",
  "name": "my-theme",
  "vars": {
    "blue": "#5ea1ff",
    "gray": 242
  },
  "colors": {
    "accent": "blue",
    "border": "blue",
    "muted": "gray",
    "text": "",
    "thinkingMax": "#ff0088"
  }
}
```

实际创建时从官方 `dark.json` 或 `light.json` 复制完整 token 表，再修改 `vars` 和颜色；`$schema` 提供编辑器补全与校验。颜色支持 `#RRGGBB`、0—255 xterm 色号、变量名和表示终端默认色的空字符串。当前活动自定义 Theme 保存后会自动热重载。

可用以下命令确认 True Color：

```bash
echo "$COLORTERM"
```

现代 iTerm2、Kitty、WezTerm、Windows Terminal、VS Code 通常支持 24 位颜色；旧终端会近似映射到 256 色。

## Keybindings

快捷键只从 `~/.pi/agent/keybindings.json` 读取：

```json
{
  "tui.editor.cursorUp": ["up", "ctrl+p"],
  "tui.editor.cursorDown": ["down", "ctrl+n"],
  "tui.editor.deleteWordBackward": ["ctrl+w", "alt+backspace"],
  "app.model.select": "ctrl+l",
  "app.thinking.cycle": "shift+tab"
}
```

键格式为 `modifier+key`，修饰键支持 `ctrl`、`shift`、`alt` 组合。动作分为共享编辑器的 `tui.*` 和应用级 `app.*`。保存后执行 `/reload`。一个动作可绑定字符串或字符串数组；用户配置覆盖默认值，不是追加，所以保留仍想使用的默认按键。

终端必须能把组合键传给 Pi。若 `Shift+Enter` 与 Enter 无法区分，应配置 Kitty keyboard protocol、Windows Terminal `sendInput` 或 tmux extended keys，而不是在 keybindings 中不断换键。

## 加载与排障

模板和 Theme 也可由 settings、Package 或 CLI 加载：

```bash
pi --prompt-template ./review.md --theme ./my-theme.json
```

出现同名资源时会产生 collision diagnostic，第一项保留。用 `/reload` 后查看启动诊断；排障时先 `--no-prompt-templates` 或 `--no-themes`，再显式加载单个文件。

## 本章检查清单

- [ ] 模板文件名、description 和 argument-hint 清晰
- [ ] 模板参数为缺省输入提供了合理默认值
- [ ] Theme 定义全部必需 token 并使用 `$schema`
- [ ] Keybindings 使用当前 `tui.*`/`app.*` ID
- [ ] 覆盖快捷键时保留需要的原默认按键
- [ ] 组合键问题已在终端协议层排查

## 延伸阅读

- [Prompt Templates](https://pi.dev/docs/latest/prompt-templates)
- [Themes](https://pi.dev/docs/latest/themes)
- [Keybindings](https://pi.dev/docs/latest/keybindings)
- [Terminal Setup](https://pi.dev/docs/latest/terminal-setup)
