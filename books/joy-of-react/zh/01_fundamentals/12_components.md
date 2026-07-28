# 构成部分

Source: https://courses.joshwcomeau.com/joy-of-react/01-fundamentals/03-components

构成部分是a *huge* 部分内容 React如果你只知道一件事 React,您可能知道这是一个基于组件的框架。

什么是组件,究竟? 下面是我喜欢如何定义它们:一个组件是一组标记,样式,和逻辑来控制用户界面特定部分的一切.

在代码组织上是不同的心理模型. 而不是将我们的应用程序分割成标记(写入 HTML),样式(写入 CSS)和逻辑(写入 JS),我们将我们的应用组织成组件.

有个可爱的图形,我想可以很好地说明这一点:

![A graph showing 3 colored pillars for HTML, CSS, and JS. Another graph shows 3 gradient pillars, mixing the technologies, but organized into components (Button, Datepicker, Modal, etc)](../../images/01_fundamentals_12_01_a_graph_showing_3_colored_pillars_for_html_css_and_js_another_graph_shows_3_grad.jpg)

感谢这个美妙的图像 [Cristiano Rastelli](https://twitter.com/areaweb).

## 复用机制

传统 HTML 没有办法重新使用大量的标记。 使用多种语言 *partials* 实现这一点。 部分是一个块 HTML 可插入另一个 HTML 文档。

内 CSS我们的主要再利用机制是 *class*。例如,我们可以在 `btn` 类 :

```css
.btn {
  padding: 8px 32px;
  background: blue;
  border: none;
  font-size: 1rem;
}
```

当我们想要将这组样式应用到一个 HTML 元素,我们可以弹出 `btn` 课上。

还有为了 JavaScript,再利用的机制是 *function*。也许我们可以以某种方式处理数据:

```js
function shout(sentence) {
  return sentence.toUpperCase() + '!!';
}

shout("we're off to see the wizard")
// -> "WE'RE OFF TO SEE THE WIZARD!!"
```

**With React, *组件* are the main mechanism of reuse.** 而不是用于 HTML,分类 CSS,以及用于 JavaScript,我们创建一个组件,将所有 3 进行捆绑,并允许我们创建一个高级可重复使用的 UI 元素库。

这个想法是非常强大的。 习惯在组件中思考是需要一段时间的,但一旦你这样做了,你就永远不想在没有它们的情况下做一个项目.

(现代) React 特性 *hooks*,它提供了一个再利用的方法 React 逻辑! 我们会在前面的模块中了解所有关于它们的情况. )
