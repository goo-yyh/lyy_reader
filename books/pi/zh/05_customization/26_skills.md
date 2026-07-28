# 第 26 章：Skills 开发

Skill 是按需加载的能力包：启动时 Pi 只扫描名称、描述和路径，把索引加入 System Prompt；任务匹配时模型再用 `read` 打开完整 `SKILL.md`。这就是渐进式披露，可避免所有专业流程永久占用上下文。

## 位置与发现

- 全局：`~/.pi/agent/skills/`、`~/.agents/skills/`
- 项目：`.pi/skills/`、当前目录及祖先的 `.agents/skills/`
- Package、settings 的 `skills`、CLI `--skill`

`.agents/skills/` 向上发现到 Git 根；项目 Skill 只有受信任后才加载。在 `.pi/skills/` 和全局 Pi skills 根目录，顶层 `.md` 可作为单文件 Skill；所有位置都会递归发现包含 `SKILL.md` 的目录。

## 创建 Rust/Axum 审查 Skill

```text
.pi/skills/rust-axum-review/
├── SKILL.md
├── references/
│   └── checklist.md
└── scripts/
    └── check.sh
```

`SKILL.md`：

````markdown
---
name: rust-axum-review
description: 审查 Rust Axum HTTP 接口的状态提取、错误映射、SQLx 使用与测试。用户要求审查 Axum handler、repository 或 API 安全性时使用。
compatibility: Requires cargo and rg.
---

# Rust Axum Review

1. 先读取项目 `AGENTS.md`、目标 handler、DTO、repository 和测试。
2. 按 [检查表](references/checklist.md) 审查。
3. 运行：

```bash
bash scripts/check.sh
```

4. 不直接修改代码，除非用户明确要求。
5. 输出：严重级别、文件位置、证据、建议修复和缺失测试。
````

脚本中的相对路径应按 Skill 目录解释；若脚本需要在项目根执行，要在说明中显式 `cd` 或传入项目路径，不要依赖不明确的当前目录。

## Frontmatter 规则

`name` 必填，1—64 字符，只能用小写字母、数字和连字符，不能首尾为连字符或连续两个连字符。`description` 必填且最多 1024 字符；缺 description 的 Skill 不会加载。可选字段有 `license`、`compatibility`、`metadata`、实验性的 `allowed-tools`，以及：

```yaml
disable-model-invocation: true
```

该值为 true 时 Skill 不出现在系统提示，只能由用户 `/skill:name` 显式调用。Pi 对多数 Agent Skills 标准违规只警告仍加载，但缺失 description 是例外。同名冲突会警告并保留先发现的 Skill。

## 调用与验证

```text
/skill:rust-axum-review src/users/handler.rs
```

参数会作为 `User: <args>` 追加到 Skill 内容。普通情况下模型也可能根据 description 主动加载，但关键流程应显式调用，避免依赖模型判断。配置：

```json
{
  "enableSkillCommands": true,
  "skills": ["~/.codex/skills", "~/.claude/skills"]
}
```

可复用其他 Harness 的 Skill，但仍需检查工具名、路径约定和平台命令是否兼容。

## 设计与安全

Skill 适合“带参考资料的工作流”，不适合注册新工具或强制拦截操作；后者应写 Extension。`allowed-tools` 仍是实验字段，不能替代权限系统。第三方 Skill 可要求模型运行任意脚本，应像审查代码依赖一样阅读 `SKILL.md`、scripts、安装步骤和网络访问，再决定是否信任。

高质量 Skill 的测试至少覆盖：description 能否正确触发、不相关任务是否误触发、引用文件路径是否可读、脚本失败是否给出清晰错误、在 macOS/Linux/Windows 目标环境是否兼容。

## 本章检查清单

- [ ] name 与 description 符合格式且描述了触发场景
- [ ] 主文件保持精简，详细资料放入 references
- [ ] 脚本路径和工作目录约定明确
- [ ] 关键流程可通过 `/skill:name` 强制调用
- [ ] 第三方 Skill 的脚本与网络行为已审计
- [ ] 需要强制拦截或新工具时改用 Extension

## 延伸阅读

- [Pi Skills](https://pi.dev/docs/latest/skills)
- [Agent Skills Specification](https://agentskills.io/specification)
- [SDK：Skills](https://pi.dev/docs/latest/sdk)
- [Pi Packages](https://pi.dev/docs/latest/packages)
