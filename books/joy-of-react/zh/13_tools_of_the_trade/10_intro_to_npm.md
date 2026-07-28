# 介绍 NPM

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/03.01-npm

NPM 代表“Node 软件包管理器”。 这是一种命令行工具,允许开发者下载和管理依赖性. 它会被捆绑在一起 Node..js,所以你不需要安装任何东西。 通过安装免费获得 Node. Js.

术语 "NPM" 也可指 *NPM repository*拥有超过100万个公共图书馆 JavaScript 软件包。

当一个新的版本 React 释放时, React 开发者将其发布到 NPM 数据库。 然后,像你和我这样的开发者可以使用 NPM 命令行工具。

让我们来谈谈如何使用 NPM 命令行工具。

> 其他CLI工具
>
> 当涉及到 NPM 存储器,真的没有任何竞争。 几乎每个人都从 NPM 仓库。 *
>
> 然而,在CLI工具方面,有几个竞争者。
>
> 最受欢迎的是 [Yarn](https://classic.yarnpkg.com/en/docs/cli/)。它基本上是一种替代方式,可以与 NPM 数据库。
>
> 雅恩通过提供更快的速度和更安全的经验而上升到显要地位. 然而,在这之后的几年里, NPM 并提供了许多相同的特征。 同时,雅恩采用了一种不兼容所有 NPM 软件包。
>
> 为了让事情变得简单,我们会坚持 NPM CLI.

## 显示文件

每个使用的项目 NPM 将有一个中央列表文件名为 `package.json`。这里有一个简单的例子:

```json
{
  "name": "my-project",
  "scripts": {
    "dev": "parcel public/index.html",
    "build": "parcel build public/index.html",
  },
  "dependencies": {
    "react": "18.2.0",
    "react-dom": "18.2.0",
  }
}
```

与此相关的是 `dependencies` 对象。 我们下载到的文件音轨 NPM 数据库。 举个例子,我们下载了 `react` 软件包版本18.2.0,以及 `react-dom` (原始内容存档于2018-03-0). version 18.2.0.

我们可以创造新的 `package.json` 通过运行以下命令而存档 :

```
npm init
```

你会被问到一些问题。 答案并不重要,而且以后很容易改变。 你可以用旗子打来跳过问题: `npm init -y`.

**Depending on your tooling setup, you may or may not have to do this.** 和Parcel一起,我们确实需要提供自己的 `package.json`与 Next.js (在模块 6 中讨论),此文件是自动为我们创建的.

## 安装依赖关系

一旦你有一个 `package.json` 文件中,您可以添加一个新的依赖性 `npm install` 命令 :

```
npm install some-package-name
```

当你运行这个命令, `npm` 命令行工具将搜索 NPM 名为软件包的仓库 `some-package-name`。如果存在,该软件包的最新版本将被下载。

和计算机上的应用程序不同 **NPM dependencies are project-specific.** 它们没有被安装到全球,它们被下载到项目内的一个本地目录中。 `node_modules`换句话说,项目之间并不共享依赖关系。 如果您有五个项目全部使用 React,你会有5份 React 依赖你的机器。

除了下载软件包外,这个命令还将更新工程的 `package.json` 文件,以便跟踪此依赖。

您可以同时通过空间分隔安装多个依赖。 例如,与 React,我们需要两个不同的包(`react` 和 `react-dom`),所以我们可以这样做:

```
npm install react react-dom
```

> 依赖关系
>
> 那个 `package.json` 明确区分“相互依存”和“相互依存”。
>
> “devdependency”是开发者专用的依赖性,但并未运往最终用户。 例如,Babel一般是依赖性的,因为它有助于 *generate* 最后的捆绑,它不包括 *in* 捆绑
>
> **This distinction doesn't really matter, though.**
>
> 记住这一点很有帮助 NPM 和 Node 主要是用于构建服务器和API后端的工具. 在这些情况下,实际上必须区分它们, 因为它会控制哪个依赖 被下载到哪个计算机。
>
> 从前端背景来看, Node 是否决定哪些依赖性被运至终端用户。 这都是由Webpack之类的工具决定的 Webpack不在乎我们 `package.json` 配置 。
>
> **Here's my advice:** 安装一切作为依赖。 绝对不要对依赖性大惊小怪 无论哪种方式,你的捆绑都会是完全相同的大小,实际效果是零的.

## 补充依赖关系

每时每刻,事情变得有点怪异。

如果遇到怪异的虫子,毫无道理,那么把第三方代码全部炸掉,重新安装起来会很有帮助. 这是 JavaScript "你试过关闭它吗?"

好消息是,因为我们正在储存 关于依赖性的信息 `package.json`我们总是可以从中取出新鲜的拷贝 NPM 数据库。

首先删除 `node_modules` 来自命令行的目录 :

```
rm -rf node_modules
```

然后,用以下命令重新安装:

```
npm install
```

那个 `npm` 命令行工具将看到,在 `package.json` 明显,而且实际上没有一个是可用的。 因此,它将创造一个新的 `node_modules` 目录和下载每个列出的依赖关系的新副本。

## 锁定文件

当您安装依赖时, 将创建/ 更新新文件 : `package-lock.json`.

这被称为 *lockfile*它将把项目中的所有依赖性“锁定”为一个具体版本。

这在团队工作时很重要 它保证团队中的每一个开发者 都会在他们身上有相同的代码 `node_modules` 文件夹。 它在开发者之间产生了更加一致的经验.

这看起来有点奇怪... *already* 追踪我们使用的版本 `package.json` 档案? 为什么我们需要第二个文件来追踪?

锁文件之所以有必要,有两个原因:

1. 版本为:
  
  软件包.json
  
  经常有一些“摇摆的房间”。 它们并不总是精确匹配特定版本(例如.
  
  18.1.2
  
  ). 一般来说,它们与主要版本(例如.
  
  18.x 电话
  
  ).
2. 我们
  
  软件包.json
  
  只列出
  
  直接依赖关系
  
  而不是任何次级依赖

例如,安装时 `react` 和 `react-dom`实际上,你会结束 下载其他几个 NPM 软件包,包括:

- js-tokes 语句
- 松动增强
- 对象指定
- 调度器

这些软件包由内部使用 `react` 和 `react-dom`.

这可以深入许多层面。 举例来说, `js-tokens` 软件包有它自己的一套~10个依赖。 您可能只安装 5 或 10 个顶级依赖关系, 并结束 *hundreds* 软件包 `node_modules` 文件夹。 `package.json` 完全不跟踪子依赖。

如果您使用Git这样的版本控制系统,您会希望确保锁定文件被跟踪. 这样一来,当另一个开发者将工程安装在他们的本地机器上时,它就会包括锁文件,最后他们就会与完全相同的依赖关系.

> 锁文件就像贝塔鱼
>
> 其他CLI工具也有锁文件. Yarn其实是提出这个想法的工具:如果你使用Yarn,你最终会生成一个本地的 `yarn.lock` 文档。 它服务于同样的目的——锁定依赖树中每个依赖的版本——但使用不同的内部结构.
>
> 亚恩和 NPM 我无法想象他们之间的任何重大差异。 *significant*我是说... *things you would actually notice as a developer*). **The most important thing is to pick one and stick with it.**
>
> 如果在 NPM 和雅恩,你会与 `package-lock.json` *and* `yarn.lock`情况不妙 锁文件像Betta鱼;它们合作不善. 一个锁文件的整个点是保证安装之间的相同版本,但有两个独立的锁文件,你就会失去这个保证;如果它们在不同的时间生成,它们可能包含略微不同的版本.
>
> 这就是为什么,在这个过程中,我们坚持 NPM。这不是 *better* 比雅恩,但我们需要选一个 坚持下去,我已经选择了 NPM.
