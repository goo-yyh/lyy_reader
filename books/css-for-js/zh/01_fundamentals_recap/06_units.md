# 单位

Source: https://courses.joshwcomeau.com/css-for-js/00-recap/06-units

只要和尺寸相关，最常用的单位就是像素：

```css
.box {
  width: 1000px;
  margin-top: 32px;
  padding: 8px;
}
```

像素很好用，因为它和我们在屏幕上看到的内容大致对应。很多开发者都很习惯使用这个单位。

## Ems

`em` 是一个很有意思的单位。它是一个 *相对* 单位，等于当前元素的字体大小。

如果某个标题的 `font-size` 是 24px，而我们给它设置 `2em` 的底部内边距，那么可以预期这个元素底部会有 48px 的缓冲空间（2 × 24px）。

下面是一个简短的 playground。**试着调整字体大小**，感受它的工作方式：

```html
<style>
  p {
    /* Change me! */
    font-size: 24px;
    
    padding-bottom: 2em;
    border: 1px solid;
  }
</style>

<p>
  This paragraph has a relative amount of bottom padding!
</p>
```

再看另一个例子：试着修改字体大小，观察它如何影响子级 span：

```html
<style>
  p {
    /* Change me! */
    font-size: 18px;
  }
</style>

<p>
  <span style="font-size: 1em">
    This
  </span>
  <span style="font-size: 0.8em">
    sentence
  </span>
  <span style="font-size: 0.64em">
    gets
  </span>
  <span style="font-size: 0.5em">
    quieter
  </span>
  <span style="font-size: 0.4em">
    and
  </span>
  <span style="font-size: 0.32em">
    quieter
  </span>
</p>
```

**应该多频繁使用 em？** 我自己并不常用。因为调整 `font-size` 时，后代元素的间距也会跟着变化，这可能会 *非常* 出乎意料。

在现代组件架构中尤其如此。使用 `em` 意味着组件的 UI 会根据它被放入的容器字体大小而变化。有时这会很有用，但更多时候，它只会带来麻烦。

在大多数情况下，`rem` 单位要实用得多。

## Rems

`rem` 单位和 `em` 很像，但有一个关键区别：**它始终相对于根元素，也就是 `<html>` 标签。**

应用中所有 `rem` 都会以这个根 HTML 标签作为基准。默认情况下，HTML 标签的字体大小是 `16px`，所以 `1rem` 等于 `16px`。

看看下面这个 playground，然后 **修改 `html` 元素的字体大小：**

```html
<style>
  html {
    font-size: 16px;
  }
</style>

<h1>What's a staple? The list expands.</h1>
<h2>Jan. 1, 1991</h2>
<p>Conventional agricultural wisdom holds that only a handful of crop species -- as few as 7 and no more than 30, depending on different assessments -- account for most of the plant food consumed by humanity. But a new study says more than 100 species and possibly as many as 200 are important food sources.</p>
```

注意，当你改变根元素字体大小时，*所有* 文本都会随之缩放。这就是大家喜欢 `rem` 的原因。不管元素位于 DOM 树的哪个位置，`rem` 都是一致的。

它像像素一样稳定、可预测，但在用户增大或减小默认字体大小时，又能尊重用户偏好。

请注意，*你不应该真的在 `html` 标签上设置 `px` 字体大小。* 这会覆盖用户选择的默认字体大小。这里之所以这么做，只是为了演示 `rem` 单位的工作方式，并 *模拟* 用户修改默认字体大小的情况。

如果你确实想改变 `rem` 单位的基准字体大小，可以使用百分比：

```css
html {
  /* 20% bigger `rem` values, app-wide! */
  font-size: 120%;
}
```

## 百分比

百分比单位经常和宽度/高度一起使用，用来占据可用空间的一部分。

```html
<style>
  .box {
    width: 250px;
    height: 250px;
    background-color: pink;
  }

  .child {
    width: 50%;
    height: 75%;
    background-color: black;
  }
</style>

<div class="box">
  <div class="child"></div>
</div>
```

在这个例子中，我们创建了一个固定尺寸的盒子（250px × 250px），然后添加了一个相对尺寸的子元素。当 `.box` 元素尺寸变化时，子元素也会相应缩放。

百分比值有一些有趣的怪癖。课程后面会不断遇到它们，例如讨论[高度算法](https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/11-height)和[宽高比](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/16-aspect-ratio#padding-fallback)时。

## 什么时候该用哪种单位？

我最近发布了一篇博客文章：[“The Surprising Truth about Pixels and Accessibility”](https://www.joshwcomeau.com/css/surprising-truth-about-pixels-and-accessibility/)。这篇文章的目标，是彻底回答“pixels vs. rems”这个问题。

未来，我计划把这篇博客整合进课程。现在，我 *强烈* 建议你去读一读。可以把它看作这门课程的一节额外内容！

你可以在这里阅读：[https://www.joshwcomeau.com/css/surprising-truth-about-pixels-and-accessibility/](https://www.joshwcomeau.com/css/surprising-truth-about-pixels-and-accessibility/)
