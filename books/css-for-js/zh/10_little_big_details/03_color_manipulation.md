# 色彩操纵

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/01.01-color-manipulation

不错 CSS 过滤器以某种方式操纵颜色.

如果你以前使用过像Photoshop那样的图像编辑软件,这些过滤器中的许多会显得很熟悉.

以下是一些例子:

这些调色过滤器需要一定的百分比. 比如说, `brightness` 默认值为 `100%`,我们可以让它少亮或更亮:

我们可以对同一个元素应用多个过滤器,通过空间分隔:

```css
.image {
  filter:
    brightness(120%)
    contrast(110%)
    grayscale(50%);
}
```

这些色彩调节过滤器常用于图像上,但它们与任何 DOM 节点!

在这个例子中,我们在徘徊时调亮亮度,使用 `transition` 以激活效果:

```html
<style>
  .btn {
    /* background: linear-gradient(
      to top,
      hsl(260deg 80% 40%),
      hsl(260deg 80% 50%)
    ); */
    transition: filter 600ms;
  }
  .btn:hover, .btn:focus {
    transition: filter 250ms;
    filter: brightness(150%);
  }
</style>

<button class="btn">
  Push me
</button>
```

效果类似于动画 `background-color`,但更灵活,因为它与梯度和背景图像也有作用。

也可以表现得更好,因为 `filter` 在一些浏览器中被硬件加速。

## 色调旋转

那个 `hue-rotate` 过滤功能很有趣:它会改变元素中每个像素的颜色.

当我们徘徊在按钮上, 让我们混合一些更多的红色:

我们的背景梯度有: `260deg`应用 `hue-rotate(60deg)` 所有颜色的色调增加60deg,导致背景梯度为320deg。

![Color wheel, showing a 60-degree increase](../../images/10_little_big_details_03_01_color_wheel_showing_a_60_degree_increase.png)

> 颜色旋转的 emoji
>
> 谷歌工程师 Surma 最近 [shared a neat discovery](https://twitter.com/DasSurma/status/1420831971828195328) - 这个 `hue-rotate` 过滤器可以用来改变emoji的颜色!
>
> 例如:
>

>
> 虽然值得记住的是, 每个操作系统(以及一些应用软件)都会有自己的emoji设置, 您可以使用网站,如 [Emojipedia](https://emojipedia.org/star/) 在不同的环境中看到相同的emoji的截图。
