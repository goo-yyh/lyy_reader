# 第 24 章：选择正确的定制机制

Pi 的定制能力不是一套层层递进的“插件等级”，而是解决不同问题的独立原语。优先选择最静态、最容易审查的机制；只有需要执行代码或拦截生命周期时才写 Extension。

## 选择矩阵

| 需求 | 首选机制 | 是否执行代码 | 典型作用域 |
|---|---|---:|---|
| 项目命令、规范、边界 | `AGENTS.md` | 否 | 全局/目录层级 |
| 完全改变 Agent 基础角色 | `SYSTEM.md` | 否 | 全局/项目 |
| 在默认角色上追加稳定规则 | `APPEND_SYSTEM.md` | 否 | 全局/项目 |
| 可复用的完整提示 | Prompt Template | 否 | 全局/项目/Package |
| 按需专业工作流与参考资料 | Skill | 可包含脚本 | 全局/项目/Package |
| 新工具、事件拦截、命令、UI | Extension | 是 | 全局/项目/Package/CLI |
| 增加兼容端点和模型 | `models.json` | 可执行取密钥命令 | 全局 |
| 自定义协议、OAuth、动态模型 | Provider Extension | 是 | Extension |
| 对外分发上述资源 | Pi Package | 取决于内容 | npm/Git/本地 |

## 决策顺序

以“审查 Rust PR”为例：

1. 只需说明格式、检查命令：写项目 `AGENTS.md`。
2. 需要用户输入 `/review-rust` 展开固定提示：写 `prompts/review-rust.md`。
3. 需要按任务读取 Clippy 规范、调用辅助脚本：写 `skills/rust-review/SKILL.md`。
4. 需要自动读取 Git diff、拦截危险命令、显示确认框：写 Extension。
5. 需要在多个团队安装：再把 Extension、Skill 和 Prompt 组合成 Package。

不要为了一个静态提示创建 Extension。代码机制拥有当前用户的文件、进程和网络权限，审计与升级成本明显更高。

## 全局、项目和临时作用域

全局资源位于 `~/.pi/agent/`，适合个人习惯；项目资源位于 `.pi/`，适合团队共同维护，但只有项目受信任后才加载和执行。临时试验使用 CLI：

```bash
pi --no-extensions -e ./experiment.ts
pi --no-skills --skill ./skills/rust-review
pi --no-prompt-templates --prompt-template ./prompts/review.md
pi --no-themes --theme ./themes/demo.json
```

显式路径在 `--no-*` 时仍会加载，可确保试验只包含目标资源。验证完成后再移入自动发现目录，才能通过 `/reload` 热重载。

## 组合时的责任边界

这些机制会同时影响最终行为：

- SYSTEM/APPEND 和 AGENTS 影响 System Prompt；
- Skill 的名称与描述常驻提示，正文由模型按需读取；
- Prompt Template 在用户提交前展开成普通 user prompt；
- Extension 可在 `input` 阶段改写原始输入，在 `before_agent_start` 改写系统提示，在 `context` 阶段裁剪消息；
- Tool 本身的 description 是模型可见的 Schema 元数据；
- Package 只负责分发，不提供额外沙箱。

因此，冲突应在设计时消除。例如不要让 Prompt 说“只读”，同时让 Extension 自动执行写操作；不要给两个 Extension 注册同名工具。命令重名时 Pi 会保留并用 `/name:1`、`/name:2` 区分，但这更适合诊断，不应成为正式工作流。

## 风险分级

从低到高可按以下顺序审查：

1. Theme、Keybindings：主要影响显示和交互；
2. Prompt Template、AGENTS、SYSTEM：可通过模型间接引导工具；
3. Skill：可能指示模型执行脚本；
4. Extension：加载时即可执行任意 Node.js 代码；
5. 含安装依赖或远程 Provider 的 Package：还包含供应链与数据外发风险。

Project Trust 只决定是否加载项目动态资源，不限制已加载 Extension 或模型工具的操作权限。真正隔离仍需容器、虚拟机、只读挂载和网络策略。

## 本章检查清单

- [ ] 静态规则没有被不必要地实现为 Extension
- [ ] 每项定制有明确的全局/项目/临时作用域
- [ ] 测试资源时使用 `--no-*` 构造最小环境
- [ ] Prompt、Skill 和 Tool 的职责没有互相冲突
- [ ] Package 安装前按最高风险资源审查
- [ ] Project Trust 没有被误当成运行时沙箱

## 延伸阅读

- [Using Pi](https://pi.dev/docs/latest/usage)
- [Prompt Templates](https://pi.dev/docs/latest/prompt-templates)
- [Skills](https://pi.dev/docs/latest/skills)
- [Extensions](https://pi.dev/docs/latest/extensions)
- [Pi Packages](https://pi.dev/docs/latest/packages)
