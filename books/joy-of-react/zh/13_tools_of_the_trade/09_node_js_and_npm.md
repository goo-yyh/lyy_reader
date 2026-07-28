# Node.js 与 npm

Node.js 是浏览器之外的 JavaScript 运行时。React 代码最终会在浏览器或其他渲染器中运行，但框架 CLI、测试运行器、编译器和打包器等大量开发工具都运行在 Node.js 上。

两种环境有交集，但并不相同：

- Node 提供文件、进程和服务器相关 API。
- 浏览器提供文档、窗口和用户交互相关 API。
- 两者的现代版本都支持许多 Web 标准，但代码执行时所需的 API 仍必须存在于对应环境。

这一区别可以解释服务端进程中的 `document is not defined`，或未经打包的浏览器代码中的 `process is not defined` 等错误。

## 安装项目支持的版本

新项目应使用仍在积极支持期内的 Node.js 版本。对于已有项目，先检查 `package.json` 中的约束、`.nvmrc` 等版本文件、README 和 CI 配置。版本管理器可以让多个项目使用不同版本，而不必反复替换系统级安装。

确认当前 Shell 实际选中的可执行程序版本：

```sh
node --version
npm --version
```

如果版本与预期不符，在切换版本管理器后打开新终端，再检查 `PATH` 和项目说明。

## 使用 Node 运行 JavaScript

不带文件名运行 `node` 会打开读取—求值—输出循环（REPL），适合进行小实验：

```sh
node
```

在 POSIX 环境的空输入行按 Ctrl+D，或输入 `.exit`，可以退出 REPL。

需要重复执行的任务应写入文件，再明确运行：

```js
// scripts/check-environment.mjs
console.log({
  node: process.version,
  directory: process.cwd(),
});
```

```sh
node scripts/check-environment.mjs
```

`.mjs` 扩展名会选择 ECMAScript 模块。项目也可以在 `package.json` 中设置 `"type": "module"`，让 `.js` 文件采用该模块系统。应遵循现有项目的模块约定，避免无意间混用 CommonJS 和 ESM。
