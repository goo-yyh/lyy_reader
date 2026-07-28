# 特性查询

Source: https://courses.joshwcomeau.com/css-for-js/05-responsive-css/19-feature-queries

在这个模块中,我们学会了如何使用媒体和容器查询 CSS 有条件的基于诸如窗口宽度之类的东西。 有时候,虽然,我们想申请 CSS 有条件地基于 *browser support* 页:1 CSS 特性。

举例来说,假设我们想要对元素应用背景颜色,但是 *only* 如果用户的浏览器支持容器查询。

这就是我们如何做到这一点:

那个 `@supports` 规则创建新 **feature query**。它的工作有点像媒体的询问, 而不是使用一套狭窄的媒体功能,如 `min-width`我们可以通过 *any CSS declaration*如果 CSS 声明被浏览器识别, CSS 将在内部适用。 否则,它不会产生任何效果:

这真的有用,因为它给我们 *ton* 当我们使用现代时 控制倒置经验 CSS 特性。 没有特性查询,我们可以提供个人属性的倒置值,但我们不能控制 *other* 基于此支持的属性。

例如,如果我们想使用像LCH这样的现代颜色格式设置背景颜色,我们可以复制 `background-color` 属性 :

```css
.thing {
  /* Fallback color for older browsers: */
  background-color: hsl(0deg 100% 50%);

  /* More-vibrant color for newer browsers: */
  background-color: oklch(0.65 0.3 30);
}
```

在旧浏览器上, `oklch()` 因此第二次声明将被视为无效, 打开 *newer* 浏览器, 第二个声明将覆盖第一个 `hsl()` 声明。

在这样的基本情况下, 有了特性查询,我们可以做这样的事情:

```css
/* Use Flexbox on older browsers */
.wrapper {
  display: flex;
  align-content: flex-start;
}

/* Use CSS Grid on newer browsers */
@supports (display: grid) {
  .wrapper {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-content: start;
  }
}
```

如果用户的浏览器支持 CSS Grid,我们希望应用特定网格属性,例如 `grid-template-columns`,我们 *also* 想要改变共享属性, 如 `align-content`。我们可以将我们所有基于网格的风格组合在一个特性查询中,以确保我们能够在这两种情况下产生最佳的经验。

我们从这个课程中看到的例子有点巧妙, `aspect-ratio`, `:has`和亚网。

> 狦 `@supports` 不支持吗?
>
> 特质查询并不是新的;自2015年以来,它们一直在所有主要浏览器中。 当我在2025年12月写这封信时, 支持在周围 [99.5% of tracked browsers on caniuse](https://caniuse.com/css-featurequeries).*
>
> 如果有人使用超旧浏览器访问网站, 我们的特性查询会怎样?
>
> 让我们考虑一下。 假设我们有以下代码:
>
> ```css
> .wrapper {
>   display: flex;
>   align-content: flex-start;
> }
>
> @supports (display: grid) {
>   .wrapper {
>     display: grid;
>     grid-template-columns: 1fr 1fr;
>     align-content: start;
>   }
> }
> ```
>
> **If the browser doesn’t support feature queries, that entire second chunk of CSS will be considered invalid.** 里面的所有东西 `@supports` 块将被忽略。 只适用第一条规则。
>
> 这正是我们想要的! 此时,地物查询时间比大多数 CSS 如果浏览器不支持特性查询, 它几乎肯定不会支持任何 CSS 我们在测试。 所以,我们 *want* 这些东西都要被忽略
>
> 详细情况请看这个 [awesome article by Jen Simmons about feature queries](https://hacks.mozilla.org/2016/08/using-feature-queries-in-css/).
