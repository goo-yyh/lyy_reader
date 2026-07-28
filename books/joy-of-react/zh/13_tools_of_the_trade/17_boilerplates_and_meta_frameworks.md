# 锅炉板和元框架

Source: https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/08-boilerplates-and-meta-frameworks

早年时 React在2015年,开始一个新的 React 应用并不容易。

我们讨论过的所有工具 [ESLint](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/05-eslint) 和 [Babel](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/06-babel) 和 [Webpack](https://courses.joshwcomeau.com/joy-of-react/11-tools-of-the-trade/07-webpack),需要从零开始执行. 开发者需要弄清楚他们需要什么样的插件,以及如何配置它们. 这往往需要几天时间才能真正开始建立应用程序本身!

在推特上流传着这样的记忆:

![A man stands at a chalkboard full of equations and advanced math. With the caption: Marc was almost ready to implement his “hello world” React app](../../images/13_tools_of_the_trade_17_01_a_man_stands_at_a_chalkboard_full_of_equations_and_advanced_math_with_the_captio.png)

这个问题的第一个解决办法是: **boilerplates.**

锅炉板基本上是“预先配置的”空的。 React 应用 最受欢迎的选项之一是 [react-boilerplate](https://github.com/react-boilerplate/react-boilerplate),由Max Stoiber创建.

这些解决办法行之有效,但有两个共同的问题:

1. 制造锅炉板的人有自己的首选工具和惯例。 如果那个开发商真的喜欢 Sass他们会安排它使用 Sass 默认情况下,所有想使用锅炉板的人 最好上车。
2. 所有的复杂性都在那里展示, 它感到压倒一切。 在开始申请之前 会有几十个不可理喻的文件 比如
  
  .travis.yml.
  
  和
  
  Jest.config.js.
  
  .

2016年,美国 React 在Facebook的团队有一个新的想法。 他们释放了 [create-react-app](https://github.com/facebook/create-react-app).

## 创建 React 应用

创建 React App有一个巨大的创新: 将所有的复杂性藏在其中 NPM 依赖性。

具体来说, `react-scripts` 是一个 NPM 管理构建工具的依赖性 。 在引擎盖下,它使用Webpack和Babel和ESLint以及其他许多工具. 故有微细杂染.

它支持框外的一吨常见开发商偏好. 如果你想使用的话 Sass,你可以,不需要配置任何东西。

很久以来,创建 React App是最好的开始方式 React不幸的是,它在过去的几年里一直在受煎熬 React 小组着重全面落实(模块6)。 **These days, Create React App is no longer recommended to use.**

## 构建工具

如果你想快速起立和运行, 有一些现代的建设工具 发挥与创造一样的作用 React 应用。

我个人最喜欢的是 [Parcel](https://parceljs.org/)感觉就像一个灵性接班人:它包括同样伟大的无杂乱无章的开发者经验,但与 *way* 表现更好 例如,它不使用Webpack,而是使用一种基于Rust的捆绑器,称为SWC.

另一种很受欢迎的选择是 [Vite](https://vitejs.dev/).

## Meta 框架

我们从一群开发者手动创建开始 React 从零开始的项目。 随后,开发商开始分享他们的锅炉板. 然后, 构建工具, 如 Create React App和Parcel来了.

这个进化过程还有最后一步: *meta frameworks*.

元框架是在现有框架之上建立的框架,例如 React.

现在最受欢迎的例子是 [Next.js](https://nextjs.org/)。下一个是建立在 React 提供 *ton* * 增加功能。

例如,Next有一个内置路由器,这个路由器支持一吨不同渲染技术. 接下来,我们可以预生 HTML 用于最大性能的文件, 无论是当用户访问页面时, 甚至是当我们构建网站时!

那个 React 团队已完全接受这一趋势。 事实上,血流成河 React 功能类 React 服务器组件可用 *exclusively* 类似下个元框的内部。 我们会更了解这一切 [Module 6](https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react).

其他元框架包括:

- Gatsby
  
  ,使用 React 和图QL
- 重混合
  
  由背后的团队在网络标准之上 打造的全层元框架 React 路由器。

## 开始一个新项目?

好吧,所以我们探索了很多不同的选择 在这个课程。 **If you're starting a brand-new project, what should you use?**

对于严肃的“现实世界”项目,你几乎肯定应该使用元框架。 它们提供了更好的业绩,并提供了一整套特点,使建设大型项目更容易。

**As I write this in mid-2023, I think *Next.js* is the best option.** 这是唯一一个完全融入最新框架的元框架 React 特性。 我用这个 Next.js 对于这个课程平台, 我没有任何遗憾。

**That said, meta-frameworks like Next.js have a significant learning curve.** 如果你只是开始 React和/或你正在建造一个较小的玩具项目, 我建议使用一个建造工具,如 *Parcel*.

本课程的前两个项目使用Parcel 因为我要我们专注于学习 React,并且建立像Parcel这样的工具,使得起来和运行变得容易,没有太多的分心或我们不需要的特征.

所以,它取决于你在哪里 在你的旅程, 以及你计划建设什么样的项目。

> 从一个工具迁移到另一个工具
>
> 因为所有这些工具都是利用 React,一般可以从一个工具迁移到另一个工具. 例如,几年前,我迁移了我的博客 Gatsby (另一个元框架) Next.js.
>
> 我知道一些开发者被“决定瘫痪”所困, 说实话,虽然, **the most important thing is that you get started.** 如果你选错了工具,以后改变不会太麻烦!
