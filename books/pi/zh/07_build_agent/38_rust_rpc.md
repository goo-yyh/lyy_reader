# 第 38 章：通过 RPC 与 Rust 集成

> 版本基线：Pi 0.82.1；协议核实日期：2026-07-28。

Rust 不能直接链接 TypeScript SDK，但可以把 Pi 作为 Sidecar 进程：Rust 管理 HTTP、认证、数据库与任务；Pi 通过 stdin 接收命令，并把响应和 Agent Event 以 stdout JSONL 输出。stderr 只用于诊断，不能和协议流混用。

## 协议要点

启动命令：

```bash
pi --mode rpc --no-session
```

生产中通常去掉 `--no-session`，或传 `--session-dir <path>`。每条记录是一个 JSON 对象和一个 LF（`\n`）；客户端只能按 LF 分帧，可兼容性地移除 LF 前的 `\r`。JSON 字符串中的 U+2028/U+2029 不是分隔符。

请求可带 `id`，对应 `type:"response"` 会返回同一个 ID；Agent Event 通常没有 ID。`prompt` 的成功响应只表示请求已接受或排队，后续失败出现在事件流中。最终完成要等待 `agent_settled`，不能看到 `agent_end` 就停止——后者之后仍可能发生自动重试、压缩重试或 Follow-up。

## 可运行的最小 Rust 客户端

`Cargo.toml`：

```toml
[package]
name = "pi-rpc-demo"
version = "0.1.0"
edition = "2024"

[dependencies]
anyhow = "1"
serde_json = "1"
tokio = { version = "1", features = ["full"] }
```

`src/main.rs`：

```rust
use std::process::Stdio;

use anyhow::{bail, Context, Result};
use serde_json::{json, Value};
use tokio::{
    io::{AsyncBufReadExt, AsyncWriteExt, BufReader},
    process::Command,
};

#[tokio::main]
async fn main() -> Result<()> {
    let mut child = Command::new("pi")
        .args(["--mode", "rpc", "--no-session"])
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .context("无法启动 pi；请确认命令已安装并可从 PATH 找到")?;

    let mut stdin = child.stdin.take().context("缺少 stdin")?;
    let stdout = child.stdout.take().context("缺少 stdout")?;
    let stderr = child.stderr.take().context("缺少 stderr")?;

    // 必须持续排空 stderr，否则子进程可能因管道写满而阻塞。
    let stderr_task = tokio::spawn(async move {
        let mut lines = BufReader::new(stderr).lines();
        while let Ok(Some(line)) = lines.next_line().await {
            eprintln!("[pi] {line}");
        }
    });

    let request = json!({
        "id": "prompt-1",
        "type": "prompt",
        "message": "用中文概括当前目录结构，不要修改文件"
    });
    stdin.write_all(request.to_string().as_bytes()).await?;
    stdin.write_all(b"\n").await?;
    stdin.flush().await?;

    let mut stdout = BufReader::new(stdout);
    let mut record = String::new();
    let mut accepted = false;

    loop {
        record.clear();
        if stdout.read_line(&mut record).await? == 0 {
            bail!("Pi 在 agent_settled 前关闭了 stdout");
        }
        if record.ends_with('\n') { record.pop(); }
        if record.ends_with('\r') { record.pop(); }
        if record.is_empty() { continue; }

        let value: Value = serde_json::from_str(&record)
            .with_context(|| format!("非法 RPC JSON: {record}"))?;

        match value["type"].as_str() {
            Some("response") if value["id"] == "prompt-1" => {
                if value["success"] != true {
                    bail!("Prompt 被拒绝: {}", value["error"]);
                }
                accepted = true;
            }
            Some("message_update")
                if value["assistantMessageEvent"]["type"] == "text_delta" =>
            {
                if let Some(delta) =
                    value["assistantMessageEvent"]["delta"].as_str()
                {
                    print!("{delta}");
                }
            }
            // 最小客户端没有交互 UI：对确认/输入请求一律取消。
            Some("extension_ui_request") => {
                let method = value["method"].as_str().unwrap_or("");
                if matches!(method, "select" | "confirm" | "input" | "editor") {
                    let reply = json!({
                        "type": "extension_ui_response",
                        "id": value["id"],
                        "cancelled": true
                    });
                    stdin.write_all(reply.to_string().as_bytes()).await?;
                    stdin.write_all(b"\n").await?;
                    stdin.flush().await?;
                }
            }
            Some("extension_error") => eprintln!("\n{value}"),
            Some("agent_settled") if accepted => break,
            _ => {}
        }
    }

    println!();
    stdin.shutdown().await?; // EOF 会让 RPC 进程清理并退出。
    let status = child.wait().await?;
    stderr_task.await?;
    if !status.success() {
        bail!("Pi 退出状态: {status}");
    }
    Ok(())
}
```

运行前先用普通 `pi` 完成登录，再执行 `cargo run`。这个客户端同时做到：严格 LF 分帧、请求关联、流式文本、stderr 排空、无 UI 时默认拒绝，以及等待真正 settled。

## 常用命令映射

| 目标 | RPC 命令与关键字段 |
|---|---|
| 发起请求 | `prompt { message, images?, streamingBehavior? }` |
| 运行中改方向 | `steer { message }` |
| 完成后继续 | `follow_up { message }` |
| 中止 | `abort` |
| 查询状态/消息 | `get_state`、`get_messages` |
| 模型与思考 | `set_model {provider, modelId}`、`set_thinking_level {level}` |
| 新建/恢复 | `new_session`、`switch_session {sessionPath}` |
| 分支/复制 | `fork {entryId}`、`clone` |
| 压缩 | `compact {customInstructions?}` |

运行中再次发送 `prompt` 必须带 `"streamingBehavior":"steer"` 或 `"followUp"`，否则返回错误。`switch_session`、`new_session` 和 `fork` 可能被 Extension 取消，必须检查响应中的 `data.cancelled`。

## 进程管理方案

- **一活动 Session 一进程**：最容易监管和隔离，适合初版。
- **一用户一进程**：可复用缓存，但用户同时开多个 Session 时需调度。
- **进程池**：利用率高，必须彻底重置 cwd、Session、资源和凭据，不适合未经验证就采用。
- **Node Pi Service + Rust API**：Pi 由独立 Node 服务用 SDK 管理，Rust 只调内部 API；适合需要集中扩展管理的集群。

Rust 服务应记录 `pid/sessionId/tenantId` 映射，设置空闲超时，收到取消时先发 `abort`，超时再终止进程。stdout 必须始终有消费者；写 stdin 要经过单写者 Channel，避免多任务把两个 JSON 对象交错到同一行。

## 本章检查清单

- [ ] stdout 只按 LF 分帧，stderr 被独立持续排空。
- [ ] 每个请求都有唯一 ID，响应与事件分别处理。
- [ ] 完成信号使用 `agent_settled`，不是 `agent_end`。
- [ ] Extension UI 在无前端时默认取消，而非自动同意。
- [ ] 同一进程的 stdin 只有一个序列化写入者。
- [ ] 子进程有超时、Abort、退出检测和 Session 归属记录。

## 延伸阅读

- [RPC 协议](https://pi.dev/docs/latest/rpc)
- [RPC 类型源码](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/src/modes/rpc/rpc-types.ts)
- [严格 JSONL 实现](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/src/modes/rpc/jsonl.ts)
- [SDK 与 RPC 选择](https://pi.dev/docs/latest/sdk)
