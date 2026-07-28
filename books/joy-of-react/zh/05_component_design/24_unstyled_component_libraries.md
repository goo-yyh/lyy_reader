# 未设置组件库

Source: https://courses.joshwcomeau.com/joy-of-react/04-component-design/10-unstyled-libraries

因此,在这个模块的早些时候,我们谈论了组件库如何像 React 靴子和材料UI [aren't often used by product companies](https://courses.joshwcomeau.com/joy-of-react/04-component-design/02-component-libraries)因为他们有自己的内置设计系统

然而,正如我们所了解到的,从零开始建设UI组件可能具有惊人的挑战性. 像材料UI一样的图书馆 都有经过战斗测试的坚固组件 比如模式、自动完成? 和下降。

幸好我们能把孩子和浴水分开 *unstyled component libraries*.

简而言之,这些图书馆完全侧重于机械和可用性。 无障碍常常是头等大事。 它们没有内置的设计系统,被包含的少数风格很容易被推翻.

让我们谈谈一些最受欢迎的选择.

> 混合与匹配!
>
> 因为这些图书馆没有风格,你不需要选择一个并坚持下去. 我们可以从多个库中"混合和匹配"组件!.
>
> **But won't it bloat our JavaScript bundles to depend on multiple component libraries?** 幸好没有! 我们将要谈论的所有图书馆都支持“砍树”,这意味着我们的捆绑只包括我们的具体组成部分。 `import`. 混合多个库的组件可能会产生一些小的额外费用(例如,如果它们依赖于不同的低级软件包),但从我的经验来看,这种费用是很小的。
>
> **Why would we want to mix and match?** 我可以想到两个很好的理由:
>
> 1. 我们可以自己组装
>
>   说话?
>
>   收集我们最喜欢的组件。
> 2. 如果我们所选择的软件包变得无法维护,我们可以逐渐迁移到一个更新的解决方案,一个组件一次一个. 我们不用放弃其他一切 花几周时间把一切都搬过来!

## 达到UI

[Reach UI](https://reach.tech/) 是这一类最早的图书馆之一,也是我在项目中使用最多的图书馆.

由瑞安·佛罗伦萨创作,重心于无障碍. 在他建造这个图书馆时,他每天用一个屏幕阅读器花费一两个小时,学习软件是如何工作的,以便构建坚固,可用的组件.

![](../../images/05_component_design_24_01_ryan_florance_avatar.jpg)

瑞安·佛罗伦萨

@

红旗

"你爸爸是做什么工作的?"

我的孩子:"最近,他的电脑只是用怪异的快速声音和他说话,他的眼睛闭上了"

2018年9月4日.

---

427

6

人们都在谈论这个

**Unfortunately, it hasn't been actively maintained recently.** 该文件自2009年1月1日起未经更新。 React 18被发布*,唯一剩下的维护者一直暗示人们使用不同的选择.

## Radix 初级

[Radix Primitives](https://www.radix-ui.com/) 是一库,由未样式的、可访问的组件组成。 这是一个非常丰富的图书馆, 有一吨组件 我从来没有见过其他地方。

举例来说, `<ContextMenu>`,用于建筑 [right-click context menus](https://www.radix-ui.com/docs/primitives/components/context-menu):

(单位:千美元) [their docs](https://www.radix-ui.com/docs/primitives/overview/introduction),组件以样式显示,但这些样式实际上并没有包含在组件库中,它们只用于演示目的. ).

由团队维护 [WorkOS](https://workos.com/)我对团队印象深刻 页:1 [opened an issue](https://github.com/radix-ui/primitives/issues/898) 并得到了迅速的处理。

**This is my first choice right now,** 我的主要建议 在这个课程平台上,我计划逐渐从Reach UI转向Radix Primitives. 目前为止,我只有过良好的经历.

## 无头UI

[Headless UI](https://headlessui.com/) 是另一个没有风格的、以无障碍为重点的组件库。

由团队维护 Tailwind 实验室,主要用于 Tailwind (虽然这绝对不是硬要求).

有趣的是,无头UI包含对两者的绑定 React 还有Vue。 如果你碰巧在不同的项目上 使用两种工具,这可能会有用!

这个库包含了相对适度的组件集;在我写这个时,无头UI有10个组件,而Radix Primitives有31个组件. 但每个包含的组件都是深思熟虑的,也是使用起来的乐趣.

## 阿里亚基特

[Ariakit](https://ariakit.org/) 是另一个可访问的无样式组件库。

它由迭戈·哈兹建造, 创造者 [Reakit](https://reakit.io/)阿里基特基本上是这个早期图书馆的精神继承者.

在这个列表的所有图书馆中,我对阿里秋最了解. 它提供了23个组件, 据我所知, 他们似乎提供了 一个非常好的API! 有趣的是,它们提供了定制的钩子,可以让你访问其组件的内部状态.

我很高兴看到这个图书馆 随着时间的推移发展起来!

## 基础UI

[Base UI](https://mui.com/base-ui/getting-started/) 是用于 React.

Base UI的酷点是 它是由材料UI团队建造的 本质上是一个 *unstyled* 材料UI版本,最受欢迎的组件库之一 React.

材料 UI 是( 我相信) 整个中最广泛使用的组件库 React 生态系统。 数以百万计的互联网用户每天与材料UI组件进行互动,寻找并报告边缘情况错误。 由于材料UI在内部使用Base UI,我们获得战斗测试的所有好处,而不必采用任何材料UI风格.

我个人还没有使用过基地UI, 但我认为这是 一个伟大的选择!

## React 阿里亚

我想谈的最后的图书馆有点不同——实际上不是一个组件库. 其下关.

[React Aria](https://react-spectrum.adobe.com/react-aria/) 是一个图书馆 React 用于构建组件库的自定义钩子。 它是由Adobe创建和维护的.

Adobe还有一个单独的图书馆, [React Spectrum](https://react-spectrum.adobe.com/react-spectrum/). React 光谱是一种 *styled* 组件库,使用Adobe的设计系统. 有趣的是,我们... React 光谱是使用 React 亚里亚。

这个想法是,我们可以利用我们自己的设计系统,通过利用由UFC提供的定制钩套件来建立我们自己的组件库。 React 亚里亚。

我认为,这对大型团队和公司来说是一个伟大的工具,他们可以投资数百个小时来建造一个超定制和完全无障碍的组件库. 不过,对于较小的团队和独奏开发者,我可能会选择本列表中的其他选项之一.
