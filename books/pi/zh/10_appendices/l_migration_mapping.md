# 附录 L：旧名称与迁移表

Pi 于 2026 年 5 月迁移到 Earendil。`0.74.0` 是新 npm Scope 的首个版本。

| 旧名称 | 当前名称 |
|---|---|
| `badlogic/pi-mono` | `earendil-works/pi` |
| `earendil-works/pi-mono`（迁移期链接） | `earendil-works/pi` |
| `@mariozechner/pi-ai` | `@earendil-works/pi-ai` |
| `@mariozechner/pi-agent-core` | `@earendil-works/pi-agent-core` |
| `@mariozechner/pi-coding-agent` | `@earendil-works/pi-coding-agent` |
| `@mariozechner/pi-tui` | `@earendil-works/pi-tui` |

安装新版：

```bash
npm uninstall -g @mariozechner/pi-coding-agent
npm install -g --ignore-scripts \
  @earendil-works/pi-coding-agent
```

源码导入同步替换：

```diff
- import { Agent } from "@mariozechner/pi-agent-core";
+ import { Agent } from "@earendil-works/pi-agent-core";
```

## 迁移检查

```bash
rg '@mariozechner|badlogic/pi-mono|earendil-works/pi-mono' .
npm ls @mariozechner/pi-ai @mariozechner/pi-agent-core \
  @mariozechner/pi-coding-agent @mariozechner/pi-tui
```

对第三方 Package 还要检查：

- `peerDependencies` 是否仍锁旧 Scope；
- Bundle 是否内嵌另一套 Pi 类型；
- README 命令是否过期；
- Extension API 是否使用已删除方法；
- Session/Provider 示例是否对应当前版本。

某些官方文档与历史 Release 页面仍可能保留 `pi-mono` 链接，它们不必然意味着内容错误；涉及命令和 API 时应以当前 `main`、最新版本文档和已安装类型为准。

## 延伸阅读

- [Pi Has a New Home](https://pi.dev/news/2026/5/7/pi-has-a-new-home)
- [Pi 0.74.0](https://pi.dev/news/releases/0.74.0)
- [当前 GitHub 仓库](https://github.com/earendil-works/pi)
