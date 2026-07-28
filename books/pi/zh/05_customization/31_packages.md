# 第 31 章：Pi Package 开发与发布

Pi Package 是普通 npm/Git 目录加一份资源清单，用于分发 Extension、Skill、Prompt Template 和 Theme。Package 本身不提供隔离；其中 Extension 仍拥有完整系统权限，Skill 仍可指示模型执行脚本。

## 创建 Package

```text
pi-rust-team-kit/
├── package.json
├── extensions/
│   └── guard.ts
├── skills/
│   └── rust-review/
│       └── SKILL.md
├── prompts/
│   └── review.md
└── themes/
    └── team-dark.json
```

若使用上述约定目录且没有 `pi` manifest，Pi 也会自动发现。正式发布建议显式声明：

```json
{
  "name": "@example/pi-rust-team-kit",
  "version": "1.0.0",
  "type": "module",
  "keywords": ["pi-package"],
  "pi": {
    "extensions": ["./extensions/*.ts"],
    "skills": ["./skills"],
    "prompts": ["./prompts"],
    "themes": ["./themes"]
  },
  "peerDependencies": {
    "@earendil-works/pi-ai": "*",
    "@earendil-works/pi-agent-core": "*",
    "@earendil-works/pi-coding-agent": "*",
    "@earendil-works/pi-tui": "*",
    "typebox": "*"
  }
}
```

只列实际 import 的 peer dependency。第三方运行时库放 `dependencies`，不能只放 `devDependencies`，因为 npm/Git Package 安装默认使用生产依赖。依赖其他 Pi Package 时，需要把它放入 `dependencies` 和 `bundledDependencies`，再从打包后的 `node_modules/...` 路径引用资源；不同 Package 使用独立模块根，不会自动共享。

## 安装与固定版本

```bash
pi install npm:@example/pi-rust-team-kit@1.0.0
pi install git:github.com/example/pi-rust-team-kit@v1.0.0
pi install ./pi-rust-team-kit

pi install -l npm:@example/pi-rust-team-kit@1.0.0
pi list
pi config
pi remove npm:@example/pi-rust-team-kit
```

默认写入全局 `~/.pi/agent/settings.json`；`-l` 写项目 `.pi/settings.json`，受信任项目启动时会自动安装缺失 Package。版本化 npm spec 被视为固定版本，Package 更新命令不会移动它。Git 的 tag/commit ref 同样固定；更新只会把 clone 对齐到配置 ref，想升级需重新安装新 ref。

本地路径不会复制文件，只在 settings 中记录路径；相对路径按 settings 文件位置解析，适合开发，不适合无法共享同样目录结构的团队。

临时试运行不写 settings：

```bash
pi --no-extensions -e npm:@example/pi-rust-team-kit@1.0.0
```

`-e` 主要加载 Package 的 Extension；要验证整个 Package 的 Skill、Prompt 和 Theme，应在隔离配置目录或项目中正式安装后检查 `pi config`。

## 过滤资源

项目可只启用 Package 的一部分：

```json
{
  "packages": [
    {
      "source": "npm:@example/pi-rust-team-kit@1.0.0",
      "extensions": ["extensions/guard.ts"],
      "skills": ["rust-review"],
      "prompts": [],
      "themes": []
    }
  ]
}
```

省略某个 key 表示加载该类型全部资源，`[]` 表示一个也不加载；glob 上可叠加 `!pattern`，`+path`/`-path` 强制包含或排除精确路径。过滤只能缩小 manifest 已允许的范围。

## 发布与审计

发布前执行：

```bash
npm pack --dry-run
npm publish --access public
```

确认 tarball 包含所有 TypeScript、SKILL、Prompt 和 Theme，且不含 `.env`、测试凭据、Session 或内部文档。Gallery 通过 `pi-package` keyword 发现，可在 `pi` 字段加 `image` 或 MP4 `video` 预览。

使用第三方 Package 时检查源码、lockfile、生命周期脚本、依赖树、网络端点、Shell 调用、凭据读取和 Session 上传行为。优先固定 npm 版本或 Git commit，先在容器或无敏感凭据的账号下试运行。升级时阅读 changelog，并保留旧版本以便回滚。

## 本章检查清单

- [ ] manifest 路径与发布 tarball 内容一致
- [ ] 运行时库在 dependencies，Pi 核心包在 peerDependencies
- [ ] 团队安装固定 npm 版本或 Git tag/commit
- [ ] 项目 Package 只有在信任后自动安装执行
- [ ] 未使用的高风险资源通过过滤关闭
- [ ] 发布物不含凭据、Session 和内部数据

## 延伸阅读

- [Pi Packages](https://pi.dev/docs/latest/packages)
- [Extensions](https://pi.dev/docs/latest/extensions)
- [Skills](https://pi.dev/docs/latest/skills)
- [Pi Package Gallery](https://pi.dev/packages)
