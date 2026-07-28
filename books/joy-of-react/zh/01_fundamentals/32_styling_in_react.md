# 结构化 React

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/09-styling

React 这是 *unopinionated* 说到造型 因此,在配对方面,有很多选择 CSS 与 React.

从技术上讲,没有什么能阻止你以“传统”方式行事。 你可以留着一堆 CSS 文档,并包含其中 `<link>` 标签在您的 `index.html`.

但老实说, 如果你想有最好的 经验积累 React有更好的办法

记得我们 [first talked about components](https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/03-components),我们看到这个图形?

![A graph showing 3 colored pillars for HTML, CSS, and JS. Another graph shows 3 gradient pillars, mixing the technologies, but organized into components (Button, Datepicker, Modal, etc)](../../images/01_fundamentals_32_01_a_graph_showing_3_colored_pillars_for_html_css_and_js_another_graph_shows_3_grad.jpg)

具有组件的核心思想是,每个组件都是一组标记(在 JSX),逻辑 JS)和样式(在 CSS). 我们 `Button` 组件应当“拥有”与该组件有关的所有样式 !

当我们用这种方式构建我们的代码时, 会发生一些神奇的事情。 与 CSS 变成 *so much simpler.*

师便打.

视频摘要

- 传统写作方式 CSS 涉及写很多不同的选择器来瞄准相同的元素 。 这导致了一场"武器竞赛",在这个比赛中,每个选手都需要越来越积极,以压倒现有的风格.
- 写作已经很沮丧了 CSS 关于大型项目,提出了许多解决办法。 其中最受欢迎的是BEM(Block Elements Modifier),一种命名方法.
- BEM确实创造了 CSS 工作起来容易得多
  
  如果百分之百跟随
  
  . 不幸的是,人性意味着从铁轨上走出去非常容易,特别是在涉及与许多开发商的大型项目时. 它需要超人学科遵循方法.
- 何时 React 社区意识到有改善情况的机会。 在此后的几年里,发布了许多不同的工具,包括: styled-components情绪 香草提取 缝合等等
- 这些工具“输入”范围界定,为我们自动生成独特的选择器。
- 下课时会看到具体的例子.

> 视频跳过 。
