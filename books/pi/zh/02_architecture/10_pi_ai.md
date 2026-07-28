# 第 10 章：`pi-ai` 模型抽象层

`@earendil-works/pi-ai` 是 Pi 最内层的模型库。它统一 Provider、认证、消息、工具 Schema、流事件、Reasoning、Usage 和成本，但不替你执行工具，也不保存完整 Agent Session。

## Provider、Model 与 API Protocol

| 概念 | 含义 | 示例 |
| --- | --- | --- |
| Provider | 运行时归属，拥有模型目录、认证与流行为 | `anthropic`、`openai`、`openrouter` |
| Model | 可序列化的模型元数据 | ID、上下文长度、输入类型、成本、Reasoning 能力 |
| API Protocol | 实际线上协议适配 | `anthropic-messages`、`openai-responses`、`openai-completions` |

**官方事实**：多个 Provider 可以共享同一种 API 实现；一个 Provider 也可以按模型分派到多种 API。不要用“Provider 名称”推断请求 JSON 格式。

`Models` 集合负责注册 Provider、同步读取最后已知模型、显式刷新动态模型、解析认证，并把请求路由给模型所属 Provider。只需少数厂商时，使用 `providers/anthropic` 等子路径能避免导入完整目录；`providers/all` 的 `builtinModels()` 才会注册全部内置 Provider。

## 最小可运行示例

先设置 `ANTHROPIC_API_KEY`，再执行：

```typescript
// pi-ai-demo.ts
import { createModels, type Context } from "@earendil-works/pi-ai";
import { anthropicProvider } from "@earendil-works/pi-ai/providers/anthropic";

const models = createModels();
models.setProvider(anthropicProvider());

const model = models.getModel("anthropic", "claude-sonnet-4-6");
if (!model) throw new Error("Model not found");

const context: Context = {
  systemPrompt: "请用一句话回答。",
  messages: [
    { role: "user", content: "Pi 的模型层负责什么？", timestamp: Date.now() },
  ],
};

const stream = models.streamSimple(model, context, { reasoning: "off" });
for await (const event of stream) {
  if (event.type === "text_delta") process.stdout.write(event.delta);
}

const message = await stream.result();
context.messages.push(message);
console.log(`\nstop=${message.stopReason}, tokens=${message.usage.totalTokens}`);
```

```bash
npm install @earendil-works/pi-ai
npx tsx pi-ai-demo.ts
```

`streamSimple()` 用统一的 `reasoning` 级别屏蔽 Provider 差异；需要厂商专属参数时用 `stream()`/`complete()`，并通过 `hasApi()` 收窄 API 类型。

## 统一消息与流事件

`Context` 由 `systemPrompt?`、`messages`、`tools?` 组成。标准消息只有三类：

- `user`：文本或图片；
- `assistant`：Text、Thinking、Tool Call 内容块；
- `toolResult`：关联 `toolCallId`，可返回文本、图片、Usage 和错误标记。

流从 `start` 开始，以 `done` 或 `error` 结束。中间包括 `text_*`、`thinking_*`、`toolcall_*`。内容块事件可能交错，消费者必须按 `contentIndex` 关联，不能假设一段文本一定连续输出完才出现 Tool Call。

`toolcall_delta` 中的参数只是对不完整 JSON 的尽力解析，字段可能缺失或截断。只有 `toolcall_end` 后才可校验；自己实现循环时使用 `validateToolCall()`，不要把流式预览参数直接交给业务函数。

工具定义使用 TypeBox Schema，可以序列化并跨进程传递。Schema 约束的是“参数形状”，不是“调用权限”：即使参数完全合法，也可能访问了当前用户无权查看的订单。业务授权、确认、事务和幂等都必须放在真正的工具执行端，而不是交给 `pi-ai`。

对于 Google 兼容性，枚举参数应使用 Pi 导出的 `StringEnum()`，不要假设所有 Provider 都接受 `Type.Enum()` 产生的 `anyOf/const` 结构。严格 Schema 或 Grammar 采样也依赖具体模型能力，`strict: "require"` 在不支持时会让请求失败。

## 认证与模型目录

每个 Provider 自己声明 API Key、OAuth 或环境凭据的解析方式。`createModels()` 默认使用内存 `CredentialStore`；应用可以注入持久实现。显式请求参数优先于已保存凭据和环境来源。

**官方事实**：一旦某 Provider 存在已保存凭据，它就“拥有”该 Provider；OAuth 刷新失败不会静默回退到环境变量，以免意外切换账号或计费来源。

静态读取使用 `getModels()`/`getModel()`；动态目录通过 `refresh()` 显式更新。读取返回最后已知快照，这使 UI 无需把所有模型查询都改成异步网络请求。

## 错误、停止原因与成本

最终 `AssistantMessage.stopReason` 可能是 `stop`、`length`、`toolUse`、`error` 或 `aborted`；`pending` 仅用于流式部分消息。请求启动后的失败进入 `error` 事件和最终消息，而不是从流函数中途抛出。调用方仍需检查 `stopReason`。

`usage` 包括输入、输出、缓存读写、总 Token 与分项成本；Reasoning Token 若 Provider 提供，会作为 `output` 的子集报告。成本来自模型目录费率，只适合计量和提示，不应替代供应商账单。

## 跨 Provider 切换

Pi 会在不同 Provider 间转换历史：用户与 Tool Result 保持不变，跨模型或 API 时，非空 Thinking 会降级为普通文本块，而不是添加特殊标签；redacted/opaque Thinking 可能被丢弃，Provider 特有签名也会按目标模型需要移除。普通文本和 Tool Call 会尽量保留。这让同一个 `Context` 可以换模型继续，但并不保证各厂商对历史 Reasoning 的理解完全相同。

**本文建议**：生产切换模型前记录原 Provider、API、模型与转换原因，并为关键工具流程做跨模型回归测试。

**社区经验**：OpenAI Compatible 只表示协议大致兼容，不代表 Tool Schema、Usage、Reasoning 和错误格式完全一致。接入自建服务时，应从最小文本请求、工具调用、取消和长上下文四组测试开始。

## 本章检查清单

- [ ] 能区分 Provider、Model 和 API Protocol。
- [ ] 知道 `pi-ai` 定义工具但不执行工具。
- [ ] 流式消费者使用 `contentIndex`，不会执行部分参数。
- [ ] 每次调用都会检查 `stopReason` 与 Usage。
- [ ] 动态模型目录通过 `refresh()` 更新。

## 延伸阅读

- [`pi-ai` 完整 README](https://github.com/earendil-works/pi/blob/main/packages/ai/README.md)
- [`pi-ai` 公共类型](https://github.com/earendil-works/pi/blob/main/packages/ai/src/types.ts)
- [Provider 与模型配置](https://pi.dev/docs/latest/providers)
- [自定义 Provider](https://pi.dev/docs/latest/custom-provider)
