# 二次曲线

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/05.03-conic-gradients

线形梯度是梯度系中最新的成员,它们是 *nifty*.

渐变函数

线性梯度

射线级

二次曲线

二次曲线梯度是指如果用线性梯度的直线,形成一个圆:

和我们其他的梯度函数一样,这个看起来很相似:

> 浏览器支持
>
> 二次曲线梯度由 [all major browsers](https://caniuse.com/css-conic-gradients),但不支持Internet Explorer。

## 平滑下来

默认,我们最终会有一个相当严酷的线 垂直贯穿上半部。 因为我们的开始和结束 颜色是如此不同! 与其他梯度函数不同,我们不会得到无缝的混合结果与二次梯度自动结合.

如果我们的梯度以相同的颜色结束,我们可以产生更平滑的效果:

```html
<style>
  .box {
    width: 200px;
    height: 200px;
    border: 3px solid;
    background-image: conic-gradient(
      deeppink,
      coral,
      gold,
      coral,
      deeppink /* <-- same color! */
    );
  }
</style>

<div class="box"></div>
```

或者,我们可以做 *all* 将颜色移到相邻处。

这对创建馅饼图有帮助!

```html
<style>
  .box {
    width: 200px;
    height: 200px;
    border: 3px solid;
    border-radius: 50%;
    background-image: conic-gradient(
      deeppink 0% 33.3%,
      gold 33.3% 66.7%,
      slateblue 66.7% 100%
    );
  }
</style>

<div class="box"></div>
```

## 渐变角度和位置

线性梯度得到一个角度(例如: `45deg`),射线梯度被赋予一个位置(`circle at 50% 100%`). 二次曲线梯度是两者的。

格式如下:

```css
from <angle> at <position>
```

这种格式相当怪异,但随着一些实验而变得直观. 试试看

从 0deg 从50% 50%

角度

水平偏移

垂直偏移

**Let's get some practice.** 使用这个工具,你能重现这两个图像吗?

![](../../images/10_little_big_details_22_01_conic_gradient_goal_1.png)

![](../../images/10_little_big_details_22_02_conic_gradient_goal_2.png)

> 解决方案
>
> 以下是重现上述两个梯度的设置 :
>

>
> ```
> // First gradient:
> Angle: 90deg
> Horizontal offset: 50%
> Vertical offset: 100%
>
> // Second gradient:
> Angle: 270deg
> Horizontal offset: 100%
> Vertical offset: 25%
> ```
