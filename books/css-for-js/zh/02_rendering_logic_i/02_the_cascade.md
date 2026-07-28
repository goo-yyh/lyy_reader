# 层叠

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/02-the-cascade

来看下面这一小段 CSS 和 HTML：

```html
<style>
  p {
    font-weight: bold;
    color: hsl(0deg 0% 10%);
  }

  .introduction {
    color: violet;
  }
</style>

<p class="introduction">
  Hello world
</p>
```

我们创建了两条规则：一条选中标签（`p`），另一条选中类（`introduction`）。然后，我们创建了一个同时匹配这两条规则的 HTML 元素。

你可能已经知道会发生什么：最终会得到一个加粗的紫色段落。它从 `p` 标签规则里拿到了 `font-weight` 声明，从 `.introduction` 类规则里拿到了 `color` 声明。

这个例子展示了浏览器的 *层叠算法* 是如何工作的。

当浏览器需要把介绍段落显示在屏幕上时，它首先要弄清楚哪些声明适用于这个段落。在此之前，它还需要收集一组匹配规则。有了适用规则列表之后，它会解决其中的冲突。我会把这个过程想象成一种死亡竞赛：如果多个选择器都给同一个属性赋值，它们就会互相对决。两个选手进场，但只有一个能出来。

核心思想就是这样。浏览器会拿到一组适用的样式规则，然后把它们缩减成真正适用于该元素的一组具体声明。

它如何决定每场对决中哪条规则获胜？这取决于选择器的 *特异性*。

CSS 语言包含很多不同选择器，每种选择器都有相对权重。例如，类比标签“更具体”，所以当类和标签发生冲突时，类会获胜。不过，ID 又比类更具体。

## 与 JS 合并的相似性

来做一个有趣的思想实验：如果要用 JavaScript 实现层叠算法，我们会怎么做？

事实证明，JS 刚好有一个非常适合的工具：**[spread syntax](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax)**。

原则上，层叠算法大致可以这样表示：

```js
const appliedStyles = {
  ...inheritedStyles,
  ...tagStyles,
  ...classStyles,
  ...idStyles,
  ...inlineStyles,
  ...importantStyles
};
```

在前面的例子里，我们看到过这段 CSS：

```css
p {
  font-weight: bold;
  color: hsl(0deg 0% 10%);
}

.introduction {
  color: violet;
}
```

用 JavaScript 可以写成这样：

```js
const tagStyles = {
  fontWeight: 'bold',
  color: 'hsl(0deg 0% 10%)',
};
const classStyles = {
  color: 'violet',
};

const appliedStyles = {
  ...tagStyles,
  ...classStyles,
};
```

它们的合并顺序由 *特异性* 决定；类样式比标签样式更具体，所以会更晚合并。这样一来，它们就会覆盖冲突的样式。所有不冲突的样式都会被保留下来。

> 现代应用开发中的相关性
>
> 一旦深入到表面之下，CSS 特异性很快就会变得相当棘手。例如，如果下面两个选择器都匹配同一个按钮，哪一个特异性更高？
>
> - .form > button#submit
> - #about-page button:last-of-type
>
>   ?
>
> 你可以把标签、类和 ID 的数量加起来计算，但老实说，**我认为你现在不需要了解这些东西。**
>

>
> 这是一个 *有争议的观点*，但如果你使用 React 这类基于组件的框架，就不应该写出这样的选择器。
>
> 在本课程采用的方法里，样式会绑定到组件上。我们不会有横跨整个应用的巨型选择器。所有样式都会和组件放在一起，复用机制也会是 *组件*，而不是类。
>
> 我曾在 [Khan Academy](https://www.khanacademy.org/) 工作，它是第一个大规模使用 React 的非 Facebook 应用。这个代码库从 2013 年起被几十位工程师持续维护！它是一个 *庞大* 且复杂的代码库。到目前为止，这是我参与过最复杂的代码库。
>
> 我提到它，是因为它使用了基于组件的样式方案，而且特异性问题 **从来没有出现过**。相信我，只要你遵循本课程里的指导原则，特异性大战就不会成为你的问题。
>
> 正因如此，本课程在层叠上花的时间会比大多数资源少得多。我们会学习如何有效使用现代工具和方法论，让工具帮我们解决问题。
>
> 我们会在 [Module 3](https://courses.joshwcomeau.com/css-for-js/03-components) 更深入地讨论这个话题。
>
> 如果你确实想深入理解层叠，我强烈推荐 Amelia Wattenberger 写的这篇 [很棒的交互式文章](https://2019.wattenberger.com/blog/css-cascade)。
