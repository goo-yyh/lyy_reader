# 介绍 Next.js

Source: https://courses.joshwcomeau.com/joy-of-react/06-full-stack-react/03-nextjs

正如我在模块顶部提到的, Next.js (通常缩短到刚刚的下一个) 是一个流行的全塞 React 元架构。 2023年年中我写这封信时 *only* 框架,充分利用 React新的全层模型,包括: React 服务器组件.

在这一系列的教训中,我们将了解下个应用的基本结构. 你会学习如何创建页面和布局,如何构建服务器对客户端组件,并学习如何避免一些带有服务器侧面渲染功能的cades.

> 两个不同的下一个
>
> 接下来一件很重要的事就是它改变了 *dramatically* (原始内容存档于2023年). In 2023.
>
> 2023年5月4日,接下来发布了v13.4,标志着官方稳定地发布了"App路由器". 这基本上是一个完全重写 Next.js,以整合所有新的 React 功能类 React 服务器组件.
>
> **In this course, we're going to focus exclusively on the new App Router.** 这是未来 Next.js老实说,我认为这是一个很大的改进。
>
> 我想教你最新和最伟大的东西, 让你在这个课程中学到的技能 尽可能持久。 这里的权衡是,你会 *ahead* 有很多教育资源 Next 13. 4+ 的故障解答可能比较困难, 因为没有太多的教程 / Stack Overflow 答案 / 等 。
>
> “Next”的“原始”版本称为“Next” *Pages Router.* 尚未正式贬值,但我想这只是时间问题.
>
> **How can you tell if an online resource is out of date?** 这里有些东西需要注意:
>
> - 包含
>
>   /页
>
>   目录。
> - 命名方法
>
>   获取服务软件
>
>   和
>
>   获取StaticProps
>
>   .
> - 名为文件
>
>   app.js (帮助)
>
>   和
>
>   文档( J)
>
>   .
> - “API路线”。
>
> 如果你在网络辅导中看到这些东西, 意味着它们正在使用经典 *Pages* 路由器;任何与路由相关的都会过时.
>
> 这些天,"Next"目前的主要版本是15,于2024年10月发行. 幸运的是,事情已经 *relatively* 自App路由器推出以来,
