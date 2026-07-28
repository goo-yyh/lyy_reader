# React 编译器

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/08.07-react-forget

在之前的教训中, React 通过跳过不必要的工作,使用 `React.memo()` 记忆整个组件,以及 `React.useMemo()`/`React.useCallback()` 计算记忆钩 *within* 组件。

多年来,开发者一直想知道:这些东西不能自动完成吗? 与其自己写这些优化, React 分析代码并加入这些优化,何时有用?

这件事情 React 团队一直在为 *years.* 他们知道这有可能 *in theory,* 但有很多复杂因素 2023年3月,他们开始 [testing their solution in production](https://react.dev/blog/2023/03/22/react-labs-what-we-have-been-working-on-march-2023#react-optimizing-compiler)他们的解决方案叫做: *React Compiler*.

**Here’s the basic idea:** 联合国 React 编译器是一个与捆绑器(如Webpack)集成的新过程. 随着捆绑者的工作,将您的模块组合成捆绑和编译 JSX/TypeScript 打开 JavaScript,新的 React 编译器将 *also* 手动添加 `React.memo()`, `React.useMemo()`,以及 `React.useCallback()`这实际上意味着 *all* 组件成为纯组件,许多功能将变成记忆。

## 目前情况

我记得在2023年测试过 我碰到了 *a ton* 问题。 每个非部落 React 应用程序成为它自己独特的依赖性集合,构建工具,配置,以及工作环绕. 那个 React 编译员为基本的“你好世界”工作 React apps,但似乎需要一段时间, 直到这个新工具真正在复杂的现实世界代码库中起作用。

**Well, I gave it another shot in October 2025, and it works way better!** 我把它安装在这个课程平台上,经过一点点的配置/清理后,一切似乎都完美无缺.

那个 React 团队表示, React 他们相信这个工具在生产环境中是安全的。 所以我觉得值得在你们自己的项目中尝试,

> 那我现在的回忆呢?
>
> 那个 React 编译器足够聪明, 可以发现任何已存在的 `React.memo()` / `React.useMemo()` / `React.useCallback()` 因此, 这意味着您不需要修改您现有的代码 。 不要担心删除手动记忆电话!

## 开始

你可以更多地了解 React 编辑器 React 文档 :

- React 编译文件

如果使用的话 Next.js你可以学会如何融入 [Next.js docs](https://nextjs.org/docs/app/api-reference/config/next-config-js/reactCompiler)

不幸的是,这一课程的大部分是在此之前创建的。 React 编译是一件事情, 这么说, React 编译器的用意是“设置并忘记它 ” ; 一旦安装了它,你就不需要做其他的事情了。

> 为什么我们花这么多时间 学习记忆?
>
> 鉴于 React 编译器现在很稳定,你可能会想,为什么我们花了过去几堂课来学习 `React.memo()` 和记忆钩。
>
> 我决定不从课程中删除这些课程,
>
> - 最真实的世界 React 代码库不使用 React 编译器尚未完成. 有许多遗产项目因为技术堆积而无法使用,
> - 在技术工作面试中,
> - 了解这些东西是如何运作的,
>
>   这是
>
>   仍在适用。 无论你是否明确加入回忆,还是被隐含地加入 React 编译器,它是相同的代码 运行在浏览器。
>
> 说到最后一点: CSS 框架 Tailwind 编译为 CSS。浏览器只理解原始 CSS因此,无论你写香草 CSS 或使用超抽象的工具, CSS 工作; 当你试图调试一些奇怪的 UI 浏览器时, *write* ưμ㼯A CSS,这只关系什么 *resulting* CSS 没错 若你不明白产出,
>
> 同样, React 编译器会添加类似的东西 `React.useCallback()` 对我们来说,但我们仍然需要了解 这些功能是如何运作的! 否则, 我们无法理解当事情发生错误时如何调试应用程序。

若您想了解更多相关理念及理由, React 编译员,你可以检查一下这个会话: [“React without memo”](https://www.youtube.com/watch?v=lGEMwh32soc)由Meta开发商Xuan Huang提供. 并分享他们使用的基本策略。

那个 [React Compiler docs](https://react.dev/learn/react-compiler) 也是学习更多知识的绝佳资源。
