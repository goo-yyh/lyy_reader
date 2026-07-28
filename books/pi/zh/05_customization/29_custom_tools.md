# 第 29 章：自定义工具与业务工具

Tool 是模型可以主动调用的受控函数。一个可用 Tool 需要清晰 description、严格参数 Schema、可取消执行、有限输出和明确错误语义。业务权限不能交给模型参数决定：登录用户、tenant 和 Token 应来自服务端上下文，而不是让模型传入。

## 查询型 Tool 实战

下面的 Extension 调用 Rust 后端统计接口。枚举使用 `StringEnum`，因为 `Type.Union`/`Type.Literal` 与部分 Google API 不兼容：

```typescript
import { StringEnum } from "@earendil-works/pi-ai";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { Type } from "typebox";

const Params = Type.Object({
  range: StringEnum(["7d", "30d", "90d"] as const),
  groupBy: StringEnum(["day", "week"] as const),
});

export default function (pi: ExtensionAPI) {
  pi.registerTool({
    name: "sales_summary",
    label: "Sales Summary",
    description:
      "Query authorized sales totals and time series for the current user.",
    promptSnippet: "Query authorized sales metrics",
    promptGuidelines: [
      "Use sales_summary for sales totals; never invent missing metrics.",
    ],
    parameters: Params,

    async execute(_id, params, signal, onUpdate) {
      onUpdate?.({
        content: [{ type: "text", text: "正在查询销售数据…" }],
        details: { stage: "request" },
      });

      const response = await fetch(
        `http://127.0.0.1:3000/agent/sales?range=${params.range}&groupBy=${params.groupBy}`,
        {
          headers: {
            Authorization: `Bearer ${process.env.AGENT_SERVICE_TOKEN ?? ""}`,
          },
          signal,
        },
      );

      if (!response.ok) {
        throw new Error(`Sales API failed: HTTP ${response.status}`);
      }

      const data = await response.json() as {
        total: number;
        currency: string;
        points: Array<{ period: string; amount: number }>;
      };

      return {
        content: [{
          type: "text",
          text: JSON.stringify(data),
        }],
        details: data,
      };
    },
  });
}
```

后端必须根据服务身份和当前用户重新做 RBAC、数据范围过滤和参数上限检查。Tool description 只是引导模型，不是授权机制。真实部署可让 Extension 访问受限 Unix socket/localhost sidecar，避免把高权限 Token 暴露给项目进程。

## 结果、错误和进度

`content` 会发送给模型，应简洁、自解释；`details` 用于渲染和恢复状态，可保留结构化数据。Tool 内部调用模型时，将其 `Usage` 汇总到返回值 `usage`，Pi 才能计入底栏和 Session 总成本。

`onUpdate` 只发送部分进度，不替代最终结果。取消时应把 `signal` 传给 fetch、`pi.exec` 和可取消 SDK。参数或业务失败应 throw，使最终 toolResult 的 `isError` 为 true。返回 `{ details: { error } }` 仍被视为成功。

## 输出与并发

Tool 默认可能并行执行。大输出必须截断：Pi 导出的 `DEFAULT_MAX_BYTES` 为 50KB、`DEFAULT_MAX_LINES` 为 2000。文件读取/搜索用 `truncateHead`，日志用 `truncateTail`，并在 content 中说明完整输出文件位置。

自定义文件写 Tool 应与内置 `edit`/`write` 共用队列：

```typescript
import { withFileMutationQueue } from
  "@earendil-works/pi-coding-agent";
import { resolve } from "node:path";

const path = resolve(ctx.cwd, params.path.replace(/^@/, ""));
return withFileMutationQueue(path, async () => {
  // 在队列内部完成完整 read-modify-write
  return {
    content: [{ type: "text", text: `Updated ${params.path}` }],
    details: {},
  };
});
```

必须传解析后的真实目标路径，并把整个 read-modify-write 放入临界区；只锁最终 write 仍可能丢失并发改动。

## 写操作工具的业务设计

审批工单、退款、发邮件等非幂等操作不要做成“一个参数直接执行”。推荐拆成：

1. 查询/预览 Tool，返回业务对象版本和可见变更；
2. Extension UI 向用户展示并明确确认；
3. 执行 Tool 携带服务端生成的短期 approval token 与 idempotency key；
4. 后端再次检查用户、版本、权限和重复请求；
5. 结果写审计日志。

Print/JSON 没有 UI 时必须拒绝确认型写操作。`terminate: true` 只能提示当前 Tool batch 后不再自动调用模型，且同批所有最终结果都为 terminate 才生效；它不是事务提交。

## 本章检查清单

- [ ] 参数 Schema 严格，枚举使用 `StringEnum`
- [ ] 用户、tenant 和高权限凭据不由模型参数提供
- [ ] fetch/命令支持 AbortSignal
- [ ] 失败通过 throw 表示，嵌套模型成本写入 usage
- [ ] 大输出按用途截断并提供完整结果位置
- [ ] 写操作具备确认、幂等、版本检查和审计

## 延伸阅读

- [Extensions：Custom Tools](https://pi.dev/docs/latest/extensions)
- [Tool Examples](https://github.com/earendil-works/pi/tree/main/packages/coding-agent/examples/extensions)
- [Output Truncation Example](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/examples/extensions/truncated-tool.ts)
- [Structured Output Example](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/examples/extensions/structured-output.ts)
