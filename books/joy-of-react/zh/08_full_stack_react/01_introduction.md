# 导言

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/00-introduction

![Full Stack React cover](../../images/08_full_stack_react_01_cover.png)

目前为止 我们一直在处理 React 专指客户 在这个模块中,我们要看建筑 *full-stack* 网络应用程序 React.

这是一个特别激动人心的时刻 学习这些东西。 那个 React 团队一直悄悄工作 *years* 关于一些高级的全存储功能(例如:Suspense, React 服务器组件,他们是 *finally* 准备使用。

当我在2023年夏天写这个的时候, 只有一种方法来利用所有的新东西,那就是用 *Next.js*.

[Next.js](https://nextjs.org/) (或者简单地说,它经常被称作"Next") 是一个完全的 React 创建和维护的元框架 [Vercel](https://vercel.com/). 它最初于2016年发行,开创了许多从此在元框架中变得常见的东西,如基于文件的路由.

过去几年来,作为 React 团队一直在重新思考 React Vercel决定积极参与这一进程。 他们基本上重建了下一个 从地面上, 基地在下一个基因 React 特性。 他们甚至雇了几个人 React 核心团队成员,如 [Andrew Clark](https://twitter.com/acdlite) 和 [Sebastian Markbåge](https://twitter.com/sebmarkbage).

结果, Next.js 目前是最现代的 React 元架构。 使用下一个就是一窥未来 React我不得不说,这是相当惊人的。

**All of that said, this isn't a Next.js course.** 大部分时间我们要专注于核心 React 并使用“设置”这个“设置”来描述我们获取这些特征的环境。 归根结底,你还是会学会如何用"Next"来构建一个完整的应用程序,但我们不会覆盖 *everything* 下一个必须提供。

现在 Next.js 是镇上唯一支持现代游戏的游戏 React 特征,但它不会永远保持这样。 其他元框架将赶上,全新的框架也将赶上。 [Waku](https://waku.gg/))会浮出水面。 我要你在这个模块中学习的技能可以转移!

и琌 *exceptionally* 很高兴给你看这些东西 这么多新的门打开了 当我们可以引入一个服务器 在混合。 你会学到这些东西最血流成河的版本,很少 React 开发者了解您在本模块结束时会理解什么 。 @ @ info

> 如果我不使用一个完整的元框架呢?
>
> 有很多生产 React 在世界范围内 *don't* 使用情况 Next.js,或任何其他完整的元框架。 也许你在维持客户端的公司工作 React 应用。 你可能会想知道: **Will anything in this module be relevant for me?**
>
> 我想你还是会从这个舱里得到很多!
>
> 最直接的好处是 你会学到更多关于如何 React 工作时 这个模块继续我们在整个课程中的工作 来理解 React 在更深的层面。 我们将要讨论的许多血缘特征仍然可以用于客户端渲染上下文. 例如,暂停开始作为客户端功能.
>
> 现在,说清楚,这个模块将 *most* 对与他人共事的人有利 Next.js,或者另一个完整的元框架。 但我还是觉得维持客户利益的人 有很多好处 React 应用程序。
>
> 老实说,一旦你看到我们从所有新东西中得到的所有好处, 你可能会被诱惑迁移!

> 下一个 15
>
> 自从发布这个课程以来,Next已经从14版发展到15版. 此发行主要是关于匹配 React 却有几处变化,
>
> 我已更新所有相关项目, React 但我还没有重新拍摄任何影片。 影片中有些东西已经过时,
