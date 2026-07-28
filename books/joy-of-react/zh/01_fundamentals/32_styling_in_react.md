# React 中的样式

React 对样式方案**不作规定**，因此把 CSS 与 React 结合起来的方式有很多种。

从技术上讲，你完全可以沿用“传统”做法：保留一组 CSS 文件，再通过 `index.html` 中的 `<link>` 标签引入它们。

不过，如果希望获得更适合 React 的开发体验，还有更好的组织方式。

还记得我们[第一次讨论组件](../01_fundamentals/12_components.md)时看过的这张图吗？

![一张对比图：一侧把 HTML、CSS 和 JS 分成三根彩色支柱，另一侧把三种技术混合到 Button、Datepicker、Modal 等组件中](../../images/01_fundamentals_32_01_a_graph_showing_3_colored_pillars_for_html_css_and_js_another_graph_shows_3_grad.jpg)

组件的核心思想是：每个组件都把标记（JSX）、逻辑（JS）和样式（CSS）组合在一起。`Button` 组件应该“拥有”所有与这个组件相关的样式。

按照这种方式组织代码后，CSS 会变得容易管理得多。

原因如下：

- 传统 CSS 往往需要编写许多不同的选择器来定位同一个元素。为了覆盖已有样式，每个新选择器都不得不变得越来越强，最终演变成一场“军备竞赛”。
- 这一直是大型项目中编写 CSS 的痛点，也催生了许多解决方案。其中最流行的方案之一，是名为 BEM（Block Element Modifier，块、元素、修饰符）的命名方法。
- 如果能始终严格遵守 BEM，CSS 确实会更易于维护。但在开发者众多的大型项目中，人们很容易偏离约定，百分之百坚持这套方法需要极强的纪律性。
- React 逐渐流行后，社区意识到可以借机改善样式的作用域问题。此后陆续出现了 styled-components、Emotion、vanilla-extract、Stitches 等大量工具。
- 这些工具把作用域机制内置到工作流中，自动为我们生成唯一的选择器。
- 下一课会展示一个具体示例。
