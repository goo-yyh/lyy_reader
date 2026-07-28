# 线性梯度

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/05.01-linear-gradients

如果我们提供两种颜色 `linear-gradient`它会插进它们之间 从上到下

如果我们希望梯度以不同的角度运行,我们可以通过这个作为可选的第一个参数:

渐变的默认角度是 `180deg`如果我们设定它 `0deg`,梯度会从下到上运行。

作为精致的糖,我们也可以指定主要方向 `to` 关键字 :

```css
.box {
  background-image: linear-gradient(to right, color1, color2);
  /* Is equivalent to: */
  background-image: linear-gradient(90deg, color1, color2);
}
```

我们可以通过两种以上的颜色, 创造更丰富的梯度:

```html
<style>
  .box {
    width: 200px;
    height: 200px;
    border: 3px solid;
    background-image: linear-gradient(
      90deg,
      deeppink,
      red,
      coral,
      gold,
      white
    );
  }
</style>

<div class="box"></div>
```

渐变器有"颜色停止",沿色谱完全应用的点. 默认情况下, 这些颜色将相当远 :

![The gradient from above, with 5 labels showing the color stops at 0%, 25%, 50%, 75%, and 100%](../../images/10_little_big_details_20_01_the_gradient_from_above_with_5_labels_showing_the_color_stops_at_0_25_50_75_and.png)

不过,我们可以用百分比来改变他们的安置:

```html
<style>
  .box {
    width: 200px;
    height: 200px;
    border: 3px solid;
    background-image: linear-gradient(
      90deg,
      deeppink,
      red 10%,
      coral 20%,
      gold 30%,
      white
    );
  }
</style>

<div class="box"></div>
```

我们可以使用颜色停止 做一些非常整洁和出乎意料的事情: 我们可以创建 *sharp lines* 将停靠点定位在一起:

```html
<style>
  .box {
    width: 200px;
    height: 200px;
    border: 3px solid;
    background-image: linear-gradient(
      90deg,
      deeppink 0% 10%,
      red 10% 20%,
      coral 20% 30%,
      gold 30% 40%,
      white 40%
    );
  }
</style>

<div class="box"></div>
```

在这种情况下,我要具体指出: *two* 每站百分比;例如, `deeppink` 从0%到10%。 这是有效的语义性糖 每个色点加倍,像这样:

```css
.box {
  background-image: linear-gradient(
    90deg,
    /* Add a stop for deeppink at 0% *and* 10%: */
    deeppink 0%,
    deeppink 10%,
    /* Same thing for all the other colors... */
    red 10%,
    red 20%,
    coral 20%,
    coral 30%,
    gold 30%,
    gold 40%,
    white 40%
  );
```

## 渐变提示

除了颜色 *stops*,我们也有颜色 *hints*。颜色提示让我们可以在两种颜色之间移动中点:

```html
<style>
  .box.one {
    background-image: linear-gradient(
      deeppink,
      20%,
      gold
    );
  }
  .box.two {
    background-image: linear-gradient(
      deeppink,
      80%,
      gold
    );
  }

  .box {
    width: 200px;
    height: 200px;
    border: 3px solid;
    margin: 16px;
  }
</style>

<div class="box one"></div>
<div class="box two"></div>
```

两个盒子都在相同的两种颜色之间过渡,但效果却大不相同!

通常情况下,两种颜色之间的中点在颜色停止之间的空间中间. 提示可以让我们改变中点:

![Visualization showing how the hint affects the gradient](../../images/10_little_big_details_20_02_visualization_showing_how_the_hint_affects_the_gradient.png)

> 浏览器支持
>
> 一般来说,线性梯度已经绕了很长一段时间,它们在每个可以想象的浏览器中都有作用.
>
> 渐变提示相对较新;它们在所有主要浏览器中都得到了支持,但不是Internet Explorer.
