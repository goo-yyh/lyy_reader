# 附录 E：模型、Thinking 与 API Protocol

## `models.json` 核心结构

```json
{
  "providers": {
    "my-provider": {
      "baseUrl": "https://example.com/v1",
      "apiKey": "$MY_API_KEY",
      "api": "openai-responses",
      "models": [
        {
          "id": "my-model",
          "name": "My Model",
          "reasoning": true,
          "input": ["text", "image"],
          "contextWindow": 128000,
          "maxTokens": 16384,
          "cost": {
            "input": 1,
            "output": 4,
            "cacheRead": 0,
            "cacheWrite": 0
          }
        }
      ]
    }
  }
}
```

## 模型字段

| 字段 | 必需 | 默认/作用 |
|---|---:|---|
| `id` | 是 | 发给 API 的 ID |
| `name` | 否 | 默认等于 ID；用于匹配和辅助显示 |
| `api` | 否 | 继承 Provider |
| `reasoning` | 否 | `false` |
| `thinkingLevelMap` | 否 | 模型级 Thinking 映射 |
| `input` | 否 | `["text"]` |
| `contextWindow` | 否 | `128000` |
| `maxTokens` | 否 | `16384` |
| `cost` | 否 | 全 0，单位为每百万 Token |
| `compat` | 否 | Provider 兼容覆盖 |

## Thinking Level

Pi 统一使用：

```text
off → minimal → low → medium → high → xhigh → max
```

具体 Provider 可能只支持其中一部分。`thinkingLevelMap` 的值：

- 省略：使用标准映射；扩展 Level 可能不可用；
- 字符串：发给 Provider 的实际值；
- `null`：明确不支持，UI 隐藏或切换时跳过。

```json
{
  "id": "reasoning-model",
  "reasoning": true,
  "thinkingLevelMap": {
    "minimal": null,
    "low": null,
    "medium": null,
    "high": "high",
    "xhigh": null,
    "max": "max"
  }
}
```

不要假设 Level 名相同就代表相同 Token Budget、延迟或推理质量。

## 常见内置 API 名

实际可用值以 `models` 文档与 `pi-ai` 类型为准。常见协议包括：

- `anthropic-messages`
- `openai-responses`
- `openai-completions`
- `openai-codex-responses`
- `azure-openai-responses`
- `google-generative-ai`
- `google-vertex`
- `bedrock-converse-stream`
- `mistral-conversations`
- `pi-messages`

OpenAI Compatible 服务应优先选择它真实实现的协议，不要看到 `/v1` 就假定所有 Responses、Tool Call、Thinking 与 Usage 字段都兼容。

## 覆盖内置 Provider

只改代理地址而保留模型目录：

```json
{
  "providers": {
    "anthropic": {
      "baseUrl": "https://proxy.example.com/v1"
    }
  }
}
```

只修改特定模型：

```json
{
  "providers": {
    "openrouter": {
      "modelOverrides": {
        "anthropic/claude-sonnet-4": {
          "name": "Claude Sonnet 4 via Bedrock"
        }
      }
    }
  }
}
```

## 选择原则

| 任务 | 优先关注 |
|---|---|
| 日常代码修改 | Tool Call 稳定性、速度、缓存 |
| 大仓库分析 | 上下文、Cache Read 成本、长输出 |
| 业务写操作 | 参数遵循、安全评估、低随机性 |
| 图片理解 | `input` 含 `image` |
| 本地模型 | Tool Schema 支持、上下文模板、硬件 |

## 延伸阅读

- [Models](https://pi.dev/docs/latest/models)
- [Providers](https://pi.dev/docs/latest/providers)
- [Custom Provider](https://pi.dev/docs/latest/custom-provider)
