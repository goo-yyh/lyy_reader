# 第 41 章：Sandbox 与执行环境

Pi 官方提供的是执行原语，不是内置沙箱。需要隔离时，应在操作系统、容器或虚拟化层建立真正的边界。0.82.1 文档给出三条主要路线：Gondolin、Plain Docker 和 OpenShell。

## 三种官方模式

| 模式 | 被隔离的部分 | 凭据位置 | 适用场景 | 关键限制 |
|---|---|---|---|---|
| Gondolin Extension | 内置工具和 `!` 命令 | Pi 与模型认证留在宿主机 | macOS/Linux 本地开发 | 其他 Extension 工具仍可能在宿主运行 |
| Plain Docker | 整个 Pi 进程 | 通常进入容器 | 简单、可复现的本地隔离 | 读写挂载仍会直接改宿主文件 |
| OpenShell | 整个 Pi 进程及工具 | 可由网关代理注入 | 策略化、本地或远程 Sandbox | 需要 OpenShell Gateway |

### Gondolin：宿主 Pi，工具进入微型虚拟机

Gondolin 是本地 Linux micro-VM。官方示例会覆盖 `read`、`write`、`edit`、`bash`、`grep`、`find`、`ls`，并把 `!` 命令路由到虚拟机。

```bash
cp -R packages/coding-agent/examples/extensions/gondolin \
  ~/.pi/agent/extensions/gondolin
cd ~/.pi/agent/extensions/gondolin
npm install --ignore-scripts

cd /path/to/project
pi -e ~/.pi/agent/extensions/gondolin
```

当前示例要求 Node.js 23.6+、QEMU 和 `@earendil-works/gondolin`。工作目录被挂载到虚拟机的 `/workspace`，所以修改会回写宿主。

最大的认知陷阱是：Extension 本身运行在宿主 Pi 中。只有被它重定向的工具在微型虚拟机里，其他第三方 Extension 注册的工具不会自动获得同样的隔离。

### Docker：把整个 Pi 放进去

以下 Dockerfile 来自官方模式的等价最小实现：

```dockerfile
FROM node:24-bookworm-slim

RUN apt-get update \
  && apt-get install -y --no-install-recommends \
     bash ca-certificates git ripgrep \
  && rm -rf /var/lib/apt/lists/*

RUN npm install -g --ignore-scripts \
  @earendil-works/pi-coding-agent

WORKDIR /workspace
ENTRYPOINT ["pi"]
```

```bash
docker build -t pi-sandbox -f Dockerfile.pi .

docker run --rm -it \
  -e ANTHROPIC_API_KEY \
  -v "$PWD:/workspace" \
  -v pi-agent-home:/root/.pi/agent \
  pi-sandbox
```

这里的命名卷让设置、Session 与认证保留在容器域内。不要随手挂载宿主 `~/.pi/agent`，否则容器将直接获得宿主凭据和历史 Session。

如果希望 Agent 只能检查代码，可先只读挂载：

```bash
docker run --rm -it \
  --read-only \
  --tmpfs /tmp:rw,noexec,nosuid,size=512m \
  --network none \
  -v "$PWD:/workspace:ro" \
  pi-sandbox -p "审查项目，不要修改文件"
```

需要安装依赖或执行测试时，再为包缓存和构建目录创建单独可写卷。不要为了省事把整个宿主目录设成读写。

### OpenShell：策略控制的完整 Sandbox

OpenShell 可以通过 Docker、Podman、VM 或远程 Kubernetes 网关运行 Sandbox，并控制文件、进程、网络、凭据和推理流量。

```bash
openshell gateway add <gateway-url> --name <name>
openshell gateway select <name>
openshell sandbox create --name pi-sandbox --from pi -- pi
```

远程 Sandbox 通常不会绑定宿主目录，应显式上传和下载：

```bash
openshell sandbox upload pi-sandbox ./repo /workspace
openshell sandbox download pi-sandbox /workspace/repo ./repo-out
```

这类“复制进去、审查差异、复制出来”的方式比双向读写挂载更容易形成强边界。

## 生产系统的推荐分层

```mermaid
flowchart LR
    A["Rust / Node API"] --> B["任务队列"]
    B --> C["一次性 Agent Worker"]
    C --> D["独立 Sandbox"]
    D --> E["工作区副本"]
    C --> F["受限业务工具 API"]
    F --> G["PostgreSQL + 审计"]
```

本文建议每个不可信任务使用一次性 Worker 或至少独立 Sandbox：

1. API 只把任务说明、工作区引用和短期令牌放入队列。
2. Worker 创建容器/VM，拉取指定 Commit，而不是共享长期工作树。
3. 业务数据只能通过受限工具 API 访问，不直接下发数据库密码。
4. 输出以 Patch、构建产物或结构化结果返回。
5. 宿主验证 diff、测试、扫描结果后才合并到可信环境。
6. 删除 Sandbox 并撤销临时凭据。

## 最小权限设计

### 文件系统

- 只挂载当前任务目录。
- 源代码可只读，输出写到独立目录。
- 不挂载 `/var/run/docker.sock`、SSH 目录、云配置和整个主目录。
- 限制输出文件数量与总大小，防止磁盘耗尽。

### 网络

- 默认关闭，按任务开放。
- 只允许包仓库、模型 Endpoint 和必要业务 API。
- DNS 与 HTTP 层记录目标域名、流量和响应码。
- 浏览器任务使用独立账号，不复用个人浏览器会话。

### 凭据

- 模型 Key 与业务 Token 分离。
- 业务 Token 绑定用户、任务、资源范围、动作和过期时间。
- 通过代理注入时，不让 Sandbox 看到原始上游 Key。
- 任务结束立即撤销。

### 资源

- CPU、内存、进程数、打开文件数和执行时间都设上限。
- 禁止特权容器，使用非 root 用户。
- 对内核能力、系统调用和设备访问采用默认拒绝。

## 权限弹窗为什么不够

权限确认解决的是“这一次是否执行”，Sandbox 解决的是“即使执行了，最多能造成什么影响”。两者应组合：

```text
用户确认（意图） + 服务端授权（业务权限）
+ Sandbox（破坏半径） + 审计（事后追踪）
```

## 本章检查清单

- [ ] 已明确隔离的是整个 Pi，还是只有部分工具。
- [ ] 工作区、主目录和凭据没有被过度挂载。
- [ ] 网络默认为关闭或允许列表。
- [ ] 生产任务使用短期业务令牌，不把数据库密码交给模型。
- [ ] Sandbox 有资源上限和可确定的销毁流程。
- [ ] 结果回到可信环境前会审查 diff、测试和扫描报告。

## 延伸阅读

- [Pi Containerization](https://pi.dev/docs/latest/containerization)
- [Gondolin 官方示例](https://github.com/earendil-works/pi/tree/main/packages/coding-agent/examples/extensions/gondolin)
- [OpenShell 文档](https://docs.nvidia.com/openshell/about/overview)
- [Pi Security](https://pi.dev/docs/latest/security)
