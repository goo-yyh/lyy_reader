# Padding

Source: https://courses.joshwcomeau.com/css-for-js/01-rendering-logic-1/05-padding

理解 padding 的一个有用方式，是把它看作“内部空间”。

想象你给一个带有 padding 的元素添加背景色：

```css
.some-fella {
  padding: 48px;
  background-color: tomato;
}
```

因为 padding 位于内部，所以 padding 区域也会收到背景色：

48px

48px

48px

48px

Padding 可以一次性设置所有方向，也可以针对单个方向分别设置：

```css
.even-padding {
  padding: 20px;
}

.asymmetric-padding {
  padding-top: 20px;
  padding-bottom: 40px;
  padding-left: 60px;
  padding-right: 80px;
}

/* The same thing, but using ✨ logical properties ✨ */
.asymmetric-logical-padding {
  padding-block-start: 20px;
  padding-block-end: 40px;
  padding-inline-start: 60px;
  padding-inline-end: 80px;
}
```

## 单位

应用 padding 时，我们可以从相当多的单位中选择。最常见的是：

- px
- em
- rem

很多开发者认为像素对可访问性不好。对于 *字体大小* 来说，这是真的；但我其实认为像素是最适合用来设置 padding 的单位。

> Video skipped.

下面是视频里的代码片段：

```html
<style>
  header {
    font-size: 2rem;
    padding: 32px;
    background-color: peachpuff;
  }
  main {
    background: silver;
    padding: 32px;
  }
</style>

<header>
  My App
</header>
<main>
  <p>
    These are some words you might find on a web application.
    They are indeed words, and nobody can refute that.
  </p>
</main>
```

> Padding 百分比
>
> 我们能不能像这样给 padding 使用百分比？
>
> ```css
> .box {
>   padding-top: 25%;
> }
> ```
>
> *可以*，但结果会出人意料，而且有点反直觉；**百分比永远基于元素的可用宽度来计算。** 左右 padding 是这样，上下 padding 也是这样！
>
> ```html
> <style>
>   .box {
>     border: 2px solid;
>     padding-top: 25%;
>   }
> </style>
>
> <div class="box"></div>
> ```
>
> 试着调整 “Result” 标签页的大小，观察这个盒子如何变大和缩小。原因是顶部 padding 等于可用水平空间的 25%，也就是基于父元素宽度计算出来的。
>
> 有一段时间，这种奇怪行为在某些场景下还真的很有用，比如我们想保持特定宽高比时。我们会在 [Module 6](https://courses.joshwcomeau.com/css-for-js/06-typography-and-media/16-aspect-ratio) 里进一步学习它。

## 简写属性

`padding` 属性还有几个小技巧。它可以用几种不同方式设置不对称 padding。

```css
.two-way-padding {
  padding: 15px 30px;
}

.asymmetric-padding {
  padding: 10px 20px 30px 40px;
}
```

如果传入两个值，第一个值用于两个垂直方向（上/下），第二个值用于两个水平方向（左/右）。

如果传入全部 4 个值，它们会按特定顺序应用：上、右、下、左。

记住这个顺序最简单的方式，是想象一个时钟。我们从顶部（12 点）开始，然后顺时针走完剩下的值：

![Illustration of a clock, with labeled cardinal directions](../../images/02_rendering_logic_i_05_01_illustration_of_a_clock_with_labeled_cardinal_directions.png)

当传入的值少于 4 个时，它会“补齐空缺”。如果传入两个值，它会把顶部镜像到底部，把右侧镜像到左侧。如果只有 3 个值，我们显式设置上/右/下，并把右侧值镜像到左侧。

> 不只是 padding
>
> 这种模式也出现在其他拥有简写值的 CSS 属性中。例如：
>
> - margin (
>
>   margin: 10px 20px 30px 40px
>
>   )
> - border-style (
>
>   border-style: dotted solid dashed solid
>
>   )
>
> 影响角落的属性（比如 `border-radius`）也使用类似模式；顺序是 `top-left`、`top-right`、`bottom-right`、`bottom-left`。它同样遵循从左上角开始的顺时针模式。

## 覆盖值

假设我们想做一个只有 3 个方向带 padding 的元素：

48px

48px

48px

我们可以用简写属性做到：

```css
.box {
  padding: 48px 48px 0;
}
```

还有另一种表达同样意图的方式，而且可以说更清晰：

```css
.box {
  padding: 48px;
  padding-bottom: 0;
}
```

“长写法”属性可以 *覆盖* 简写属性中的对应值。效果是一样的，但语义更明确一点；我们不是写一串随机数字，而是在声明：我们想要 48px 的 padding，但底部不要。

**请注意：** 顺序很重要！覆盖必须写在简写之后，否则不会产生任何效果。

```css
.box {
  /*
    🙅‍♀️ because `padding-bottom` comes first,
    it will be overwritten by the shorthand.
  */
  padding-bottom: 0;
  padding: 48px;
}
```
