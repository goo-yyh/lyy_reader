# 第 16 章：模型与 Provider 配置

在 Pi 中，Provider 是认证、端点和协议的提供方，Model 是该 Provider 下可选择的模型。二者应一起指定，例如 `openai/gpt-5.6-sol`。内置模型目录随 Pi 发布；支持动态目录的 Provider 还会刷新并缓存到 `~/.pi/agent/models-store.json`，供离线启动使用。

## 选择与切换模型

交互界面中用 `/model` 或 `Ctrl+L` 打开模型选择器，`Shift+Tab` 切换思考等级。命令行可精确选择：

```bash
pi --list-models
pi --list-models sonnet
pi --provider anthropic --model claude-sonnet-4-5
pi --model openai/gpt-5.6-sol:high
```

思考等级为 `off`、`minimal`、`low`、`medium`、`high`、`xhigh`、`max`，但模型只会暴露自身支持的等级。不要假定更高等级一定更好：仓库浏览和机械修改可用 `low`/`medium`，架构决策和复杂调试再升高。

可在 `~/.pi/agent/settings.json` 设置默认值和循环范围：

```json
{
  "defaultProvider": "openai",
  "defaultModel": "gpt-5.6-sol",
  "defaultThinkingLevel": "medium",
  "enabledModels": [
    "openai/gpt-5.6-*",
    "anthropic/claude-sonnet-*"
  ]
}
```

`Ctrl+P`/`Shift+Ctrl+P` 只在 scoped models 中前后循环；`/scoped-models` 可交互调整并保存。

## 凭据配置

优先使用 `/login` 或环境变量。常见变量：

```bash
export OPENAI_API_KEY='sk-...'
export ANTHROPIC_API_KEY='sk-ant-...'
export GEMINI_API_KEY='...'
export DEEPSEEK_API_KEY='sk-...'
export OPENROUTER_API_KEY='sk-or-...'
```

`auth.json` 中的 Key 高于环境变量；CLI 的 `--api-key` 又高于 `auth.json`。长期密钥不建议明文进入 `models.json`，可以引用环境变量或密码管理器命令：

```json
{
  "anthropic": {
    "type": "api_key",
    "key": "!security find-generic-password -ws 'anthropic'"
  }
}
```

命令结果在 `auth.json` 场景下按进程缓存；`models.json` 的 `!command` 在请求时解析，若命令昂贵或可能失败，应自行包装缓存与重试。

## 接入本地或兼容服务

自定义模型只需写入全局 `~/.pi/agent/models.json`。例如 Ollama：

```json
{
  "providers": {
    "ollama": {
      "baseUrl": "http://localhost:11434/v1",
      "api": "openai-completions",
      "apiKey": "ollama",
      "compat": {
        "supportsDeveloperRole": false,
        "supportsReasoningEffort": false
      },
      "models": [
        {
          "id": "qwen2.5-coder:7b",
          "name": "Qwen 2.5 Coder Local",
          "reasoning": false,
          "input": ["text"],
          "contextWindow": 32768,
          "maxTokens": 8192,
          "cost": {
            "input": 0,
            "output": 0,
            "cacheRead": 0,
            "cacheWrite": 0
          }
        }
      ]
    }
  }
}
```

支持的协议标识为 `openai-completions`、`openai-responses`、`anthropic-messages`、`google-generative-ai`。本地无认证服务仍应给出占位 `apiKey`，否则模型会加载但在 `/model` 中不可用。`models.json` 每次打开 `/model` 都会重载，调试时无需重启。

如果只想让内置 Anthropic 模型走代理，不必重抄模型列表：

```json
{
  "providers": {
    "anthropic": {
      "baseUrl": "https://proxy.example.com/v1"
    }
  }
}
```

使用 `modelOverrides` 可只改内置模型的上下文、名称、费用或兼容参数。不要虚报 `contextWindow`：Pi 依据它计算压缩阈值，写得过大会让请求在 Provider 端直接溢出。

## 选型方法

模型选择至少比较五项：工具调用可靠性、上下文窗口、延迟、价格、图像输入。对于 Rust/前端工程，建议保留一个主力推理模型和一个低成本快速模型，而不是频繁在大量模型间切换。切换 Provider 时，Pi 会转换上下文，但厂商对 thinking、缓存和工具 Schema 的差异仍可能影响结果；关键任务切换后先做一次小请求验证。

## 本章检查清单

- [ ] 能区分 Provider、Model 与 API Protocol
- [ ] 能用 `/model` 和 `--model provider/id:level` 选择模型
- [ ] 凭据没有写入项目 Git
- [ ] 本地服务配置了真实的上下文窗口和输出上限
- [ ] OpenAI 兼容服务按需关闭 developer role/reasoning effort
- [ ] 已为日常任务设置精简的 scoped models

## 延伸阅读

- [Providers](https://pi.dev/docs/latest/providers)
- [Custom Models](https://pi.dev/docs/latest/models)
- [Custom Provider](https://pi.dev/docs/latest/custom-provider)
- [Settings](https://pi.dev/docs/latest/settings)
