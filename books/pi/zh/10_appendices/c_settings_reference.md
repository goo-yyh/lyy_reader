# 附录 C：`settings.json` 配置项

全局文件为 `~/.pi/agent/settings.json`，项目文件为 `.pi/settings.json`。项目值覆盖全局值，嵌套对象深度合并。

## 模型与显示

| Key | 类型 | 默认 | 说明 |
|---|---|---|---|
| `defaultProvider` | string | — | 默认 Provider |
| `defaultModel` | string | — | 默认 Model ID |
| `defaultThinkingLevel` | string | — | Thinking Level |
| `thinkingBudgets` | object | — | Level 到 Token Budget |
| `hideThinkingBlock` | boolean | `false` | 隐藏 Thinking Block |
| `showCacheMissNotices` | boolean | `false` | 显示显著 Cache Miss |
| `enabledModels` | string[] | — | Ctrl+P 模型范围 |

## UI

| Key | 默认 | 说明 |
|---|---:|---|
| `theme` | `"dark"` | 主题 |
| `externalEditor` | 平台默认 | Ctrl+G 编辑器命令 |
| `quietStartup` | `false` | 隐藏启动头 |
| `defaultProjectTrust` | `"ask"` | `ask/always/never`，仅全局 |
| `collapseChangelog` | `false` | 折叠更新说明 |
| `doubleEscapeAction` | `"tree"` | `tree/fork/none` |
| `treeFilterMode` | `"default"` | Tree 默认过滤 |
| `editorPaddingX` | `0` | 编辑器横向间距 0—3 |
| `outputPad` | `1` | 消息横向间距 0/1 |
| `autocompleteMaxVisible` | `5` | 补全项 3—20 |
| `showHardwareCursor` | `false` | IME 硬件光标 |

遥测相关：

| Key | 默认 | 说明 |
|---|---:|---|
| `enableInstallTelemetry` | `true` | 匿名安装/更新版本 Ping |
| `enableAnalytics` | `false` | 实验性显式加入分析 |
| `trackingId` | — | 分析 ID |
| `httpProxy` | — | 全局 HTTP/HTTPS Proxy |
| `warnings.anthropicExtraUsage` | `true` | Anthropic 额外用量提醒 |

## 上下文与重试

| Key | 默认 |
|---|---:|
| `compaction.enabled` | `true` |
| `compaction.reserveTokens` | `16384` |
| `compaction.keepRecentTokens` | `20000` |
| `branchSummary.reserveTokens` | `16384` |
| `branchSummary.skipPrompt` | `false` |
| `retry.enabled` | `true` |
| `retry.maxRetries` | `3` |
| `retry.baseDelayMs` | `2000` |
| `retry.provider.timeoutMs` | SDK 默认 |
| `retry.provider.maxRetries` | `0` |
| `retry.provider.maxRetryDelayMs` | `60000` |

Provider 层重试默认关闭；除非理解其阻塞和额度行为，不要随意开启。

## 消息与网络传输

| Key | 默认 | 取值/说明 |
|---|---:|---|
| `steeringMode` | `"one-at-a-time"` | `all/one-at-a-time` |
| `followUpMode` | `"one-at-a-time"` | 同上 |
| `transport` | `"auto"` | `sse/websocket/websocket-cached/auto` |
| `httpIdleTimeoutMs` | `300000` | 0 为关闭 |
| `websocketConnectTimeoutMs` | `15000` | 0 为关闭 |

## 终端、图片与 Shell

| Key | 默认 | 说明 |
|---|---:|---|
| `terminal.showImages` | `true` | 终端显示图片 |
| `terminal.imageWidthCells` | `60` | 图片宽度 |
| `terminal.clearOnShrink` | `false` | 缩小时清空行 |
| `images.autoResize` | `true` | 最大自动缩到 2000×2000 |
| `images.blockImages` | `false` | 禁止图片发给模型 |
| `shellPath` | — | 自定义 Bash |
| `shellCommandPrefix` | — | 每次 Bash 前缀 |
| `npmCommand` | — | npm 命令 argv 数组 |
| `markdown.codeBlockIndent` | `"  "` | 代码块缩进 |

## Session 与资源

| Key | 默认 | 说明 |
|---|---:|---|
| `sessionDir` | — | 自定义 Session 目录 |
| `packages` | `[]` | Package 来源或过滤对象 |
| `extensions` | `[]` | 路径/目录/Glob |
| `skills` | `[]` | Skill 路径 |
| `prompts` | `[]` | Template 路径 |
| `themes` | `[]` | Theme 路径 |
| `enableSkillCommands` | `true` | 注册 `/skill:name` |

资源数组支持 Glob、`!pattern` 排除、`+path` 强制包含和 `-path` 强制排除。全局配置中的相对路径以 `~/.pi/agent` 为基准；项目配置以 `.pi` 为基准。

## 推荐起点

```json
{
  "defaultThinkingLevel": "medium",
  "defaultProjectTrust": "ask",
  "theme": "dark",
  "compaction": {
    "enabled": true,
    "reserveTokens": 16384,
    "keepRecentTokens": 20000
  },
  "retry": {
    "enabled": true,
    "maxRetries": 3,
    "provider": {
      "maxRetries": 0,
      "maxRetryDelayMs": 60000
    }
  },
  "enabledModels": [
    "openai-codex/*",
    "anthropic/*"
  ]
}
```

## 延伸阅读

- [Settings 最新完整表](https://pi.dev/docs/latest/settings)
