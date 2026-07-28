# npm 脚本

`package.json` 中的 `scripts` 字段为项目提供稳定、容易记忆的命令名称：

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "test": "vitest run",
    "test:watch": "vitest",
    "lint": "eslint .",
    "format:check": "prettier . --check"
  }
}
```

运行脚本时使用：

```sh
npm run build
```

`start`、`stop`、`test` 和少数生命周期名称可以省略 `run`，但统一写成 `npm run <name>` 能更明确地表明命令来自项目脚本。

执行 package script 时，npm 会把 `node_modules/.bin` 加入 `PATH`。因此，`"vite"` 会调用当前项目安装的版本，无需全局安装。这也让本地和 CI 的行为更可预测。

## 把脚本设计成项目接口

`dev`、`build`、`test`、`lint` 和 `typecheck` 等名称只是惯例，并非强制要求。一个好的脚本应当：

- 只完成一项容易理解的任务。
- 成功时返回退出码 `0`，失败时返回非零值。
- 需要在 CI 中运行时避免交互式提问。
- 能在项目支持的每个操作系统上运行。
- 不把必要配置隐藏在某位开发者的 Shell 中。

在 `--` 后面可以继续传递选项：

```sh
npm run test -- src/components/Button.test.jsx
```

被调用的程序会收到剩余参数；它是否接受该参数，取决于程序自身。

不要全局安装项目 CLI。把它们声明在 `devDependencies` 中并通过脚本调用，可以让可执行程序版本与锁文件保持一致。

运行陌生仓库的脚本前，应先检查脚本定义。Package script 本质上是 Shell 命令，拥有启动它的用户所拥有的权限。
