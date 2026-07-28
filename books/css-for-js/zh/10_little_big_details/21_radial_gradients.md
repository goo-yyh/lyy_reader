# 辐射梯度

Source: https://courses.joshwcomeau.com/css-for-js/09-little-big-details/05.02-radial-gradients

光圈梯度从一个点向外流出

渐变函数

线性梯度

射线级

这是代码:

在某些方面,不同的梯度函数在 CSS 相当相似。 它们都致力于接受多个颜色停止和提示,并在它们之间插上颜色的原则.

他们确实有些不同!

射线梯度的可选第一个参数有点怪异. 这是某种位置,一种大小。

以下是一个例子:

```html
<style>
  .box {
    width: 200px;
    height: 200px;
    border: 3px solid;
    background-image: radial-gradient(
      50% 100%,
      deeppink,
      gold
    );
  }
</style>

<div class="box"></div>
```

我们说的是,梯度的"核心"应该横跨可用宽度的一半,和全高. 这创造了一个高大的,瘦的椭圆.

渐渐的椭圆变得非常复杂 非常迅速, 说实话,我从未发现我需要去 兔子洞。 相反,让我们专注于循环射线梯度.

我们可以"锁定" 形状使用 `circle at` 前缀。 我们用它来创造日落效应:

```html
<style>
  .box {
    width: 200px;
    height: 200px;
    border: 3px solid;
    background-image: radial-gradient(
      circle at 50% 100%,
      white 0%,
      yellow 10%,
      gold 20%,
      coral 30%,
      skyblue
    );
  }
</style>

<div class="box"></div>
```

这是如何运作的: 我们创建一个圆形梯度 以 `(50%, 100%)` ——沿底边的中点. 颜色从这里向外辐射, 我用颜色停止百分比来定义我想要的形状。

> 渐渐的日落
>
> 代码用户 [Marty](https://codepen.io/msaetre) 创建了 *ridiculously beautiful* 使用线性梯度和射线梯度进行交互日落:
>
> 自己看看,你看看,你看看 [on Codepen](https://codepen.io/msaetre/pen/nlsJL)!

如果你有兴趣去更深 学习射线梯度的出入 MDN 有个很棒的 [in-depth article on the subject](https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/radial-gradient()).
