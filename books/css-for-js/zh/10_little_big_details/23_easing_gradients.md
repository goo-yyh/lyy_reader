# 减速梯度

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/05.04-easing-gradients

记住 [in Module 8](https://courses.joshwcomeau.com/css-for-js/08-animations/02-transitions#timing-functions)中,在 CSS `transition` 我们谈的是线性和易行性等计时功能?

这些定时功能是指应如何插值 *over time*但是,这些相同的功能也可以指如何插入一些东西 **over space**.

我们想象一下100px移动一个盒子 超过10秒。 在线性计时函数中,它会每秒移动10px.

现在,让我们想象我们画的梯度 从0度的厚度,到40度的厚度,超过10度。 在线性计时函数中,颜色每rem变化4度.

![Visualization of the gradient changing colors](../../images/10_little_big_details_23_01_visualization_of_the_gradient_changing_colors.svg)

但就像我们可以为运动选择不同的计时函数一样,我们也可以为梯度选择不同的计时函数!

事情是这样的 随心所欲,

时间函数

线性(默认)

轻松

简易

轻松退出

简易出局

线性(默认)

无论您选择哪种时间函数, 起始和结尾颜色保持不变 。 我们正在调整两种颜色之间的混合方式。

当我们将其应用到一个叠加梯度时,这个角从"兴趣"变为"实用":

![Two upside-down dog heads](../../images/10_little_big_details_23_02_two_upside_down_dog_heads.jpg)

“

从上面来的狗

”

时间函数

线性(默认)

简易出局

简易

轻松退出

轻松

线性(默认)

关于动议,a `linear` 时间函数产生突然的,人为的效果. 当我们申请时 `ease-in-out`,梯度变得光滑和有机。 顶端的防线不再严酷了!

### 使用缓冲梯度

可惜的是,放松梯度并不是我们 CSS 语言( 尽管有) [is an active proposal for it!](https://github.com/w3c/csswg-drafts/issues/1332)).

将来,希望我们能如此轻松地说明:

```css
.box {
  background-image: linear-gradient(
    to bottom,
    hsla(330, 100%, 45%, 1),
    ease-in-out,
    hsla(210, 100%, 45%, 1)
  );
}
```

与此同时,我们将使用一种工具,通过生成时间函数来模拟这些时间函数。 *a bunch* 颜色终止 :

```css
.box {
  /* Simulated "ease-in-out": */
  background-image: linear-gradient(
    to bottom,
    hsl(330, 100%, 45.1%) 0%,
    hsl(331, 89.25%, 47.36%) 8.1%,
    hsl(330.53, 79.69%, 48.96%) 15.5%,
    hsl(328.56, 70.89%, 49.96%) 22.5%,
    hsl(324.94, 63.52%, 50.4%) 29%,
    hsl(319.21, 54.99%, 50.3%) 35.3%,
    hsl(310.39, 46.14%, 49.68%) 41.2%,
    hsl(296.53, 39.12%, 49.7%) 47.1%,
    hsl(280.63, 42.91%, 53.43%) 52.9%,
    hsl(265.14, 47.59%, 56.84%) 58.8%,
    hsl(250.13, 52.52%, 59.88%) 64.7%,
    hsl(235.88, 59.2%, 60.91%) 71%,
    hsl(225.81, 68.23%, 57.85%) 77.5%,
    hsl(218.93, 74.97%, 54.21%) 84.5%,
    hsl(213.89, 79.63%, 49.97%) 91.9%,
    hsl(210, 100%, 45.1%) 100%
  );
}
```

我用的工具是这个 [web-based tool by Andreas Larsen](https://larsenwork.com/easing-gradients/#editor)。如果使用 PostCSS有一个 [plugin](https://github.com/larsenwork/postcss-easing-gradients) 你也可以用这个

![Screenshot of the linked tool](../../images/10_little_big_details_23_03_screenshot_of_the_linked_tool.png)

这是一个小细节,但升级到缓和梯度可以真正使产品感到被抛光.

> 对该工具的提醒
>
> 该工具生成一个 CSS 像这样的片段:
>
> ```css
> .forNow {
>   linear-gradient(
>     ...
>   );
> };
> ```
>
> 奇怪的是,这个片段是不完整的. `linear-gradient` 是个价值,但它不见了!
>
> 更新供使用 `background-image`:
>
> ```css
> .forNow {
>   background-image: linear-gradient(
>     ...
>   );
> };
> ```
