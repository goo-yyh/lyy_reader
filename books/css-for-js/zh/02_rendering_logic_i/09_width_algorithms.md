# 宽度算法

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/10-widths

在上一课中，我们了解了像 `h1` 和 `p` 这样的块级元素会扩展并填满可用空间。

因此很容易以为它们的默认 `width` 是 `100%`，但这并不完全正确。

在下面的 playground 中，**试着在开发者工具里切换 `width: 100%` 这条声明**，看看它会如何影响标题的尺寸：

```html
<style>
  h1 {
    width: 100%;
    margin: 0 16px;
    background-color: chartreuse;
  }
</style>

<h1>
  Hello World
</h1>
```

当我们启用 `width: 100%` 时，标题会从框架里溢出去。这是左侧 margin 导致的。

当我们使用基于百分比的宽度时，这些百分比是**基于父元素的内容空间**计算的。如果 `body` 标签提供了 400px 的空间，那么任何宽度为 100% 的子元素都会变成 400px 宽，不受其他条件影响。这个计算会*先*发生，然后才应用 margin。

块级元素默认的 `width` 值是 `auto`，不是 `100%`。`width: auto` 的工作方式和 `margin: auto` 很相似；它是一个“饥饿”的值，会尽可能增长，但不会超过它能占用的范围。在上面的例子中，我们的 `h1` 会增长到填满容器，*减去*左侧 16px 的 margin。

这是一个细微但重要的区别：默认情况下，块级元素具备*动态尺寸*。它们会感知上下文。

## 关键字值

大体来说，我们可以为 `width` 指定两类值：

1. 度量值（100%、200px、5rem）
2. 关键字（auto、fit-content）

基于度量的值要么是完全明确的（例如 200px），要么是相对于父元素可用空间的（例如 50%）。另一方面，关键字让我们能根据上下文指定不同类型的行为。

我们已经见过 `auto` 会让元素贪婪地消耗可用空间，同时尊重各种约束。下面来看看其他选项！

### min-content

当我们设置 `width: min-content` 时，意思是希望元素变得尽可能窄，*依据是子内容*。这是一个完全不同的视角：我们不是根据父元素提供的空间来确定尺寸，而是根据元素的子元素来确定尺寸！

这个值被称为*内在值*，而度量值和 `auto` 关键字则是*外在值*。区别在于我们关注的是元素自身，还是元素父级提供的空间。

来看一个例子：

```html
<style>
  h1 {
    background-color: fuchsia;
  }
</style>

<h1>
  This heading is shrunk down.
</h1>
```

在这个例子中，我们最终会得到一个*非常*窄的标题，因为它选择了仍能容纳每个单词的最小 `width`。每当遇到空白或带连字符的单词时，它都会换到新的一行。

这个值在某些效果里很有用。

### max-content

这个值在原则上类似，但采取相反策略：它*绝不*添加任何换行。元素的宽度会是能够容纳内容且不拆分内容的最小值：

```html
<style>
  h1 {
    width: max-content;
    background-color: mediumspringgreen;
  }
</style>

<h1>
  This heading is constrained using max-content, which causes the line to extend far longer than it otherwise would!
</h1>
```

如你所见，一个带有 `width: max-content` 的元素不会理会父元素设置的约束。它会纯粹根据未断开的子内容长度来确定元素尺寸。

这有什么用呢？当内容短到能够放进父元素时，它会产生一个很不错的效果：

```html
<style>
  h1 {
    width: max-content;
    background-color: mediumspringgreen;
  }
</style>

<h1>A short heading</h1>
```

和 `auto` 不同，`max-content` 不会填满可用空间。如果我们只想给文字周围添加背景色，这会是一个很利落的做法！

当然，我们的作品需要在各种尺寸的屏幕上正确渲染。我们不能假设容器永远足够大，可以容纳标题！好在浏览器还提供了另一个值……

### fit-content

如果这些关键字是一碗碗粥，`fit-content` 就会是 Goldilocks 认为“刚刚好”的那一碗。

它的工作方式是这样的：和 `min-content`、`max-content` 一样，宽度基于子元素的尺寸。如果这个宽度能放进父容器，它就表现得像 `max-content`，不会添加任何换行。

不过，如果内容太宽，无法放进父元素，它会按需添加换行，确保永远不会超过可用空间。它的表现会像 `width: auto`。

```html
<style>
  h2 {
    width: fit-content;
    background-color: peachpuff;
    margin-bottom: 16px;
    padding: 8px;
  }
</style>

<h2>Short</h2>
<h2>A mid-length heading</h2>
<h2>The longest heading you've ever seen in your life, will it ever end, ahhhhh ohmigod 😬😬😬😬😬😬😬</h2>
```

## 最小宽度和最大宽度

我们可以使用 `min-width` 和 `max-width` 为元素尺寸添加约束。

```html
<style>
  .box {
    width: 50%;
    min-width: 170px;
    max-width: 300px;
    margin: 0 auto;
    border: solid hotpink;
  }
</style>

<div class="box">
  Hello World
</div>
```

试着调整这个结果的尺寸，看看盒子的大小如何变化！

`min-width` 和 `max-width` 特别令人兴奋的一点是，它们让我们可以*混用单位*。我们可以用像素指定约束，同时设置一个百分比形式的 `width`。

我们会在第 5 模块更深入地探索这些想法。

