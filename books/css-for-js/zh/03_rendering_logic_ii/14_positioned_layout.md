# Positioned Layout

Source: https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/14.3-positioned-layout

当我们谈论管理 overflow 时，通常想到的是 “in-flow” 子元素，要么在 Flow layout 中，要么在 Flexbox / Grid 这类布局中。

不过，overflow 在 *positioned* layout 中如何工作？如果父元素有 `overflow: auto`，一个绝对定位的子元素会触发滚动条吗？fixed positioning 又如何？

在这一课中，我们会仔细研究这些想法。

## Overflow 和 containing blocks

本模块前面，我们学习过 [containing blocks](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/04-containing-blocks)。每个元素都由一个 block 包含。大多数时候，它是父元素，但 absolutely-positioned 元素会忽略父元素，除非父元素自己也使用 positioned layout。

说到 overflow 时，这种动态关系会发挥作用！

看看下面的 playground，试着弄清楚为什么尽管有 `overflow: hidden`，粉色盒子仍然从父元素里探了出来：

```html
<style>
  .wrapper {
    overflow: hidden;
    width: 150px;
    height: 150px;
    border: 3px solid;
  }
  .box {
    position: absolute;
    top: 24px;
    left: 24px;
    background: deeppink;
    width: 150px;
    height: 200px;
  }
</style>

<div class="wrapper">
  <div class="box" />
</div>
```

`.box` *没有*被 `wrapper` 包含。因此，它会忽略父元素上设置的 `overflow: hidden`。

我们可以通过给父元素添加 `position: relative` 来修复它：

```html
<style>
.wrapper {
  /* The missing ingredient: */
  position: relative;
  
  overflow: hidden;
  width: 150px;
  height: 150px;
  border: 3px solid;
}
.box {
  position: absolute;
  top: 24px;
  left: 24px;
  background: deeppink;
  width: 150px;
  height: 200px;
}
</style>

<div class="wrapper">
  <div class="box" />
</div>
```

说到 overflow 时，absolutely-positioned 元素的行为就像 static-positioned 元素。只要父元素是 containing block，如果父元素设置了 `overflow: auto`，它就允许这个子元素被滚动到视图中：

```html
<style>
.wrapper {
  position: relative;
  overflow: auto;
  width: 150px;
  height: 150px;
  border: 3px solid;
}
.box {
  position: absolute;
  top: 200px;
  left: 24px;
  background: deeppink;
  width: 150px;
  height: 200px;
}
</style>

<div class="wrapper">
  <div class="box" />
</div>
```

这非常令人意外！一般来说，标准布局算法会忽略绝对定位，但 `overflow: auto` 对待它就像对待任何其他元素一样！

意识到这一点很重要，这样你就不会被这种特殊行为打个措手不及。

> 利用这份知识
>
> 这里有一个常见困扰：你有一个创建 scroll container 的元素（例如通过 `overflow: hidden`），但你希望让*某些*项目逃出这个 scroll container。例如，也许你想给一个可滚动列表添加 tooltip：
>
> 一般来说，我建议使用 portals 解决这个问题，就像我们[几课前](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/10-portals)看到的那样。但我们也可以利用 containing blocks 与 scroll containers 的工作方式来解决。
>

>
> 记住，absolutely-positioned 元素会锚定到它们的 containing block。如果它们的 containing block 位于 scroll container *之上*，这个元素就可以自由溢出。
>
> 下面这种结构可以工作：
>
> ```html
> <style>
>   .containing-block {
>     position: relative;
>   }
>
>   .scroll-container {
>     overflow: auto;
>   }
>
>   .tooltip {
>     position: absolute;
>     left: 200px;
>   }
> </style>
>
> <div class="containing-block">
>   <div class="scroll-container">
>     <ol>
>       <!-- Imagine a list here -->
>     </ol>
>     <div class="tooltip">
>       Boop
>     </div>
>   </div>
> </div>
> ```
>
> 现在，我们*确实*需要使用一些 JavaScript 来把 tooltip 定位到正确位置。这超出了本课程范围，但这篇很棒的 CSS Tricks 文章深入探索了这个策略：[Popping Out Of Hidden Overflow](https://css-tricks.com/popping-hidden-overflow/)。

## Fixed positioning

那么，给你一个问题。

如果我们把上面的粉色盒子从 `absolute` 改成 `fixed`，会发生什么？父元素还会保持可滚动吗？

花一分钟想一想。然后自己试试，看看它是否符合你的预期：

```html
<style>
.wrapper {
  position: relative;
  overflow: auto;
}
.box {
  /* Change me to 'fixed': */
  position: absolute;
}
</style>

<div class="wrapper">
  <div class="box" />
</div>
```

这个结果一开始让我惊讶。你也觉得惊讶吗？

当我们切换到 `position: fixed` 时，父元素的滚动条消失了，元素弹入视图，就好像 `overflow` 被设置成默认值 `visible`。为什么？

为了让子元素“触发” overflow，它需要被该容器包含。设置 `position: relative` 足以包含 absolute 子元素，但 *fixed* 子元素永远只由 “initial containing block” 包含，也就是一个存在于 DOM 结构外部的盒子。

换句话说：只有当 `.wrapper` 的某个*被包含的*子元素溢出边界时，它才会添加滚动条。但普通 HTML 元素无法包含 fixed 子元素。

类似地，这也意味着 fixed-position 元素不会被 `overflow: hidden` 隐藏：

```html
<style>
  .wrapper {
    position: relative;
    overflow: hidden;
    width: 150px;
    height: 150px;
    border: 3px solid;
  }
  .box {
    position: fixed;
    top: 200px;
    left: 40px;
    background: deeppink;
    width: 150px;
    height: 150px;
  }
</style>

<div class="wrapper">
  <div class="box" />
</div>
```

只要带有 `position: fixed` 的元素确实是使用 fixed positioning 来定位，这就成立。正如我们前面看到的，[某些 CSS 属性会使 fixed positioning 失效](https://courses.joshwcomeau.com/css-for-js/02-rendering-logic-2/13-fixed#incompatibility-with-certain-css-properties)。所以如果我们给 `.wrapper` 添加 `transform: translate(0px)`，内部 `.box` 会因为 `overflow: hidden` 而消失，但那其实是因为这个盒子的行为变得像 absolutely-positioned 元素。

