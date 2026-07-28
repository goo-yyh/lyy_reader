# 组件

组件是 React 的核心。如果只知道 React 的一个特征，那很可能就是“React 以组件为基础”。

组件究竟是什么？可以把它定义为：**把控制某一块用户界面的标记、样式与逻辑组合在一起的单元。**

这是一种不同的代码组织模型。传统做法可能按技术类型拆分应用：HTML 保存标记、CSS 保存样式、JavaScript 保存逻辑。组件模型则按界面职责拆分应用，每个组件内部聚合完成该职责所需的内容。

下图很好地展示了两种组织方式的差异：

![左侧按 HTML、CSS、JS 三种技术拆分；右侧把技术组合进 Button、Datepicker、Modal 等组件](../../images/01_fundamentals_12_01_a_graph_showing_3_colored_pillars_for_html_css_and_js_another_graph_shows_3_grad.jpg)

图片作者：[Cristiano Rastelli](https://twitter.com/areaweb)。

## 复用机制

传统 HTML 本身没有直接复用一段标记的机制。许多语言会使用“局部模板”（partial）：把一段 HTML 插入另一份 HTML 文档。

CSS 中最主要的复用机制是**类**。例如，可以在 `btn` 类中定义统一按钮样式：

```css
.btn {
  padding: 8px 32px;
  background: blue;
  border: none;
  font-size: 1rem;
}
```

需要复用这组样式时，只要给 HTML 元素添加 `btn` 类。

JavaScript 中最主要的复用机制是**函数**。例如，可以写一个处理字符串的函数：

```js
function shout(sentence) {
  return sentence.toUpperCase() + '!!';
}

shout("we're off to see the wizard")
// -> "WE'RE OFF TO SEE THE WIZARD!!"
```

**React 主要通过组件实现复用。** 不再分别依赖 HTML 局部模板、CSS 类和 JavaScript 函数，而是把三者组合成高层、可复用的界面单元，并逐步形成组件库。

适应“按组件思考”需要一些时间，但它能显著降低复杂界面的组织与复用成本。

现代 React 还提供 Hook，用于复用与组件相关的逻辑；后续模块会系统介绍。
