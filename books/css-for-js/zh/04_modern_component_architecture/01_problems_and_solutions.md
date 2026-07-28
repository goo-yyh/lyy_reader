# 问题和解决办法

Source: https://courses.joshwcomeau.com/css-for-js/03-components/01-intro

![Modern Component Architecture cover](../../images/04_modern_component_architecture_01_cover.png)

有一些“难题”涉及: CSS最难解决的一件事 CSS'全球性质:我们如何安排大型应用以避免特殊战争和命名碰撞? 我们如何确定哪些样式会影响给定元素?

事实证明,这不是一个主要的疼痛点! 用正确的工具和方法相结合,这些问题就解决了。

让我们来研究一下:

> 视频跳过 。

> CSS 缠绕
>
> 在以上视频中,我提到预处理器喜欢 Sass 让我们这样筑巢:
>
> ```css
> .form {
>   border: 1px solid;
>
>   p {
>     color: red;
>   }
> }
> ```
>
> 自拍摄这段视频以来,浏览器开始添加支持 *native* CSS 筑巢ing. 这意味着这个代码现在有效 CSS没有预处理!
>
> 当我在2025年12月撰写这份更新时, CSS 筑巢就坐在这里 [85% browser support](https://caniuse.com/css-nesting) 根据Caniuse*。 自2023年末以来, 所有主要浏览器都支持它, 因此,我想说,使用一种工具将巢穴样式转换成扁平样式,还是个好主意。 下课时我们探索的大多数图书馆/框架/工具都会为我们这样做。

你能看看一块标记 并知道它会是什么样子, 当它制造出来? 从历史上看,这是不可能的。 类似地,当面对大量 CSS如果修改或删除,则无法说哪些要素会受到影响。

让我们谈谈我们如何回答这些问题:

> 视频跳过 。

在这个模块和整个课程,我们将使用 styled-components 与 React 涵盖 CSS 现代背景下的基本要素。 这些工具太过分了 *vehicles* 对于基础知识:如果你从不计划使用,那也没关系。 styled-components 或 React你仍然会得到一吨 从这个模块!

> 维护模式
>
> 在2025年3月, styled-components 维护者埃文·雅各布斯宣布 [styled-components was entering “maintenance mode”](https://opencollective.com/styled-components/updates/thank-you).
>
> 起初,我假设图书馆不会收到超过bug修正的任何重大更新. 自此之后的一年里,我感到很惊讶;图书馆也增加了一些改进,包括: [support for React Server Components](https://styled-components.com/docs/advanced#react-server-components)!
>
> 所以,我会说即使在2026年, styled-components 这是一个可行的选择。 它继续流行,与 [over 8 million downloads per week](https://npmx.dev/package/styled-components) 打开 NPM.
>
> 我还应指出:我们使用 styled-components 但课程并非真的, *about* styled-components。这只是我们用来覆盖的车辆 CSS 概念。
>
> 即使你从未计划过使用这样的工具 styled-components,本单元的大部分经验教训仍然与你有关,因为它们涵盖了核心的基本概念。 和严格意义上的教训 styled-components (例如, [installation instructions](https://courses.joshwcomeau.com/css-for-js/03-components/04-setup)已标记为 *Optional*随意跳过它们吧

> 全球和继承样式
>
> 在以上视频中,我们谈到了围绕我们组件的严格界限,所有应用样式都应该是内部的,而不是另一组件的样式“离开”的结果,这是怎样的好。
>
> 有一些例外,当样式不会在一个组件内合用时. 幸运的是,这不会引起重大问题,但如果我不提的话,我会忽略.
>

>
> 首先,为了解释我在说什么, 想想这个:
>
> ```jsx
> function App() {
>   return (
>     <div style={{ color: 'red' }}>
>       <Kid />
>     </div>
>   )
> }
>
> function Kid() {
>   return <p>Hello world</p>
> }
> ```
>
> 那个 `Kid` 组件设置没有样式, 但最后会出现红色文字; 这是因为 `color` 碰巧是个 *inherited property*;所有后代都会默认为红色文本.
>
> 这在技术上是泄密,但相当无害,原因有几方面:
>
> 1. 我设定的任何风格都会推翻它,因为继承风格的特殊性是零. 如果我明确设定一个地产,我可以相信它将会被应用. 权力仍然掌握在部分。
> 2. 就几个 CSS 财产是可继承的,它们几乎完全与打字有关. 布局属性如
>
>   粘贴
>
>   或
>
>   边框
>
>   不是遗传的 一般来说,印刷风格
>
>   应
>
>   ; 需要将当前字体颜色重新应用到每个字体中会非常烦人
>
>   <strong>
>
>   或
>
>   <em>
>
>   在一个段落中。
> 3. 如果我们确实检查这些元素的浏览器, 演示工具会说明这些样式来自何处。
>
> 在几门课中,我们将学习如何设定“全球”风格。 styled-components,它们也遵循同样的想法:全局样式是基线默认,非常低的特异性,因此它们总是会被任何明确设置的样式所覆盖.
