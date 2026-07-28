# 附录 D：环境变量与 Provider 凭据

## Pi 进程变量

| 变量 | 作用 |
|---|---|
| `PI_CODING_AGENT_DIR` | 改写配置目录 |
| `PI_CODING_AGENT_SESSION_DIR` | 改写 Session 目录 |
| `PI_PACKAGE_DIR` | 改写 Package 资源目录 |
| `PI_OFFLINE` | 关闭启动期网络操作 |
| `PI_SKIP_VERSION_CHECK` | 关闭版本检查 |
| `PI_TELEMETRY` | 覆盖遥测与 Provider Attribution Header |
| `PI_CACHE_RETENTION=long` | 支持时使用更长 Prompt Cache |
| `PI_SHARE_VIEWER_URL` | `/share` Viewer 地址 |
| `PI_HARDWARE_CURSOR=1` | 显示硬件光标 |
| `HTTP_PROXY`, `HTTPS_PROXY` | 出站代理 |
| `VISUAL`, `EDITOR` | External Editor Fallback |

CLI/RPC 会设置 `PI_CODING_AGENT=true`，SDK 嵌入不会自动设置。

## Bash Tool 注入的 Session 变量

| 变量 | 说明 |
|---|---|
| `PI_SESSION_ID` | 当前 Session ID |
| `PI_SESSION_FILE` | 当前 JSONL 绝对路径，临时会话为空 |
| `PI_PROVIDER` | 当前 Provider |
| `PI_MODEL` | 当前模型 ID |
| `PI_REASONING_LEVEL` | 当前有效 Thinking Level |

它们注入模型可调用的 Bash Tool，不注入用户手工输入的 `!`/`!!` 命令。

## Provider Key

| Provider | 环境变量 | `auth.json` Key |
|---|---|---|
| Anthropic | `ANTHROPIC_API_KEY` / `ANTHROPIC_OAUTH_TOKEN` / `ANTHROPIC_AUTH_TOKEN` | `anthropic` |
| Ant Ling | `ANT_LING_API_KEY` | `ant-ling` |
| OpenAI | `OPENAI_API_KEY` | `openai` |
| Azure OpenAI | `AZURE_OPENAI_API_KEY` | `azure-openai-responses` |
| Google Gemini | `GEMINI_API_KEY` | `google` |
| Google Vertex AI | `GOOGLE_CLOUD_API_KEY`，或 ADC + Project/Location | `google-vertex` |
| Amazon Bedrock | `AWS_BEARER_TOKEN_BEDROCK` | `amazon-bedrock` |
| DeepSeek | `DEEPSEEK_API_KEY` | `deepseek` |
| NVIDIA NIM | `NVIDIA_API_KEY` | `nvidia` |
| Mistral | `MISTRAL_API_KEY` | `mistral` |
| Groq | `GROQ_API_KEY` | `groq` |
| Cerebras | `CEREBRAS_API_KEY` | `cerebras` |
| xAI | `XAI_API_KEY` | `xai` |
| OpenRouter | `OPENROUTER_API_KEY` | `openrouter` |
| Vercel AI Gateway | `AI_GATEWAY_API_KEY` | `vercel-ai-gateway` |
| ZAI Global / China | `ZAI_API_KEY` / `ZAI_CODING_CN_API_KEY` | `zai` / `zai-coding-cn` |
| OpenCode Zen / Go | `OPENCODE_API_KEY` | `opencode` / `opencode-go` |
| Radius | `RADIUS_API_KEY` | `radius` |
| Hugging Face | `HF_TOKEN` | `huggingface` |
| Fireworks | `FIREWORKS_API_KEY` | `fireworks` |
| Together AI | `TOGETHER_API_KEY` | `together` |
| Kimi Coding | `KIMI_API_KEY` | `kimi-coding` |
| Moonshot AI Global / China | `MOONSHOT_API_KEY` | `moonshotai` / `moonshotai-cn` |
| MiniMax Global / China | `MINIMAX_API_KEY` / `MINIMAX_CN_API_KEY` | `minimax` / `minimax-cn` |
| Qwen Token Plan Global / China | `QWEN_TOKEN_PLAN_API_KEY` / `QWEN_TOKEN_PLAN_CN_API_KEY` | `qwen-token-plan` / `qwen-token-plan-cn` |
| Xiaomi MiMo | `XIAOMI_API_KEY` | `xiaomi` |
| Xiaomi Token Plan CN / AMS / SGP | `XIAOMI_TOKEN_PLAN_CN_API_KEY` / `XIAOMI_TOKEN_PLAN_AMS_API_KEY` / `XIAOMI_TOKEN_PLAN_SGP_API_KEY` | `xiaomi-token-plan-cn` / `xiaomi-token-plan-ams` / `xiaomi-token-plan-sgp` |
| Cloudflare Workers AI | `CLOUDFLARE_API_KEY` + `CLOUDFLARE_ACCOUNT_ID` | `cloudflare-workers-ai` |
| Cloudflare AI Gateway | 上述变量 + `CLOUDFLARE_GATEWAY_ID` | `cloudflare-ai-gateway` |
| GitHub Copilot Token | `COPILOT_GITHUB_TOKEN` | `github-copilot` |

特殊认证需要注意：

- Anthropic 的 `ANTHROPIC_AUTH_TOKEN` 作为 Bearer Token 发送，不会当普通 API Key；`ANTHROPIC_OAUTH_TOKEN` 可直接提供 OAuth Token，通过 `/login` 保存的 OAuth 凭据则由 Pi 自动管理和刷新。
- Vertex 可直接使用 `GOOGLE_CLOUD_API_KEY`，也可用 Application Default Credentials；ADC 路径还要求 `GOOGLE_CLOUD_PROJECT`（或 `GCLOUD_PROJECT`）与 `GOOGLE_CLOUD_LOCATION`。
- Bedrock 还支持 `AWS_PROFILE`、标准 IAM Key、ECS Task Role 和 Web Identity；区域等参数按 AWS SDK 规则提供。
- Cloudflare AI Gateway 需要 API Key、Account ID 和 Gateway ID；Workers AI 不需要 Gateway ID。这些值也可放入对应 `auth.json` Credential 的 `env` 对象。
- ChatGPT/Codex、Claude Pro/Max、GitHub Copilot、xAI、OpenRouter 和 Radius 等订阅/OAuth 入口优先通过 `/login` 管理。不要把 `COPILOT_GITHUB_TOKEN` 等长期 Token 当成默认共享方案。
- Azure、Vertex、Bedrock 和自定义 Provider 还可能需要 Endpoint、区域、Header 或模型级设置，使用前查当前 Provider 文档与 `models.json` 说明。

## `auth.json`

```json
{
  "openai": {
    "type": "api_key",
    "key": "$OPENAI_API_KEY"
  }
}
```

Key 支持：

- `!command`：执行命令并使用 stdout；
- `$ENV` 或 `${ENV}`：环境变量；
- `$$`：字面 `$`；
- `$!`：字面 `!`；
- 其他字符串：直接作为 Key。

`auth.json` 凭据优先于进程环境变量。不要提交该文件；不要在诊断日志中打印完整值。

## 延伸阅读

- [Environment Variables](https://pi.dev/docs/latest/environment-variables)
- [Providers](https://pi.dev/docs/latest/providers)
