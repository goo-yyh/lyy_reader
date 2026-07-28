# 第 48 章：开发 Pi 本身

这一章讨论修改 Pi 上游，而不是编写普通 Extension。Pi 的核心理念是保持最小：大部分用户工作流功能更适合做 Extension，只有跨场景、无法在现有 Hook 上正确实现的能力才可能进入核心。

## 本地开发

```bash
git clone https://github.com/earendil-works/pi.git
cd pi
npm install --ignore-scripts
npm run build
./pi-test.sh
```

仓库是 npm Workspaces Monorepo，主要包：

```text
packages/ai
packages/agent
packages/tui
packages/coding-agent
packages/storage/sqlite-node
packages/server
packages/evals
```

四个核心包锁步发布同一个版本。0.82.1 的 Node Engine 为 22.19+。

## 常用检查

上游贡献前要求：

```bash
npm run check
./test.sh
```

`npm run check` 会执行格式、Lint、类型、固定依赖、导入、Shrinkwrap、安装锁和浏览器 Smoke 等检查。`./test.sh` 运行不依赖真实 LLM 的测试。

不要随意运行带真实 Endpoint 的完整 Vitest；上游规则要求使用 Faux Provider 或指定测试文件，避免环境中存在 Key 时意外触发 E2E。

行为评估：

```bash
npm run eval -- --provider <provider> --model <model>
```

它会产生真实模型费用，只在需要验证模型行为时使用。

## 修改哪一层

| 需求 | 优先位置 |
|---|---|
| 新工作流、权限交互、Todo | Extension / Pi Package |
| 新模型条目 | 模型目录生成流程 |
| 已支持协议的新 Provider | `packages/ai/src/providers` |
| 新 API 协议 | `packages/ai/src/api` |
| Tool Loop 与通用事件 | `packages/agent` |
| CLI、Session、资源、Compaction | `packages/coding-agent` |
| 终端 Component 或渲染 | `packages/tui` |

上游 `AGENTS.md` 明确要求不要直接编辑 `models.generated.ts`，应修改生成脚本并重新生成。

## 代码约束

截至本书基线，上游强调：

- 不使用 `any`，除非确实无法避免；
- 根配置覆盖的 TypeScript 使用可擦除语法，不用 `enum`、`namespace`、参数属性等需要额外 Emit 的特性；
- 不使用动态 Inline Import；
- 单次调用的单行 Helper 倾向内联；
- 外部 API 类型从 `node_modules` 核实，不猜测；
- 直接外部依赖固定精确版本；
- 安装依赖默认 `--ignore-scripts`；
- 不为修复类型问题降级或删掉功能。

这些规则可能随版本变化，真正提交前必须重新阅读仓库根目录 `AGENTS.md` 和 `CONTRIBUTING.md`。

## 调试

### 从源码启动

```bash
/absolute/path/to/pi/pi-test.sh
```

它保留当前工作目录，便于在测试项目中调试源码版 Pi。

### TUI

用固定尺寸 tmux：

```bash
tmux new-session -d -s pi-test -x 100 -y 30
tmux send-keys -t pi-test "/path/to/pi/pi-test.sh" Enter
tmux capture-pane -t pi-test -p
tmux kill-session -t pi-test
```

隐藏的 `/debug` 会写 `~/.pi/agent/pi-debug.log`。日志可能包含发给模型的消息，分享前先脱敏。

### 测试 Extension

把实验放在临时目录，通过：

```bash
pi -ne -e ./extension.ts
```

`-ne` 禁用自动发现的 Extension，但显式 `-e` 仍会加载，适合排除干扰。

## 贡献门槛

Pi 当前对新贡献者有特殊 Gate：

- 新贡献者的 Issue 和 PR 默认自动关闭；
- Maintainer 会检查自动关闭的内容；
- `lgtmi` 允许以后提交 Issue；
- `lgtm` 才允许以后提交 Issue 和 PR；
- 提交 PR 前应先获得 Maintainer 明确的 `lgtm`；
- 不要自行编辑 CHANGELOG，发布记录由 Maintainer 处理。

Issue 应简短、具体、可复现，并使用仓库模板。不要让 Agent 批量创建低质量 Issue 或 PR。

## Fork 与 Rebrand

如果目标是长期维护自己的 Harness，而不是上游贡献，可以通过根 `package.json` 中的 `piConfig` 调整名称与配置目录：

```json
{
  "piConfig": {
    "name": "my-agent",
    "configDir": ".my-agent"
  }
}
```

同时修改 `bin`。上游要求通过 `src/config.ts` 解析包资源，避免直接依赖 `__dirname`，因为 npm 安装、Standalone Binary 和源码运行的目录不同。

Fork 的代价是持续合并 Provider、模型协议、安全修复和 Session 变化。若只是增加工具或工作流，Extension 往往更便宜。

## MIT License

Pi 使用 MIT License，通常允许商业使用、修改、分发和私有部署，但需要保留版权与许可证声明。第三方 Pi Package 及其依赖可能使用不同许可证，必须单独检查。本书不是法律意见。

## 本章检查清单

- [ ] 修改前已判断它是否更适合做 Extension。
- [ ] 重新阅读当前 `AGENTS.md` 与 `CONTRIBUTING.md`。
- [ ] 运行 `npm run check` 和 `./test.sh`。
- [ ] Provider/模型修改遵循生成与测试要求。
- [ ] 未获 `lgtm` 前不会直接提交上游 PR。
- [ ] Fork 决策已考虑长期同步成本。

## 延伸阅读

- [Pi Development](https://pi.dev/docs/latest/development)
- [CONTRIBUTING.md](https://github.com/earendil-works/pi/blob/main/CONTRIBUTING.md)
- [AGENTS.md](https://github.com/earendil-works/pi/blob/main/AGENTS.md)
- [MIT License](https://github.com/earendil-works/pi/blob/main/LICENSE)
