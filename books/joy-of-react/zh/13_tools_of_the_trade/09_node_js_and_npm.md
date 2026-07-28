# Node联合国 NPM

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/03-node

您需要的最基本工具, 以便开始本地操作 React 项目,是 [Node.js](https://nodejs.org/en/).

这令一些人感到惊讶。 Node.js是一个 *server* 运行时间,一般用于构建后端网络服务器 / API. React 是一个前端框架。 为什么我们需要 Node??

嗯,正如我们谈论 [in Module 1](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/02-jsx#compiling-jsx-into-javascript), React 应用程序需要经过一个汇编步骤,该步骤将改变 JSX 进入平原 JavaScript。该过程通常使用 Node. Js.

我们会学会的 React 开发者依赖 Node 帮助我们完成各种任务 所以这是我们首先需要处理的。

## 安装 Node

Node.js为Windows,macOS,和Linux提供安装器. 去那边 [Node.js Downloads page](https://nodejs.org/en/download/) 并选择你的平台。

就版本而言,我建议使用“LTS”版本。 LTS代表“长期支助”。 你会得到最新的版本 团队致力于维护。 与最新“血缘”版本相比,

> Node 版本管理器
>
> 有时,项目将视具体版本而定。 Node..Js,也许你想做一个 5年的弃置项目 Node 10 及以下各条.
>
> 有几个工具可以让你安装多个版本的 Node.js,并用终端命令在它们之间切换. 我个人用过 [nvm](https://github.com/nvm-sh/nvm) (缩略语: Node 版本经理)多年,没有抱怨.
>
> 通过NVM,您可以在 Node 通过运行实现的版本 :
>
> ```bash
> # Switch to Node 16
> $ nvm use 16
> ```
>
> 你可以改变 Node 版本默认使用,在启动新的终端会话时,通过运行:
>
> ```bash
> # Use Node 16 by default
> $ nvm alias default 16
> ```

## 检查中 Node 版本

您可以检查哪个版本 Node 您正在通过运行使用 `node --version` (或 `node -v` 简而言之).

这在少数情况下是有用的:

- 你想知道你有没有 Node 安装与否( 如果你不安装, 就会出错) 。
- 你刚安装了它,你想知道它是否最新
- 您使用一个版本管理器, 不确定哪个是“ 活动 ” 。

## 运行 Node 当地

一旦你安装 Node你可以打开一个 Node 在终端中通过运行进行翻译 :

```js
node
```

这类似于开发工具中的“控制台”的打开。 这是你快速写作和运行的地方 JavaScript.

这对快速测试小点子很有用。 и禲 `node` 每当我有一些数学需要做的时候,它比使用计算器应用程序更快,更容易!

你可以离开 Node 按键 `ctrl` + `D`.
