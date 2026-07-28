# 附录 I：Skills、Extensions 与 Packages 对照

| 机制 | 主要用途 | 是否执行代码 | 是否按需加载 | 典型文件 |
|---|---|---:|---:|---|
| `AGENTS.md` | 项目规则与命令 | 否 | 启动加载 | Markdown |
| `SYSTEM.md` | 替换基本角色和 Harness Prompt | 否 | 启动加载 | Markdown |
| `APPEND_SYSTEM.md` | 追加 System Prompt | 否 | 启动加载 | Markdown |
| Prompt Template | 可复用命令文本 | 否 | 用户调用 | `.md` |
| Skill | 专业工作流、脚本与参考 | 脚本可执行 | 是 | `SKILL.md` |
| Extension | 工具、事件、UI、Provider | 是 | 启动加载 | `.ts` |
| Theme | TUI 配色 | 否 | 启动加载 | `.json` |
| Keybindings | 按键映射 | 否 | 启动加载 | `.json` |
| `models.json` | 兼容协议的 Provider/Model | 可执行取 Key 命令 | 启动加载 | JSON |
| Custom Provider | OAuth 或新流协议 | 是 | 启动加载 | Extension |
| Pi Package | 分发以上资源 | 取决于内容 | 取决于资源 | npm/Git |

## 选择决策

```text
只是告诉模型项目规则？           → AGENTS.md
只是复用一段带参数的请求？       → Prompt Template
需要按需加载长工作流/参考？      → Skill
需要工具、事件、状态或 TUI？     → Extension
只增加兼容协议模型？             → models.json
需要新 OAuth / 新流协议？        → Custom Provider
需要给别人安装一整套资源？       → Pi Package
```

## 常见误用

- 把所有知识塞入 System Prompt，导致缓存失效和上下文膨胀；
- 用 Extension 完成一段静态 Prompt 就能解决的事情；
- 在 Skill 脚本中隐藏高权限写操作；
- 用 Theme/Renderer 隐藏真实 Tool Result；
- 为一个 OpenAI Compatible Endpoint 重写完整 Provider；
- 把 Pi Package Catalog 收录当成安全审计。

## 风险从低到高

```text
静态 Theme / Template
→ AGENTS / Skill 指令
→ Skill 脚本
→ Extension / Custom Provider
→ 带安装脚本和大量依赖的第三方 Package
```

“静态”不代表没有 Prompt Injection 风险，“可执行”则意味着还要考虑本地代码执行与供应链。

## 延伸阅读

- [Prompt Templates](https://pi.dev/docs/latest/prompt-templates)
- [Skills](https://pi.dev/docs/latest/skills)
- [Extensions](https://pi.dev/docs/latest/extensions)
- [Pi Packages](https://pi.dev/docs/latest/packages)
