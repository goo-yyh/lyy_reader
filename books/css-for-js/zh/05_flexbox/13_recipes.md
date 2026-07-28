# 食谱

Source: https://courses.joshwcomeau.com/css-for-js/04-flexbox/12-recipes

现在,我们已经涵盖了所有理论 当它涉及到 Flexbox,让我们看看如何用它 一些实际的日常例子!

如果你喜欢,你可以把这些当作练习,在观看视频之前尝试完成. 完全由你决定!

## 圣杯布局

在很长一段时间里,"圣杯"的布局同时是极其普遍的,用时间的工具(表和浮标)很难正确执行.

幸运的是, Flexbox 没有怪异的黑客就能应付

接下来我们要做的是:

让我们看看!

> 视频跳过 。

## 粘性侧边栏

侧边栏常用 `position: sticky`,跟踪用户滚动文章。

这在Flex容器内有用吗?

乍一看,似乎没有:

```html
<style>
  .wrapper {
    display: flex;
  }

  nav {
    position: sticky;
    top: 0;
    height: fit-content;
  }

  main {
    flex: 1;
  }
</style>

<section class="wrapper">
  <nav class="box">
    <h2>Navigation</h2>
    <ul>
      <li>Section One</li>
      <li>Section Two</li>
    </ul>
  </nav>
  <main class="box">
    <p>This container contains random stuff to increase its height.</p>
    <img src="https://courses.joshwcomeau.com/cfj-mats/cat-300px.jpg" />
    <p>Normally, a blog post would exist in this container.</p>
    <img src="https://courses.joshwcomeau.com/cfj-mats/dog-one-300px.jpg" />
    <p>This container contains random stuff to increase its height.</p>
    <img src="https://courses.joshwcomeau.com/cfj-mats/cat-two-300px.jpg" />
    <p>Normally, a blog post would exist in this container.</p>
    <img src="https://courses.joshwcomeau.com/cfj-mats/dog-two-300px.jpg" />
  </main>
</section>
```

不过,有办法使这个工作成功! 让我们探索:

> 视频跳过 。

> 替代办法
>
> 我们还可以通过限制高度来解决这个问题。 `<nav>` 元素 :
>
> ```css
> nav {
>   position: sticky;
>   top: 0;
>   height: fit-content;
> }
> ```
>
> 这样做是因为 `height` 覆盖默认的“ 拖曳” 对齐 Flexbox编辑 Flexbox 无法伸展 `<nav>` 以填补母容器的高度。 因此, `<nav>` 元素下面有一堆空格,它可以粘贴在视图端的边缘作为用户滚动.
>
> 这是一个百分之百可接受的解决方案, 虽然它确实感觉有点复杂。 而不是调整 Flexbox 算法来做我们想要的, 我们迫使大小和对齐之间的冲突。
>
> 这让我想起我之前提到的一些教训: [it's easy to mistake familiarity for simplicity](https://courses.joshwcomeau.com/css-for-js/04-flexbox/04-grow-shrink-basis#an-alternative-solution).
>
> 多数 CSS 开发者比较自在 `height` 相对于 Flexbox 横轴对齐,所以 *feels* 简单到微调 `height` 也不必大惊小怪 Flexbox几年前我会有这种感觉
>
> 归根结底,这是个人偏好,我不是说一种方法比另一种方法更好. 一些开发者可能 *very* 满意的 Flexbox,但仍倾向于 `height` 办法。 但我要确定你不会靠熟人 CSS 属性作为拐杖,以避免开发 Flexbox 肌肉。 。 。 。

## 过度和居中

有许多方法可以将一个物品放在容器中,比如这个猫的形象:

![A 300px-wide cat image centered within a 400px-wide container](../../images/05_flexbox_13_01_a_300px_wide_cat_image_centered_within_a_400px_wide_container.png)

如果我们希望它保持中心 *even if it exceeds its container?*

![A 300px-wide cat image centered within a 200px-wide container, sticking out from both ends evenly](../../images/05_flexbox_13_02_a_300px_wide_cat_image_centered_within_a_200px_wide_container_sticking_out_from_both_ends_evenly.png)

试试看:

```html
<style>
  .wrapper {
    width: 40vw;
    display: flex;
    flex-direction: column;
  }
  img {
    display: block;
    width: 300px;
    margin-top: 16px;
    align-self: center;
  }
</style>

<section class="wrapper">
  <p>This is a cat:</p>
  <img src="https://courses.joshwcomeau.com/cfj-mats/cat-300px.jpg" />
</section>
```

我是这样解决的:

> 视频跳过 。
