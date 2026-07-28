# 更多要发现

Source: https://courses.joshwcomeau.com/joy-of-react/03-hooks/09-additional-hooks

在整个模块中,我们学会了如何使用一些内置的钩子,包括: `useId`, `useRef`,以及 `useEffect`我们也学会了如何把这些钩子结合起来,来创造我们自己的抽象与定制钩子.

至钩子时,兔洞深. 我们有更多的正式的钩子可以发现,我们在整个课程中将继续了解它们. 我们掩护 `useContext` 模块4和 `useReducer` 模块5

## 利用生态系统

当 React 团队释放了钩子,他们解锁了一个新的抽象——自定义钩子,可以用来捆绑和重用一块 React 逻辑 之后的几年里 社区已经建成了 *a ton* 利用自定义钩的神奇图书馆和资源

我们已经看到了一个例子,在 [“Fetching on Mount” lesson](https://courses.joshwcomeau.com/joy-of-react/03-hooks/07.02-fetching-on-mount)我们看到了SWR图书馆如何曝光一个定制的钩子, `useSWR`在数据比对中,它总结了所有令人惊讶的尖端挑战。 React 应用。

还有一些第三方收藏的“实用钩”。 比如说, [react-hookz](https://github.com/react-hookz/web) 是一个 NPM 包含数十个钩子的软件包:

![Screenshot of the react-hookz github readme](../../images/04_hooks_35_01_screenshot_of_the_react_hookz_github_readme.png)

有些钩子看起来很眼熟; [useIntersectionObserver hook](https://react-hookz.github.io/web/?path=/docs/sensor-useintersectionobserver--example)比如说 有点像 [useIsOnscreen hook](https://courses.joshwcomeau.com/joy-of-react/03-hooks/06.01-custom-hook-exercises#useisonscreen) 我们之前在这个模块里建造的

**Why did we build our own IntersectionObserver hook, when libraries like this exist??** 在建立和维持我们自己的习惯钩子方面有着巨大的价值。 每个应用程序都是独一无二的,无论图书馆有多宽广,总会有我们必须从零开始建造的东西的情况.

例如,我建了一个 [custom hook called useBoop](https://www.joshwcomeau.com/react/boop/)它可以让我在元素上 触发一种非常具体的动画 在任何公用图书馆都找不到这个钩子!

但是,如果我们需要一个通用的效用, 比如 [useWindowSize](https://react-hookz.github.io/web/?path=/docs/dom-usewindowsize--example)我们应该从零开始建造,还是用图书馆?

**Here's my suggestion:** 如果你觉得自己能从这个过程中学到一些东西,你应该自己来建造. 那是你时间和精力的可靠投入

随着你获得更多的经验,你可能会发现自己在不同的项目中反复创建同样的公用事业。 在这种情况下,你再做一次就学不到多少了,所以一个图书馆是一个微小的时间保护器.

如果你尝试自己建造它, 你可能会发现某些钩子 你无法到达。 这个兔子洞深入人心,一些钩子需要专家一级的技能来创造. 在这种情况下,使用一个库也是有道理的. 虽然我建议先给它一个坚实的尝试! 你可能会很惊讶你能做多少

**I do think there's a danger in becoming *还有* dependent on these libraries.** If you automatically reach for a library whenever you encounter a new problem, *你的技能会萎缩* Sooner or later, you'll run into a problem that *{\fn黑体\fs22\bord1\shad0\3aHBE\4aH00\fscx67\fscy66\2cHFFFFFF\3cH808080}你连自己都解决不了!

当我们通过这个课程时,我们将采用综合方法,在大部分时间里建立我们自己的定制钩子,在特殊的情况下使用图书馆.
