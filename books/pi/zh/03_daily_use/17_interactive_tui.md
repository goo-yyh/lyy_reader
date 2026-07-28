# 第 17 章：交互式 TUI 使用

Pi 的默认界面由启动区、消息区、编辑器和底栏组成。启动区报告已加载的上下文、Skill、模板和 Extension；消息区显示模型文本、工具调用与通知；编辑器边框颜色对应 thinking level；底栏显示工作目录、Session 名称、Token/缓存、费用、上下文占用和模型。

## 高效输入

最常用的输入能力如下：

| 操作 | 默认方式 |
|---|---|
| 引用项目文件 | 输入 `@` 后模糊搜索 |
| 路径补全 | `Tab` |
| 多行输入 | `Shift+Enter`；Windows Terminal 也可配置 `Ctrl+Enter` |
| 外部编辑器 | `Ctrl+G` |
| 粘贴图片 | `Ctrl+V`，Windows 为 `Alt+V` |
| 复制上一条回答 | `Ctrl+X` |
| 折叠/展开工具输出 | `Ctrl+O` |

也可以启动时附带文件：

```bash
pi @README.md "总结项目运行方式"
pi @src/main.rs @src/error.rs "检查错误处理是否一致"
pi -p @screenshot.png "解释这个报错界面"
```

外部编辑器依次读取 `settings.json` 的 `externalEditor`、`$VISUAL`、`$EDITOR`。VS Code 必须带 `--wait`，否则 Pi 会在编辑器刚启动时立即继续：

```json
{
  "externalEditor": "code --wait"
}
```

## Shell 模式

在编辑器中使用：

```text
!cargo test
!!git status --short
```

`!` 会执行命令并把输出写入 Session、发送给模型；`!!` 的 `BashExecutionMessage` 会标记 `excludeFromContext: true`，适合仅供自己查看的状态。两者都以启动 Pi 的用户权限运行，`!!` 不是安全模式，也不会隐藏命令对文件系统的影响。

## 在运行中纠正方向

模型工作时仍可发消息：

- `Enter`：加入 steering 队列；当前 assistant turn 的工具执行完成后、下一次模型调用前送达。
- `Alt+Enter`：加入 follow-up 队列；整个 Agent 工作完成后再送达。
- `Escape`：中止当前执行，并把排队内容恢复到编辑器。
- `Alt+Up`：主动取回队列消息。

例如模型正在大范围改代码时，输入“先停止改动，只分析失败原因”并按 Enter，比等待整轮结束更及时。需要追加独立任务时用 follow-up，避免扰乱当前工具链。

## 常用命令和快捷键

```text
/model             切换模型
/settings          修改常用设置
/session           查看当前会话统计
/resume            恢复历史会话
/tree              浏览当前会话树
/compact           手动压缩上下文
/reload            重载扩展、Skill、模板、主题和上下文文件
/hotkeys           查看完整快捷键
```

快捷键中，`Ctrl+L` 打开模型选择器，`Ctrl+P`/`Shift+Ctrl+P` 循环 scoped models，`Shift+Tab` 循环思考等级，`Ctrl+T` 折叠/展开 thinking block。编辑器为空时 `Ctrl+D` 退出；有输入时 `Ctrl+C` 先清空输入。

快捷键可在 `~/.pi/agent/keybindings.json` 覆盖：

```json
{
  "tui.editor.cursorUp": ["up", "ctrl+p"],
  "tui.editor.cursorDown": ["down", "ctrl+n"],
  "tui.input.newLine": ["shift+enter", "ctrl+j"]
}
```

保存后执行 `/reload`。动作 ID 已命名空间化为 `tui.*` 和 `app.*`；旧的 `cursorUp` 等配置会在启动时迁移，但新配置应使用当前名称。

## 终端故障定位

组合键失效通常是终端或 tmux 丢失修饰键。Windows Terminal 还默认用 `Alt+Enter` 全屏，需要将它映射为发送 `\u001b[13;3u`；VS Code 1.109.5 及以上默认启用 Kitty 键盘协议。中文输入法候选窗位置错误时，可设置：

```bash
export PI_HARDWARE_CURSOR=1
```

或在设置中使用 `"showHardwareCursor": true`。

## 本章检查清单

- [ ] 能用 `@`、Tab 和外部编辑器构造长提示
- [ ] 理解 `!` 与 `!!` 只影响是否进入模型上下文
- [ ] 能区分 steering 和 follow-up
- [ ] 能查看工具输出、thinking、上下文和成本
- [ ] 自定义快捷键后执行了 `/reload`
- [ ] 组合键异常时先检查终端与 tmux

## 延伸阅读

- [Using Pi](https://pi.dev/docs/latest/usage)
- [Keybindings](https://pi.dev/docs/latest/keybindings)
- [Terminal Setup](https://pi.dev/docs/latest/terminal-setup)
- [tmux Setup](https://pi.dev/docs/latest/tmux)
